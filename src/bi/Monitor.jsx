import React, { useState } from "react";
import { source, ga, ratio, completion, targets } from "./model.js";
import { actualMetrics } from "./Actual.jsx";
import { Panel, Table, pct, num, usd, readLocal, writeLocal } from "./ui.jsx";
export const mapping = [
  [
    "Early funnel exits",
    "Featured products and categories",
    "Product discovery",
  ],
  [
    "Weak mobile completion",
    "Mobile navigation and simplified checkout",
    "Mobile completion gap",
  ],
  [
    "Product-to-cart drop-off",
    "Detailed product pages and quick add",
    "Product-to-cart progression",
  ],
  ["Checkout abandonment", "Demo delivery profile", "Checkout completion"],
  [
    "Weak hoodie performance",
    "Weekend Kit promotion",
    "Hoodie purchase-to-view ratio",
  ],
  ["Low discovery", "Search and collection pages", "Product discovery"],
  [
    "Retention measurement",
    "Saved wishlist and GA4 returning visitors",
    "Returning visitor rate",
  ],
  ["Attribution gaps", "UTM campaign tagging", "Unassigned traffic"],
  [
    "Missing profitability measures",
    "Pricing simulator",
    "Contribution margin",
  ],
  [
    "Strong Instagram clicks in CIA 2",
    "Instagram-led campaign plan",
    "Social referral sessions",
  ],
];
const get = (rows, match, key) => rows?.find((r) => match(r))?.[key] ?? null;
const stageNames = [
  ["sessionstart", "initialusers", "session_start"],
  ["viewproduct", "view_item", "viewitem"],
  ["addtocart", "add_to_cart"],
  ["begincheckout", "begin_checkout"],
  ["purchase", "demoordercomplete", "demo_order_complete"],
];
export const importedStages = (db) =>
  stageNames.map((names) =>
    get(
      db.funnel,
      (r) => names.includes(r.stage.toLowerCase().replace(/[\s-]/g, "")),
      "users",
    ),
  );
const normal = (a, b) => (a != null && b != null ? ratio(a, b) : null);
export function Monitor({ db, web, instagram, rulesOnly = false }) {
  const [overrides, set] = useState(() => readLocal("thresholds", {})),
    m = actualMetrics(db),
    s = importedStages(db),
    h = ga.funnel.map((x) => x[1]),
    mobile = db.device?.find((x) => x.device.toLowerCase() === "mobile"),
    desktop = db.device?.find((x) => x.device.toLowerCase() === "desktop"),
    deviceGap =
      mobile && desktop && mobile.initial_users && desktop.initial_users
        ? ratio(desktop.completions, desktop.initial_users) -
          ratio(mobile.completions, mobile.initial_users)
        : null;
  const defs = [
    [
      "Product discovery",
      "Product viewers / initial users",
      normal(h[1], h[0]),
      normal(s[1], s[0]),
      40,
      "min",
      "Improve homepage navigation.",
    ],
    [
      "Product-to-cart progression",
      "Cart users / product viewers",
      normal(h[2], h[1]),
      normal(s[2], s[1]),
      40,
      "min",
      "Review descriptions and product pricing.",
    ],
    [
      "Checkout initiation",
      "Checkout users / cart users",
      normal(h[3], h[2]),
      normal(s[3], s[2]),
      65,
      "min",
      "Review cart totals and checkout visibility.",
    ],
    [
      "Checkout completion",
      "Completions / checkout users",
      normal(h[4], h[3]),
      normal(s[4], s[3]),
      75,
      "min",
      "Review checkout usability on mobile.",
    ],
    [
      "Overall funnel completion",
      "Final users / initial users",
      normal(h[4], h[0]),
      normal(s[4], s[0]),
      completion(targets),
      "min",
      "Review the largest stage loss.",
    ],
    [
      "Engagement rate",
      "Engaged sessions / sessions",
      ga.engagement,
      m.engagement ?? normal(web?.engagedSessions,web?.sessions),
      50,
      "min",
      "Improve landing-page relevance.",
    ],
    [
      "Average order value",
      "Delivered sales / distinct delivered orders",
      null,
      null,
      35,
      "min",
      "Evaluate bundles and basket size.",
      "usd",
    ],
    [
      "Social referral sessions",
      "Sessions in social channels",
      724,
      m.social ?? web?.traffic.find(row=>row[0]==="Organic Social")?.[1],
      100,
      "min",
      "Review tagged social calls to action.",
      "count",
    ],
    [
      "Returning visitor rate",
      "Returning users / total period users",
      null,
      db.traffic?.length === 1
        ? normal(db.traffic[0].returning_users, m.users)
        : null,
      20,
      "min",
      "Review reasons to revisit saved items.",
    ],
    [
      "Revenue per session",
      "Commercial revenue / sessions",
      ga.revenue / ga.sessions,
      null,
      2,
      "min",
      "Review revenue by acquisition channel.",
      "usd",
    ],
    [
      "Gross margin",
      "Gross profit / sales",
      null,
      null,
      45,
      "min",
      "Review prices and assumed costs.",
    ],
    [
      "Contribution margin",
      "Contribution / sales",
      null,
      null,
      25,
      "min",
      "Review discounts and variable costs.",
    ],
    [
      "Mobile completion gap",
      "Desktop minus mobile completion (points)",
      ratio(1756, 33994) - ratio(142, 56419),
      deviceGap,
      2,
      "max",
      "Conduct mobile usability testing.",
      "points",
    ],
    [
      "Checkout abandonment",
      "One minus checkout completion",
      100 - normal(h[4], h[3]),
      normal(s[4], s[3]) == null ? null : 100 - normal(s[4], s[3]),
      25,
      "max",
      "Simplify checkout and inspect exit steps.",
    ],
    [
      "Unassigned traffic",
      "Unassigned sessions / all sessions",
      ratio(7064, ga.sessions),
      db.traffic
        ? normal(
            db.traffic
              .filter((r) => /unassigned/i.test(r.channel))
              .reduce((a, r) => a + r.sessions, 0),
            m.sessions,
          )
        : normal(web?.traffic.find(row=>row[0]==="Unassigned")?.[1],web?.sessions),
      5,
      "max",
      "Improve campaign UTM tagging.",
    ],
    [
      "Discount exposure",
      "Discount / eligible merchandise value",
      null,
      null,
      15,
      "max",
      "Review coupon eligibility.",
    ],
    [
      "Missing reports",
      "Required seven report types absent",
      null,
      [
        "traffic",
        "events",
        "device",
        "funnel",
        "post",
        "reel",
        "account",
      ].filter((k) => !db[k] && !(web && ["traffic","events"].includes(k)) && !(instagram && ["post","reel","account"].includes(k))).length,
      0,
      "max",
      "Collect and import missing reports.",
      "count",
    ],
    [
      "Tracking gaps",
      "Expected shopping event names absent from imported event report",
      null,
      db.events
        ? [
            "view_item",
            "add_to_cart",
            "begin_checkout",
            "demo_order_complete",
          ].filter((k) => !db.events.some((r) => r.event_name === k)).length
        : web ? ["view_item","add_to_cart","begin_checkout","demo_order_complete"].filter(name=>!web.events.some(([event])=>event===name)).length : null,
      0,
      "max",
      "Test consented events in GA4 DebugView.",
      "count",
    ],
    [
      "Instagram account engagement",
      "Accounts engaged / account viewers",
      null,
      normal(instagram?.account.accountsEngaged,instagram?.account.viewers),
      3,
      "min",
      "Review content formats and audience targeting.",
    ],
  ];
  const checks = defs.map(
    ([
      name,
      definition,
      hist,
      actual,
      defaultTarget,
      direction,
      action,
      unit,
    ]) => {
      const target = overrides[name] ?? defaultTarget,
        fmt =
          unit === "usd"
            ? usd
            : unit === "count"
              ? num
              : unit === "points"
                ? (v) => (v == null ? "Unavailable" : num(v, 2) + " pp")
                : pct;
      const val = actual ?? hist,
        origin =
          actual != null ? source.actual : hist != null ? source.ga : null;
      return {
        name,
        definition,
        hist,
        actual,
        target,
        action,
        fmt,
        origin,
        val,
        direction,
        breach:
          val == null
            ? null
            : direction === "min"
              ? val < target
              : val > target,
      };
    },
  );
  return (
    <>
      {rulesOnly ? (
        <Panel title="Triggered recommendations">
          {checks
            .filter((r) => r.breach)
            .map((r) => (
              <article className="bi-rule" key={r.name}>
                <small>{r.origin}</small>
                <h3>{r.action}</h3>
                <p>
                  {r.name} is {r.fmt(r.val)}. The configured{" "}
                  {r.direction === "min" ? "minimum" : "maximum"} is{" "}
                  {r.fmt(r.target)}.
                </p>
              </article>
            ))}
          {!checks.some((r) => r.breach) && (
            <p>No available measurements cross the current thresholds.</p>
          )}
        </Panel>
      ) : (
        <>
          <Panel title="Threshold monitor">
            <p>
              Compare actual values when available. Historical benchmarks drive
              reference-only signals until genuine figures arrive. Targets are
              editable planning assumptions.
            </p>
            <Table
              headers={[
                "Metric",
                "Definition",
                "Historical GA4",
                "Actual CIA 4",
                "Target",
                "Status",
                "Action",
              ]}
              rows={checks.map((r) => [
                r.name,
                r.definition,
                r.fmt(r.hist),
                r.fmt(r.actual),
                r.name,
                r.breach == null
                  ? "Awaiting data"
                  : (r.origin === source.ga ? "Reference · " : "Actual · ") +
                    (r.breach ? "Review" : "Within target"),
                r.action,
              ])}
              format={{
                4: (name) => {
                  const r = checks.find((x) => x.name === name);
                  return (
                    <label className="bi-threshold">
                      {r.direction === "min" ? "Min" : "Max"}
                      <input
                        type="number"
                        aria-label={name + " threshold"}
                        min="0"
                        step=".01"
                        value={r.target}
                        onChange={(e) => {
                          const next = {
                            ...overrides,
                            [name]: Math.max(0, Number(e.target.value)),
                          };
                          writeLocal("thresholds", next);
                          set(next);
                        }}
                      />
                    </label>
                  );
                },
              }}
            />
          </Panel>
        </>
      )}
      {rulesOnly && (web || instagram) && (
        <Panel title="Recommended next tests">
          <ul>
            {web&&<li>Continue testing organic social alongside direct acquisition. Both channels recorded six sessions. Collect a larger sample with tagged QA classified separately.</li>}
            {instagram&&<li>Test stronger profile-to-store calls to action and product demonstration reels. Review non-follower view share and link taps over comparable periods.</li>}
            <li>Collect device-category and ordered funnel reports before evaluating mobile or checkout conversion. Monitor product selection, cart activity and repeat visits in the meantime.</li>
          </ul>
        </Panel>
      )}
      {rulesOnly && (
        <Panel title="From historical problem to implementation">
          <Table
            headers={["Problem", "Store response", "Measurement"]}
            rows={mapping}
          />
        </Panel>
      )}
    </>
  );
}
