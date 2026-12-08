import { useState } from "react";
import {
  Truck,
  Minus,
  Plus,
  Trash2,
  ShoppingBag,
  CheckCircle,
  MapPin,
} from "lucide-react";
import { item, products, money, disclaimer } from "./catalog";
import { useStore, variantText } from "./store";
import { totals } from "./commerce";
import { Pic, Empty, Grid } from "./shop";
export function Lines({ lines, editable = false }) {
  const { quantity } = useStore();
  return (
    <div>
      {lines.map((l) => {
        const p = item(l.id);
        return (
          <div className="cartline" key={l.key}>
            <Pic id={p.items ? p.items[0] : p.id} />
            <div>
              <strong>{p.name}</strong>
              <small>{variantText(l)}</small>
              {editable ? (
                <div className="stepper">
                  <button
                    aria-label={"Decrease " + p.name}
                    onClick={() => quantity(l.key, l.quantity - 1)}
                  >
                    <Minus size={14} />
                  </button>
                  <span>{l.quantity}</span>
                  <button
                    aria-label={"Increase " + p.name}
                    disabled={l.quantity === 99}
                    onClick={() => quantity(l.key, l.quantity + 1)}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              ) : (
                <small>Quantity {l.quantity}</small>
              )}
            </div>
            <div>
              <b>{money(p.price * l.quantity)}</b>
              {editable && (
                <button
                  className="icon"
                  aria-label={"Remove " + p.name}
                  onClick={() => quantity(l.key, 0)}
                >
                  <Trash2 size={16} />
                </button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
function Summary({ t, code }) {
  return (
    <dl className="totals">
      <div>
        <dt>Merchandise subtotal</dt>
        <dd>{money(t.subtotal)}</dd>
      </div>
      {t.savings > 0 && (
        <div>
          <dt>Bundle savings included</dt>
          <dd>{money(t.savings)}</dd>
        </div>
      )}
      {code && (
        <div>
          <dt>{code} discount</dt>
          <dd>−{money(t.discount)}</dd>
        </div>
      )}
      <div>
        <dt>Simulated shipping</dt>
        <dd>{t.shipping ? money(t.shipping) : "Free"}</dd>
      </div>
      <div className="total">
        <dt>Total</dt>
        <dd>{money(t.total)}</dd>
      </div>
    </dl>
  );
}
export function Cart({ compact = false }) {
  const { lines, couponCode, applyCoupon, setDrawer } = useStore(),
    [code, C] = useState(couponCode),
    [error, E] = useState(""),
    t = totals(lines, couponCode);
  const extras = products
    .filter(
      (p) =>
        !lines.some((l) => l.id === p.id || item(l.id).items?.includes(p.id)),
    )
    .slice(-2);
  return (
    <section className={compact ? "" : "wrap page"}>
      {!compact && <h1>Shopping cart</h1>}
      {!lines.length ? (
        <Empty
          title="Your cart is empty"
          message="Explore everyday essentials to start your demo order."
        />
      ) : (
        <>
          <div className={compact ? "" : "cart-layout"}>
            <div>
              <p className="shipping">
                <Truck size={18} />
                {t.net >= 5000
                  ? "Your order qualifies for free shipping."
                  : money(5000 - t.net) + " away from free shipping."}
              </p>
              <progress
                value={Math.min(t.net, 5000)}
                max="5000"
                aria-label="Free shipping progress"
              />
              <Lines lines={lines} editable />
            </div>
            <div className="summary">
              <h2>Order summary</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  E(
                    applyCoupon(code)
                      ? ""
                      : "Invalid promotional code. Try PIXEL10 or CAMPUS15.",
                  );
                }}
              >
                <label>
                  Promotional code
                  <div className="inline">
                    <input
                      value={code}
                      onChange={(e) => C(e.target.value)}
                      placeholder="Enter code"
                    />
                    <button className="btn border">Apply</button>
                  </div>
                </label>
                {error && <small role="alert">{error}</small>}
                {couponCode && (
                  <button
                    className="plain"
                    type="button"
                    onClick={() => {
                      applyCoupon("");
                      C("");
                      E("");
                    }}
                  >
                    Remove {couponCode}
                  </button>
                )}
              </form>
              <Summary t={t} code={couponCode} />
              <a
                href="#/checkout"
                className="btn violet fill"
                onClick={() => setDrawer(false)}
              >
                Proceed to checkout
              </a>
              <a
                href={compact ? "#/cart" : "#/shop"}
                className="btn border fill"
                onClick={() => setDrawer(false)}
              >
                {compact ? "View full cart" : "Continue shopping"}
              </a>
            </div>
          </div>
          {!compact && extras.length > 0 && (
            <>
              <h2>Complete your kit</h2>
              <Grid list={extras} />
            </>
          )}
        </>
      )}
    </section>
  );
}
export function Checkout() {
  const { lines, couponCode, finish } = useStore();
  if (!lines.length)
    return (
      <div className="wrap page">
        <Empty
          title="Your cart is empty"
          message="Add a product to begin a demo checkout."
        />
      </div>
    );
  return (
    <section className="wrap page">
      <span className="kicker">DEMONSTRATION ORDER</span>
      <h1>Guest checkout</h1>
      <ol className="checkout-steps" aria-label="Checkout progress">
        <li><a href="#/cart">1. Cart</a></li>
        <li aria-current="step">2. Review order</li>
        <li>3. Confirmation</li>
      </ol>
      <p className="checkout-note">Educational simulation. No account, payment or personal details required.</p>
      <div className="cart-layout">
        <div>
          <div className="profile">
            <MapPin />
            <div>
              <h3>Demo delivery profile</h3>
              <p>
                Campus Studio · Demonstration recipient
                <br />
                University collection desk · Simulated delivery
              </p>
            </div>
          </div>
          <Lines lines={lines} />
        </div>
        <div className="summary checkout-summary">
          <h2>Review order</h2>
          <Summary t={totals(lines, couponCode)} code={couponCode} />
          <button className="btn violet fill" onClick={finish}>
            Complete Demo Order
          </button>
        </div>
      </div>
      <p className="legal">{disclaimer}</p>
    </section>
  );
}
export function Order({ id }) {
  const { orders } = useStore(),
    o = orders.find((x) => x.id === id);
  if (!o)
    return (
      <Empty
        title="Order unavailable"
        message="Demo orders are saved in the browser where you completed checkout."
      />
    );
  return (
    <section className="wrap page receipt">
      <CheckCircle size={38} color="#168775" />
      <h1>Demo order confirmed</h1>
      <p>Your demonstration order has been saved on this device.</p>
      <small>Order ID · {id}</small>
      <Lines lines={o.lines} />
      <Summary t={o} code={o.coupon} />
      <a className="btn violet" href="#/shop">
        Continue shopping
      </a>
    </section>
  );
}
