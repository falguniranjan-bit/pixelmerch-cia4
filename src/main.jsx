import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Heart,
  Search,
  ShoppingBag,
  X,
  Menu,
  Truck,
  Instagram,
} from "lucide-react";
import { Provider, useStore, go, variantText } from "./store";
import { products, product, item, bundles, disclaimer } from "./catalog";
import { event, eventItem, consent, configured, setConsent, syncTrackingRoute } from "./tracking";
import {
  Home,
  Shop,
  Collections,
  Bundles,
  Detail,
  Wishlist,
  Info,
  Empty,
} from "./shop";
import { Cart, Checkout, Order } from "./cart";
import { totals } from "./commerce";
import "./style.css";
const Dashboard = lazy(() => import("./bi/Dashboard.jsx"));
const nav = [
  ["", "Home"],
  ["shop", "Shop"],
  ["collections", "Collections"],
  ["bundles", "Bundles"],
  ["about", "About"],
];
function Logo() {
  return (
    <a className="logo" aria-label="PixelMerch home" href="#/">
      <img src="./branding/icon.svg" alt="" />
      Pixel<span>Merch</span>
    </a>
  );
}
function Header({ page }) {
  const [menu, M] = useState(false),
    [search, S] = useState(false),
    [q, Q] = useState(""),
    { lines, wishes, setDrawer } = useStore();
  useEffect(() => {
    const close = () => {
      M(false);
      S(false);
    };
    window.addEventListener("hashchange", close);
    return () => window.removeEventListener("hashchange", close);
  }, []);
  return (
    <>
      <div className="announcement">
        <Truck size={15} />
        Free shipping on orders $50+
        <i />
        Save 10% with <b>PIXEL10</b>
      </div>
      <header>
        <div className="navwrap">
          <Logo />
          <nav className={menu ? "shown" : ""} aria-label="Primary">
            {nav.map(([href, label]) => (
              <a
                key={label}
                className={page === href ? "active" : ""}
                href={"#/" + href}
                onClick={() => M(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="navicons">
            <button
              aria-label="Search products"
              aria-expanded={search}
              onClick={() => {
                S(!search);
                M(false);
              }}
            >
              <Search />
            </button>
            <a
              aria-label={"Wishlist, " + wishes.length + " saved"}
              href="#/wishlist"
            >
              <Heart />
            </a>
            <button
              aria-label="Open shopping cart"
              onClick={() => setDrawer(true)}
            >
              <ShoppingBag />
              <span className="count">
                {lines.reduce((s, l) => s + l.quantity, 0)}
              </span>
            </button>
            <button
              className="hamburger"
              aria-expanded={menu}
              aria-label="Toggle navigation"
              onClick={() => {
                M(!menu);
                S(false);
              }}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {search && (
          <form
            className="navsearch"
            onSubmit={(e) => {
              e.preventDefault();
              S(false);
              go("shop?q=" + encodeURIComponent(q));
            }}
          >
            <input
              autoFocus
              aria-label="Search catalogue"
              placeholder="Search the catalogue"
              value={q}
              onChange={(e) => Q(e.target.value)}
            />
            <button className="btn dark">Search</button>
          </form>
        )}
      </header>
    </>
  );
}
function Footer() {
  let instagram;
  try {
    let url = new URL(import.meta.env.VITE_INSTAGRAM_URL);
    if (
      url.protocol === "https:" &&
      ["instagram.com", "www.instagram.com"].includes(url.hostname)
    )
      instagram = url.href;
  } catch {}
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Logo />
            <p>Everyday Essentials. Elevated.</p>
          </div>
          <div>
            <h3>Store</h3>
            <a href="#/shop">Shop all</a>
            <a href="#/collections">Collections</a>
            <a href="#/bundles">Bundles</a>
          </div>
          <div>
            <h3>PixelMerch</h3>
            <a href="#/about">About us</a>
            <a href="#/privacy">Privacy & consent</a>
            <a href="#/analytics">Merch Intelligence 2.0</a>
            {instagram && (
              <a href={instagram}>
                <Instagram size={15} /> Instagram
              </a>
            )}
          </div>
        </div>
        <p className="legal">{disclaimer}</p>
      </div>
    </footer>
  );
}
function Drawer() {
  const { drawer, setDrawer, lines, couponCode } = useStore(),
    ref = useRef(null);
  useEffect(() => {
    if (!drawer) return;
    const dialog = ref.current;
    dialog.showModal();
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    event("view_cart", {
      currency: "USD",
      value: totals(lines, couponCode).net / 100,
      items: lines.map((l) =>
        eventItem(item(l.id), variantText(l), l.quantity),
      ),
    });
    return () => {
      dialog.close();
      document.body.style.overflow = original;
    };
  }, [drawer]);
  if (!drawer) return null;
  return (
    <dialog
      className="drawer"
      ref={ref}
      aria-label="Shopping cart"
      onCancel={() => setDrawer(false)}
      onClick={(e) => {
        if (
          e.target === ref.current &&
          e.clientX < ref.current.getBoundingClientRect().left
        )
          setDrawer(false);
      }}
    >
      <div className="drawer-head">
        <h2>Your cart</h2>
        <button
          className="icon"
          aria-label="Close cart"
          onClick={() => setDrawer(false)}
        >
          <X />
        </button>
      </div>
      <Cart compact />
    </dialog>
  );
}
function App() {
  const [hash, H] = useState(location.hash),
    { lines, couponCode, setDrawer } = useStore(),
    [choice, C] = useState(consent()),
    [path, search = ""] = hash.replace(/^#\/?/, "").split("?"),
    [page = "", id] = path.split("/"),
    params = new URLSearchParams(search);
  useEffect(() => {
    const change = () => {
      syncTrackingRoute();
      H(location.hash);
      C(consent());
      setDrawer(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", change);
    return () => window.removeEventListener("hashchange", change);
  }, []);
  useEffect(() => {
    syncTrackingRoute();
    const title =
      page === "product"
        ? product(id)?.name
        : page === "analytics"
          ? "Merch Intelligence 2.0"
          : page
            ? page[0].toUpperCase() + page.slice(1)
            : "Everyday Essentials";
    document.title = title + " | PixelMerch";
    event("page_view", {
      page_location: location.href,
      page_title: document.title,
    });
    if (page === "product" && product(id))
      event("view_item", {
        currency: "USD",
        value: product(id).price / 100,
        items: [eventItem(product(id))],
      });
    if (page === "bundles")
      for (const b of bundles)
        event("view_promotion", { promotion_id: b.id, promotion_name: b.name });
    if (page === "cart" || (page === "checkout" && lines.length))
      event(page === "cart" ? "view_cart" : "begin_checkout", {
        currency: "USD",
        value: totals(lines, couponCode).net / 100,
        coupon: couponCode,
        items: lines.map((l) =>
          eventItem(item(l.id), variantText(l), l.quantity),
        ),
      });
  }, [page, id]);
  if (page === "analytics")
    return (
      <Suspense
        fallback={<p className="wrap page">Loading Merch Intelligence…</p>}
      >
        <Dashboard />
      </Suspense>
    );
  const pages = {
    "": <Home />,
    shop: <Shop key={hash} params={params} />,
    product: <Detail key={id} id={id} moveSaved={params.get("from") === "wishlist"} />,
    collections: <Collections />,
    bundles: <Bundles kit={params.get("kit")} />,
    wishlist: <Wishlist />,
    cart: <Cart />,
    checkout: <Checkout />,
    order: <Order id={id} />,
    about: <Info />,
    privacy: <Info privacy />,
  };
  return (
    <>
      <a
        className="skip"
        href="#content"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("content").focus();
        }}
      >
        Skip to content
      </a>
      <Header page={page} />
      <main id="content" tabIndex="-1">
        {pages[page] || (
          <Empty
            title="Page unavailable"
            message="Explore the current collection."
          />
        )}
      </main>
      <Footer />
      <Drawer />
      {configured && !choice && page !== "privacy" && (
        <aside className="consent">
          <b>Allow anonymous shopping analytics?</b>
          <p>Your choice helps measure this academic storefront.</p>
          {["no", "yes"].map((c) => (
            <button
              key={c}
              className="btn border"
              onClick={() => {
                setConsent(c);
                C(c);
                if (c === "yes")
                  event("page_view", {
                    page_location: location.href,
                    page_title: document.title,
                  });
              }}
            >
              {c === "yes" ? "Allow" : "Decline"}
            </button>
          ))}
        </aside>
      )}
    </>
  );
}
createRoot(document.getElementById("root")).render(
  <Provider>
    <App />
  </Provider>,
);
