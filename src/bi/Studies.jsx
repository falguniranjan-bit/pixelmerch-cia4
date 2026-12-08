import React, { useMemo, useState } from "react";
import {
  source,
  ga,
  historical as hist,
  generate,
  sum,
  metrics,
  group,
  campaigns,
  utm,
} from "./model.js";
import {
  Panel,
  Cards,
  Bars,
  Plot,
  Select,
  num,
  usd,
} from "./ui.jsx";
const records = generate();
const unique = (rows, k) => [...new Set(rows.map((r) => r[k]))].sort();
const plan = [
  "pixel_launch",
  "campus_essentials",
  "bundle_save",
  "work_smarter",
  "website_launch",
];
export function LinkBuilder() {
  const [base, setBase] = useState(
      location.origin + location.pathname + "#/shop",
    ),
    [channel, setChannel] = useState("Instagram"),
    [custom, other] = useState(""),
    [medium, setMedium] = useState("social"),
    [campaign, setCampaign] = useState(plan[0]),
    [content, setContent] = useState(""),
    [message, setMessage] = useState("");
  let url = "";
  try {
    if (channel !== "Other" || custom.trim())
      url = utm(
        base,
        channel === "Other"
          ? custom
          : channel.toLowerCase().replaceAll(" ", "_"),
        medium,
        campaign,
        content,
      );
  } catch {}
  return (
    <Panel title="Campaign link builder">
      <div className="bi-input-grid">
        <label>
          Landing address
          <input value={base} onChange={(e) => setBase(e.target.value)} />
        </label>
        <Select
          label="Referral channel"
          options={[
            "Instagram",
            "WhatsApp",
            "Direct sharing",
            "Facebook",
            "Other",
          ]}
          value={channel}
          set={setChannel}
        />
        {channel === "Other" && (
          <label>
            Custom source
            <input value={custom} onChange={(e) => other(e.target.value)} />
          </label>
        )}
        <label>
          Medium
          <input value={medium} onChange={(e) => setMedium(e.target.value)} />
        </label>
        <Select
          label="Planned campaign"
          options={plan}
          value={campaign}
          set={setCampaign}
        />
        <label>
          Creative / content
          <input value={content} onChange={(e) => setContent(e.target.value)} />
        </label>
      </div>
      <output>
        {url || "Enter a valid HTTP(S) destination and referral source."}
      </output>
      <button
        className="bi-primary"
        disabled={!url}
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(url);
            setMessage("Link copied.");
          } catch {
            setMessage("Select and copy the URL above.");
          }
        }}
      >
        Copy tracking URL
      </button>
      <span role="status"> {message}</span>
    </Panel>
  );
}
export default function Studies() {
  const [f, set] = useState({});
  const change = (k, v) => set({ ...f, [k]: v });
  const match = (r) =>
    (!f.start || r.date >= f.start) &&
    (!f.end || r.date <= f.end) &&
    (!f.campaign || r.campaign === f.campaign);
  const sales = records.sales.filter(
      (r) =>
        match(r) &&
        (!f.category || r.category === f.category) &&
        (!f.product || r.product === f.product),
    );
  const { sales: value, orders, aov, delivered } = metrics(sales);
  const dates = (rows, k) =>
    group(rows, "date", k).sort((a, b) => a[0].localeCompare(b[0]));
  return (
    <>
      <div className="bi-filters">
        <label>
          From
          <input
            type="date"
            value={f.start || ""}
            min={ga.period[0]}
            max={f.end || ga.period[1]}
            onChange={(e) => change("start", e.target.value)}
          />
        </label>
        <label>
          Through
          <input
            type="date"
            min={f.start || ga.period[0]}
            max={ga.period[1]}
            value={f.end || ""}
            onChange={(e) => change("end", e.target.value)}
          />
        </label>
        <Select
          all
          label="Campaigns"
          options={campaigns}
          value={f.campaign || ""}
          set={(v) => change("campaign", v)}
        />
        {["category", "product"].map((k) => (
            <Select
              key={k}
              all
              label={k === "category" ? "Categories" : "Products"}
              options={unique(records.sales, k)}
              value={f[k] || ""}
              set={(v) => change(k, v)}
            />
          ))}
        <button onClick={() => set({})}>Reset filters</button>
      </div>
      <>
          <Cards
            badge={source.sim}
            entries={[
              ["Delivered sales", usd(value)],
              ["Total synthetic orders", num(new Set(sales.map(row => row.orderId)).size)],
              ["Delivered orders", num(orders)],
              ["Average order value", usd(aov)],
              ["Discount on delivered lines", usd(sum(delivered, "discount"))],
            ]}
          />
          <Panel title="Daily delivered sales" badge={source.sim}>
            <Plot
              rows={dates(delivered, "net")}
              ylabel="USD"
              fmt={(v) => "$" + num(v)}
            />
          </Panel>
          <div className="bi-split">
            {[
              ["Category sales", "category"],
              ["Product sales", "product"],
              ["Campaign sales", "campaign"],
            ].map(([t, k]) => (
              <Panel key={k} title={t} badge={source.sim}>
                <Bars rows={group(delivered, k, "net")} fmt={usd} />
              </Panel>
            ))}
            <Panel title="Order status" badge={source.sim}>
              <Bars
                rows={group(
                  [...new Map(sales.map((r) => [r.orderId, r])).values()],
                  "status",
                )}
              />
            </Panel>
          </div>
          <Panel title="Delivered order value distribution" badge={source.sim}>
            <Bars
              rows={group(
                group(delivered, "orderId", "net").map(([, v]) => ({
                  band:
                    v < 25
                      ? "Under $25"
                      : v < 50
                        ? "$25–49.99"
                        : v < 100
                          ? "$50–99.99"
                          : "$100 and above",
                })),
                "band",
              )}
            />
          </Panel>
          <Panel title="CIA 2 reference totals" badge={source.past}>
            <p>
              {num(hist.orders)} delivered orders generated {usd(hist.sales)} in
              the supplied analysis. The detailed reconstruction yields
              different totals.
            </p>
          </Panel>
      </>
    </>
  );
}
