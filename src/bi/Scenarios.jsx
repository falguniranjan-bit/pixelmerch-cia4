import React, { useState } from "react";
import { products, bundles } from "../catalog.js";
import {
  pricing,
  project,
  assumptions,
  source,
  ratio,
  sum,
  round,
} from "./model.js";
import {
  Panel,
  Cards,
  Bars,
  Plot,
  NumberFields,
  Select,
  Table,
  num,
  pct,
  usd,
  download,
} from "./ui.jsx";
export const bundleRows = () =>
  bundles.map((b) => {
    const included = b.items.map((id) => products.find((p) => p.id === id)),
      list = sum(included, "price") / 100,
      cost = sum(included, "cost") / 100,
      price = b.price / 100;
    return [
      b.name,
      list,
      price,
      round(list - price),
      ratio(list - price, list),
      cost,
      round(price - cost),
      ratio(price - cost, price),
    ];
  });
const initial = (p) => ({
  price: p.price / 100,
  cost: p.cost / 100,
  discount: 0,
  units: 100,
  shipping: 0,
  fee: 0,
  other: 0,
  marketing: 100,
  fixed: 100,
});
const labels = {
  price: "Selling price ($)",
  cost: "Unit cost ($)",
  discount: "Discount (%)",
  units: "Expected units",
  shipping: "Shipping subsidy per unit ($)",
  fee: "Payment fee (%)",
  other: "Other cost per unit ($)",
  marketing: "Marketing spend ($)",
  fixed: "Fixed costs ($)",
};
const outputLabels = {
  effective: "Effective unit price",
  revenue: "Revenue",
  cogs: "Cost of goods sold",
  gross: "Gross profit",
  grossMargin: "Gross margin",
  unit: "Contribution per unit",
  contribution: "Contribution profit",
  contributionMargin: "Contribution margin",
  result: "Operating result",
  breakEven: "Break-even units",
};
export function Pricing() {
  const [id, choose] = useState(products[0].id),
    [a, set] = useState(() => initial(products[0])),
    [saved, save] = useState([]);
  const m = pricing(a),
    item = products.find((p) => p.id === id);
  return (
    <>
      <Panel title="Unit economics assumptions" badge={source.future}>
        <Select
          label="Product"
          options={products.map((p) => p.name)}
          value={item.name}
          set={(name) => {
            const p = products.find((x) => x.name === name);
            choose(p.id);
            set(initial(p));
          }}
        />
        <NumberFields
          values={a}
          set={set}
          labels={labels}
          percents={["discount", "fee"]}
          integer={["units"]}
        />
        <div className="bi-actions">
          <button
            className="bi-primary"
            onClick={() =>
              save([
                ...saved,
                { name: item.name + " · " + (saved.length + 1), ...a, ...m },
              ])
            }
          >
            Save comparison
          </button>
          <button
            onClick={() =>
              download("pricing-scenario", [
                {
                  classification: source.future,
                  product: item.name,
                  ...a,
                  ...m,
                },
              ])
            }
          >
            Export scenario
          </button>
        </div>
      </Panel>
      <Cards
        badge={source.future}
        entries={Object.entries(m).map(([k, v]) => [
          outputLabels[k],
          k === "breakEven" ? num(v) : k.endsWith("Margin") ? pct(v) : usd(v),
        ])}
      />
      <div className="bi-split">
        <Panel title="Price sensitivity" badge={source.future}>
          <Plot
            rows={[0.75, 0.9, 1, 1.1, 1.25].map((x) => [
              usd(a.price * x),
              pricing({ ...a, price: a.price * x }).result,
            ])}
            xlabel="Unit price"
            ylabel="Operating result"
            fmt={(v) => "$" + num(v)}
          />
        </Panel>
        <Panel title="Discount sensitivity" badge={source.future}>
          <Plot
            rows={[0, 5, 10, 15, 20, 30, 40].map((x) => [
              x + "%",
              pricing({ ...a, discount: x }).result,
            ])}
            xlabel="Discount"
            ylabel="Operating result"
            fmt={(v) => "$" + num(v)}
          />
        </Panel>
        <Panel title="Profitability comparison" badge={source.future}>
          <Bars
            rows={[
              ["Gross profit", m.gross],
              ["Contribution", m.contribution],
              ["Operating result", m.result],
            ]}
            fmt={usd}
          />
        </Panel>
        <Panel title="Bundle gross profit per kit" badge={source.future}>
          <Bars rows={bundleRows().map((r) => [r[0], r[6]])} fmt={usd} />
        </Panel>
      </div>
      <Panel title="Saved comparisons" badge={source.future}>
        <Table
          headers={[
            "Scenario",
            "Price",
            "Discount",
            "Units",
            "Operating result",
            "Break-even units",
          ]}
          rows={saved.map((r) => [
            r.name,
            r.price,
            r.discount,
            r.units,
            r.result,
            r.breakEven,
          ])}
          format={{ 1: usd, 2: pct, 4: usd }}
        />
      </Panel>
      <p>
        Sensitivity holds volume constant. Break-even divides marketing and
        fixed costs by positive unit contribution, rounded up.
      </p>
    </>
  );
}
const futureLabels = {
  sessions: "Starting monthly sessions",
  growth: "Monthly growth (%)",
  discovery: "Product discovery (%)",
  cart: "Product to cart (%)",
  checkout: "Cart to checkout (%)",
  finish: "Checkout completion (%)",
  aov: "Average order value ($)",
  margin: "Gross margin (%)",
  marketing: "Monthly marketing ($)",
  fixed: "Monthly fixed expenses ($)",
};
export function Future() {
  const [scenarios, set] = useState(assumptions),
    [key, select] = useState("Base case"),
    [months, period] = useState("6");
  const a = scenarios[key],
    data = project(a, +months),
    all = Object.entries(scenarios).map(([name, s]) => [
      name,
      project(s, +months),
    ]);
  return (
    <>
      <Panel title="Scenario assumptions" badge={source.future}>
        <div className="bi-filters">
          <Select
            label="Scenario"
            options={Object.keys(assumptions)}
            value={key}
            set={select}
          />
          <Select
            label="Months"
            options={["3", "6", "12"]}
            value={months}
            set={period}
          />
        </div>
        <NumberFields
          values={a}
          set={(v) => set({ ...scenarios, [key]: v })}
          labels={futureLabels}
          percents={["discovery", "cart", "checkout", "finish", "margin"]}
          integer={["sessions"]}
        />
      </Panel>
      <Cards
        badge={source.future}
        entries={[
          ["Expected orders", num(sum(data, "orders"), 1)],
          ["Cumulative revenue", usd(sum(data, "revenue"))],
          ["Gross profit", usd(sum(data, "gross"))],
          ["Operating result", usd(sum(data, "result"))],
        ]}
      />
      <Panel title="Monthly revenue projection" badge={source.future}>
        <Plot
          rows={data.map((r) => ["Month " + r.month, r.revenue])}
          xlabel="Projection month"
          ylabel="Projected revenue"
          fmt={(v) => "$" + num(v)}
        />
        <Table
          headers={[
            "Month",
            "Sessions",
            "Expected orders",
            "Revenue",
            "Gross profit",
            "Operating result",
            "Cumulative revenue",
          ]}
          rows={data.map((r) => Object.values(r))}
          format={{
            1: num,
            2: (v) => num(v, 2),
            3: usd,
            4: usd,
            5: usd,
            6: usd,
          }}
          name="monthly-projection"
        />
      </Panel>
      <Panel title="Scenario comparison" badge={source.future}>
        <Table
          headers={[
            "Scenario",
            "Projected revenue",
            "Operating result",
            "First profitable month",
            "Monthly break-even orders",
          ]}
          rows={all.map(([name, rows]) => {
            const x = scenarios[name];
            return [
              name,
              sum(rows, "revenue"),
              sum(rows, "result"),
              rows.find((r) => r.result >= 0)?.month ?? "Outside horizon",
              x.aov * x.margin > 0
                ? Math.ceil(
                    (x.marketing + x.fixed) / ((x.aov * x.margin) / 100),
                  )
                : null,
            ];
          })}
          format={{ 1: usd, 2: usd }}
        />
        <button
          onClick={() =>
            download(
              "all-projection-scenarios",
              all.flatMap(([scenario, rows]) =>
                rows.map((r) => ({
                  classification: source.future,
                  scenario,
                  ...r,
                })),
              ),
            )
          }
        >
          Export all scenarios
        </button>
      </Panel>
      <p>
        Expected orders retain fractional values. Expenses recur each month.
        These projections model editable assumptions and have no statistical
        confidence interval.
      </p>
    </>
  );
}
