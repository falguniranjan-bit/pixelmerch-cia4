import { item, product, individualTotal } from "./catalog.js";
export const rates = { PIXEL10: 10, CAMPUS15: 15, WORK10: 10 };
export const initial = { lines: [], wishes: [], coupon: "", orders: [] };
export function makeLine(id, variant, quantity = 1) {
  const p = item(id);
  if (!p || !Number.isInteger(quantity) || quantity < 1 || quantity > 99)
    throw Error("Choose a quantity from 1 to 99.");
  const required = p.items ? p.items.map(product) : [p];
  for (const component of required) {
    const v = variant[component.id];
    if (!v || !component.colors.includes(v.color))
      throw Error("Choose a colour.");
    if (component.sizes.length && !component.sizes.includes(v.size))
      throw Error("Choose a size before adding to bag.");
  }
  return { id, variant, quantity, key: id + JSON.stringify(variant) };
}
export function addLine(lines, line) {
  return lines.some((l) => l.key === line.key)
    ? lines.map((l) =>
        l.key === line.key
          ? { ...l, quantity: Math.min(99, l.quantity + line.quantity) }
          : l,
      )
    : [...lines, line];
}
export const changeQuantity = (lines, key, n) =>
  lines
    .map((l) =>
      l.key === key
        ? { ...l, quantity: Math.min(99, Math.max(0, Math.trunc(n))) }
        : l,
    )
    .filter((l) => l.quantity > 0);
export const toggleWish = (ids, id) =>
  ids.includes(id) ? ids.filter((v) => v !== id) : [...ids, id];
/** @param {import('./types').CartLine[]} lines */
export function totals(lines, coupon = "") {
  let subtotal = 0,
    eligible = 0,
    savings = 0;
  for (const l of lines) {
    const p = item(l.id);
    subtotal += p.price * l.quantity;
    if (p.items) savings += (individualTotal(p) - p.price) * l.quantity;
    else eligible += p.price * l.quantity;
  }
  const discount = Math.round(
      (eligible * (Object.hasOwn(rates, coupon) ? rates[coupon] : 0)) / 100,
    ),
    net = subtotal - discount;
  const shipping = net >= 5000 || lines.length === 0 ? 0 : 499;
  return {
    subtotal,
    eligible,
    savings,
    discount,
    net,
    shipping,
    total: net + shipping,
  };
}
export function checkout(state, id) {
  if (!state.lines.length || state.orders.some((o) => o.id === id))
    return state;
  const order = {
    id,
    date: new Date().toISOString(),
    lines: state.lines,
    coupon: state.coupon,
    ...totals(state.lines, state.coupon),
  };
  return { ...state, lines: [], coupon: "", orders: [order, ...state.orders] };
}
