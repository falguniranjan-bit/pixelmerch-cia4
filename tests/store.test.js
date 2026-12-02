import test from "node:test";
import assert from "node:assert/strict";
import {
  products,
  product,
  bundles,
  individualTotal,
  money,
  filterProducts,
} from "../src/catalog.js";
import {
  initial,
  makeLine,
  addLine,
  changeQuantity,
  toggleWish,
  totals,
  checkout,
} from "../src/commerce.js";
import { attribution, eventItem } from "../src/tracking.js";
const variant = { bottle: { color: "Teal" } },
  bottle = makeLine("bottle", variant);
test("catalogue prices and cents format", () => {
  assert.equal(products.length, 8);
  assert.equal(product("tee").price, 1999);
  assert.equal(money(999), "$9.99");
});
test("search, collection, price and sorting compose", () => {
  assert.equal(
    filterProducts({ query: "  hydro ", category: "Drinkware" })[0].id,
    "bottle",
  );
  assert.deepEqual(
    filterProducts({ category: "Bags", max: 1000 }).map((p) => p.id),
    ["tote"],
  );
  assert.equal(
    filterProducts({ sort: "Price: low to high" })[0].id,
    "notebook",
  );
  assert.deepEqual(filterProducts({ query: "absent" }), []);
});
test("cart merges identical variants and splits colours", () => {
  const lines = addLine(
    addLine([bottle], bottle),
    makeLine("bottle", { bottle: { color: "White" } }),
  );
  assert.deepEqual(
    lines.map((l) => l.quantity),
    [2, 1],
  );
  assert.equal(changeQuantity(lines, bottle.key, 0).length, 1);
});
test("required apparel and bundle sizes", () => {
  assert.throws(() => makeLine("tee", { tee: { color: "White" } }), /size/);
  assert.throws(() => makeLine("campus", { tee: { color: "White" } }), /size/);
  assert.throws(() => makeLine("bottle", variant, 0), /quantity/);
});
test("wishlist add and remove", () =>
  assert.deepEqual(toggleWish(toggleWish([], "cap"), "cap"), []));
test("bundle savings and coupon exclusions", () => {
  const b = bundles[0],
    kit = makeLine(b.id, {
      tee: { size: "M", color: "Black" },
      bottle: { color: "Teal" },
      notebook: { color: "Indigo" },
    });
  assert.equal(individualTotal(b) - b.price, 898);
  for (const [code, d] of [
    ["PIXEL10", 170],
    ["CAMPUS15", 255],
    ["WORK10", 170],
    ["INVALID", 0],
  ])
    assert.equal(totals([kit, bottle], code).discount, d);
  assert.equal(totals([kit, bottle], "CAMPUS15").shipping, 0);
});
test("shipping threshold follows discounts", () => {
  const three = makeLine("bottle", variant, 3);
  assert.equal(totals([three]).shipping, 0);
  assert.equal(totals([three], "PIXEL10").shipping, 499);
  assert.equal(totals([]).total, 0);
});
test("completed demo order freezes totals and cannot repeat", () => {
  const saved = checkout(
    { ...initial, lines: [bottle], coupon: "PIXEL10" },
    "abc",
  );
  assert.equal(saved.orders[0].total, 2028);
  assert.equal(saved.lines.length, 0);
  assert.equal(checkout(saved, "def").orders.length, 1);
  assert.equal(checkout({ ...saved, lines: [bottle] }, "abc").orders.length, 1);
});
test("event payload uses SKU, decimal unit price and chosen variant", () =>
  assert.deepEqual(eventItem(product("bottle"), "Teal", 2), {
    item_id: "PM-BOTTLE-003",
    item_name: "Pixel Hydro Bottle",
    item_category: "Drinkware",
    item_variant: "Teal",
    price: 16.99,
    quantity: 2,
  }));
test("campaign tags work before and after the hash", () =>
  assert.deepEqual(
    attribution(
      "https://example.org/store/?utm_source=instagram#/shop?utm_campaign=campus_essentials",
    ),
    { utm_source: "instagram", utm_campaign: "campus_essentials" },
  ));
