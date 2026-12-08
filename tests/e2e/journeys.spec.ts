import { test, expect } from "@playwright/test";
test("complete storefront journey with variants, saved cart and coupon", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Shop now", exact: true }).click();
  await page
    .getByRole("heading", { name: "Pixel Essential Tee" })
    .getByRole("link")
    .click();
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("Choose a size");
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("button", { name: "Wishlist", exact: true }).click();
  await page.getByRole("button", { name: "Add to cart", exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.getByRole("link", { name: "View full cart" }).click();
  await page.reload();
  await expect(page.getByText("Black / M")).toBeVisible();
  await page.getByPlaceholder("Enter code").fill("BAD");
  await page.getByRole("button", { name: "Apply", exact: true }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await page.getByPlaceholder("Enter code").fill("PIXEL10");
  await page.getByRole("button", { name: "Apply", exact: true }).click();
  await page.getByRole("link", { name: "Proceed to checkout" }).click();
  await expect(page.getByText("$22.98")).toBeVisible();
  await page.getByRole("button", { name: "Complete Demo Order" }).click();
  await expect(
    page.getByRole("heading", { name: "Demo order confirmed" }),
  ).toBeVisible();
  await page.reload();
  expect(
    await page.evaluate(
      () => JSON.parse(localStorage.getItem("pm-store")!).orders.length,
    ),
  ).toBe(1);
  await page.goto("/#/wishlist");
  await expect(
    page.getByRole("heading", { name: "Pixel Essential Tee" }),
  ).toBeVisible();
  await page.goto("/#/cart");
  await expect(
    page.getByRole("heading", { name: "Your cart is empty" }),
  ).toBeVisible();
  await page.goto("/#/wishlist");
  await page.getByRole("button", {name: "Move to cart: Pixel Essential Tee"}).click();
  await page.getByRole("button", {name: "L", exact: true}).click();
  await page.getByRole("button", {name: "Add to cart", exact: true}).click();
  await expect(page.getByRole("dialog")).toContainText("Black / L");
  await page.goto("/#/wishlist");
  await expect(page.getByRole("heading", {name: "Save your favourites"})).toBeVisible();
});
test("catalogue, bundles and mobile navigation", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Toggle navigation" }).click();
  await page
    .getByRole("navigation", { name: "Primary" })
    .getByRole("link", { name: "Shop", exact: true })
    .click();
  await page.getByPlaceholder("Search the catalogue").fill("xxxx");
  await expect(
    page.getByRole("heading", { name: "No matching products" }),
  ).toBeVisible();
  await page.goto("/#/bundles");
  const kit = page.locator(".bundle-card").first();
  await kit.getByRole("button", { name: "Add bundle to cart" }).click();
  await expect(kit.getByRole("alert")).toBeVisible();
  await kit.getByRole("button", { name: "S", exact: true }).click();
  await kit.getByRole("button", { name: "Add bundle to cart" }).click();
  await expect(page.getByRole("dialog")).toContainText("$8.98");
});
test("store and BI routes load without missing assets or runtime errors", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (entry) => {
    if (entry.type() === "error") errors.push(entry.text());
  });
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(r.url());
  });
  for (const route of [
    "",
    "shop",
    "collections",
    "bundles",
    "about",
    "privacy",
    "wishlist",
    "cart",
    ...[
      "tee",
      "hoodie",
      "bottle",
      "mug",
      "cap",
      "backpack",
      "tote",
      "notebook",
    ].map((id) => "product/" + id),
    ...[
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
    ].map((s) => "analytics/" + s),
  ]) {
    await page.goto("/#/" + route);
    await expect(page.locator("h1").first()).toBeVisible();
    expect(
      await page
        .locator("img")
        .evaluateAll(
          (imgs) =>
            imgs.filter((i: any) => i.complete && !i.naturalWidth).length,
        ),
    ).toBe(0);
  }
  expect(errors).toEqual([]);
});
for (const width of [360, 390, 768, 1024, 1440, 1920])
  test("responsive widths " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const route of [
      "",
      "shop",
      "product/tee",
      "bundles",
      "analytics/overview",
      "analytics/pricing",
    ]) {
      await page.goto("/#/" + route);
      await expect(page.locator("h1").first()).toBeVisible();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
        route,
      ).toBeLessThanOrEqual(width);
      if (!route && (width === 390 || width === 1440))
        await page.screenshot({ path: ".qa/home-" + width + ".png" });
    }
  });
test("funnel device filter updates the comparison", async ({ page }) => {
  await page.goto("/#/analytics/funnel");
  await page.getByLabel("Devices").selectOption("Mobile");
  await expect(
    page.getByRole("cell", { name: "Mobile", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("cell", { name: "Tablet", exact: true }),
  ).toHaveCount(0);
});

test("lifestyle discovery and the KPI rationale work on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("link", { name: /Everyday For wherever/ }).click();
  await expect(page.getByRole("heading", { name: "Everyday essentials", exact: true })).toBeVisible();
  await expect(page.locator(".product-card")).toHaveCount(5);
  await page.goto("/#/product/backpack");
  const add = page.getByRole("button", { name: "Add to cart", exact: true });
  await expect(add).toBeInViewport();
  await page.getByRole("link", { name: "Explore this bundle" }).click();
  await expect(page.locator(".bundle-card").first().getByRole("heading", { name: "Work Essentials" })).toBeVisible();
  await page.goto("/#/analytics/design-rationale");
  await expect(page.getByRole("heading", { name: "KPI Design Rationale" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Guest demo checkout" })).toBeVisible();
  await expect(page.getByText(/75% checkout completion and 7.8%/)).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});
