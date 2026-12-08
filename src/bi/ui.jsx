import React, { useState } from "react";
import Papa from "papaparse";
import { Download, ArrowUpDown } from "lucide-react";
export const num = (v, d = 0) =>
  v == null
    ? "Unavailable"
    : Number(v).toLocaleString("en-US", { maximumFractionDigits: d });
export const usd = (v) =>
  v == null
    ? "Unavailable"
    : new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(v);
export const pct = (v) => (v == null ? "Unavailable" : num(v, 2) + "%");
export function Badge({ children }) {
  return <span className="bi-badge">{children}</span>;
}
export function Panel({ title, badge, children }) {
  return (
    <section className="bi-panel">
      <div className="bi-panel-head">
        <h2>{title}</h2>
        {badge && <Badge>{badge}</Badge>}
      </div>
      {children}
    </section>
  );
}
export function Cards({ entries, badge }) {
  return (
    <div className="bi-cards">
      {entries.map(([k, v]) => (
        <div className="bi-kpi" key={k}>
          <span>{k}</span>
          <strong>{v}</strong>
          {badge && <Badge>{badge}</Badge>}
        </div>
      ))}
    </div>
  );
}
export function Select({ label, value, options, set, all = false }) {
  return (
    <label>
      {label}
      <select aria-label={label} value={value} onChange={(e) => set(e.target.value)}>
        {all && <option value="">All {label.toLowerCase()}</option>}
        {options.map((x) => (
          <option key={x}>{x}</option>
        ))}
      </select>
    </label>
  );
}
export function download(name, rows) {
  const csv = Papa.unparse(rows, { escapeFormulae: true });
  const href = URL.createObjectURL(
    new Blob([csv], { type: "text/csv;charset=utf-8" }),
  );
  const a = document.createElement("a");
  a.href = href;
  a.download = name + ".csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}
export function Table({ headers, rows, name = "Report", badge, format = {}, rowFormat = {} }) {
  const [sort, setSort] = useState(null);
  let data = [...rows];
  if (sort)
    data.sort(
      (a, b) =>
        String(a[sort[0]] ?? "").localeCompare(String(b[sort[0]] ?? ""), "en", {
          numeric: true,
        }) * sort[1],
    );
  return (
    <div className="bi-table-block">
      <div className="bi-table-tools">
        {badge && <Badge>{badge}</Badge>}
        <button
          className="bi-small"
          disabled={!rows.length}
          onClick={() => download(name, { fields: headers, data })}
        >
          <Download size={14} /> CSV
        </button>
      </div>
      <div className="bi-scroll">
        <table>
          <thead>
            <tr>
              {headers.map((k, i) => (
                <th
                  key={k}
                  aria-sort={
                    sort?.[0] === i
                      ? sort[1] === 1
                        ? "ascending"
                        : "descending"
                      : "none"
                  }
                >
                  <button
                    onClick={() => setSort([i, sort?.[0] === i ? -sort[1] : 1])}
                  >
                    {k} <ArrowUpDown size={12} />
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((r, j) => (
              <tr key={j}>
                {r.map((v, i) => (
                  <td key={i}>
                    {rowFormat[i] ? rowFormat[i](v, r) : format[i] ? format[i](v) : (v ?? "Unavailable")}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && <p>No matching records.</p>}
    </div>
  );
}
export function Bars({ rows, fmt = num }) {
  const max = Math.max(1, ...rows.map((x) => Math.abs(x[1])));
  return (
    <div className="bi-bars">
      {rows.map(([k, v]) => (
        <div tabIndex="0" key={k} title={k + " · " + fmt(v)}>
          <span>{k}</span>
          <i>
            <b
              style={{
                width: (Math.abs(v) / max) * 100 + "%",
                background: v < 0 ? "#b54158" : undefined,
              }}
            />
          </i>
          <strong>{fmt(v)}</strong>
        </div>
      ))}
      {!rows.length && <p>No matching records.</p>}
    </div>
  );
}
export function Plot({
  rows,
  scatter = false,
  xlabel = "Date",
  ylabel = "Value",
  fmt = num,
}) {
  const [active, set] = useState(null);
  if (!rows.length) return <p>No matching records.</p>;
  const ys = rows.map((x) => x[1]),
    xs = rows.map((x, i) => (scatter ? x[0] : i)),
    lo = Math.min(0, ...ys),
    hi = Math.max(1, ...ys),
    xlo = Math.min(...xs),
    xhi = Math.max(...xs),
    px = (v) => 75 + Math.max(0, (v - xlo) / (xhi - xlo || 1)) * 550,
    py = (v) => 190 - ((v - lo) / (hi - lo)) * 150,
    coords = rows.map((r, i) => [px(xs[i]), py(r[1])]);
  return (
    <figure className="bi-plot">
      <svg
        viewBox="0 0 670 225"
        role="img"
        aria-label={ylabel + " by " + xlabel}
      >
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <line
              x1="75"
              x2="625"
              y1={40 + 50 * i}
              y2={40 + 50 * i}
              stroke="#dce3ed"
            />
            <text x="66" y={45 + 50 * i} textAnchor="end">
              {fmt(hi - (i * (hi - lo)) / 3)}
            </text>
          </g>
        ))}
        {!scatter && (
          <polyline
            points={coords.map((x) => x.join(",")).join(" ")}
            fill="none"
            stroke="#6366f1"
            strokeWidth="3"
          />
        )}
        {coords.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={scatter ? 7 : 4}
            fill={active === i ? "#14b8a6" : "#5558d5"}
            tabIndex="0"
            onFocus={() => set(i)}
            onMouseEnter={() => set(i)}
            onBlur={() => set(null)}
            onMouseLeave={() => set(null)}
          >
            <title>
              {rows[i][2] || rows[i][0]} · {fmt(rows[i][1])}
            </title>
          </circle>
        ))}
        <text x="75" y="215">
          {scatter ? num(xlo) : rows[0][0]}
        </text>
        <text x="625" y="215" textAnchor="end">
          {scatter ? num(xhi) : rows.at(-1)[0]}
        </text>
      </svg>
      <figcaption>
        {active != null && rows[active]
          ? String(rows[active][2] || rows[active][0]) +
            " · " +
            fmt(rows[active][1])
          : xlabel + " / " + ylabel}
      </figcaption>
    </figure>
  );
}
export function NumberFields({
  values,
  set,
  labels,
  percents = [],
  integer = [],
}) {
  return (
    <div className="bi-input-grid">
      {Object.entries(labels).map(([k, label]) => (
        <label key={k}>
          {label}
          <input
            type="number"
            min={k === "growth" ? -100 : 0}
            max={percents.includes(k) ? 100 : undefined}
            step={integer.includes(k) ? 1 : 0.01}
            value={values[k]}
            onChange={(e) => {
              const n = Number(e.target.value);
              if (Number.isFinite(n))
                set({
                  ...values,
                  [k]: Math.min(
                    percents.includes(k) ? 100 : Number.MAX_SAFE_INTEGER,
                    Math.max(
                      k === "growth" ? -100 : 0,
                      integer.includes(k) ? Math.floor(n) : n,
                    ),
                  ),
                });
            }}
          />
        </label>
      ))}
    </div>
  );
}
export function readLocal(k, fallback) {
  try {
    return JSON.parse(localStorage.getItem("pm-bi-" + k)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function writeLocal(k, v) {
  localStorage.setItem("pm-bi-" + k, JSON.stringify(v));
}
