import { useState, useMemo } from "react";

/* External checkout visibility (opened from CartPanel via CustomEvent, no props) */
let checkoutOpen = false;
const checkoutListeners = new Set();

export function subscribeCheckout(callback) {
  checkoutListeners.add(callback);
  return () => checkoutListeners.delete(callback);
}

export function getCheckoutOpen() {
  return checkoutOpen;
}

export function setCheckoutOpen(value) {
  checkoutOpen = value;
  checkoutListeners.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("amazon-open-checkout", () => setCheckoutOpen(true));
}

function addDays(base, days) {
  const d = new Date(base);
  d.setDate(d.getDate() + days);
  return d;
}

function formatDateShort(d) {
  return d.toLocaleDateString("en-ZA", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function randomOrderNumber() {
  const a = String(Math.floor(100 + Math.random() * 900));
  const b = String(Math.floor(1000000 + Math.random() * 9000000));
  const c = String(Math.floor(1000000 + Math.random() * 9000000));
  return `${a}-${b}-${c}`;
}

function CheckoutPage({ cart, onContinueShopping }) {
  const [step, setStep] = useState("form");
  const [fullName, setFullName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [province, setProvince] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [delivery, setDelivery] = useState("standard");
  const [orderNumber, setOrderNumber] = useState("");
  const [deliveryEstimate, setDeliveryEstimate] = useState("");

  const itemsSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart]
  );

  const shippingFee = delivery === "express" ? 99 : 0;
  const orderTotal = itemsSubtotal + shippingFee;

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    const now = new Date();
    let estimate;
    if (delivery === "standard") {
      const from = addDays(now, 3);
      const to = addDays(now, 5);
      estimate = `${formatDateShort(from)} – ${formatDateShort(to)}`;
    } else {
      const from = addDays(now, 1);
      const to = addDays(now, 2);
      estimate = `${formatDateShort(from)} – ${formatDateShort(to)}`;
    }
    setOrderNumber(randomOrderNumber());
    setDeliveryEstimate(estimate);
    setStep("confirmation");
  };

  const handleContinueShopping = () => {
    setStep("form");
    onContinueShopping();
  };

  if (step === "confirmation") {
    return (
      <div className="checkout-root" role="dialog" aria-labelledby="checkout-confirm-title">
        <header className="checkout-top-nav">
          <span className="checkout-logo-amazon">amazon</span>
          <span className="checkout-logo-subtitle">Checkout</span>
        </header>

        <div className="checkout-main-wrap">
          <div className="checkout-card checkout-confirm-card">
            <div className="checkout-confirm-icon" aria-hidden>
              ✓
            </div>
            <h1 id="checkout-confirm-title" className="checkout-confirm-heading">
              Thank you, your order has been placed
            </h1>
            <p className="checkout-confirm-muted">
              A confirmation email has been sent to the address associated with your
              account.
            </p>
            <dl className="checkout-confirm-details">
              <div>
                <dt>Order number</dt>
                <dd>{orderNumber}</dd>
              </div>
              <div>
                <dt>Estimated delivery</dt>
                <dd>{deliveryEstimate}</dd>
              </div>
            </dl>
            <button
              type="button"
              className="checkout-btn-primary checkout-btn-full"
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-root" role="dialog" aria-labelledby="checkout-form-title">
      <header className="checkout-top-nav">
        <span className="checkout-logo-amazon">amazon</span>
        <span className="checkout-logo-subtitle">Secure checkout</span>
      </header>

      <div className="checkout-main-wrap">
        <h1 id="checkout-form-title" className="checkout-page-title">
          Checkout
        </h1>

        <div className="checkout-layout">
          <form className="checkout-card checkout-form-card" onSubmit={handlePlaceOrder}>
            <h2 className="checkout-card-title">Shipping address</h2>

            <label className="checkout-field">
              <span>Full name</span>
              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                autoComplete="name"
              />
            </label>
            <label className="checkout-field">
              <span>Street address</span>
              <input
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                autoComplete="street-address"
              />
            </label>
            <label className="checkout-field">
              <span>City</span>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                required
                autoComplete="address-level2"
              />
            </label>
            <label className="checkout-field">
              <span>Province</span>
              <input
                value={province}
                onChange={(e) => setProvince(e.target.value)}
                required
                autoComplete="address-level1"
              />
            </label>
            <label className="checkout-field">
              <span>Postal code</span>
              <input
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                required
                autoComplete="postal-code"
              />
            </label>

            <h2 className="checkout-card-title checkout-section-gap">Delivery option</h2>
            <div className="checkout-delivery-options">
              <label className="checkout-radio-row">
                <input
                  type="radio"
                  name="delivery"
                  value="standard"
                  checked={delivery === "standard"}
                  onChange={() => setDelivery("standard")}
                />
                <span className="checkout-radio-body">
                  <strong>Standard</strong>
                  <span className="checkout-radio-meta">3–5 business days · Free</span>
                </span>
              </label>
              <label className="checkout-radio-row">
                <input
                  type="radio"
                  name="delivery"
                  value="express"
                  checked={delivery === "express"}
                  onChange={() => setDelivery("express")}
                />
                <span className="checkout-radio-body">
                  <strong>Express</strong>
                  <span className="checkout-radio-meta">1–2 business days · R99</span>
                </span>
              </label>
            </div>

            <button type="submit" className="checkout-btn-primary checkout-btn-full checkout-place-btn">
              Place Order
            </button>
          </form>

          <aside className="checkout-card checkout-summary-card">
            <h2 className="checkout-card-title">Order summary</h2>
            <ul className="checkout-summary-items">
              {cart.map((item) => (
                <li key={item.id} className="checkout-summary-line">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="checkout-summary-thumb"
                  />
                  <div className="checkout-summary-line-text">
                    <span className="checkout-summary-title">{item.title}</span>
                    <span className="checkout-summary-qty">Qty {item.quantity}</span>
                  </div>
                  <span className="checkout-summary-price">
                    R{(item.price * item.quantity).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>

            <div className="checkout-summary-divider" />

            <div className="checkout-summary-row">
              <span>Subtotal ({cart.reduce((n, i) => n + i.quantity, 0)} items)</span>
              <span>R{itemsSubtotal.toLocaleString()}</span>
            </div>
            <div className="checkout-summary-row">
              <span>Shipping</span>
              <span>{delivery === "express" ? "R99.00" : "R0.00"}</span>
            </div>
            <div className="checkout-summary-divider" />
            <div className="checkout-summary-row checkout-summary-total">
              <span>Order total</span>
              <span>R{orderTotal.toLocaleString()}</span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;
