import { chromium } from "@playwright/test";
import { existsSync, mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const edge = "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe";
const executablePath =
  process.env.PLAYWRIGHT_EXECUTABLE_PATH ||
  (existsSync(edge) ? edge : undefined);
const browser = await chromium.launch({ executablePath, headless: true });
const base = process.env.PIXELMERCH_TEST_URL || "http://127.0.0.1:5173/";
const pages = [
  "overview",
  "funnel",
  "sales",
  "social",
  "campaigns",
  "products",
  "pricing",
  "market",
  "projections",
  "monitor",
  "recommendations",
  "actual",
  "methodology",
  "historical-actual",
  "kpi-strategy",
  "comparison",
  "impact-simulator",
  "instagram",
];
const errors = [];
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 1000 },
  });
  page.on("pageerror", (error) => errors.push(String(error)));
  for (const width of [360, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const slug of pages) {
      await page.goto(base + "#/analytics/" + slug);
      await page.locator(".bi-heading h1").waitFor();
      await page.locator(".bi-content").waitFor();
      assert.ok(await page.locator(".bi-content").innerText());
      const dimensions = await page.evaluate(() => [
        document.documentElement.scrollWidth,
        innerWidth,
      ]);
      assert.ok(
        dimensions[0] <= dimensions[1] + 1,
        slug + " overflows at " + width + " (" + dimensions + ")",
      );
    }
  }
  await page.goto(base + "#/analytics/sales");
  const cards = page.locator(".bi-cards").first();
  const before = await cards.innerText();
  await page.getByLabel("Categories", { exact: true }).selectOption("Bags");
  assert.notEqual(await cards.innerText(), before);
  await page.getByRole("button", { name: "Reset filters" }).click();
  assert.equal(await cards.innerText(), before);
  await page.goto(base + "#/analytics/pricing");
  await page.getByLabel("Selling price ($)", { exact: true }).fill("28");
  await page.getByRole("button", { name: "Save comparison" }).click();
  assert.ok((await page.locator(".bi-content").innerText()).includes("$28.00"));
  await page.goto(base + "#/analytics/projections");
  await page.getByLabel("Months", { exact: true }).selectOption("3");
  assert.equal(
    await page.locator("table").first().locator("tbody tr").count(),
    3,
  );
  await page.goto(base + "#/analytics/actual");
  await page
    .getByLabel("Choose CSV")
    .setInputFiles({
      name: "traffic.csv",
      mimeType: "text/csv",
      buffer: Buffer.from(
        "channel,sessions,engaged_sessions,total_users\nOrganic Social,10,8,7",
      ),
    });
  await page.getByRole("button", { name: "Import 1 rows" }).click();
  assert.ok(
    (await page.locator(".bi-content [role=status]").innerText()).includes("Saved 1"),
  );
  await page.reload();
  assert.ok((await page.locator(".bi-content").innerText()).includes("80%"));
  await page.goto(base + "#/analytics/overview");
  await page.setViewportSize({ width: 390, height: 844 });
  await page
    .getByRole("button", { name: "Toggle analytics navigation" })
    .click();
  await page
    .getByRole("link", { name: "Customer funnel", exact: true })
    .click();
  await page.waitForURL("**/#/analytics/funnel");
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(base + "#/analytics/overview");
  await page.locator(".bi-cards").first().waitFor();
  mkdirSync("node_modules/.cache/bi-qa", { recursive: true });
  await page.screenshot({ path: "node_modules/.cache/bi-qa/overview.png" });
  assert.deepEqual(errors, []);
  console.log(
    `Passed ${pages.length * 6} dashboard route/width checks, filters/reset, pricing save, projection horizon, mapped import persistence and mobile navigation. No uncaught page errors.`,
  );
} finally {
  await browser.close();
}
