import { expect, test } from "@playwright/test";

const hero = (page: import("@playwright/test").Page) => page.locator('section[aria-label="Welcome to Skyline Healthcare"]');

test.describe("cinematic intro", () => {
  test("plays once per session, then hands over to the hero", async ({ page }) => {
    await page.goto("/");
    const overlay = page.locator(".intro-overlay");
    await expect(overlay).toBeVisible();
    await expect(page.getByRole("button", { name: /skip intro/i })).toBeVisible();
    await expect(overlay).toHaveCount(0, { timeout: 8000 });
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", "play");
    await expect(page.getByRole("link", { name: /book an appointment/i }).first()).toBeVisible();

    // Same session: no intro on reload.
    await page.reload();
    await expect(page.locator(".intro-overlay")).toBeHidden();
  });

  test("Skip intro ends it immediately", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /skip intro/i }).click();
    await expect(page.locator(".intro-overlay")).toHaveCount(0, { timeout: 1500 });
    await expect(page.locator("[data-hero-item='booking']")).toHaveCSS("opacity", "1", { timeout: 3000 });
  });

  test("Escape key interrupts it", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(600);
    await page.keyboard.press("Escape");
    await expect(page.locator(".intro-overlay")).toHaveCount(0, { timeout: 1500 });
  });

  test("is not shown on internal pages", async ({ page }) => {
    await page.goto("/about");
    await expect(page.locator(".intro-overlay")).toHaveCount(0);
    await expect(page.locator("html")).not.toHaveAttribute("data-intro", "play");
  });

  test("is skipped for reduced motion, and content is visible", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator(".intro-overlay")).toBeHidden();
    await expect(page.locator("html")).not.toHaveClass(/js-motion/);
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Book an appointment" }).first()).toBeVisible();
    await context.close();
  });

  test("site works without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator(".intro-overlay")).toBeHidden();
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(page.getByRole("link", { name: /book an appointment/i }).first()).toBeVisible();
    await context.close();
  });
});

test.describe("hero", () => {
  for (const [name, width, height] of [
    ["desktop", 1440, 900],
    ["phones", 375, 812],
  ] as const) {
    test(`${name}: hero shows the doctors photo and the booking bar`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/?intro=0");
      await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("Every life deserves the best start.");
      await expect(hero(page).getByRole("img", { name: /Dr\. Asvatha V C/ })).toBeVisible();
      const booking = hero(page).getByRole("form", { name: "Book an appointment" });
      await expect(booking).toBeVisible({ timeout: 6000 });
      for (const label of ["Department", "Doctor (optional)", "Preferred date (optional)"]) {
        await expect(booking.getByLabel(label)).toBeVisible();
      }
      await expect(hero(page).getByRole("link", { name: /call 90805 20121/i })).toHaveAttribute("href", "tel:+919080520121");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    });
  }

  test("booking bar continues to the full form with the choices filled in", async ({ page }) => {
    await page.goto("/?intro=0");
    const booking = hero(page).getByRole("form", { name: "Book an appointment" });
    await booking.getByLabel("Department").selectOption("paediatrics-neonatology");
    // The doctor list narrows to the chosen department.
    await expect(booking.getByLabel("Doctor (optional)").locator("option")).toHaveCount(2);
    await booking.getByLabel("Doctor (optional)").selectOption("dr-asvatha-v-c");
    await booking.getByRole("button", { name: "Continue to book" }).click();
    await expect(page).toHaveURL(/\/appointment\?department=paediatrics-neonatology&doctor=dr-asvatha-v-c/);
    await expect(page.getByLabel("Department *")).toHaveValue("paediatrics-neonatology");
    await expect(page.getByLabel("Preferred doctor")).toHaveValue("dr-asvatha-v-c");
  });

  test("extracted frames and video assets are served", async ({ request }) => {
    for (const path of [
      "/videos/skyline-facility-tour.mp4",
      "/images/hero-frames/poster.jpg",
      "/images/site/hero-doctors.webp",
      "/images/hero-frames/skyline-wordmark.webp",
      "/images/hero-frames/nicu.webp",
      "/images/hero-frames/exterior-sm.webp",
      "/images/hero-frames/nicu-sm.webp",
    ]) {
      const res = await request.head(path);
      expect(res.status(), path).toBe(200);
    }
  });
});

test.describe("facility film section", () => {
  test("plays muted when scrolled into view, with sound and pause controls", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/?intro=0");
    const film = page.locator('section[aria-labelledby="film-heading"]');
    await expect(film.getByRole("heading", { level: 2 })).toHaveAccessibleName(/Step inside a hospital/);
    const video = film.locator("video");
    await video.evaluate((v) => v.scrollIntoView({ block: "center" }));
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => !v.paused && v.muted), { timeout: 15000 }).toBe(true);
    await film.getByRole("button", { name: "Sound on" }).click();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.muted)).toBe(false);
    await film.getByRole("button", { name: "Pause" }).click();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
  });

  test("does not autoplay under reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");
    const film = page.locator('section[aria-labelledby="film-heading"]');
    await film.locator("video").scrollIntoViewIfNeeded();
    await page.waitForTimeout(1500);
    expect(await film.locator("video").evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    await expect(film.getByRole("button", { name: "Play film" })).toBeVisible();
    await context.close();
  });
});

test.describe("doctors carousel", () => {
  test("loops continuously, lists every doctor once for assistive tech, and can be paused", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/?intro=0");
    const section = page.locator('section[aria-labelledby="specialists-heading"]');
    const track = section.locator("#doctor-track");
    // A second copy makes the loop seamless; it is hidden and out of the tab order.
    await expect(track.locator("> li")).toHaveCount(18);
    await expect(track.locator("> li:not([aria-hidden])")).toHaveCount(9);
    await expect(track.locator("> li[inert]")).toHaveCount(9);
    await section.scrollIntoViewIfNeeded();
    const offset = () => track.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41);
    const first = await offset();
    await expect.poll(offset, { timeout: 5000 }).toBeLessThan(first - 20);
    // Pausing stops the drift.
    await page.mouse.move(10, 10);
    await section.getByRole("button", { name: "Pause doctor carousel" }).click();
    await page.mouse.move(10, 10);
    await page.waitForTimeout(900);
    const settled = await offset();
    await page.waitForTimeout(800);
    expect(Math.abs((await offset()) - settled)).toBeLessThan(2);
    await expect(section.getByRole("button", { name: "Play doctor carousel" })).toHaveAttribute("aria-pressed", "true");
  });

  test("is a still, swipeable row under reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/");
    const section = page.locator('section[aria-labelledby="specialists-heading"]');
    await expect(section.locator("#doctor-track > li")).toHaveCount(9);
    await expect(section.getByRole("button", { name: /doctor carousel/ })).toHaveCount(0);
    await context.close();
  });
});

test.describe("navigation", () => {
  test("desktop departments menu opens and links work", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about");
    const trigger = page.getByRole("button", { name: "Departments" });
    await trigger.click();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await page.locator("#departments-menu").getByRole("link", { name: /^Cardiology/ }).click();
    await expect(page).toHaveURL(/\/departments\/cardiology$/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Cardiology");
  });

  test("every main navigation link resolves", async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/about");
    const hrefs = await page.locator('nav[aria-label="Main"] a').evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    for (const href of hrefs) {
      const res = await page.request.get(href!);
      expect(res.status(), href!).toBe(200);
    }
  });

  test("mobile menu opens, closes with Escape and navigates", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/about");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await toggle.click();
    const menu = page.locator("#mobile-menu");
    await expect(menu).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(menu).toHaveCount(0);
    await page.getByRole("button", { name: "Open menu" }).click();
    await menu.getByRole("link", { name: "Doctors" }).click();
    await expect(page).toHaveURL(/\/doctors$/);
    await expect(page.locator("#mobile-menu")).toHaveCount(0);
  });

  test("all internal links on the home page resolve", async ({ page }) => {
    await page.goto("/?intro=0");
    const hrefs = await page.locator('a[href^="/"]').evaluateAll((as) => [...new Set(as.map((a) => a.getAttribute("href")!))]);
    for (const href of hrefs) {
      const res = await page.request.get(href);
      expect(res.status(), href).toBe(200);
    }
  });
});

test.describe("doctors directory", () => {
  test("filters by department and search", async ({ page }) => {
    await page.goto("/doctors");
    await expect(page.locator("main ul li a[href^='/doctors/']")).toHaveCount(9);
    await page.getByRole("button", { name: "Anesthesiology" }).click();
    await expect(page.locator("main ul li a[href^='/doctors/']")).toHaveCount(4);
    await page.getByRole("button", { name: "All doctors" }).click();
    await page.getByLabel("Search doctors").fill("endoscopy");
    await expect(page.locator("main ul li a[href^='/doctors/']")).toHaveCount(1);
    await expect(page.getByText("Dr. Vijay Balaji M").first()).toBeVisible();
    await page.getByLabel("Search doctors").fill("zzzz");
    await expect(page.getByText("No doctors match your search.")).toBeVisible();
  });

  test("doctor CTA pre-selects the doctor in the appointment form", async ({ page }) => {
    await page.goto("/doctors/dr-manoj");
    await page.getByRole("link", { name: /book with dr. manoj/i }).click();
    await expect(page).toHaveURL(/doctor=dr-manoj/);
    await expect(page.getByLabel("Department *")).toHaveValue("orthopaedics-trauma");
    await expect(page.getByLabel("Preferred doctor")).toHaveValue("dr-manoj");
  });
});

test.describe("mother and child journey", () => {
  test("shows all four stages, their services and specialists, and lights the stops on scroll", async ({ page }) => {
    await page.goto("/?intro=0");
    const section = page.locator('section[aria-labelledby="mother-child-heading"]');
    await expect(section.getByRole("heading", { level: 3 })).toHaveText(["Pregnancy", "Labour & delivery", "Postnatal care", "Newborn care"]);
    for (const item of ["Preconception Counseling", "Caesarean Section (C-Section)", "Postpartum Health Check-ups", "Routine Newborn Examination"]) {
      await expect(section.getByText(item, { exact: true })).toBeAttached();
    }
    await expect(section.getByRole("link", { name: /Dr\. Niveditha Amilthan/ })).toBeAttached();
    await expect(section.getByRole("link", { name: /Dr\. Asvatha V C/ })).toBeAttached();
    await section.evaluate((el) => el.scrollIntoView({ block: "end" }));
    await expect(section.locator("[data-stop].is-lit")).toHaveCount(4);
  });
});

test.describe("testimonials", () => {
  test("all three are readable, each with its highlighted line", async ({ page }) => {
    await page.goto("/?intro=0");
    const section = page.locator('section[aria-labelledby="testimonials-heading"]');
    await expect(section.locator("blockquote")).toHaveCount(3);
    await expect(section.locator("blockquote mark")).toHaveCount(3);
    await expect(section.getByText("Priya R.")).toBeAttached();
  });
});

test("scrolling straight after load does not crash the home page", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/?intro=0");
  await page.locator('section[aria-labelledby="testimonials-heading"]').evaluate((e) => e.scrollIntoView());
  for (let i = 0; i < 3; i++) await page.mouse.wheel(0, 200);
  await page.waitForTimeout(1500);
  await expect(page.locator('section[aria-labelledby="testimonials-heading"]')).toBeAttached();
  expect(errors).toEqual([]);
});

test("round-the-clock section shows Kolathur time and both call numbers", async ({ page }) => {
  await page.goto("/?intro=0");
  const section = page.locator('section[aria-labelledby="care-heading"]');
  await expect(section.getByText("Open now")).toBeAttached();
  await expect(section.getByText(/^\d{1,2}:\d{2}\s?(am|pm)$/i)).toBeAttached();
  await expect(section.locator('a[href="tel:+919080520121"]')).toHaveCount(1);
  await expect(section.locator('a[href^="tel:"]')).toHaveCount(2);
});

test.describe("awards", () => {
  test("shows the award details and loads the film only when asked", async ({ page }) => {
    await page.goto("/");
    const section = page.locator('section[aria-labelledby="awards-heading"]');
    await expect(section.getByRole("heading", { level: 2 })).toHaveText(/Best Women & Child Hospital/);
    await expect(section.getByText("Healthcare Excellence Award", { exact: true })).toBeAttached();
    await expect(section.getByText("News 7 Tamil", { exact: true })).toBeAttached();
    await expect(section.locator("video")).toHaveCount(0);
    await section.scrollIntoViewIfNeeded();
    await section.getByRole("button", { name: "Play the award film" }).click();
    await expect(section.locator('video[src="/videos/award-film.mp4"]')).toHaveCount(1);
  });

  test("award and gallery media are served", async ({ request }) => {
    for (const path of ["/videos/award-film.mp4", "/images/awards/award-stage.webp", "/images/gallery/team.webp"]) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
  });
});
