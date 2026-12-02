import React, { useState } from "react";
import Papa from "papaparse";
import { UploadCloud } from "lucide-react";
import {
  source,
  schemas,
  optional,
  sum,
  ratio,
  autoMap,
  validateImport,
} from "./model.js";
import { Panel, Table, Cards, num, pct, readLocal, writeLocal } from "./ui.jsx";
export const names = {
  traffic: "GA4 traffic acquisition",
  events: "GA4 events",
  device: "GA4 device performance",
  funnel: "GA4 configured funnel",
  post: "Instagram post insights",
  reel: "Instagram reel insights",
  account: "Instagram account insights",
  campaign: "Campaign results",
};
export function actualMetrics(db) {
  const traffic = db.traffic,
    events = db.events,
    event = (k) =>
      events?.some((r) => r.event_name === k)
        ? sum(
            events.filter((r) => r.event_name === k),
            "event_count",
          )
        : null;
  const users = traffic?.length === 1 ? traffic[0].total_users : null;
  return {
    sessions: traffic ? sum(traffic, "sessions") : null,
    engagement: traffic
      ? ratio(sum(traffic, "engaged_sessions"), sum(traffic, "sessions"))
      : null,
    users,
    views: event("view_item"),
    cart: event("add_to_cart"),
    checkout: event("begin_checkout"),
    complete: event("demo_order_complete"),
    social: traffic
      ? sum(
          traffic.filter((r) => /social/i.test(r.channel)),
          "sessions",
        )
      : null,
  };
}
export default function Actual({ db, setDb }) {
  const [type, setType] = useState("traffic"),
    [pending, setPending] = useState(null),
    [map, setMap] = useState({}),
    [msg, setMsg] = useState(""),
    [error, setError] = useState(false);
  const m = actualMetrics(db),
    fields = [...schemas[type], ...optional[type]];
  async function file(e) {
    const f = e.target.files[0];
    e.target.value = "";
    setPending(null);
    setMsg("");
    if (!f) return;
    try {
      if (f.size > 5000000) throw Error("Choose a CSV smaller than 5 MB.");
      const input = (await f.text()).replace(/^\uFEFF/, "");
      const result = Papa.parse(input, {
        header: true,
        comments: "#",
        skipEmptyLines: "greedy",
        transformHeader: (h) => h.trim(),
      });
      const errors = result.errors.filter(
        (e) => e.code !== "UndetectableDelimiter",
      );
      if (errors.length)
        throw Error("CSV parsing failed. " + errors[0].message);
      if (!result.data.length) throw Error("The file contains no data rows.");
      setPending(result);
      setMap(autoMap(fields, result.meta.fields));
      setError(false);
    } catch (e) {
      setMsg(e.message);
      setError(true);
    }
  }
  function commit() {
    try {
      if (schemas[type].some((k) => !map[k]))
        throw Error("Map every required field before importing.");
      if (
        new Set(Object.values(map).filter(Boolean)).size !==
        Object.values(map).filter(Boolean).length
      )
        throw Error("Each source column can be assigned once.");
      const rows = validateImport(pending.data, type, map),
        next = { ...db, [type]: rows };
      writeLocal("imports", next);
      setDb(next);
      setPending(null);
      setError(false);
      setMsg(
        "Saved " + rows.length + " validated rows for " + names[type] + ".",
      );
    } catch (e) {
      setError(true);
      setMsg(
        e.name === "QuotaExceededError"
          ? "Browser storage is full. Import a smaller aggregate report."
          : e.message,
      );
    }
  }
  return (
    <>
      {!Object.keys(db).length && (
        <div className="bi-empty">
          <UploadCloud size={32} />
          <h2>Awaiting measured performance</h2>
          <p>
            Actual analytics will appear after GA4 and social media data are
            collected and imported.
          </p>
        </div>
      )}
      <Panel title="Import a report" badge={source.actual}>
        <p>
          Use aggregate reports without personal details. An import replaces the
          selected report on this browser. Remove total rows when importing
          breakdowns. Use a single period-total row with total_users to report
          distinct visitors.
        </p>
        <div className="bi-filters">
          <label>
            Report type
            <select
              value={type}
              onChange={(e) => {
                setType(e.target.value);
                setPending(null);
                setMsg("");
              }}
            >
              {Object.keys(names).map((k) => (
                <option value={k} key={k}>
                  {names[k]}
                </option>
              ))}
            </select>
          </label>
          <a
            className="bi-link"
            download
            href={import.meta.env.BASE_URL + "templates/" + type + ".csv"}
          >
            Download CSV template
          </a>
          <label>
            Choose CSV
            <input type="file" accept=".csv,text/csv" onChange={file} />
          </label>
        </div>
        {pending && (
          <>
            <h3>Map source columns</h3>
            <div className="bi-input-grid">
              {fields.map((k) => (
                <label key={k}>
                  {k}
                  {optional[type].includes(k) ? " (optional)" : ""}
                  <select
                    value={map[k] || ""}
                    onChange={(e) => setMap({ ...map, [k]: e.target.value })}
                  >
                    <option value="">Choose a column</option>
                    {pending.meta.fields.map((h) => (
                      <option key={h}>{h}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <button className="bi-primary" onClick={commit}>
              Import {pending.data.length} rows
            </button>
          </>
        )}
        {msg && <p role={error ? "alert" : "status"}>{msg}</p>}
      </Panel>
      {Object.keys(db).length > 0 && (
        <Cards
          badge={source.actual}
          entries={Object.entries({
            Sessions: num(m.sessions),
            Users: num(m.users),
            "Engagement rate": pct(m.engagement),
            "Product view events": num(m.views),
            "Add-to-cart events": num(m.cart),
            "Checkout events": num(m.checkout),
            "Demo completions": num(m.complete),
            "Social referral sessions": num(m.social),
          })}
        />
      )}
      {db[type]?.length > 0 && (
        <Panel title={names[type]} badge={source.actual}>
          <p>
            {num(db[type].length)} imported rows. Reach remains at the supplied
            reporting grain because audiences can overlap.
          </p>
          <Table
            headers={Object.keys(db[type][0])}
            rows={db[type].map((r) => Object.values(r))}
            name={names[type]}
          />
        </Panel>
      )}
    </>
  );
}
