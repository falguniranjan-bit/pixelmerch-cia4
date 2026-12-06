import { ga, ratio } from "./model.js";

export const scenarios = {
  Pessimistic: {
    starts: 90809,
    discovery: 25,
    cart: 25,
    checkout: 45,
    finish: 50,
    aov: 25,
    margin: 40,
    growth: -5,
    sessions: 131106,
    engagement: 40,
    organic: 24,
    social: 0.5,
    unassigned: 6,
  },
  "Base case": {
    starts: 90809,
    discovery: 35,
    cart: 35,
    checkout: 55,
    finish: 65,
    aov: 35,
    margin: 50,
    growth: 5,
    sessions: 131106,
    engagement: 50,
    organic: 27,
    social: 1,
    unassigned: 4,
  },
  Optimistic: {
    starts: 90809,
    discovery: 40,
    cart: 40,
    checkout: 65,
    finish: 75,
    aov: 45,
    margin: 55,
    growth: 10,
    sessions: 131106,
    engagement: 58,
    organic: 30,
    social: 2,
    unassigned: 3,
  },
};

export function projectImpact(a) {
  const trafficFactor = 1 + a.growth / 100;
  const starts = a.starts * trafficFactor;
  const views = (starts * a.discovery) / 100;
  const carts = (views * a.cart) / 100;
  const checkouts = (carts * a.checkout) / 100;
  const orders = (checkouts * a.finish) / 100;
  const sessions = a.sessions * trafficFactor;
  const revenue = orders * a.aov;
  const shares = a.organic + a.social + a.unassigned;
  const validMix = shares <= 100;
  return {
    starts,
    views,
    carts,
    checkouts,
    orders,
    sessions,
    revenue,
    engaged: (sessions * a.engagement) / 100,
    completion: ratio(orders, starts),
    gross: (revenue * a.margin) / 100,
    cost: revenue * (1 - a.margin / 100),
    organic: validMix ? (sessions * a.organic) / 100 : null,
    social: validMix ? (sessions * a.social) / 100 : null,
    unassigned: validMix ? (sessions * a.unassigned) / 100 : null,
    other: validMix ? (sessions * (100 - shares)) / 100 : null,
  };
}

export function difference(actual, projected, rate = false) {
  if (actual == null || projected == null) return [null, null, null];
  const delta = projected - actual;
  return [
    rate ? null : delta,
    rate ? delta : null,
    actual === 0 ? null : (100 * delta) / actual,
  ];
}

export function impactRows(a) {
  const p = projectImpact(a);
  const [, [, views], [, carts], [, checkouts], [, orders]] = ga.funnel;
  const starts = ga.funnel[0][1];
  return [
    [
      "Acquisition sessions",
      "count",
      ga.sessions,
      p.sessions,
      "Separate acquisition denominator. Growth is applied once.",
    ],
    [
      "Engaged sessions",
      "count",
      ga.engaged,
      p.engaged,
      "Modeled from acquisition sessions and engagement assumption.",
    ],
    [
      "Engagement rate",
      "rate",
      ga.engagement,
      ratio(p.engaged, p.sessions),
      "Engaged sessions divided by acquisition sessions. Historical rate is the reported value.",
    ],
    [
      "Organic Search sessions",
      "count",
      ga.channels[1][1],
      p.organic,
      "Scenario channel mix assumption.",
    ],
    [
      "Organic Social sessions",
      "count",
      ga.channels[2][1],
      p.social,
      "Scenario share for tagged organic social acquisition.",
    ],
    [
      "Unassigned sessions",
      "count",
      ga.channels[3][1],
      p.unassigned,
      "Scenario assumption for attribution coverage.",
    ],
    [
      "Unassigned share",
      "rate",
      ratio(ga.channels[3][1], ga.sessions),
      ratio(p.unassigned, p.sessions),
      "Lower share is the intended outcome.",
    ],
    [
      "Configured funnel starts",
      "count",
      starts,
      p.starts,
      "Distinct funnel definition. Acquisition sessions are shown separately.",
    ],
    [
      "Product viewers",
      "count",
      views,
      p.views,
      "Expected users reaching product discovery.",
    ],
    [
      "Product discovery",
      "rate",
      ratio(views, starts),
      ratio(p.views, p.starts),
      "Viewers divided by funnel starts. Tests discoverability.",
    ],
    [
      "Add-to-cart users",
      "count",
      carts,
      p.carts,
      "Expected users reaching the cart.",
    ],
    [
      "Product-to-cart progression",
      "rate",
      ratio(carts, views),
      ratio(p.carts, p.views),
      "Cart users divided by product viewers. Tests product detail and offers.",
    ],
    [
      "Checkout starts",
      "count",
      checkouts,
      p.checkouts,
      "Expected users who begin checkout.",
    ],
    [
      "Cart-to-checkout progression",
      "rate",
      ratio(checkouts, carts),
      ratio(p.checkouts, p.carts),
      "Checkout starts divided by cart users. Tests cart clarity.",
    ],
    [
      "Completion stage volume",
      "count",
      orders,
      p.orders,
      "Historical purchase-stage users and hypothetical demo completion users are proxies with different commercial meanings.",
    ],
    [
      "Checkout completion",
      "rate",
      ratio(orders, checkouts),
      ratio(p.orders, p.checkouts),
      "Completions divided by checkout starts. Historical purchases and demo completions differ.",
    ],
    [
      "Configured funnel completion",
      "rate",
      ratio(orders, starts),
      p.completion,
      "Completions divided by funnel starts. This is not session conversion.",
    ],
    [
      "Scenario-reconciled merchandise sales",
      "money",
      null,
      p.revenue,
      "Projected demo completions × AOV. A historical sales amount with matching scope is unavailable.",
    ],
    [
      "Scenario average order value",
      "money",
      null,
      a.aov,
      "Assumed basket value. Historical order count for calculating AOV is unavailable.",
    ],
    [
      "Scenario gross margin",
      "rate",
      null,
      a.margin,
      "Assumed gross margin. Historical cost of goods is unavailable.",
    ],
  ].map(([name, unit, actual, projected, meaning]) => [
    name,
    unit,
    actual,
    projected,
    ...difference(actual, projected, unit === "rate"),
    meaning,
  ]);
}
