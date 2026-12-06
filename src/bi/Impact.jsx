import { useEffect, useState } from "react";
import { ga, source, ratio } from "./model.js";
import { mapping } from "./Monitor.jsx";
import { impactRows, projectImpact, scenarios } from "./impact.js";
import { publicInstagram, validatePublicInstagram } from "./instagram.js";
import {
  Panel,
  Table,
  Select,
  NumberFields,
  Cards,
  Bars,
  num,
  usd,
  pct,
} from "./ui.jsx";

const labels = {
  starts: "Starting funnel traffic",
  discovery: "Product-view progression (%)",
  cart: "Add-to-cart progression (%)",
  checkout: "Checkout progression (%)",
  finish: "Checkout completion (%)",
  aov: "Average order value (USD)",
  margin: "Gross margin (%)",
  growth: "Traffic growth (%)",
  sessions: "Starting acquisition sessions",
  engagement: "Engagement rate (%)",
  organic: "Organic Search share (%)",
  social: "Organic Social share (%)",
  unassigned: "Unassigned channel share (%)",
};
const rates = [
  "discovery",
  "cart",
  "checkout",
  "finish",
  "margin",
  "engagement",
  "organic",
  "social",
  "unassigned",
];
const projected = "Synthetic projected performance";
const actual = "Historical actual · CIA 1";
const method =
  "The historical data describe Google Merchandise Store. The projections describe hypothetical PixelMerch outcomes under editable assumptions. Different stores, traffic and event definitions prevent a controlled before-and-after comparison or a causal interpretation.";

export function HistoricalActual() {
  const descriptions = [
    ["Sessions", ga.sessions, "Acquisition visits recorded by GA4"],
    ["Engaged sessions", ga.engaged, "Sessions GA4 counted as engaged"],
    [
      "Engagement rate",
      pct(ga.engagement),
      "Reported engaged sessions / sessions",
    ],
    [
      "Total revenue",
      usd(ga.revenue),
      "Reported aggregate acquisition revenue",
    ],
    [
      "Session key event rate",
      pct(ga.keyRate),
      "Share of sessions with a key event",
    ],
    ["Key events", ga.keyEvents, "Reported count of key events"],
    ["Items viewed", ga.items[0], "Item units viewed"],
    ["Items added to cart", ga.items[1], "Item units added to cart"],
    ["Items purchased", ga.items[2], "Item units purchased"],
    ["Item revenue", usd(ga.items[3]), "Revenue reported at item scope"],
  ];
  return (
    <>
      <Panel title="Source and reporting window" badge={actual}>
        <p>
          Google Merchandise Store GA4 demo account · 24 September–21 October
          2026. These are the supplied CIA 1 observations. Raw GA4 exports were
          unavailable for independent verification. USD values retain the
          original report scope.
        </p>
      </Panel>
      <Panel title="Acquisition and ecommerce totals" badge={actual}>
        <Table
          headers={["Metric", "Reported value", "Definition"]}
          rows={descriptions}
          name="cia1-reported-totals"
        />
      </Panel>
      <Panel title="Configured funnel and device counts" badge={actual}>
        <p>
          Each stage reports users in the configured funnel. Device starts sum
          to 91,059, compared with 90,809 in the overall funnel. The reason is
          unknown.
        </p>
        <Table
          headers={["Funnel stage", "Users"]}
          rows={ga.funnel}
          name="cia1-funnel"
        />
        <Table
          headers={["Device", "Funnel starts", "Purchase-stage users"]}
          rows={ga.devices}
          name="cia1-device"
        />
      </Panel>
      <Panel title="Reported channel and product detail" badge={actual}>
        <p>
          Channels are a partial acquisition breakdown. Missing revenue or
          engagement was unavailable in the supplied observations. Product
          metrics are item counts.
        </p>
        <Table
          headers={[
            "Channel",
            "Sessions",
            "Total revenue (USD)",
            "Engagement rate (%)",
          ]}
          rows={ga.channels}
          format={{ 2: usd, 3: pct }}
          name="cia1-channel"
        />
        <Table
          headers={["Example product", "Items viewed", "Items purchased"]}
          rows={ga.examples}
          name="cia1-product"
        />
      </Panel>
      <p>
        Explore CIA 2’s separate historical synthetic references and
        reconstructed records in{" "}
        <a className="bi-link" href="#/analytics/sales">
          Sales analytics
        </a>
        .
      </p>
    </>
  );
}

const interventions = [
  [
    "Surface categories and featured items above the fold",
    "More funnel starters view a product.",
  ],
  [
    "Remove navigation friction on phones and test the cart on mobile",
    "A smaller desktop–mobile completion gap. Device-specific impact remains unmodeled.",
  ],
  [
    "Expose product details, sizes and quick add before checkout",
    "A larger share of product viewers adds an item.",
  ],
  [
    "Show a demo delivery profile and clear total before confirmation",
    "A larger share of checkout starters completes the demo.",
  ],
  [
    "Place the hoodie in a relevant bundle and measure item reach",
    "A higher hoodie item purchase-to-view ratio in the relevant source.",
  ],
  [
    "Provide searchable names and contextual collections",
    "More visitors discover at least one item.",
  ],
  [
    "Give shoppers a durable wishlist and review returning-user reports when available",
    "A clearer view of repeat visits and an opportunity to encourage return.",
  ],
  [
    "Apply campaign tags consistently across social links",
    "A smaller unassigned share in the modeled acquisition mix.",
  ],
  [
    "Compare promotions against assumed costs before publishing offers",
    "Protect gross and contribution margins under price changes.",
  ],
  [
    "Use campaign-specific Instagram links and collect account insights",
    "Track observed reach independently and model a higher share of organic social sessions.",
  ],
];
export function Strategy() {
  return (
    <Panel title="Historical finding to proposed intervention">
      <p>
        Expected outcomes are hypotheses. Device-level, SKU and retention
        targets need compatible evidence and are outside the numerical impact
        model.
      </p>
      <Table
        headers={[
          "Historical problem",
          "PixelMerch feature",
          "Intervention",
          "KPI",
          "Expected outcome",
        ]}
        rows={mapping.map(([problem, feature, kpi], i) => [
          problem,
          feature,
          interventions[i][0],
          kpi,
          interventions[i][1],
        ])}
        name="proposed-kpi-strategy"
      />
    </Panel>
  );
}

export function Impact({
  simulator = false,
  scenario,
  setScenario,
  assumptions,
  setAssumptions,
}) {
  const a = assumptions[scenario],
    p = projectImpact(a);
  const comparison = impactRows(a);
  const format = (unit, value) =>
    unit === "money"
      ? usd(value)
      : unit === "rate"
        ? pct(value)
        : num(value, 2);
  return (
    <>
      <Panel
        title={
          simulator
            ? "Interactive scenario assumptions"
            : "Historical actual versus synthetic projection"
        }
        badge={projected}
      >
        <p>
          {method} The model uses a single comparable 28-day horizon. PixelMerch
          GA4 collection is optional for this view.
        </p>
        <div className="bi-filters">
          <Select
            label="Impact scenario"
            options={Object.keys(scenarios)}
            value={scenario}
            set={setScenario}
          />
          {simulator && (
            <button
              className="bi-small"
              onClick={() =>
                setAssumptions({
                  ...assumptions,
                  [scenario]: scenarios[scenario],
                })
              }
            >
              Reset scenario
            </button>
          )}
        </div>
        {simulator ? (
          <NumberFields
            values={a}
            set={(next) => setAssumptions({ ...assumptions, [scenario]: next })}
            labels={labels}
            percents={rates}
            integer={["starts", "sessions"]}
          />
        ) : (
          <a className="bi-link" href="#/analytics/impact-simulator">
            Edit assumptions in the simulator
          </a>
        )}
      </Panel>
      <Cards
        badge={projected}
        entries={[
          ["Expected demo completions", num(p.orders, 2)],
          ["Projected merchandise sales", usd(p.revenue)],
          ["Projected gross profit", usd(p.gross)],
          ["Assumed gross margin", pct(a.margin)],
        ]}
      />
      <div className="bi-split">
        <Panel title="Projected funnel" badge={projected}>
          <Bars
            rows={[
              ["Start", p.starts],
              ["Product view", p.views],
              ["Cart", p.carts],
              ["Checkout", p.checkouts],
              ["Demo completion", p.orders],
            ]}
            fmt={(v) => num(v, 2)}
          />
        </Panel>
        <Panel title="Acquisition and unit economics" badge={projected}>
          <Table
            headers={["Measure", "Projected value"]}
            rows={[
              ["Organic Search", num(p.organic, 2)],
              ["Organic Social", num(p.social, 2)],
              ["Unassigned", num(p.unassigned, 2)],
              ["All other channels", num(p.other, 2)],
              ["Estimated cost of goods", usd(p.cost)],
              ["Average order value", usd(a.aov)],
            ]}
          />
          {p.other === null && (
            <p role="alert">
              Channel shares exceed 100%. Adjust the inputs to reconcile the
              acquisition mix.
            </p>
          )}
        </Panel>
      </div>
      <Panel title="KPI comparison and interpretation">
        <p>
          Absolute differences use the original count or currency unit. Rate
          gaps use percentage points. Relative changes use the historical actual
          as denominator. Unavailable or incompatible comparisons remain blank.
        </p>
        <Table
          headers={[
            "KPI",
            "Unit",
            "Historical actual",
            "Synthetic projection",
            "Absolute difference",
            "Percentage points",
            "Relative change (%)",
            "Interpretation",
          ]}
          name="cia1-vs-projected"
          rows={comparison}
          rowFormat={{
            2: (v, row) => format(row[1], v),
            3: (v, row) => format(row[1], v),
            4: (v, row) => format(row[1], v),
          }}
          format={{
            5: (v) => (v == null ? "Unavailable" : num(v, 2) + " pp"),
            6: pct,
          }}
        />
        <p>
          Historical GA4 acquisition revenue was {usd(ga.revenue)} and item
          revenue was {usd(ga.items[3])}. The projected sales figure models
          hypothetical demo baskets. These amounts have different scopes.
        </p>
      </Panel>
    </>
  );
}

export function usePublishedInstagram() {
  const [state, set] = useState(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch(import.meta.env.BASE_URL + "data/instagram-aggregate.json", {
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw Error("Report unavailable");
        return response.json();
      })
      .then((value) => set(validatePublicInstagram(value)))
      .catch((error) => {
        if (error.name !== "AbortError") set(false);
      });
    return () => controller.abort();
  }, []);
  return state;
}
export function Instagram({ db, published }) {
  const [type, T] = useState("account"),
    [from, F] = useState(""),
    [to, U] = useState(""),
    [msg, M] = useState("");
  const rows = db[type] || [];
  function exportSummary(event) {
    event.preventDefault();
    try {
      const summary = publicInstagram(rows, type, from, to);
      const href = URL.createObjectURL(
        new Blob([JSON.stringify([summary], null, 2)], {
          type: "application/json",
        }),
      );
      const link = document.createElement("a");
      link.href = href;
      link.download = "instagram-aggregate.json";
      link.click();
      setTimeout(() => URL.revokeObjectURL(href), 1000);
      M(
        "Exported sanitized totals. Verify the period against Meta Insights before approving publication.",
      );
    } catch (error) {
      M(error.message);
    }
  }
  return (
    <>
      <Panel
        title="Published aggregate Instagram insights"
        badge="Actual Instagram · Meta Insights"
      >
        {published === null ? (
          <p>Loading published aggregates…</p>
        ) : published === false ? (
          <p role="alert">
            Published aggregate file is unavailable or invalid.
          </p>
        ) : published.length ? (
          <Table
            headers={[
              "Report",
              "From",
              "To",
              "Export rows",
              "Reach",
              "Interactions",
            ]}
            rows={published.map((row) => [
              row.type,
              row.from,
              row.to,
              row.records,
              row.reach,
              row.interactions,
            ])}
            name="instagram-published"
          />
        ) : (
          <p>No verified Instagram aggregates have been published.</p>
        )}
        <p>
          Account reach uses the export’s single period total. Post and reel
          reach are summed across content items and may count the same person
          multiple times. Do not add report types or overlapping periods.
        </p>
      </Panel>
      <Panel title="Prepare a sanitized publication file">
        <p>
          <a className="bi-link" href="#/analytics/actual">
            Import a genuine Meta Insights CSV
          </a>{" "}
          in this browser. Export only one report type and period at a time. The
          JSON drops all content identifiers and extra columns. Publication
          requires review of the source export and an approved deployment.
        </p>
        <form onSubmit={exportSummary} className="bi-filters">
          <Select
            label="Instagram report type"
            options={["account", "post", "reel"]}
            value={type}
            set={T}
          />
          <label>
            Period start
            <input
              type="date"
              required
              value={from}
              onChange={(e) => F(e.target.value)}
            />
          </label>
          <label>
            Period end
            <input
              type="date"
              required
              value={to}
              onChange={(e) => U(e.target.value)}
            />
          </label>
          <button className="bi-primary" disabled={!rows.length}>
            Export sanitized totals
          </button>
        </form>
        <p role="status">
          {rows.length} browser-local rows. {msg}
        </p>
      </Panel>
    </>
  );
}

export function ExecutiveImpact({ published }) {
  const a = scenarios["Base case"],
    p = projectImpact(a);
  const baseCompletion = ratio(ga.funnel.at(-1)[1], ga.funnel[0][1]);
  const latestAccount = (published || []).filter(row => row.type === "account").sort((a,b)=>b.to.localeCompare(a.to))[0];
  return (
    <Panel title="CIA 4 executive decision brief" badge={projected}>
      <p>
        Historical discovery was {pct(ratio(ga.funnel[1][1], ga.funnel[0][1]))}.
        Mobile completion lagged desktop, and only{" "}
        {pct(ratio(ga.funnel[4][1], ga.funnel[3][1]))} of historical checkout
        starters reached purchase. PixelMerch adds collection discovery, mobile
        navigation, clear bundle pricing and a streamlined demo checkout.
      </p>
      <Cards
        badge={projected}
        entries={[
          ["Base-case discovery", pct(a.discovery)],
          [
            "Overall completion gap",
            num(p.completion - baseCompletion, 2) + " pp",
          ],
          ["Base-case expected demo orders", num(p.orders, 2)],
          ["Base-case projected sales", usd(p.revenue)],
        ]}
      />
      <p>
        Recommended sequence: test navigation and checkout on phones, then tag
        campaign links and compare results within the same site and reporting
        window. Use the separate future projections to explore 3-, 6- and
        12-month scenarios.
      </p>
      <p>
        Actual Instagram:{" "}
        {published?.length
          ? published.length + " sanitized report periods published."
          : "No verified published reports available."}{" "}
        CIA 2 synthetic sales and social measures appear below.
      </p>
      {latestAccount && <p>Latest account period {latestAccount.from} to {latestAccount.to} recorded {num(latestAccount.reach)} reach and {num(latestAccount.interactions)} interactions.</p>}
      <div className="bi-filters">
        <a className="bi-link" href="#/analytics/comparison">
          Compare results
        </a>
        <a className="bi-link" href="#/analytics/kpi-strategy">
          See intervention plan
        </a>
        <a className="bi-link" href="#/analytics/instagram">
          View Instagram insights
        </a>
        <a className="bi-link" href="#/analytics/projections">Explore future scenarios</a>
      </div>
    </Panel>
  );
}
