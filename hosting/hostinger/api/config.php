<?php
/**
 * Settings for appointment.php. Edit these two addresses after uploading.
 *
 * - from: must be an email account on your own domain, created in Hostinger → Emails
 *   (e.g. noreply@skylinehealthcare.in). Mail from other addresses is often rejected as spam.
 * - notification_email: the inbox that receives appointment enquiries.
 *
 * No password is needed: PHP mail() uses Hostinger's own mail server.
 * This file is blocked from direct web access by api/.htaccess.
 */
return [
    'from' => 'Skyline Healthcare Website <noreply@skylinehealthcare.in>',
    'notification_email' => 'CHANGE-ME@skylinehealthcare.in',
    // Also email the patient a "we received your enquiry" note (only if they gave an email).
    'send_patient_acknowledgement' => false,
    // Any random text; makes the visitor hashes used for rate limiting unguessable.
    'rate_limit_salt' => 'change-this-to-any-random-text',
];
