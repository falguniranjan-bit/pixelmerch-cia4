export const source = {
  ga: "Historical GA4 Reference",
  past: "Historical Synthetic Reference",
  sim: "Reconstructed Synthetic Data",
  actual: "Actual CIA 4 Data",
  future: "Projected Data",
};
export const ga = {
  period: ["2026-09-24", "2026-10-21"],
  sessions: 131106,
  engaged: 57382,
  engagement: 43.77,
  revenue: 364401.86,
  keyRate: 24.88,
  keyEvents: 165411,
  funnel: [
    ["Session start", 90809],
    ["View product", 21670],
    ["Add to cart", 6704],
    ["Begin checkout", 3625],
    ["Purchase", 1902],
  ],
  devices: [
    ["Mobile", 56419, 142],
    ["Desktop", 33994, 1756],
    ["Tablet", 646, 4],
  ],
  channels: [
    ["Direct", 82432, 200147.51, null],
    ["Organic Search", 33386, 112615.4, null],
    ["Organic Social", 724, 10807.62, 76.52],
    ["Unassigned", 7064, null, 11.66],
  ],
  items: [136225, 71827, 24463, 335592.57],
  examples: [
    ["Eco Tee Black", 1861, 488],
    ["Recycled Black Hoodie", 2566, 12],
  ],
};
export const historical = {
  lines: 2881,
  posts: 2880,
  clicks: 720443,
  orders: 1726,
  sales: 101137.43,
  campaigns: [
    ["Merch Catalog", 355621, 47879.1, 1408],
    ["Fall Merch Drop", 257211, 36698.96, 1042],
    ["Dashboard Launch", 107611, 16559.37, 430],
  ],
  platforms: [
    ["Instagram", 226716],
    ["Facebook", 151043],
    ["X", 147153],
  ],
  categories: [
    ["Drinkware", 24506.63],
    ["Headwear", 23901.33],
    ["T-shirts", 23250.38],
  ],
  peak: ["2026-10-11", 49462, 7822.64],
  instagramPosts: 911,
  fallOrders: 621,
};
export const campaigns = historical.campaigns.map((x) => x[0]);
export const ratio = (a, b) =>
  Number.isFinite(a) && b > 0 ? (a / b) * 100 : null;
export const sum = (rows, k) => rows.reduce((n, r) => n + r[k], 0);
export const round = (n) => Math.round((n + Number.EPSILON) * 100) / 100;
export function funnelRows() {
  return ga.funnel.map(([stage, users], i) => {
    const progression = i ? ratio(users, ga.funnel[i - 1][1]) : null;
    return {
      stage,
      users,
      progression,
      drop: progression === null ? null : 100 - progression,
    };
  });
}
export const targets = [40, 40, 65, 75];
export const completion = (rates) => rates.reduce((v, r) => (v * r) / 100, 100);
export const metrics = (rows) => {
  const delivered = rows.filter((r) => r.status === "Delivered");
  const orders = new Set(delivered.map((r) => r.orderId)).size;
  const sales = round(sum(delivered, "net"));
  return { delivered, orders, sales, aov: orders ? sales / orders : null };
};
export function group(rows, key, value) {
  const values = new Map();
  for (const row of rows)
    values.set(
      row[key],
      (values.get(row[key]) ?? 0) + (value ? row[value] : 1),
    );
  return [...values].map(([k, v]) => [k, round(v)]).sort((a, b) => b[1] - a[1]);
}
export function compareCampaigns(sales, social) {
  let bySales = new Map(group(metrics(sales).delivered, "campaign", "net")),
    byClicks = new Map(group(social, "campaign", "clicks")),
    byPosts = new Map(group(social, "campaign"));
  return [...new Set([...bySales.keys(), ...byPosts.keys()])].map((c) => ({
    campaign: c,
    sales: bySales.get(c) || 0,
    clicks: byClicks.get(c) || 0,
    posts: byPosts.get(c) || 0,
  }));
}
export function seeded(seed = 426) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
export function generate(seed = 426) {
  const random = seeded(seed),
    int = (max) => Math.floor(random() * max),
    pick = (a) => a[int(a.length)],
    day = () =>
      new Date(Date.UTC(2026, 8, 24 + int(28))).toISOString().slice(0, 10);
  const catalog = [
    ["Campus Tee", "T-shirts", 19.99],
    ["Studio Hoodie", "Apparel", 49.99],
    ["Steel Bottle", "Drinkware", 16.99],
    ["Daily Mug", "Drinkware", 12.99],
    ["Street Cap", "Headwear", 14.99],
    ["Urban Pack", "Bags", 39.99],
    ["Focus Book", "Stationery", 8.99],
  ];
  const sales = [],
    social = [];
  for (let i = 0; sales.length < 2881; i++) {
    const base = {
      orderId: "R-" + (i + 1),
      date: day(),
      status: pick([
        "Delivered",
        "Delivered",
        "Delivered",
        "Delivered",
        "Delivered",
        "Pending",
        "Cancelled",
      ]),
      campaign: pick(campaigns),
      channel: pick(["Organic Search", "Direct", "Organic Social"]),
    };
    const lines = Math.min(2881 - sales.length, 1 + int(2));
    for (let j = 0; j < lines; j++) {
      const [product, category, price] = pick(catalog),
        quantity = 1 + int(3),
        discount = round(price * quantity * pick([0, 0, 0.1, 0.15]));
      sales.push({
        ...base,
        lineId: "L-" + (sales.length + 1),
        product,
        category,
        quantity,
        price,
        discount,
        shipping: round(4.99 / lines) + (lines === 2 && j === 1 ? -0.01 : 0),
        tax: 0,
        net: round(price * quantity - discount),
      });
    }
  }
  for (const [campaign, targetClicks, , posts] of historical.campaigns) {
    let rows = [];
    for (let i = 0; i < posts; i++) {
      const reach = 500 + int(9000),
        likes = int(reach * 0.085),
        comments = int(reach * 0.009),
        shares = int(reach * 0.012),
        saves = int(reach * 0.016);
      rows.push({
        postId: "P-" + (social.length + i + 1),
        date: day(),
        campaign,
        platform: pick(["Instagram", "Instagram", "Facebook", "X", "YouTube"]),
        content: pick(["Carousel", "Reel", "Photo", "Short video"]),
        reach,
        impressions: reach + int(reach * 0.8),
        likes,
        comments,
        shares,
        saves,
        engagement: likes + comments + shares + saves,
        weight: 1 + int(reach * 0.08),
      });
    }
    const total = sum(rows, "weight");
    let weight = 0,
      allocated = 0;
    for (const r of rows) {
      weight += r.weight;
      const cumulative = Math.round((targetClicks * weight) / total);
      r.clicks = cumulative - allocated;
      allocated = cumulative;
      delete r.weight;
    }
    social.push(...rows);
  }
  return { sales, social };
}
export function pricing(a) {
  const effective = round(a.price * (1 - a.discount / 100)),
    revenue = round(effective * a.units),
    cogs = round(a.cost * a.units),
    gross = round(revenue - cogs),
    unit = round(
      effective - a.cost - a.shipping - (effective * a.fee) / 100 - a.other,
    ),
    contribution = round(unit * a.units);
  return {
    effective,
    revenue,
    cogs,
    gross,
    grossMargin: ratio(gross, revenue),
    unit,
    contribution,
    contributionMargin: ratio(contribution, revenue),
    result: round(contribution - a.marketing - a.fixed),
    breakEven: unit > 0 ? Math.ceil((a.marketing + a.fixed) / unit) : null,
  };
}
const scenario = (
  sessions,
  growth,
  discovery,
  cart,
  checkout,
  finish,
  aov,
  margin,
) => ({
  sessions,
  growth,
  discovery,
  cart,
  checkout,
  finish,
  aov,
  margin,
  marketing: 200,
  fixed: 150,
});
export const assumptions = {
  Pessimistic: scenario(2000, 2, 25, 25, 45, 50, 25, 40),
  "Base case": scenario(5000, 5, 35, 35, 55, 65, 35, 50),
  Optimistic: scenario(10000, 8, 40, 40, 65, 75, 45, 55),
};
export function project(a, months) {
  let cumulative = 0;
  return Array.from({ length: months }, (_, i) => {
    const sessions = a.sessions * (1 + a.growth / 100) ** i,
      orders =
        (sessions * completion([a.discovery, a.cart, a.checkout, a.finish])) /
        100,
      revenue = orders * a.aov,
      gross = (revenue * a.margin) / 100,
      result = gross - a.marketing - a.fixed;
    cumulative += revenue;
    return {
      month: i + 1,
      sessions,
      orders,
      revenue,
      gross,
      result,
      cumulative,
    };
  });
}
export function utm(base, source, medium, campaign, content) {
  const link = new URL(base);
  if (!["https:", "http:"].includes(link.protocol))
    throw Error("Enter an http or https website address.");
  for (const [key, value] of Object.entries({
    source,
    medium,
    campaign,
    content,
  })) {
    if (value.trim()) link.searchParams.set("utm_" + key, value.trim());
    else link.searchParams.delete("utm_" + key);
  }
  return link.href;
}
export const schemas = {
  traffic: ["channel", "sessions", "engaged_sessions"],
  events: ["event_name", "event_count"],
  device: ["device", "initial_users", "completions"],
  funnel: ["stage", "users"],
  post: ["post_id", "reach", "engagement"],
  reel: ["reel_id", "reach", "engagement"],
  account: ["period", "reach", "engagement"],
  campaign: ["campaign", "sessions", "link_clicks"],
};
export const optional = {
  traffic: ["campaign", "total_users", "returning_users"],
  events: [],
  device: [],
  funnel: [],
  post: ["campaign"],
  reel: ["campaign"],
  account: [],
  campaign: [],
};
const numeric = new Set([
  "sessions",
  "engaged_sessions",
  "total_users",
  "returning_users",
  "event_count",
  "initial_users",
  "completions",
  "users",
  "reach",
  "engagement",
  "link_clicks",
]);
export function validateImport(rows, type, mapping) {
  if (!rows.length)
    throw Error("The file contains headers only. Add genuine report rows.");
  const fields = [
    ...schemas[type],
    ...optional[type].filter((k) => mapping[k]),
  ];
  return rows.map((r, i) => {
    const out = {};
    for (const k of fields) {
      const v = String(r[mapping[k]] ?? "").trim();
      if (!v) throw Error("Row " + (i + 2) + " is missing " + k + ".");
      if (numeric.has(k)) {
        const normalized = v.replaceAll(",", "");
        if (
          !/^[0-9]+$/.test(normalized) ||
          !Number.isSafeInteger(Number(normalized))
        )
          throw Error(
            "Row " +
              (i + 2) +
              " needs a non-negative whole number for " +
              k +
              ".",
          );
        out[k] = Number(normalized);
      } else out[k] = v;
    }
    if (
      out.engaged_sessions > out.sessions ||
      out.completions > out.initial_users ||
      out.returning_users > out.total_users
    )
      throw Error("Row " + (i + 2) + " has inconsistent totals.");
    return out;
  });
}
export const norm = (k) =>
  String(k)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
export const aliases = {
  channel: [
    "sessiondefaultchannelgroup",
    "sessionprimarychannelgroupdefaultchannelgroup",
    "sessiondefaultchannelgrouping",
  ],
  device: ["devicecategory"],
  campaign: ["sessioncampaign", "sessioncampaignname"],
  initial_users: ["activeusers"],
  total_users: ["totalusers"],
  event_count: ["eventcount"],
  users: ["activeusers"],
  reach: ["accountsreached"],
  engagement: ["interactions", "contentinteractions"],
  period: ["date"],
};
export function autoMap(fields, headers) {
  return Object.fromEntries(
    fields.map((k) => [
      k,
      headers.find((h) => [norm(k), ...(aliases[k] || [])].includes(norm(h))) ||
        "",
    ]),
  );
}
