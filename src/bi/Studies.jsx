import React, { useMemo, useState } from "react";
import {
  source,
  ga,
  historical as hist,
  generate,
  sum,
  ratio,
  metrics,
  group,
  compareCampaigns,
  campaigns,
  utm,
} from "./model.js";
import {
  Badge,
  Panel,
  Cards,
  Bars,
  Plot,
  Select,
  Table,
  num,
  usd,
  pct,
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
function LinkBuilder() {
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
export default function Studies({ page }) {
  const [f, set] = useState({});
  const change = (k, v) => set({ ...f, [k]: v }),
    salesPage = page === "sales",
    socialPage = page === "social",
    campaignPage = page === "campaigns";
  const match = (r) =>
    (!f.start || r.date >= f.start) &&
    (!f.end || r.date <= f.end) &&
    (!f.campaign || r.campaign === f.campaign);
  const sales = records.sales.filter(
      (r) =>
        match(r) &&
        (!f.category || r.category === f.category) &&
        (!f.product || r.product === f.product),
    ),
    social = records.social.filter(
      (r) => match(r) && (!f.platform || r.platform === f.platform),
    );
  const { sales: value, orders, aov, delivered } = metrics(sales),
    posts = social.length,
    clicks = sum(social, "clicks"),
    engagement = sum(social, "engagement"),
    reach = sum(social, "reach"),
    cc = compareCampaigns(sales, social);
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
        {salesPage &&
          ["category", "product"].map((k) => (
            <Select
              key={k}
              all
              label={k === "category" ? "Categories" : "Products"}
              options={unique(records.sales, k)}
              value={f[k] || ""}
              set={(v) => change(k, v)}
            />
          ))}
        {socialPage && (
          <Select
            all
            label="Platforms"
            options={unique(records.social, "platform")}
            value={f.platform || ""}
            set={(v) => change("platform", v)}
          />
        )}
        <button onClick={() => set({})}>Reset filters</button>
      </div>
      {salesPage && (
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
      )}
      {socialPage && (
        <>
          <Cards
            badge={source.sim}
            entries={[
              ["Posts", num(posts)],
              ["Summed post reach", num(reach)],
              ["Impressions", num(sum(social, "impressions"))],
              ["Link clicks", num(clicks)],
              ["Likes", num(sum(social, "likes"))],
              ["Comments", num(sum(social, "comments"))],
              ["Shares", num(sum(social, "shares"))],
              ["Saves", num(sum(social, "saves"))],
              ["Engagement / post reach", pct(ratio(engagement, reach))],
              ["Clicks per post", num(posts ? clicks / posts : null, 2)],
            ]}
          />
          <Panel title="Daily content interactions" badge={source.sim}>
            <Plot rows={dates(social, "engagement")} ylabel="Interactions" />
          </Panel>
          <div className="bi-split">
            {["platform", "content", "campaign"].map((k) => (
              <Panel key={k} title={"Link clicks by " + k} badge={source.sim}>
                <Bars rows={group(social, k, "clicks")} />
              </Panel>
            ))}
          </div>
          <p>
            Engagement rate divides total likes, comments, shares and saves by
            summed post reach. A viewer can be counted in several posts.
          </p>
        </>
      )}
      {campaignPage && (
        <>
          <Cards
            badge={source.sim}
            entries={[
              ["Delivered sales", usd(value)],
              ["Campaign clicks", num(clicks)],
              ["Posts", num(posts)],
            ]}
          />
          <Panel title="Sales and social response" badge={source.sim}>
            <Plot
              scatter
              rows={cc.map((r) => [r.clicks, r.sales, r.campaign])}
              xlabel="Link clicks"
              ylabel="Delivered sales"
              fmt={(v) => "$" + num(v)}
            />
            <Table
              headers={[
                "Campaign",
                "Sales",
                "Clicks",
                "Sales share",
                "Click share",
                "Clicks per post",
              ]}
              rows={cc.map((r) => [
                r.campaign,
                r.sales,
                r.clicks,
                ratio(r.sales, value),
                ratio(r.clicks, clicks),
                r.posts ? r.clicks / r.posts : null,
              ])}
              format={{ 1: usd, 2: num, 3: pct, 4: pct, 5: (v) => num(v, 2) }}
            />
          </Panel>
          <p>
            Delivered sales and post clicks are aggregated independently by
            campaign. Individual purchases cannot be attributed to clicks.
          </p>
          <Panel title="Previously reported campaigns" badge={source.past}>
            <Table
              headers={["Campaign", "Clicks", "Delivered sales", "Posts"]}
              rows={hist.campaigns}
              format={{ 1: num, 2: usd, 3: num }}
            />
          </Panel>
          <LinkBuilder />
          <a className="bi-link" href="#/analytics/actual">
            Import actual campaign results
          </a>
        </>
      )}
    </>
  );
}
