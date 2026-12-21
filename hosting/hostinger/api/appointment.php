<?php
/**
 * Appointment enquiry handler for static hosting (Hostinger shared hosting, PHP 8+).
 * The PHP twin of app/api/appointments/route.node.ts: same checks, same JSON responses,
 * so the website's form works unchanged. Allowed values come from appointment-options.json,
 * generated from the site's own data at build time.
 *
 * Email goes out through PHP mail() (Hostinger's mail server), so no password is stored here.
 * Settings live in config.php next to this file.
 */

declare(strict_types=1);

const MAX_BODY_BYTES = 8192;
const MIN_FILL_TIME_MS = 2500;
const RATE_LIMIT = 5;          // enquiries…
const RATE_WINDOW = 600;       // …per 10 minutes per visitor
const RECEIVED_MESSAGE = 'Thank you — your enquiry has been received. This is not yet a confirmed appointment: our team will check availability and call you to confirm.';

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body, array $headers = []): void
{
    http_response_code($status);
    foreach ($headers as $name => $value) {
        header("$name: $value");
    }
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$config = require __DIR__ . '/config.php';
$options = json_decode((string) @file_get_contents(__DIR__ . '/appointment-options.json'), true);
if (!is_array($config) || !is_array($options)) {
    error_log('[appointments] config.php or appointment-options.json is missing');
    respond(503, ['ok' => false, 'message' => 'We could not send your enquiry right now. Please call us — we are open 24 hours.']);
}
$hospitalPhone = (string) $options['hospital']['phone'];
$callUs = "Please call us on $hospitalPhone — we are open 24 hours.";

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'message' => 'Method not allowed.'], ['Allow' => 'POST']);
}

// Same-origin only: the browser's Origin must match this site.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin === '' || parse_url($origin, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $host)) {
    respond(403, ['ok' => false, 'message' => 'This request could not be verified. Please submit the form from our website.']);
}
if (stripos($_SERVER['CONTENT_TYPE'] ?? '', 'application/json') !== 0) {
    respond(415, ['ok' => false, 'message' => 'Unsupported request format.']);
}

// Rate limit per visitor (hashed IP, never stored in the clear).
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$bucketDir = sys_get_temp_dir() . '/skyline-appointments';
@mkdir($bucketDir, 0700, true);
$bucket = $bucketDir . '/' . hash('sha256', $ip . ($config['rate_limit_salt'] ?? '')) . '.json';
$now = time();
$hits = array_values(array_filter(
    json_decode((string) @file_get_contents($bucket), true) ?: [],
    static fn ($t) => is_int($t) && $t > $now - RATE_WINDOW
));
if (count($hits) >= RATE_LIMIT) {
    $retry = max(1, $hits[0] + RATE_WINDOW - $now);
    respond(429, ['ok' => false, 'message' => "You have sent several enquiries in a short time. Please try again later or call us on $hospitalPhone."], ['Retry-After' => (string) $retry]);
}
$hits[] = $now;
@file_put_contents($bucket, json_encode($hits), LOCK_EX);

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY_BYTES + 1);
if ($raw === false || strlen($raw) > MAX_BODY_BYTES) {
    respond(413, ['ok' => false, 'message' => 'The enquiry is too large.']);
}
$input = json_decode($raw, true);
if (!is_array($input)) {
    respond(400, ['ok' => false, 'message' => 'The enquiry could not be read. Please try again.']);
}

/** Remove control, zero-width and bidi characters (keeps newlines and tabs) and trim. */
function clean(mixed $value): string
{
    $value = is_string($value) ? $value : '';
    if (class_exists('Normalizer')) {
        $value = (string) Normalizer::normalize($value, Normalizer::FORM_KC);
    }
    $value = (string) preg_replace('/[\x{0}-\x{8}\x{B}\x{C}\x{E}-\x{1F}\x{7F}\x{200B}-\x{200F}\x{2028}-\x{202E}\x{2060}-\x{206F}]/u', '', $value);
    return trim($value);
}
function singleLine(mixed $value): string
{
    return (string) preg_replace('/\s+/u', ' ', clean($value));
}

$errors = [];
$fail = static function (string $field, string $message) use (&$errors): void {
    $errors[$field][] = $message;
};

$name = singleLine($input['name'] ?? '');
if (mb_strlen($name) < 2) {
    $fail('name', 'Please enter the patient’s full name.');
} elseif (mb_strlen($name) > 80) {
    $fail('name', 'Name is too long.');
} elseif (!preg_match("/^[\\p{L}\\p{M}][\\p{L}\\p{M} .'-]*$/u", $name)) {
    $fail('name', 'Use letters, spaces, apostrophes, dots or hyphens only.');
}

$phone = (string) preg_replace('/[\s()-]/', '', singleLine($input['phone'] ?? ''));
if (!preg_match('/^(\+?91)?[6-9]\d{9}$/', $phone)) {
    $fail('phone', 'Enter a valid 10-digit Indian mobile number.');
}

$email = singleLine($input['email'] ?? '');
if ($email !== '' && (strlen($email) > 120 || !filter_var($email, FILTER_VALIDATE_EMAIL))) {
    $fail('email', 'Enter a valid email address.');
}

$department = (string) ($input['department'] ?? '');
if ($department !== $options['notSure'] && !isset($options['departments'][$department])) {
    $fail('department', 'Please choose a department.');
}

$doctor = (string) ($input['doctor'] ?? '');
if ($doctor !== $options['noPreference'] && !isset($options['doctors'][$doctor])) {
    $fail('doctor', 'Please choose a doctor.');
} elseif ($doctor !== $options['noPreference'] && $department !== $options['notSure'] && $options['doctors'][$doctor]['department'] !== $department) {
    $fail('doctor', 'This doctor is not part of the selected department.');
}

$reason = (string) ($input['reason'] ?? '');
if (!in_array($reason, $options['reasons'], true)) {
    $fail('reason', 'Please choose a reason for your visit.');
}

$ist = new DateTimeZone('Asia/Kolkata');
$today = (new DateTimeImmutable('now', $ist))->format('Y-m-d');
$latest = (new DateTimeImmutable('now', $ist))->modify('+180 days')->format('Y-m-d');
$date = (string) ($input['preferredDate'] ?? '');
$parsedDate = DateTimeImmutable::createFromFormat('!Y-m-d', $date, $ist);
if (!preg_match('/^\d{4}-\d{2}-\d{2}$/', $date) || !$parsedDate || $parsedDate->format('Y-m-d') !== $date) {
    $fail('preferredDate', 'Choose a preferred date.');
} elseif ($date < $today) {
    $fail('preferredDate', 'Choose today or a future date.');
} elseif ($date > $latest) {
    $fail('preferredDate', 'Choose a date within the next six months.');
}

$time = (string) ($input['preferredTime'] ?? '');
if (!in_array($time, $options['timeSlots'], true)) {
    $fail('preferredTime', 'Choose a preferred time.');
}

$message = clean($input['message'] ?? '');
if (mb_strlen($message) > 1000) {
    $fail('message', 'Please keep the message under 1000 characters.');
}

if (($input['consent'] ?? null) !== true) {
    $fail('consent', 'Please agree to the privacy policy so we can contact you.');
}

if ($errors) {
    respond(422, ['ok' => false, 'message' => 'Please check the highlighted fields.', 'fieldErrors' => $errors]);
}

$alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
$reference = 'SKY-';
for ($i = 0; $i < 6; $i++) {
    $reference .= $alphabet[random_int(0, strlen($alphabet) - 1)];
}

// Bots: honeypot filled or the form sent implausibly fast. Answer as if it worked.
$elapsed = $input['elapsedMs'] ?? null;
if (clean($input['website'] ?? '') !== '' || (is_int($elapsed) && $elapsed < MIN_FILL_TIME_MS)) {
    respond(200, ['ok' => true, 'reference' => $reference, 'message' => RECEIVED_MESSAGE]);
}

// ---- Email ----------------------------------------------------------------------------------

$h = static fn (string $v): string => htmlspecialchars($v, ENT_QUOTES | ENT_HTML5, 'UTF-8');
$departmentName = $department === $options['notSure'] ? 'Not sure — please advise' : $options['departments'][$department];
$doctorName = $doctor === $options['noPreference'] ? 'No preference' : $options['doctors'][$doctor]['name'];
$dateLabel = $parsedDate->format('l, j F Y');
$rows = [
    'Patient name' => $name,
    'Phone' => $phone,
    'Email' => $email !== '' ? $email : 'Not provided',
    'Department' => $departmentName,
    'Preferred doctor' => $doctorName,
    'Reason for visit' => $reason,
    'Preferred date' => $dateLabel,
    'Preferred time' => $time,
];

$text = "New appointment enquiry (NOT confirmed — please contact the patient)\nReference: $reference\n\n";
foreach ($rows as $label => $value) {
    $text .= "$label: $value\n";
}
if ($message !== '') {
    $text .= "\nMessage:\n$message\n";
}

$rowsHtml = '';
foreach ($rows as $label => $value) {
    $rowsHtml .= '<tr><td style="padding:10px 0;border-bottom:1px solid #EEF3F5;font-size:13px;color:#64748B;width:42%;vertical-align:top;">' . $h($label)
        . '</td><td style="padding:10px 0;border-bottom:1px solid #EEF3F5;font-size:15px;font-weight:600;">' . $h($value) . '</td></tr>';
}
$messageHtml = $message === '' ? '' : '<div style="margin-top:20px;font-size:13px;color:#64748B;">Message from patient</div>'
    . '<div style="margin-top:6px;padding:16px;border-radius:12px;background:#F6F9FA;font-size:15px;line-height:1.6;white-space:pre-wrap;">' . $h($message) . '</div>';
$html = '<!doctype html><html lang="en"><head><meta charset="utf-8"></head>'
    . '<body style="margin:0;background:#F6F9FA;font-family:Segoe UI,Helvetica,Arial,sans-serif;color:#102F43;">'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="padding:32px 12px;"><tr><td align="center">'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#fff;border-radius:20px;border:1px solid #E2ECEF;">'
    . '<tr><td style="background:#102F43;padding:28px 32px;color:#fff;font-size:22px;font-weight:700;border-radius:20px 20px 0 0;">New appointment enquiry</td></tr>'
    . '<tr><td style="padding:28px 32px;">'
    . '<p style="margin:0 0 6px;font-size:15px;line-height:1.6;">A new appointment enquiry was submitted on the website. <strong>It is not confirmed</strong> — please check availability and contact the patient.</p>'
    . '<p style="margin:0 0 18px;font-size:13px;color:#64748B;">Reference <strong style="color:#087F83;">' . $h($reference) . '</strong></p>'
    . '<table role="presentation" width="100%" cellpadding="0" cellspacing="0">' . $rowsHtml . '</table>' . $messageHtml
    . '<p style="margin:24px 0 0;"><a href="tel:' . $h($phone) . '" style="display:inline-block;background:#087F83;color:#fff;text-decoration:none;padding:12px 20px;border-radius:999px;font-weight:600;font-size:14px;">Call ' . $h($name) . '</a></p>'
    . '</td></tr></table></td></tr></table></body></html>';

/** Send a UTF-8 multipart (text + HTML) email. Header values are single-line and validated above. */
function sendMail(string $to, string $from, string $subject, string $text, string $html, ?string $replyTo = null): bool
{
    $boundary = 'b' . bin2hex(random_bytes(12));
    $headers = [
        'From: ' . $from,
        'MIME-Version: 1.0',
        'Content-Type: multipart/alternative; boundary="' . $boundary . '"',
    ];
    if ($replyTo) {
        $headers[] = 'Reply-To: ' . $replyTo;
    }
    $body = "--$boundary\r\nContent-Type: text/plain; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($text))
        . "--$boundary\r\nContent-Type: text/html; charset=UTF-8\r\nContent-Transfer-Encoding: base64\r\n\r\n"
        . chunk_split(base64_encode($html))
        . "--$boundary--\r\n";
    $envelopeSender = preg_match('/<([^>]+)>/', $from, $m) ? $m[1] : $from;
    return mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers), '-f' . $envelopeSender);
}

$to = (string) ($config['notification_email'] ?? '');
$from = (string) ($config['from'] ?? '');
if (!filter_var($to, FILTER_VALIDATE_EMAIL) || $from === '') {
    error_log('[appointments] notification_email or from is not set in config.php');
    respond(503, ['ok' => false, 'message' => "We could not send your enquiry right now. $callUs"]);
}

$sent = sendMail($to, $from, "Appointment enquiry $reference — $name", $text, $html, $email !== '' ? $email : null);
if (!$sent) {
    error_log("[appointments] mail() failed for $reference");
    respond(503, ['ok' => false, 'message' => "We could not send your enquiry right now. $callUs"]);
}

if ($email !== '' && !empty($config['send_patient_acknowledgement'])) {
    $first = explode(' ', $name)[0];
    $ackText = "Dear $first,\n\nThank you for contacting {$options['hospital']['name']}. We have received your appointment enquiry (reference $reference).\n\n"
        . "This is not yet a confirmed appointment. Our team will check availability and call you to confirm.\n\n"
        . "Need care urgently? Call $hospitalPhone — we are open 24 hours.\n\n{$options['hospital']['name']}\n{$options['hospital']['address']}";
    $ackHtml = '<p>' . nl2br($h($ackText)) . '</p>';
    sendMail($email, $from, "We received your enquiry ($reference)", $ackText, $ackHtml);
}

respond(200, ['ok' => true, 'reference' => $reference, 'message' => RECEIVED_MESSAGE]);
