import { expect, test, type APIRequestContext } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const tomorrow = () => new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
// Each test gets its own client IP so rate-limit buckets don't interfere.
const ip = () => `10.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}`;

const valid = () => ({
  name: "Lakshmi Narayanan",
  phone: "9876543210",
  email: "lakshmi@example.com",
  department: "obstetrics-gynaecology",
  doctor: "dr-niveditha-amilthan",
  reason: "Pregnancy / antenatal care",
  preferredDate: tomorrow(),
  preferredTime: "Morning (8 am – 12 pm)",
  message: "First antenatal visit.",
  consent: true,
  website: "",
  elapsedMs: 15_000,
});

async function post(request: APIRequestContext, body: unknown, headers: Record<string, string> = {}) {
  const baseURL = test.info().project.use.baseURL!;
  return request.post("/api/appointments", {
    data: body,
    headers: { Origin: new URL(baseURL).origin, "X-Forwarded-For": ip(), ...headers },
  });
}

test.describe("appointment form (UI)", () => {
  test("shows client-side validation errors", async ({ page }) => {
    await page.goto("/appointment");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByText("Please enter the patient’s full name.")).toBeVisible();
    await expect(page.getByText("Enter a valid 10-digit Indian mobile number.")).toBeVisible();
    await expect(page.getByText("Please choose a department.")).toBeVisible();
    await expect(page.getByText(/agree to the privacy policy/)).toBeVisible();
    await expect(page.getByLabel("Patient name *")).toHaveAttribute("aria-invalid", "true");
  });

  test("filters doctors by department", async ({ page }) => {
    await page.goto("/appointment");
    await page.getByLabel("Department *").selectOption("anesthesiology");
    await expect(page.getByLabel("Preferred doctor").locator("option")).toHaveCount(5);
    await page.getByLabel("Department *").selectOption("cardiology");
    await expect(page.getByLabel("Preferred doctor").locator("option")).toHaveCount(1);
    await expect(page.getByText("Our team will arrange the appropriate specialist for you.")).toBeVisible();
  });

  test("submits successfully and never claims a confirmed booking", async ({ page }) => {
    await page.goto("/appointment");
    await page.getByLabel("Patient name *").fill("Lakshmi Narayanan");
    await page.getByLabel("Phone *").fill("98765 43210");
    await page.getByLabel(/^Email/).fill("lakshmi@example.com");
    await page.getByLabel("Department *").selectOption("paediatrics-neonatology");
    await page.getByLabel("Preferred doctor").selectOption("dr-asvatha-v-c");
    await page.getByLabel("Reason for visit *").selectOption("Newborn or child health");
    await page.getByLabel("Preferred date *").fill(tomorrow());
    await page.getByLabel("Evening (4 pm – 8 pm)").check();
    await page.getByLabel(/I agree/).check();
    await page.waitForTimeout(2600); // the server treats sub-2.5 s submissions as bots
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const status = page.getByRole("status");
    await expect(status).toContainText("Enquiry received", { timeout: 15_000 });
    await expect(status).toContainText(/SKY-[A-Z0-9]{6}/);
    await expect(status).toContainText("not yet a confirmed appointment");
  });
});

test.describe("appointment API", () => {
  test("delivers an email to the hospital inbox (SMTP sink)", async ({ request }) => {
    const sinkDir = path.resolve(".smtp-sink");
    const before = fs.existsSync(sinkDir) ? fs.readdirSync(sinkDir).length : 0;
    const res = await post(request, { ...valid(), name: "Sink Check Patient" });
    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.ok).toBe(true);
    expect(body.message).toContain("not yet a confirmed appointment");
    const files = fs.readdirSync(sinkDir).sort();
    expect(files.length).toBeGreaterThan(before);
    const latest = files.map((f) => fs.readFileSync(path.join(sinkDir, f), "utf8")).find((m) => m.includes(body.reference));
    expect(latest, "email containing reference").toBeTruthy();
    expect(latest).toContain("appointments@example.com");
  });

  test("escapes HTML in the email", async ({ request }) => {
    const res = await post(request, { ...valid(), message: '<script>alert("x")</script> <img src=x onerror=1>' });
    const { reference } = await res.json();
    const sinkDir = path.resolve(".smtp-sink");
    const mail = fs.readdirSync(sinkDir).map((f) => fs.readFileSync(path.join(sinkDir, f), "utf8")).find((m) => m.includes(reference))!;
    // Only the HTML part is rendered by mail clients; the text/plain part may contain the raw message.
    const htmlPart = mail.slice(mail.indexOf("Content-Type: text/html"));
    const html = htmlPart.replace(/=\r?\n/g, "").replace(/=([0-9A-F]{2})/g, (_, h: string) => String.fromCharCode(parseInt(h, 16)));
    expect(html).toContain("&#60;script&#62;");
    expect(html).not.toContain("<script>");
    expect(html).not.toContain("<img src=x");
  });

  test("rejects invalid payloads with field errors", async ({ request }) => {
    const res = await post(request, { ...valid(), phone: "123", preferredDate: "2020-01-01", consent: false });
    expect(res.status()).toBe(422);
    const body = await res.json();
    expect(Object.keys(body.fieldErrors)).toEqual(expect.arrayContaining(["phone", "preferredDate", "consent"]));
  });

  test("rejects a doctor from a different department", async ({ request }) => {
    const res = await post(request, { ...valid(), department: "cardiology", doctor: "dr-manoj" });
    expect(res.status()).toBe(422);
  });

  test("rejects cross-origin requests", async ({ request }) => {
    const res = await post(request, valid(), { Origin: "https://evil.example" });
    expect(res.status()).toBe(403);
  });

  test("rejects non-JSON bodies and oversized payloads", async ({ request }) => {
    const baseURL = test.info().project.use.baseURL!;
    const form = await request.post("/api/appointments", {
      form: { name: "x" },
      headers: { Origin: new URL(baseURL).origin, "X-Forwarded-For": ip() },
    });
    expect(form.status()).toBe(415);
    const big = await post(request, { ...valid(), message: "a".repeat(20_000) });
    expect(big.status()).toBe(413);
  });

  test("silently drops honeypot and too-fast submissions", async ({ request }) => {
    const sinkDir = path.resolve(".smtp-sink");
    const count = () => fs.readdirSync(sinkDir).length;
    const before = count();
    const honeypot = await post(request, { ...valid(), website: "https://spam.example" });
    expect(honeypot.status()).toBe(200);
    const fast = await post(request, { ...valid(), elapsedMs: 300 });
    expect(fast.status()).toBe(200);
    expect(count()).toBe(before);
  });

  test("rate limits repeated submissions from one client", async ({ request }) => {
    const client = ip();
    const statuses: number[] = [];
    for (let i = 0; i < 6; i++) statuses.push((await post(request, { ...valid(), website: "bot" }, { "X-Forwarded-For": client })).status());
    expect(statuses.slice(0, 5).every((s) => s === 200)).toBe(true);
    expect(statuses[5]).toBe(429);
  });

  test("GET is not allowed", async ({ request }) => {
    expect((await request.get("/api/appointments")).status()).toBe(405);
  });
});
