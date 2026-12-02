import React, { useState } from "react";
import Papa from "papaparse";
import { Panel, Table, usd, readLocal, writeLocal } from "./ui.jsx";
const url = "https://www.census.gov/retail/eCommerce.html",
  merch =
    "https://www.microsoftmerchandise.com/p/microsoft-black-pocket-print-standard-t-shirt/17790341/";
const headers = [
  "Topic",
  "Value",
  "Unit",
  "Geography",
  "Source",
  "Published",
  "Collected",
  "URL",
];
const census = (topic, value, unit) => [
  topic,
  value,
  unit,
  "United States",
  "U.S. Census Bureau",
  "2026-11-19",
  "2026-11-29",
  url,
];
const sources = [
  census("Q3 2026 ecommerce sales", 347.3, "billion USD, seasonally adjusted"),
  census("Year-on-year ecommerce growth", 10.4, "percent"),
  census("Ecommerce share of retail sales", 17.9, "percent"),
];
const topics = [
  [
    "Mobile commerce",
    "Test mobile product discovery and checkout against desktop using the configured funnel.",
  ],
  [
    "Social commerce",
    "Compare Instagram referral sessions by tagged campaign and creative.",
  ],
  [
    "Merchandise retail",
    "Use comparable USD list prices as a reference and test willingness to pay separately.",
  ],
  [
    "Sustainable products",
    "Test demand for reusable drinkware and totes. Verify material claims before publication.",
  ],
  [
    "Student purchasing",
    "Compare Campus Kit uptake and contribution under the student offer.",
  ],
  [
    "Competitive threats",
    "Monitor shipping thresholds, product availability and competitor promotions.",
  ],
];
const adobe = "https://news.adobe.com/news/2026/01/adobe-holiday-shopping-season";
const shoppingResearch = [
  ["Smartphone share of online spending, Nov–Dec 2025",56.4,"% of online spend","United States","Adobe Analytics","2026-01-07","2026-12-02",adobe],
  ["Social media referrals, Nov–Dec 2025",4.6,"% of online revenue","United States","Adobe Analytics","2026-01-07","2026-12-02",adobe],
  ["Planned 2026 college clothing and accessory purchases",182.39,"USD per college shopper, survey mean","United States","NRF / Prosper Insights & Analytics","2026-07-14","2026-12-02","https://nrf.com/media-center/press-releases/majority-of-back-to-school-shoppers-get-a-head-start-on-the-season"],
  ["2025 sales of branded goods marketed as sustainable",25.4,"% of branded sales in 36 studied CPG categories","United States","NYU Stern / Circana","April 2026","2026-12-02","https://www.stern.nyu.edu/sites/default/files/2026-04/SMSI%202025%20Slides%20to%20share.%20FINAL%20%281%29.pdf"],
];
export default function Market() {
  const [rows, set] = useState(() => readLocal("market", [])),
    [message, msg] = useState("");
  async function upload(e) {
    const f = e.target.files[0];
    e.target.value = "";
    if (!f) return;
    try {
      const r = Papa.parse(await f.text(), {
        header: true,
        skipEmptyLines: "greedy",
      });
      if (r.errors.length || !r.data.length)
        throw Error("Provide a CSV with at least one complete row.");
      const valid = r.data.map((row, i) => {
        if (
          headers.some((h) => !row[h]?.trim()) ||
          !/^https?:\/\//i.test(row.URL) ||
          !["Published", "Collected"].every((h) =>
            /^\d{4}-\d{2}-\d{2}$/.test(row[h]),
          )
        )
          throw Error(
            "Check source, dates and required columns in row " + (i + 2) + ".",
          );
        return headers.map((h) => row[h]);
      });
      writeLocal("market", valid);
      set(valid);
      msg("Saved source records for local review.");
    } catch (err) {
      msg(err.message);
    }
  }
  return (
    <>
      <Panel title="US ecommerce benchmark" badge="External market research">
        <p>
          Seasonally adjusted retail ecommerce sales reached $347.3 billion in
          the third quarter of 2026. The series is measured in current dollars
          and covers the United States.
        </p>
        <Table
          headers={headers}
          rows={sources}
          format={{
            7: (v) => (
              <a href={v} target="_blank" rel="noreferrer">
                Census release
              </a>
            ),
          }}
        />
      </Panel>
      <Panel title="Competitor pricing" badge="Retailer price observation">
        <Table
          headers={[
            "Competitor",
            "Category",
            "Reference product",
            "Price",
            "Currency",
            "Collected",
            "PixelMerch proposed",
            "Source",
          ]}
          rows={[
            [
              "Microsoft Merchandise Store",
              "Apparel",
              "Microsoft Black S Pocket Print Standard T-Shirt",
              30,
              "USD",
              "2026-11-29",
              19.99,
              merch,
            ],
          ]}
          format={{
            3: usd,
            6: usd,
            7: (v) => (
              <a href={v} target="_blank" rel="noreferrer">
                Retailer listing
              </a>
            ),
          }}
        />
        <p>
          US storefront list price per shirt. Publication date unavailable.
          Shipping and taxes excluded.
        </p>
      </Panel>
      <Panel title="Shopping behaviour" badge="External market research">
        <Table headers={headers} rows={shoppingResearch} format={{7: v => <a href={v} target="_blank" rel="noreferrer">Read research</a>}}/>
        <p>Use the holiday channel shares to design mobile and social campaign tests. The college survey measures planned spending. The sustainability study covers packaged goods and cannot establish demand for PixelMerch apparel.</p>
      </Panel>
      <Panel title="Research opportunities">
        <Table headers={["Market topic", "Question to test"]} rows={topics} />
      </Panel>
      <Panel title="Add market evidence" badge="User-supplied market research">
        <p>
          Upload a sourced CSV using the columns in the template. New imports
          replace the local research supplement.
        </p>
        <a
          className="bi-link"
          href={import.meta.env.BASE_URL + "templates/market.csv"}
          download
        >
          Download template
        </a>
        <label>
          Market evidence CSV
          <input type="file" accept=".csv" onChange={upload} />
        </label>
        <p role="status">{message}</p>
        {rows.length > 0 && (
          <Table
            headers={headers}
            rows={rows}
            format={{
              7: (v) => (
                <a href={v} target="_blank" rel="noreferrer">
                  Source
                </a>
              ),
            }}
          />
        )}
      </Panel>
    </>
  );
}
