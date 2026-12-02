import { createContext, useContext, useEffect, useRef, useState } from "react";
import { item, product } from "./catalog";
import {
  initial,
  makeLine,
  addLine,
  changeQuantity,
  toggleWish,
  checkout,
  rates,
} from "./commerce";
import { event, eventItem } from "./tracking";
export const Store = createContext(null);
export const useStore = () => useContext(Store);
export const go = (path) => {
  location.hash = "/" + path;
};
export function read() {
  try {
    return {
      ...initial,
      ...JSON.parse(localStorage.getItem("pm-store") || "{}"),
    };
  } catch {
    return initial;
  }
}
export function Provider({ children }) {
  const [state, set] = useState(read),
    ref = useRef(state),
    [drawer, setDrawer] = useState(false),
    [notice, setNotice] = useState(""),
    timer = useRef(0);
  function update(next) {
    localStorage.setItem("pm-store", JSON.stringify(next));
    ref.current = next;
    set(next);
  }
  useEffect(() => {
    const sync = (e) => {
      if (e.key === "pm-store") {
        ref.current = read();
        set(ref.current);
      }
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  function notify(msg) {
    setNotice(msg);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setNotice(""), 2500);
  }
  function add(id, variants, n = 1, moveSaved = false) {
    const line = makeLine(id, variants, n),
      s = ref.current,
      p = item(id);
    update({ ...s, lines: addLine(s.lines, line), wishes: moveSaved ? s.wishes.filter(saved => saved !== id) : s.wishes });
    event("add_to_cart", {
      currency: "USD",
      value: (p.price * n) / 100,
      items: [eventItem(p, variantText(line), n)],
    });
    setDrawer(true);
  }
  function quick(id, moveSaved = false) {
    const p = product(id);
    if (p.sizes.length) {
      go("product/" + id + (moveSaved ? "?from=wishlist" : ""));
      return;
    }
    add(id, { [id]: { color: p.colors[0] } }, 1, moveSaved);
  }
  function wish(id) {
    const s = ref.current,
      wishes = toggleWish(s.wishes, id);
    update({ ...s, wishes });
    if (wishes.includes(id))
      event("add_to_wishlist", {
        currency: "USD",
        value: item(id).price / 100,
        items: [eventItem(item(id))],
      });
    notify(wishes.includes(id) ? "Saved to wishlist" : "Removed from wishlist");
  }
  function quantity(key, n) {
    const s = ref.current,
      l = s.lines.find((x) => x.key === key);
    if (!l) return;
    if (n < l.quantity)
      event("remove_from_cart", {
        currency: "USD",
        value: (item(l.id).price * (l.quantity - n)) / 100,
        items: [eventItem(item(l.id), variantText(l), l.quantity - n)],
      });
    if (n > l.quantity)
      event("add_to_cart", {
        currency: "USD",
        value: (item(l.id).price * (n - l.quantity)) / 100,
        items: [eventItem(item(l.id), variantText(l), n - l.quantity)],
      });
    update({ ...s, lines: changeQuantity(s.lines, key, n) });
  }
  function coupon(code) {
    const cleaned = code.trim().toUpperCase();
    if (cleaned && !Object.hasOwn(rates, cleaned)) return false;
    update({ ...ref.current, coupon: cleaned });
    return true;
  }
  function finish() {
    if (navigator.locks) return navigator.locks.request("pm-demo-checkout", completeStoredCart);
    completeStoredCart();
  }
  function completeStoredCart() {
    const s = read();
    if (!s.lines.length) return;
    const id = "PM-" + crypto.randomUUID(),
      next = checkout(s, id);
    update(next);
    const o = next.orders[0];
    event("demo_order_complete", {
      transaction_id: id,
      currency: "USD",
      value: o.total / 100,
      shipping: o.shipping / 100,
      coupon: o.coupon,
      items: o.lines.map((l) =>
        eventItem(item(l.id), variantText(l), l.quantity),
      ),
    });
    go("order/" + id);
  }
  return (
    <Store.Provider
      value={{
        ...state,
        drawer,
        setDrawer,
        add,
        quick,
        wish,
        quantity,
        couponCode: state.coupon,
        applyCoupon: coupon,
        finish,
        notify,
      }}
    >
      {children}
      <span role="status" className={notice ? "toast" : "sr"}>
        {notice}
      </span>
    </Store.Provider>
  );
}
export const variantText = (l) =>
  Object.entries(l.variant)
    .map(
      ([id, v]) =>
        (item(l.id).items ? product(id).title + " · " : "") +
        [v.color, v.size].filter(Boolean).join(" / "),
    )
    .join(" · ");
