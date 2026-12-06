export const instagramTypes = ["account", "post", "reel"];

const date = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return false;
  const parsed = new Date(value);
  return (
    Number.isFinite(+parsed) && parsed.toISOString().slice(0, 10) === value
  );
};
const whole = (value) => Number.isSafeInteger(value) && value >= 0;

export function publicInstagram(rows, type, from, to) {
  if (!instagramTypes.includes(type) || !date(from) || !date(to) || from > to)
    throw Error("Use a valid insight type and reporting period.");
  if (
    !Array.isArray(rows) ||
    !rows.length ||
    (type === "account" && rows.length !== 1)
  )
    throw Error(
      "Account reach requires one export total for the selected period. Post or reel summaries require imported rows.",
    );
  const unique = new Set();
  for (const row of rows) {
    if (!whole(row.reach) || !whole(row.engagement))
      throw Error("Use whole nonnegative reach and interaction totals.");
    if (type !== "account") {
      const id = row[type + "_id"];
      if (!id || unique.has(id))
        throw Error("Each post or reel needs one unique imported row.");
      unique.add(id);
    }
  }
  const reach = rows.reduce((sum, row) => sum + row.reach, 0);
  const interactions = rows.reduce((sum, row) => sum + row.engagement, 0);
  if (!whole(reach) || !whole(interactions))
    throw Error("Totals exceed the supported range.");
  return { type, from, to, records: rows.length, reach, interactions };
}

export function validatePublicInstagram(value) {
  if (!Array.isArray(value))
    throw Error("The public Instagram file must be an array.");
  const seen = new Set();
  return value.map((row) => {
    if (
      !row ||
      Object.keys(row).sort().join() !==
        "from,interactions,reach,records,to,type" ||
      !instagramTypes.includes(row.type) ||
      !date(row.from) ||
      !date(row.to) ||
      row.from > row.to ||
      !whole(row.reach) ||
      !whole(row.interactions) ||
      !whole(row.records) ||
      !row.records ||
      (row.type === "account" && row.records !== 1)
    )
      throw Error("Unexpected or invalid public Instagram fields.");
    const key = [row.type, row.from, row.to].join();
    if (seen.has(key)) throw Error("Duplicate published report period.");
    seen.add(key);
    return row;
  });
}
