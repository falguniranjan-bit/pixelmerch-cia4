import test from "node:test";
import assert from "node:assert/strict";
import {
  ga,
  historical,
  generate,
  metrics,
  group,
  compareCampaigns,
  sum,
  ratio,
  funnelRows,
  completion,
  targets,
  pricing,
  project,
  assumptions,
  utm,
  validateImport,
  autoMap,
} from "../src/bi/model.js";
test("historical funnel, device reconciliation and proposed target", () => {
  assert.equal(ratio(1902, 90809).toFixed(2), "2.09");
  assert.equal(funnelRows()[1].drop.toFixed(2), "76.14");
  assert.equal(ga.devices.reduce((n, r) => n + r[1], 0) - 90809, 250);
  assert.equal(completion(targets), 7.8);
});
test("reconstruction is deterministic with internally consistent lines and click totals", () => {
  const { sales, social } = generate();
  assert.deepEqual(generate().sales.slice(0, 5), sales.slice(0, 5));
  assert.equal(sales.length, 2881);
  assert.equal(social.length, 2880);
  assert.equal(sum(social, "clicks"), historical.clicks);
  assert.ok(
    social.every(
      (r) =>
        r.engagement === r.likes + r.comments + r.shares + r.saves &&
        r.impressions >= r.reach,
    ),
  );
  assert.ok(
    sales.every(
      (r) => Math.abs(r.net - (r.quantity * r.price - r.discount)) < 0.00001,
    ),
  );
  assert.equal(new Set(sales.map((r) => r.lineId)).size, sales.length);
  assert.equal(new Set(social.map((r) => r.date)).size, 28);
});
test("independent campaign grouping preserves both totals and counts orders once", () => {
  const { sales, social } = generate(),
    campaigns = compareCampaigns(sales, social);
  assert.equal(sum(campaigns, "clicks"), historical.clicks);
  assert.equal(
    sum(campaigns, "sales").toFixed(2),
    metrics(sales).sales.toFixed(2),
  );
  assert.equal(
    metrics(sales).orders,
    group(metrics(sales).delivered, "orderId").length,
  );
});
test("pricing uses net price, variable fees, expenses and positive contribution break-even", () => {
  const a = {
    price: 20,
    cost: 8,
    discount: 10,
    units: 10,
    shipping: 1,
    fee: 5,
    other: 0.1,
    marketing: 20,
    fixed: 20,
  };
  const m = pricing(a);
  assert.equal(m.effective, 18);
  assert.equal(m.unit, 8);
  assert.equal(m.result, 40);
  assert.equal(m.breakEven, 5);
  assert.equal(pricing({ ...a, cost: 100 }).breakEven, null);
});
test("scenario growth compounds, fractional orders and cumulative revenue reconcile", () => {
  const rows = project(assumptions["Base case"], 12);
  assert.equal(rows.length, 12);
  assert.equal(rows[1].sessions, 5250);
  assert.ok(Math.abs(rows[0].orders - 5000 * 0.35 * 0.35 * 0.55 * 0.65) < 1e-8);
  assert.equal(rows.at(-1).cumulative, sum(rows, "revenue"));
});
test("UTM builder preserves hash and existing query fields and rejects unsafe protocols", () => {
  const u = new URL(
    utm(
      "https://example.org/repo/?a=1#/shop",
      "instagram",
      "social",
      "pixel_launch",
      "A B",
    ),
  );
  assert.equal(u.hash, "#/shop");
  assert.equal(u.searchParams.get("utm_content"), "A B");
  assert.equal(u.searchParams.get("a"), "1");
  assert.throws(() => utm("file:///test", "s", "m", "c", ""));
});
test("CSV mapping supports GA4 headers and rejects missing, negative and inconsistent measurements", () => {
  const map = autoMap(
    ["channel", "sessions", "engaged_sessions"],
    ["Session default channel group", "Sessions", "Engaged sessions"],
  );
  const data = [
    {
      "Session default channel group": "Direct",
      Sessions: "10",
      "Engaged sessions": "5",
    },
  ];
  assert.equal(validateImport(data, "traffic", map)[0].engaged_sessions, 5);
  for (const invalid of ["-1", "11", "", "abc"])
    assert.throws(() =>
      validateImport(
        [{ ...data[0], "Engaged sessions": invalid }],
        "traffic",
        map,
      ),
    );
  assert.throws(() => validateImport([], "traffic", map));
});
