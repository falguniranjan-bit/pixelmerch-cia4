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
import Studies, { LinkBuilder } from "./Studies.jsx";
import { CampaignCapture, ShoppingActivity } from "./CapturedInsights.jsx";
import { Future, Pricing, bundleRows } from "./Scenarios.jsx";
import Market from "./Market.jsx";
import { Monitor, importedStages } from "./Monitor.jsx";
import { HistoricalActual, Strategy } from "./Impact.jsx";
import { ActualSummary, Measured, useMeasured } from "./Measured.jsx";
import DesignRationale from "./DesignRationale.jsx";
import "./dashboard.css";
const pages = [
  [
    "overview",
    "Executive overview",
    LayoutDashboard,
    "Acquisition, shopping behaviour and the status of your evidence.",
  ],
  ["actual", "Actual Web Analytics", Database, "Consented website activity, acquisition and recorded events."],
  ["instagram", "Actual Instagram Insights", MessagesSquare, "Account performance, content rankings and campaign discovery."],
  ["historical-actual", "Historical actual performance", Database, "Google Merchandise Store GA4 figures supplied in CIA 1."],
  ["design-rationale", "KPI Design Rationale", Layers3, "Storefront evidence, design decisions and KPI measurement."],
  ["kpi-strategy", "Proposed KPI strategy", Gauge, "Historical problems, implemented features and proposed outcomes."],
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
    "campaigns",
    "Campaign intelligence",
    Radio,
    "Review actual Instagram campaign performance and prepare tagged links.",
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
    "methodology",
    "Data methodology",
    BookOpen,
    "Inspect provenance, reconciliation and measurement definitions.",
  ],
];
function Overview({ web, instagram }) {
  const reconstructed = metrics(generate().sales);
  return <>
    <ActualSummary state={web}/>
    <ActualSummary state={instagram} social/>
    <Panel title="Synthetic Sales Analytics" badge="Reconstructed synthetic · Seed 426">
      <p>24 September to 21 October 2026 · Educational order-line reconstruction.</p>
      <Cards badge="Synthetic sales" entries={[["Delivered synthetic revenue",usd(reconstructed.sales)],["Delivered synthetic orders",num(reconstructed.orders)],["Synthetic AOV",usd(reconstructed.aov)]]}/>
      <a className="bi-link" href="#/analytics/sales">Explore synthetic sales</a>
      <p>Review order status and category mix to prioritize inventory scenarios. Use pricing analysis to check bundle economics before proposing discounts.</p>
    </Panel>
  </>;
}
function Funnel({ db, capture }) {
  const [device, setDevice] = useState("");
  const deviceRows = ga.devices.filter((r) => !device || r[0] === device),
    actual = importedStages(db);
  return (
    <>
      <ShoppingActivity data={capture} />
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
      <Panel title="GA4 tracking verification">
        <p>The owner observed one active user in the GA4 Realtime console during the integration test. The scheduled dashboard snapshots require separate read-only reporting authorization.</p>
      </Panel>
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
    [db, setDb] = useState(() => readLocal("imports", {}));
  const web = useMeasured();
  const instagram = useMeasured(true);
  useEffect(() => {
    const fn = () => {
      const next = getSlug();
      if (next === "social") { location.replace("#/analytics/instagram"); return; }
      setSlug(next);
      setOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", fn);
    if (getSlug() === "social") fn();
    return () => window.removeEventListener("hashchange", fn);
  }, []);
  const [id, title, , desc] = pages.find((p) => p[0] === (slug === "social" ? "instagram" : slug)) || pages[0];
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
            <Overview web={web} instagram={instagram} />
          ) : id === "historical-actual" ? (
            <HistoricalActual />
          ) : id === "design-rationale" ? (
            <DesignRationale />
          ) : id === "kpi-strategy" ? (
            <Strategy />
          ) : id === "instagram" ? (
            <Measured state={instagram} social />
          ) : id === "funnel" ? (
            <Funnel db={db} capture={web.capture} />
          ) : id === "sales" ? (
            <Studies />
          ) : id === "campaigns" ? (
            <><CampaignCapture data={instagram.capture} web={web.capture} /><LinkBuilder /></>
          ) : id === "products" ? (
            <Products />
          ) : id === "pricing" ? (
            <Pricing />
          ) : id === "market" ? (
            <Market />
          ) : id === "projections" ? (
            <Future />
          ) : id === "monitor" || id === "recommendations" ? (
            <Monitor db={db} web={web.capture} instagram={instagram.capture} rulesOnly={id === "recommendations"} />
          ) : id === "actual" ? (
            <Measured state={web} />
          ) : (
            <>
              <Methodology />
              <Panel title="Published analytics definitions">
                <p>Instagram Insights screenshots were captured 8 December 2026. The reporting period is unavailable. The account snapshot and individual content snapshots cover separate scopes. Reported interaction totals are retained even when visible component counts do not sum to the total.</p>
                <p>Interactions per viewer divides interactions by viewers. Account engagement divides engaged accounts by viewers. Link taps per profile visit divides taps by visits. Views per viewer divides views by viewers. These are descriptive ratios. Follower and format shares come from Instagram.</p>
                <p>The 1–8 December 2026 GA4 baseline uses six dated exports and the Reports snapshot. It replaces the overlapping November baseline. The small sample includes tagged automation and the remaining visitor mix is unverified. Average engagement uses seconds per active user. Event counts cannot establish ordered funnel progression.</p>
              </Panel>
              <Measured state={web} management />
              <Measured state={instagram} social management />
              <details><summary>Legacy browser-local CSV imports</summary><Actual db={db} setDb={setDb} /></details>
            </>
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
