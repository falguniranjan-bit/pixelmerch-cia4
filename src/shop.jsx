import { useState, useEffect } from "react";
import {
  Heart,
  Plus,
  Search,
  SlidersHorizontal,
  ShoppingBag,
  Layers,
  Package,
  Truck,
  ShieldCheck,
  Tag,
  Grid2X2,
  Check,
  X,
  Mail,
  Instagram,
} from "lucide-react";
import { useStore, go } from "./store";
import {
  products,
  product,
  bundles,
  individualTotal,
  categories,
  lifestyles,
  imagePath,
  money,
  filterProducts,
  disclaimer,
} from "./catalog";
import { event, eventItem, consent, setConsent } from "./tracking";
export const link = (path) => "#/" + path;
export function Pic({ id, ...props }) {
  return (
    <img
      src={imagePath(id)}
      alt={product(id)?.name || "PixelMerch everyday essentials"}
      {...props}
    />
  );
}
export function Card({ p, moveSaved }) {
  const { wishes, wish, quick } = useStore();
  return (
    <article className="product-card">
      <div className="photo">
        <a
          href={link("product/" + p.id)}
          onClick={() => event("select_item", { items: [eventItem(p)] })}
        >
          <Pic id={p.id} loading="lazy" />
        </a>
        <button
          className={"save " + (wishes.includes(p.id) ? "saved" : "")}
          onClick={() => wish(p.id)}
          aria-label={
            (wishes.includes(p.id) ? "Remove from" : "Add to") +
            " wishlist: " +
            p.name
          }
        >
          <Heart size={17} />
        </button>
      </div>
      <div className="card-meta">{p.category}</div>
      <h3>
        <a href={link("product/" + p.id)} onClick={() => event("select_item", {items: [eventItem(p)]})}>{p.name}</a>
      </h3>
      <div className="price-row">
        <strong>{money(p.price)}</strong>
        <button className={moveSaved ? "move-saved" : ""} onClick={() => quick(p.id, moveSaved)} aria-label={(moveSaved ? "Move to cart: " : "Quick add ") + p.name}>
          {moveSaved ? "Move to cart" : <Plus size={17} />}
        </button>
      </div>
    </article>
  );
}
export function Grid({ list, listName, moveSaved = false }) {
  const ids = list.map(p => p.id).join(",");
  useEffect(() => {
    if (!listName || !ids) return;
    const timer = setTimeout(() => event("view_item_list", {item_list_name: listName, items: ids.split(",").map(id => eventItem(product(id)))}), 300);
    return () => clearTimeout(timer);
  }, [listName, ids]);
  return (
  <div className="product-grid">
    {list.map((p) => (
      <Card key={p.id} p={p} moveSaved={moveSaved} />
    ))}
  </div>
  );
}
const tabs = [
  "Featured",
  "New arrivals",
  "Campus essentials",
  "Work essentials",
];
export function Home() {
  const [tab, setTab] = useState("Featured"),
    [sub, setSub] = useState(false);
  const list =
    tab === "Featured"
      ? ["backpack", "tee", "bottle", "notebook"].map(product)
      : tab === "New arrivals"
        ? [...products].reverse().slice(0, 4)
        : filterProducts({ category: tab });
  return (
    <>
      <section className="hero">
        <img
          className="hero-img"
          src={imagePath("backpack")}
          fetchPriority="high"
          alt="PixelMerch backpack"
        />
        <div className="heroinner">
          <span className="hero-label">
            <i /> THE EVERYDAY COLLECTION
          </span>
          <h1>
            Everyday essentials.
            <br />
            <em>Elevated.</em>
          </h1>
          <p>
            Apparel, drinkware and carry goods designed for life
            <br className="wide" /> on campus, at work and everywhere in
            between.
          </p>
          <div className="hero-actions">
            <a className="btn violet" href={link("shop")}>
              <ShoppingBag size={17} />
              Shop now
            </a>
            <a className="btn outline-light" href={link("collections")}>
              Explore collections
            </a>
          </div>
        </div>
      </section>
      <div className="perks">
        {[
          [Truck, "Free shipping", "On orders $50+"],
          [Layers, "Bundle & save", "Curated essential kits"],
          [Tag, "Student-friendly", "Everyday pricing"],
        ].map(([Icon, title, sub]) => (
          <div key={title}>
            <Icon />
            <span>
              <b>{title}</b>
              <small>{sub}</small>
            </span>
          </div>
        ))}
      </div>
      <section className="wrap section">
        <div className="section-heading"><h2>Shop by lifestyle</h2></div>
        <div className="lifestyle-grid">
          {lifestyles.map(({name, category, image, description}) => (
            <a key={name} href={link("shop?category=" + encodeURIComponent(category))}>
              <Pic id={image} alt="" loading="lazy" />
              <div><h3>{name}</h3><p>{description}</p></div>
            </a>
          ))}
        </div>
      </section>
      <section className="wrap section">
        <div className="section-heading">
          <div>
            <span className="kicker">THE PIXELMERCH EDIT</span>
            <h2>Shop the essentials</h2>
          </div>
          <a className="text-link" href={link("shop")}>
            View all products
          </a>
        </div>
        <div className="tabs">
          {tabs.map((t) => (
            <button aria-pressed={t === tab} key={t} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
        <Grid list={list} listName={tab} />
      </section>
      <section className="wrap section">
        <div className="section-heading">
          <h2>Shop by category</h2>
          <a className="text-link" href={link("collections")}>
            All collections
          </a>
        </div>
        <CollectionTiles names={categories.slice(0, 5)} />
      </section>
      <section className="bundle-feature wrap">
        <div>
          <span className="kicker">CAMPUS ESSENTIALS</span>
          <h2>One kit for the day.</h2>
          <p>
            Your everyday tee, Hydro Bottle and Focus Notebook, together for{" "}
            {money(bundles[0].price)}.
          </p>
          <a className="btn violet" href={link("bundles")}>
            Shop bundles
          </a>
        </div>
        <div className="trio">
          {bundles[0].items.map((id) => (
            <Pic key={id} id={id} />
          ))}
        </div>
      </section>
      <section className="wrap split section">
        <div>
          <span className="kicker">OUR STORY</span>
          <h2>Designed for daily life.</h2>
          <p>
            PixelMerch brings a digital design sensibility to the things you
            wear, carry and use every day.
          </p>
          <a className="text-link" href={link("about")}>
            Meet PixelMerch
          </a>
        </div>
        <div>
          <Mail />
          <h3>News from PixelMerch</h3>
          <p>Try our newsletter signup with a demonstration address.</p>
          <button
            className="btn dark"
            onClick={() => setSub(true)}
            disabled={sub}
          >
            {sub ? "Demo signup confirmed" : "Try demo signup"}
          </button>
        </div>
      </section>
    </>
  );
}
const covers = ["tee", "bottle", "cap", "backpack", "notebook", "tote", "mug"];
function CollectionTiles({ names }) {
  return (
    <div className="tiles">
      {names.map((c) => (
        <a key={c} href={link("shop?category=" + encodeURIComponent(c))}>
          <Pic id={covers[categories.indexOf(c)]} loading="lazy" />
          <strong>{c}</strong>
        </a>
      ))}
    </div>
  );
}
export function Collections() {
  return (
    <section className="wrap page">
      <span className="kicker">PIXELMERCH STORE</span>
      <h1>Collections</h1>
      <p>Explore the edit by category or by the way you spend your day.</p>
      <CollectionTiles names={categories} />
    </section>
  );
}
export function Shop({ params }) {
  const [query, Q] = useState(params.get("q") || ""),
    [category, C] = useState(params.get("category") || ""),
    [max, M] = useState(5000),
    [sort, S] = useState("Featured");
  const list = filterProducts({ query, category, max, sort });
  useEffect(() => {
    if (!query.trim()) return;
    const timer = setTimeout(
      () => event("search", { search_term: query.trim() }),
      650,
    );
    return () => clearTimeout(timer);
  }, [query]);
  return (
    <section className="wrap page">
      <span className="kicker">THE CATALOGUE</span>
      <h1>{category || "Shop all essentials"}</h1>
      <div className="filters">
        <label>
          Search products
          <div className="search-field">
            <Search size={18} />
            <input
              type="search"
              value={query}
              onChange={(e) => Q(e.target.value)}
              placeholder="Search the catalogue"
            />
          </div>
        </label>
        <label>
          Collection
          <select value={category} onChange={(e) => C(e.target.value)}>
            <option value="">All collections</option>
            {[...categories, lifestyles[2].category].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label>
          Max price · {money(max)}
          <input
            type="range"
            min="0"
            max="5000"
            step="1"
            value={max}
            onChange={(e) => M(+e.target.value)}
          />
        </label>
        <label>
          Sort by
          <select value={sort} onChange={(e) => S(e.target.value)}>
            {[
              "Featured",
              "Price: low to high",
              "Price: high to low",
              "Product name",
              "New arrivals",
            ].map((x) => (
              <option key={x}>{x}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="section-heading">
        <p>
          {list.length} {list.length === 1 ? "product" : "products"}
        </p>
        <button
          className="plain"
          onClick={() => {
            Q("");
            C("");
            M(5000);
            S("Featured");
          }}
        >
          Clear filters
        </button>
      </div>
      {list.length ? (
        <Grid list={list} listName="Catalogue" />
      ) : (
        <Empty
          title="No matching products"
          message="Try another search or clear your filters."
        />
      )}
    </section>
  );
}
export function Empty({ title, message }) {
  return (
    <div className="empty">
      <ShoppingBag />
      <h2>{title}</h2>
      <p>{message}</p>
      <a className="btn violet" href={link("shop")}>
        Shop all products
      </a>
    </div>
  );
}
export function Wishlist() {
  const { wishes } = useStore();
  return (
    <section className="wrap page">
      <span className="kicker">YOUR COLLECTION</span>
      <h1>Wishlist</h1>
      {wishes.length ? (
        <Grid list={products.filter((p) => wishes.includes(p.id))} moveSaved />
      ) : (
        <Empty
          title="Save your favourites"
          message="Use the heart on any product to keep it here for later."
        />
      )}
    </section>
  );
}
const swatches = {
  Black: "#242629",
  White: "#fafafa",
  Indigo: "#6660ce",
  Charcoal: "#48484c",
  Teal: "#23998e",
  Beige: "#d3bea2",
  Grey: "#949aa1",
  Natural: "#ddd0b8",
};
export function Variants({ p, v, change }) {
  return (
    <>
      <fieldset>
        <legend>Colour · {v.color}</legend>
        <div className="options">
          {p.colors.map((c) => (
            <button
              type="button"
              key={c}
              className="swatch"
              aria-pressed={c === v.color}
              aria-label={c}
              title={c}
              style={{ background: swatches[c] }}
              onClick={() => change({ ...v, color: c })}
            />
          ))}
        </div>
      </fieldset>
      {p.sizes.length > 0 && (
        <fieldset>
          <legend>Size{v.size ? " · " + v.size : ""}</legend>
          <div className="options">
            {p.sizes.map((s) => (
              <button
                type="button"
                key={s}
                aria-pressed={s === v.size}
                onClick={() => change({ ...v, size: s })}
              >
                {s}
              </button>
            ))}
          </div>
        </fieldset>
      )}
    </>
  );
}
export function Detail({ id, moveSaved }) {
  const p = product(id),
    { add, wish, wishes } = useStore(),
    [v, V] = useState({ color: p?.colors[0] }),
    [n, N] = useState(1),
    [error, E] = useState("");
  const recommended = bundles.find((b) => b.items.includes(id));
  if (!p)
    return (
      <Empty
        title="Product unavailable"
        message="Browse the current catalogue."
      />
    );
  return (
    <section className="wrap page">
      <a className="crumb" href={link("shop")}>
        Shop / {p.category}
      </a>
      <div className="detail">
        <div className="detail-photo">
          <Pic id={id} />
        </div>
        <div>
          <span className="kicker">
            {p.category} · {p.sku}
          </span>
          <h1>{p.name}</h1>
          <strong className="large-price">{money(p.price)}</strong>
          <p>{p.description}</p>
          <Variants
            p={p}
            v={v}
            change={(next) => {
              V(next);
              E("");
            }}
          />
          <label>
            Quantity
            <input
              className="qty"
              type="number"
              min="1"
              max="99"
              value={n}
              onChange={(e) => N(Number(e.target.value))}
            />
          </label>
          <div className="actions product-actions">
            <button
              className="btn violet"
              onClick={() => {
                try {
                  add(id, { [id]: v }, n, moveSaved);
                } catch (err) {
                  E(err.message);
                }
              }}
            >
              <ShoppingBag size={17} />
              Add to cart
            </button>
            <button className="btn border" onClick={() => wish(id)}>
              <Heart size={17} />
              {wishes.includes(id) ? "Saved" : "Wishlist"}
            </button>
          </div>
          {error && <p role="alert">{error}</p>}
          <details open>
            <summary>Proposed specifications</summary>
            <p>{p.spec}. Product image shows the concept design.</p>
          </details>
          <details>
            <summary>Simulated delivery</summary>
            <p>
              Standard delivery is $4.99, or free on merchandise totals of $50
              after discounts. This academic store simulates fulfilment.
            </p>
          </details>
          {recommended ? (
            <div className="product-kit">
              <h3>{recommended.name}</h3>
              <p>{money(recommended.price)} · Save {money(individualTotal(recommended) - recommended.price)} versus buying separately.</p>
              <a className="text-link" href={link("bundles?kit=" + recommended.id)}>Explore this bundle</a>
            </div>
          ) : <a className="text-link" href={link("bundles")}>Explore bundle savings</a>}
        </div>
      </div>
      <h2>Related essentials</h2>
      <Grid
        list={products
          .filter((x) => x.id !== id)
          .sort(
            (a, b) =>
              Number(b.category === p.category) -
              Number(a.category === p.category),
          )
          .slice(0, 4)}
      />
    </section>
  );
}
function BundleCard({ b }) {
  const { add } = useStore(),
    [vs, change] = useState(
      Object.fromEntries(
        b.items.map((id) => [id, { color: product(id).colors[0] }]),
      ),
    ),
    [error, E] = useState(""),
    total = individualTotal(b);
  return (
    <article className="bundle-card">
      <div className="trio">
        {b.items.map((id) => (
          <Pic key={id} id={id} />
        ))}
      </div>
      <div className="bundle-info">
        <span className="kicker">
          SAVE {Math.round(100 * (1 - b.price / total))}%
        </span>
        <h2>{b.name}</h2>
        <p>{b.description}</p>
        <p>
          <strong>{money(b.price)}</strong> <s>{money(total)}</s> · Save{" "}
          {money(total - b.price)}
        </p>
        {b.items.map((id) => (
          <details key={id} open={product(id).sizes.length > 0}>
            <summary>{product(id).name}</summary>
            <Variants
              p={product(id)}
              v={vs[id]}
              change={(v) => {
                change({ ...vs, [id]: v });
                E("");
              }}
            />
          </details>
        ))}
        <button
          className="btn violet"
          onClick={() => {
            try {
              add(b.id, vs);
              event("select_promotion", {
                promotion_id: b.id,
                promotion_name: b.name,
              });
            } catch (err) {
              E(err.message);
            }
          }}
        >
          Add bundle to cart
        </button>
        {error && <p role="alert">{error}</p>}
      </div>
    </article>
  );
}
export function Bundles({ kit }) {
  const featured = bundles.find((b) => b.id === kit);
  const ordered = featured ? [featured, ...bundles.filter((b) => b !== featured)] : bundles;
  return (
    <section className="wrap page">
      <span className="kicker">CURATED SETS</span>
      <h1>Bundle & save</h1>
      <p>
        Pick your colours and sizes. Each kit includes its own bundle discount.
      </p>
      <div className="bundle-grid">
        {ordered.map((b) => (
          <BundleCard key={b.id} b={b} />
        ))}
      </div>
    </section>
  );
}
export function Info({ privacy = false }) {
  const [choice, C] = useState(consent());
  return (
    <article className="wrap page prose">
      <span className="kicker">PIXELMERCH</span>
      <h1>{privacy ? "Privacy & analytics" : "About PixelMerch"}</h1>
      {privacy ? (
        <>
          <h2>Your browser storage</h2>
          <p>
            Your shopping cart, wishlist, demonstration orders, consent
            preference and imported analytics stay in this browser. Clearing
            site data removes them.
          </p>
          <h2>Analytics consent</h2>
          <p>
            With permission, a configured Google Analytics 4 property receives
            browsing and shopping events. Demo orders use a custom event.
            Checkout uses a fictional delivery profile and never asks for
            personal or payment details.
          </p>
          <p>
            Current choice:{" "}
            {choice === "yes"
              ? "Allowed"
              : choice === "no"
                ? "Declined"
                : "Undecided"}
          </p>
          <div className="actions">
            {["yes", "no"].map((x) => (
              <button
                className="btn border"
                key={x}
                onClick={() => {
                  setConsent(x);
                  C(x);
                  if (x === "yes")
                    event("page_view", { page_location: location.href });
                }}
              >
                {x === "yes" ? "Allow analytics" : "Decline analytics"}
              </button>
            ))}
          </div>
        </>
      ) : (
        <>
          <h2>Everyday Essentials. Elevated.</h2>
          <p>
            PixelMerch designs affordable lifestyle essentials for students,
            young professionals and technology enthusiasts. The collection pairs
            functional materials with a restrained digital identity.
          </p>
          <h2>From analysis to implementation</h2>
          <p>
            This Christ University MBA Business Analytics project applies
            findings from two earlier assignments on the Google Merchandise
            Store. Product discovery, mobile shopping, transparent bundles and a
            short demonstration checkout address the historical funnel findings.
          </p>
          <p>{disclaimer}</p>
        </>
      )}
    </article>
  );
}
