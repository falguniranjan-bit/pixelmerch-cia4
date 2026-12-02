import { mkdirSync, writeFileSync } from "node:fs";
import {
  generate,
  schemas,
  source,
  assumptions,
  project,
  ga,
  historical,
} from "./model.js";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../../public/", import.meta.url));
for (const path of ["templates", "data"])
  mkdirSync(root + path, { recursive: true });
const csv = (rows) =>
  [Object.keys(rows[0]), ...rows.map(Object.values)]
    .map((row) =>
      row.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(","),
    )
    .join("\n");
const records = generate();
for (const [key, rows] of Object.entries(records))
  writeFileSync(
    root + "data/reconstructed-" + key + ".csv",
    csv(rows.map((r) => ({ classification: source.sim, ...r }))),
  );
for (const [key, fields] of Object.entries(schemas))
  writeFileSync(root + "templates/" + key + ".csv", fields.join(",") + "\n");
writeFileSync(
  root + "data/scenarios.csv",
  csv(
    Object.entries(assumptions).flatMap(([scenario, a]) =>
      project(a, 12).map((r) => ({
        classification: source.future,
        scenario,
        ...a,
        ...r,
      })),
    ),
  ),
);
writeFileSync(
  root + "data/historical-reference.json",
  JSON.stringify({ [source.ga]: ga, [source.past]: historical }, null, 2),
);
