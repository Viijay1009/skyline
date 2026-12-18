import { expect, test } from "@playwright/test";
import { departments } from "../../lib/data/departments";
import { doctors } from "../../lib/data/doctors";
import { blogPosts } from "../../lib/data/blogs";

const routes = [
  "/",
  "/about",
  "/doctors",
  ...doctors.map((d) => `/doctors/${d.slug}`),
  "/departments",
  ...departments.map((d) => `/departments/${d.slug}`),
  "/facilities",
  "/blogs",
  ...blogPosts.map((p) => `/blogs/${p.slug}`),
  "/contact",
  "/appointment",
  "/privacy-policy",
  "/terms-and-conditions",
];

const viewports = [375, 768, 1024, 1440, 1920];

test.describe("every route", () => {
  for (const route of routes) {
    test(`${route} renders without errors at all breakpoints`, async ({ page }) => {
      test.setTimeout(150_000);
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => {
        if (m.type() === "error") errors.push(m.text());
      });
      for (const width of viewports) {
        await page.setViewportSize({ width, height: 900 });
        const response = await page.goto(`${route}${route === "/" ? "?intro=0" : ""}`, { waitUntil: "load" });
        expect(response?.status(), `${route} status`).toBe(200);
        await expect(page.locator("h1")).toHaveCount(1);
        await expect(page.locator("main#main")).toBeVisible();
        // No horizontal page scroll.
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `${route} horizontal overflow at ${width}px`).toBeLessThanOrEqual(1);
      }
      // Hydration mismatches and runtime errors surface as console errors.
      expect(errors, errors.join("\n")).toEqual([]);
    });
  }

  test("unknown routes return the custom 404", async ({ page }) => {
    const response = await page.goto("/this-page-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("find");
  });

  test("unknown doctor and department slugs return 404", async ({ request }) => {
    expect((await request.get("/doctors/not-a-doctor")).status()).toBe(404);
    expect((await request.get("/departments/not-a-department")).status()).toBe(404);
  });
});

test.describe("SEO", () => {
  test("pages have unique titles, canonicals and structured data", async ({ page }) => {
    const titles = new Set<string>();
    for (const route of routes) {
      await page.goto(route === "/" ? "/?intro=0" : route);
      const title = await page.title();
      expect(titles.has(title), `duplicate title ${title}`).toBe(false);
      titles.add(title);
      const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
      if (route === "/") expect(new URL(canonical!).pathname).toBe("/");
      else expect(canonical).toMatch(new RegExp(`${route}$`));
      const ld = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(ld.some((t) => t.includes('"Hospital"'))).toBe(true);
      for (const block of ld) JSON.parse(block);
    }
  });

  test("doctor pages expose Physician schema", async ({ page }) => {
    await page.goto(`/doctors/${doctors[0].slug}`);
    const ld = (await page.locator('script[type="application/ld+json"]').allTextContents()).join("");
    expect(ld).toContain('"Physician"');
    expect(ld).toContain('"BreadcrumbList"');
  });

  test("sitemap and robots are served", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const route of routes) expect(sitemap).toContain(route === "/" ? "<loc>" : `${route}</loc>`);
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain("Sitemap:");
    expect(robots).toContain("Disallow: /api/");
  });

  test("legacy WordPress URLs redirect permanently", async ({ request }) => {
    const cases: [string, string][] = [
      ["/about-us/", "/about"],
      ["/contact-us/", "/contact"],
      ["/services/", "/departments"],
      ["/services/cardiology/", "/departments/cardiology"],
      ["/paediatrics-neonatology/", "/departments/paediatrics-neonatology"],
      ["/doctor/dr-asvatha-v-c/", "/doctors/dr-asvatha-v-c"],
      ["/5-simple-tips-to-keep-your-heart-healthy/", "/blogs/5-simple-tips-to-keep-your-heart-healthy"],
    ];
    for (const [from, to] of cases) {
      const res = await request.get(from);
      expect(res.status(), from).toBe(200);
      expect(new URL(res.url()).pathname, from).toBe(to);
    }
  });

  test("security headers are present", async ({ request }) => {
    const res = await request.get("/about");
    const h = res.headers();
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["x-powered-by"]).toBeUndefined();
  });
});
