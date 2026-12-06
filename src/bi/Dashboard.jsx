import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Filter,
  ChartNoAxesCombined,
  MessagesSquare,
  Radio,
  Package,
  Calculator,
  Globe,
  TrendingUp,
  Gauge,
  Lightbulb,
  Database,
  BookOpen,
  Store,
  PanelLeftOpen,
  Layers3,
} from "lucide-react";
import { products } from "../catalog.js";
import {
  ga,
  historical as hist,
  source,
  ratio,
  funnelRows,
  completion,
  targets,
  sum,
  generate,
  metrics,
} from "./model.js";
import {
  Badge,
  Panel,
  Cards,
  Bars,
  Table,
  Select,
  readLocal,
  num,
  usd,
  pct,
} from "./ui.jsx";
import Actual, { actualMetrics } from "./Actual.jsx";
import Studies from "./Studies.jsx";
import { Future, Pricing, bundleRows } from "./Scenarios.jsx";
import Market from "./Market.jsx";
import { Monitor, importedStages } from "./Monitor.jsx";
import { ExecutiveImpact, HistoricalActual, Impact, Instagram, Strategy, usePublishedInstagram } from "./Impact.jsx";
import { scenarios as impactDefaults } from "./impact.js";
import "./dashboard.css";
const pages = [
  [
    "overview",
    "Executive overview",
    LayoutDashboard,
    "Acquisition, shopping behaviour and the status of your evidence.",
  ],
  ["historical-actual", "Historical actual performance", Database, "Google Merchandise Store GA4 figures supplied in CIA 1."],
  ["kpi-strategy", "Proposed KPI strategy", Gauge, "Historical problems, implemented features and proposed outcomes."],
  ["comparison", "Actual vs projected", ChartNoAxesCombined, "Compare CIA 1 observations with a hypothetical PixelMerch scenario."],
  ["impact-simulator", "KPI impact simulator", Calculator, "Edit a 28-day scenario and recalculate the funnel and unit economics."],
  ["instagram", "Actual Instagram insights", MessagesSquare, "Review genuine, sanitized account, post and reel aggregates."],
  [
    "funnel",
    "Customer funnel",
    Filter,
    "Inspect progression, device gaps and the proposed shopping journey.",
  ],
  [
    "sales",
    "Sales analytics",
    ChartNoAxesCombined,
    "Explore delivered order lines across the 28-day reconstruction.",
  ],
  [
    "social",
    "Social media analytics",
    MessagesSquare,
    "Follow platform reach, engagement and clicks by post date.",
  ],
  [
    "campaigns",
    "Campaign intelligence",
    Radio,
    "Compare campaign-level outcomes and prepare tagged links.",
  ],
  [
    "products",
    "Product intelligence",
    Package,
    "Compare proposed assortment economics with the historical case study.",
  ],
  [
    "pricing",
    "Pricing intelligence",
    Calculator,
    "Model unit economics, discount exposure and operating break-even.",
  ],
  [
    "market",
    "Market intelligence",
    Globe,
    "Review dated external evidence and competitor price observations.",
  ],
  [
    "projections",
    "Future projections",
    TrendingUp,
    "Explore the commercial implications of three editable scenarios.",
  ],
  [
    "monitor",
    "KPI and KRI monitoring",
    Gauge,
    "Set thresholds for key performance and risk indicators.",
  ],
  [
    "recommendations",
    "Business recommendations",
    Lightbulb,
    "Review actions triggered by transparent metric thresholds.",
  ],
  [
    "actual",
    "Actual CIA 4 performance",
    Database,
    "Import genuine GA4 and Instagram measurements into this browser.",
  ],
  [
    "methodology",
    "Data methodology",
    BookOpen,
    "Inspect provenance, reconciliation and measurement definitions.",
  ],
];
function Overview({ db }) {
  const m = actualMetrics(db);
  return (
    <>
      <Cards
        badge={source.ga}
        entries={[
          ["Sessions", num(ga.sessions)],
          ["Engagement rate", pct(ga.engagement)],
          ["Funnel completion", pct(ratio(1902, 90809))],
          ["Total revenue", usd(ga.revenue)],
        ]}
      />
      <div className="bi-split">
        <Panel title="Customer journey" badge={source.ga}>
          <Bars rows={ga.funnel} />
          <a className="bi-link" href="#/analytics/funnel">
            Explore the funnel
          </a>
        </Panel>
        <Panel title="Channel economics" badge={source.ga}>
          <Table
            headers={[
              "Channel",
              "Sessions",
              "Revenue",
              "Revenue / session",
              "Engagement",
            ]}
            rows={ga.channels.map(([c, s, r, e]) => [
              c,
              s,
              r,
              r == null ? null : r / s,
              e,
            ])}
            format={{ 1: num, 2: usd, 3: usd, 4: pct }}
          />
          <p>
            Organic Search generated more revenue per session than Direct in the
            supplied observations.
          </p>
        </Panel>
      </div>
      <Cards
        badge={source.past}
        entries={[
          ["Delivered sales", usd(hist.sales)],
          ["Delivered orders", num(hist.orders)],
          ["Social link clicks", num(hist.clicks)],
        ]}
      />
      <Panel title="Measurement status">
        <Table
          headers={["Evidence", "Status", "Scope"]}
          rows={[
            [source.ga, "Supplied", "GA4 demo account observations"],
            [source.past, "Supplied", "Sales and social aggregates"],
            [source.sim, "Available", "Deterministic 28-day detailed records"],
            [
              source.actual,
              Object.keys(db).length
                ? Object.keys(db).length + " report types imported"
                : "Awaiting imports",
              "Browser-local GA4 and Instagram reports",
            ],
            [
              source.future,
              "Available",
              "Editable assumptions and projected results",
            ],
          ]}
        />
      </Panel>
      <Cards
        badge={source.actual}
        entries={[
          ["Website users", num(m.users)],
          ["Demo completions", num(m.complete)],
        ]}
      />
      <Panel title="Implementation progress">
        <p>
          The catalogue, shopping flow, consent controls, UTM generator and
          analytical models are implemented. Campaign execution and GA4
          collection require the project owner. The historical-versus-projected
          comparison uses the supplied CIA 1 baseline independently of imports.
        </p>
      </Panel>
    </>
  );
}
function Funnel({ db }) {
  const [device, setDevice] = useState("");
  const deviceRows = ga.devices.filter((r) => !device || r[0] === device),
    actual = importedStages(db);
  return (
    <>
      <Panel title="Configured purchasing funnel" badge={source.ga}>
        <Bars rows={ga.funnel} />
        <Table
          headers={["Stage", "Users", "Progression", "Drop-off"]}
          rows={funnelRows().map((r) => [
            r.stage,
            r.users,
            r.progression,
            r.drop,
          ])}
          format={{ 1: num, 2: pct, 3: pct }}
        />
        <p>
          Rates compare consecutive stage user counts. Overall configured
          completion uses initial funnel users as its denominator.
        </p>
      </Panel>
      <Panel title="Device comparison" badge={source.ga}>
        <Select
          all
          label="Devices"
          options={ga.devices.map((r) => r[0])}
          value={device}
          set={setDevice}
        />
        <Table
          headers={["Device", "Initial users", "Purchases", "Completion"]}
          rows={deviceRows.map(([k, s, p]) => [k, s, p, ratio(p, s)])}
          format={{ 1: num, 2: num, 3: pct }}
        />
        <p>
          Desktop exceeds mobile by{" "}
          {num(ratio(1756, 33994) - ratio(142, 56419), 2)} percentage points.
          Device starts total {num(ga.devices.reduce((n, r) => n + r[1], 0))}{" "}
          versus {num(ga.funnel[0][1])} configured funnel users. The supplied
          totals cannot be reconciled at user level.
        </p>
      </Panel>
      <Panel title="Aspirational progression" badge={source.future}>
        <Table
          headers={["Transition", "Target progression"]}
          rows={targets.map((r, i) => [
            ga.funnel[i][0] +
              " → " +
              (i === 3 ? "Demo completion" : ga.funnel[i + 1][0]),
            r,
          ])}
          format={{ 1: pct }}
        />
        <p>
          The product of the four stage targets implies{" "}
          {pct(completion(targets))} overall completion. Test mobile navigation
          and inspect checkout friction before drawing conclusions.
        </p>
      </Panel>
      <Panel title="Measured demonstration funnel" badge={source.actual}>
        {db.funnel ? (
          <Table
            headers={["Stage", "Users"]}
            rows={db.funnel.map((r) => [r.stage, r.users])}
            format={{ 1: num }}
          />
        ) : (
          <a className="bi-link" href="#/analytics/actual">
            Import a GA4 funnel report
          </a>
        )}
      </Panel>
    </>
  );
}
function Products() {
  const [category, set] = useState("");
  return (
    <>
      <Panel title="Proposed catalogue economics" badge={source.future}>
        <Select
          all
          label="Categories"
          options={[...new Set(products.map((p) => p.category))]}
          value={category}
          set={set}
        />
        <Table
          headers={[
            "Product",
            "SKU",
            "Category",
            "Price",
            "Assumed cost",
            "Gross profit",
            "Margin",
          ]}
          rows={products
            .filter((p) => !category || p.category === category)
            .map((p) => [
              p.name,
              p.sku,
              p.category,
              p.price / 100,
              p.cost / 100,
              (p.price - p.cost) / 100,
              ratio(p.price - p.cost, p.price),
            ])}
          format={{ 3: usd, 4: usd, 5: usd, 6: pct }}
        />
      </Panel>
      <Panel title="Bundle comparison" badge={source.future}>
        <Table
          headers={[
            "Kit",
            "Individual total",
            "Price",
            "Savings",
            "Saving %",
            "Assumed cost",
            "Gross profit",
            "Margin",
          ]}
          rows={bundleRows()}
          format={{ 1: usd, 2: usd, 3: usd, 4: pct, 5: usd, 6: usd, 7: pct }}
        />
      </Panel>
      <Panel title="Historical product examples" badge={source.ga}>
        <Table
          headers={[
            "Product",
            "Item views",
            "Items purchased",
            "Purchase / view",
          ]}
          rows={ga.examples.map(([n, v, p]) => [n, v, p, ratio(p, v)])}
          format={{ 1: num, 2: num, 3: pct }}
        />
        <p>
          Purchase-to-view measures item quantities. The low hoodie ratio
          motivates testing Weekend Kit placement and apparel detail pages.
        </p>
        <p>
          Across the supplied item report, {num(ga.items[0])} viewed,{" "}
          {num(ga.items[1])} added to cart and {num(ga.items[2])} purchased
          produced {usd(ga.items[3])} in item revenue.
        </p>
      </Panel>
      <Panel title="Supplied category sales" badge={source.past}>
        <Bars rows={hist.categories} fmt={usd} />
      </Panel>
    </>
  );
}
function Methodology() {
  const r = generate(),
    m = metrics(r.sales);
  return (
    <>
      <Panel title="Sources and interpretation">
        <Table
          headers={["Classification", "Meaning"]}
          rows={[
            [
              source.ga,
              "Supplied Google Merchandise Store GA4 observations, 24 September–21 October 2026.",
            ],
            [
              source.past,
              "Previously reported synthetic sales and social aggregates for the same dates.",
            ],
            [source.sim, "New deterministic records for exploration."],
            [source.actual, "Genuine report imports saved to this browser."],
            [source.future, "Editable business assumptions and model outputs."],
          ]}
        />
      </Panel>
      <Panel title="Reconstruction and reconciliation" badge={source.sim}>
        <p>
          A linear congruential generator with seed 426 creates 2,881 sales
          lines and 2,880 posts over 28 days. Lines within an order share date,
          campaign, channel and status. Discounts reduce net merchandise sales.
          Shipping and tax stay separate. Campaign post counts and click totals
          are calibrated by proportional allocation.
        </p>
        <Table
          headers={["Metric", "Reconstruction", "CIA 2 reference"]}
          rows={[
            ["Delivered orders", num(m.orders), num(hist.orders)],
            ["Delivered sales", usd(m.sales), usd(hist.sales)],
            ["Post clicks", num(sum(r.social, "clicks")), num(hist.clicks)],
          ]}
        />
        <p>
          Order counts, values, platform shares and the peak date are free to
          differ. Social interactions are grouped by post date. Daily sales and
          clicks cannot establish individual attribution or causation.
        </p>
        <div className="bi-actions">
          {[
            "reconstructed-sales.csv",
            "reconstructed-social.csv",
            "scenarios.csv",
            "historical-reference.json",
          ].map((file) => (
            <a
              key={file}
              download
              className="bi-link"
              href={import.meta.env.BASE_URL + "data/" + file}
            >
              {file}
            </a>
          ))}
        </div>
      </Panel>
      <Panel title="Historical reporting limits">
        <p>
          GA4 total revenue, item revenue and CIA 2 delivered sales have
          different scopes. Device start totals differ from the overall funnel
          by 250. Unsupplied channel revenues, platform breakdowns and actual
          measurements remain unavailable.
        </p>
        <p>
          CIA 1 reported {num(ga.engaged)} engaged sessions, {pct(ga.keyRate)}{" "}
          session key event rate and {num(ga.keyEvents)} key events. The CIA 2
          peak was 11 October with {num(hist.peak[1])} post-date link clicks and{" "}
          {usd(hist.peak[2])} delivered sales. Fall Merch Drop had{" "}
          {num(hist.fallOrders)} delivered orders. Instagram had{" "}
          {num(hist.instagramPosts)} posts.
        </p>
        <Table
          headers={["Reported platform", "Link clicks"]}
          rows={hist.platforms}
          format={{ 1: num }}
        />
      </Panel>
      <Panel title="Privacy and ethics">
        <p>
          Use aggregate files and exclude identifiers. Imported reports stay in
          local browser storage. Clearing site data removes them. Consent
          governs GA4 collection. Local demo orders carry simulated values and
          never enter commercial revenue measures. Scenario assumptions model
          potential outcomes. Only genuine measurements can evaluate the
          implemented changes.
        </p>
      </Panel>
    </>
  );
}
function getSlug() {
  return location.hash.slice(1).split("?")[0].split("/")[2] || "overview";
}
export default function Dashboard() {
  const [slug, setSlug] = useState(getSlug),
    [open, setOpen] = useState(false),
    [db, setDb] = useState(() => readLocal("imports", {})),
    [scenario, setScenario] = useState("Base case"),
    [assumptions, setAssumptions] = useState(impactDefaults);
  const published = usePublishedInstagram();
  useEffect(() => {
    const fn = () => {
      setSlug(getSlug());
      setOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", fn);
    return () => window.removeEventListener("hashchange", fn);
  }, []);
  const [id, title, , desc] = pages.find((p) => p[0] === slug) || pages[0];
  return (
    <div className="bi-shell">
      <aside className={open ? "bi-nav open" : "bi-nav"}>
        <a className="bi-brand" href="#/analytics/overview">
          <Layers3 size={31} />
          <span>
            Merch Intelligence<small>Analytics workspace · 2.0</small>
          </span>
        </a>
        <nav aria-label="Dashboard sections">
          {pages.map(([k, n, Icon]) => (
            <a
              key={k}
              href={"#/analytics/" + k}
              aria-current={k === id ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <Icon size={17} />
              {n}
            </a>
          ))}
        </nav>
        <a className="bi-back" href="#/">
          <Store size={17} />
          Return to store
        </a>
      </aside>
      <main className="bi-main">
        <div className="bi-top">
          <button
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            aria-label="Toggle analytics navigation"
          >
            <PanelLeftOpen size={19} />
          </button>
          <span>
            PixelMerch <b>/</b> Intelligence workspace
          </span>
          <a href="#/">Storefront</a>
        </div>
        <header className="bi-heading">
          <small>Merch Intelligence 2.0</small>
          <h1>{title}</h1>
          <p>{desc}</p>
        </header>
        <div className="bi-content" key={id}>
          {id === "overview" ? (
            <><ExecutiveImpact published={published}/><Overview db={db} /></>
          ) : id === "historical-actual" ? (
            <HistoricalActual />
          ) : id === "kpi-strategy" ? (
            <Strategy />
          ) : id === "comparison" || id === "impact-simulator" ? (
            <Impact simulator={id === "impact-simulator"} {...{scenario,setScenario,assumptions,setAssumptions}} />
          ) : id === "instagram" ? (
            <Instagram db={db} published={published} />
          ) : id === "funnel" ? (
            <Funnel db={db} />
          ) : ["sales", "social", "campaigns"].includes(id) ? (
            <Studies page={id} />
          ) : id === "products" ? (
            <Products />
          ) : id === "pricing" ? (
            <Pricing />
          ) : id === "market" ? (
            <Market />
          ) : id === "projections" ? (
            <Future />
          ) : id === "monitor" || id === "recommendations" ? (
            <Monitor db={db} rulesOnly={id === "recommendations"} />
          ) : id === "actual" ? (
            <Actual db={db} setDb={setDb} />
          ) : (
            <Methodology />
          )}
        </div>
        <footer className="bi-legend" aria-label="Data source legend">
          {Object.values(source).map((x) => (
            <Badge key={x}>{x}</Badge>
          ))}
        </footer>
      </main>
    </div>
  );
}
