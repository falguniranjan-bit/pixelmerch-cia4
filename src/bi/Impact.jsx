import React from "react";
import { ga } from "./model.js";
import { mapping } from "./Monitor.jsx";
import { Panel, Table, usd, pct } from "./ui.jsx";
const actual = "Historical actual · CIA 1";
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
