import { useState } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream: #faf7f2;
    --warm-white: #fff9f2;
    --ink: #1a1410;
    --ink-soft: #3d342a;
    --muted: #9c8e82;
    --accent: #d4521a;
    --accent-light: #f5ddd0;
    --accent-dark: #a33e10;
    --sage: #7a9e7e;
    --border: #e8e0d6;
    --shadow: 0 2px 20px rgba(26,20,16,0.08);
    --shadow-hover: 0 8px 40px rgba(26,20,16,0.14);
    --radius: 16px;
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: var(--cream);
    color: var(--ink);
    min-height: 100vh;
  }

  .page {
    min-height: 100vh;
    background:
      radial-gradient(ellipse at 10% 10%, rgba(212,82,26,0.06) 0%, transparent 50%),
      radial-gradient(ellipse at 90% 80%, rgba(122,158,126,0.08) 0%, transparent 50%),
      var(--cream);
    padding: 0;
  }

  /* Header */
  .header {
    background: var(--warm-white);
    border-bottom: 1px solid var(--border);
    padding: 18px 40px;
    display: flex;
    align-items: center;
    gap: 12px;
    position: sticky;
    top: 0;
    z-index: 10;
    backdrop-filter: blur(8px);
  }

  .brand {
    font-family: 'Playfair Display', serif;
    font-size: 26px;
    font-weight: 700;
    color: var(--accent);
    letter-spacing: -0.5px;
  }

  .brand-tag {
    font-size: 12px;
    background: var(--accent-light);
    color: var(--accent);
    padding: 3px 10px;
    border-radius: 20px;
    font-weight: 600;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .header-steps {
    margin-left: auto;
    display: flex;
    gap: 6px;
    align-items: center;
    font-size: 13px;
    color: var(--muted);
    font-weight: 500;
  }

  .step-dot {
    width: 8px; height: 8px;
    border-radius: 50%;
    background: var(--border);
  }
  .step-dot.active { background: var(--accent); }
  .step-dot.done { background: var(--sage); }

  /* Layout */
  .layout {
    max-width: 1100px;
    margin: 0 auto;
    padding: 40px 24px;
    display: grid;
    grid-template-columns: 1fr 380px;
    gap: 32px;
    align-items: start;
  }

  @media (max-width: 840px) {
    .layout { grid-template-columns: 1fr; padding: 24px 16px; }
    .header { padding: 16px 20px; }
  }

  /* Section Card */
  .card {
    background: var(--warm-white);
    border-radius: var(--radius);
    border: 1px solid var(--border);
    box-shadow: var(--shadow);
    overflow: hidden;
    margin-bottom: 20px;
    transition: box-shadow 0.2s;
  }

  .card:hover { box-shadow: var(--shadow-hover); }

  .card-header {
    padding: 22px 28px 18px;
    border-bottom: 1px solid var(--border);
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .card-num {
    width: 30px; height: 30px;
    background: var(--accent);
    color: #fff;
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 13px;
    font-weight: 700;
    flex-shrink: 0;
  }

  .card-title {
    font-family: 'Playfair Display', serif;
    font-size: 19px;
    font-weight: 600;
    color: var(--ink);
  }

  .card-body { padding: 24px 28px; }

  /* Form Fields */
  .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
  .form-full { margin-bottom: 16px; }

  label {
    display: block;
    font-size: 12px;
    font-weight: 600;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.6px;
    margin-bottom: 7px;
  }

  input, select, textarea {
    width: 100%;
    padding: 13px 16px;
    border: 1.5px solid var(--border);
    border-radius: 10px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    color: var(--ink);
    background: #fff;
    outline: none;
    transition: border-color 0.18s, box-shadow 0.18s;
    appearance: none;
  }

  input:focus, select:focus, textarea:focus {
    border-color: var(--accent);
    box-shadow: 0 0 0 3px rgba(212,82,26,0.12);
  }

  input::placeholder { color: #c4b8ae; }

  .field-icon-wrap {
    position: relative;
  }

  .field-icon-wrap input {
    padding-left: 44px;
  }

  .field-icon {
    position: absolute;
    left: 14px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 17px;
    pointer-events: none;
  }

  /* Payment Methods */
  .pay-options {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .pay-option {
    border: 2px solid var(--border);
    border-radius: 12px;
    padding: 16px 20px;
    cursor: pointer;
    transition: all 0.18s;
    display: flex;
    align-items: center;
    gap: 16px;
    background: #fff;
  }

  .pay-option:hover { border-color: var(--accent); background: var(--accent-light); }
  .pay-option.selected { border-color: var(--accent); background: var(--accent-light); }

  .pay-option input[type="radio"] { display: none; }

  .pay-icon {
    font-size: 26px;
    width: 44px;
    height: 44px;
    background: var(--cream);
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    flex-shrink: 0;
  }

  .pay-label {
    font-weight: 600;
    font-size: 15px;
    color: var(--ink);
  }

  .pay-desc {
    font-size: 12.5px;
    color: var(--muted);
    margin-top: 2px;
  }

  .pay-badge {
    margin-left: auto;
    font-size: 11px;
    font-weight: 700;
    background: var(--sage);
    color: #fff;
    padding: 3px 9px;
    border-radius: 20px;
    letter-spacing: 0.3px;
  }

  /* Card fields */
  .card-fields {
    margin-top: 16px;
    padding: 18px;
    background: var(--cream);
    border-radius: 10px;
    border: 1px dashed var(--border);
    animation: fadeSlide 0.25s ease;
  }

  @keyframes fadeSlide {
    from { opacity: 0; transform: translateY(-8px); }
    to { opacity: 1; transform: translateY(0); }
  }

  /* Order Summary */
  .summary-card {
    position: sticky;
    top: 100px;
    background: var(--warm-white);
    border-radius: var(--radius);
    border: 1px solid var(--border);
    box-shadow: var(--shadow);
    overflow: hidden;
  }

  .summary-header {
    background: var(--ink);
    color: #fff;
    padding: 20px 24px;
    font-family: 'Playfair Display', serif;
    font-size: 18px;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .summary-items { padding: 20px 24px; border-bottom: 1px solid var(--border); }

  .item {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 12px 0;
    border-bottom: 1px solid var(--border);
  }

  .item:last-child { border-bottom: none; }

  .item-img {
    width: 52px; height: 52px;
    border-radius: 10px;
    object-fit: cover;
    flex-shrink: 0;
    display: flex; align-items: center; justify-content: center;
    font-size: 26px;
    background: var(--cream);
    border: 1px solid var(--border);
  }

  .item-name {
    font-weight: 500;
    font-size: 14px;
    color: var(--ink);
    line-height: 1.4;
  }

  .item-qty {
    font-size: 12px;
    color: var(--muted);
    margin-top: 2px;
  }

  .item-price {
    margin-left: auto;
    font-weight: 700;
    font-size: 15px;
    color: var(--ink);
    white-space: nowrap;
  }

  .summary-totals { padding: 18px 24px; }

  .total-row {
    display: flex;
    justify-content: space-between;
    font-size: 14px;
    color: var(--muted);
    margin-bottom: 10px;
  }

  .total-row.grand {
    font-size: 18px;
    font-weight: 700;
    color: var(--ink);
    font-family: 'Playfair Display', serif;
    margin-top: 14px;
    padding-top: 14px;
    border-top: 2px solid var(--border);
  }

  .total-row.grand span:last-child { color: var(--accent); }

  .discount-tag {
    color: var(--sage);
    font-weight: 600;
  }

  /* Place Order Button */
  .btn-order {
    display: block;
    width: calc(100% - 48px);
    margin: 0 24px 24px;
    padding: 16px;
    background: var(--accent);
    color: #fff;
    font-family: 'DM Sans', sans-serif;
    font-size: 16px;
    font-weight: 700;
    border: none;
    border-radius: 12px;
    cursor: pointer;
    letter-spacing: 0.4px;
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
  }

  .btn-order::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,255,255,0.12) 0%, transparent 100%);
    pointer-events: none;
  }

  .btn-order:hover { background: var(--accent-dark); transform: translateY(-1px); box-shadow: 0 6px 24px rgba(212,82,26,0.35); }
  .btn-order:active { transform: translateY(0); }
  .btn-order:disabled { opacity: 0.5; cursor: not-allowed; transform: none; box-shadow: none; }

  .secure-note {
    text-align: center;
    font-size: 12px;
    color: var(--muted);
    padding-bottom: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 5px;
  }

  /* Success Overlay */
  .success-overlay {
    position: fixed;
    inset: 0;
    background: rgba(26,20,16,0.6);
    backdrop-filter: blur(6px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    animation: fadeIn 0.3s ease;
  }

  @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

  .success-box {
    background: #fff;
    border-radius: 24px;
    padding: 48px 52px;
    text-align: center;
    max-width: 420px;
    width: 90%;
    box-shadow: 0 24px 80px rgba(26,20,16,0.25);
    animation: popIn 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
  }

  @keyframes popIn {
    from { opacity: 0; transform: scale(0.85) translateY(20px); }
    to { opacity: 1; transform: scale(1) translateY(0); }
  }

  .success-icon {
    width: 80px; height: 80px;
    background: linear-gradient(135deg, var(--sage), #5a8a60);
    border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    font-size: 36px;
    margin: 0 auto 24px;
    animation: bounceIn 0.5s 0.2s cubic-bezier(0.34,1.56,0.64,1) both;
  }

  @keyframes bounceIn {
    from { transform: scale(0); }
    to { transform: scale(1); }
  }

  .success-title {
    font-family: 'Playfair Display', serif;
    font-size: 28px;
    font-weight: 700;
    color: var(--ink);
    margin-bottom: 10px;
  }

  .success-sub {
    font-size: 15px;
    color: var(--muted);
    line-height: 1.6;
    margin-bottom: 24px;
  }

  .order-id {
    background: var(--cream);
    border-radius: 10px;
    padding: 14px 20px;
    font-size: 13px;
    color: var(--ink-soft);
    margin-bottom: 28px;
    border: 1px solid var(--border);
  }

  .order-id strong { color: var(--accent); font-size: 15px; display: block; margin-top: 4px; }

  .btn-done {
    background: var(--ink);
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 14px 36px;
    font-family: 'DM Sans', sans-serif;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;
  }

  .btn-done:hover { background: var(--accent); }

  /* Estimated delivery */
  .delivery-badge {
    background: linear-gradient(135deg, #fff8f4, #fff2eb);
    border: 1px solid #f0d0be;
    border-radius: 10px;
    padding: 12px 18px;
    margin: 0 24px 20px;
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 13px;
    color: var(--ink-soft);
  }

  .delivery-badge span:first-child { font-size: 20px; }
  .delivery-badge strong { color: var(--accent); }

  /* Promo */
  .promo-wrap {
    display: flex;
    gap: 10px;
    margin: 12px 24px 0;
    padding-bottom: 16px;
    border-bottom: 1px solid var(--border);
  }

  .promo-input {
    flex: 1;
    padding: 10px 14px;
    border: 1.5px solid var(--border);
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    outline: none;
    transition: border-color 0.18s;
  }

  .promo-input:focus { border-color: var(--accent); }

  .promo-btn {
    padding: 10px 18px;
    background: var(--ink);
    color: #fff;
    border: none;
    border-radius: 8px;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.18s;
    white-space: nowrap;
  }

  .promo-btn:hover { background: var(--accent); }

  .promo-ok {
    font-size: 12px;
    color: var(--sage);
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 4px;
    padding: 4px 0 0;
  }

  .tag { display: inline-block; padding: 2px 8px; border-radius: 20px; font-size: 11px; font-weight: 700; }
  .tag-orange { background: var(--accent-light); color: var(--accent); }
`;

const ITEMS = [
  { id: 1, emoji: "🎧", name: "Wireless Noise-Cancelling Headphones", qty: 1, price: 2499 },
  { id: 2, emoji: "⌚", name: "Smart Fitness Watch Pro", qty: 1, price: 3999 },
  { id: 3, emoji: "🖱️", name: "Ergonomic Wireless Mouse", qty: 2, price: 799 },
];

const SUBTOTAL = ITEMS.reduce((s, i) => s + i.price * i.qty, 0);
const SHIPPING = 49;
const DISCOUNT = 300;
const TOTAL = SUBTOTAL + SHIPPING - DISCOUNT;

const PAY_METHODS = [
  { id: "cod", icon: "💵", label: "Cash on Delivery", desc: "Pay when your order arrives", badge: null },
  { id: "upi", icon: "📱", label: "UPI / GPay / PhonePe", desc: "Fast & instant bank transfer", badge: "Popular" },
  { id: "card", icon: "💳", label: "Credit / Debit Card", desc: "Visa, Mastercard, RuPay accepted", badge: null },
];

function generateOrderId() {
  return "DD" + Math.floor(Math.random() * 90000 + 10000);
}

export default function CheckoutPage() {
  const [form, setForm] = useState({
    name: "", phone: "", email: "",
    address: "", city: "", state: "", pincode: ""
  });
  const [payment, setPayment] = useState("upi");
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", holder: "" });
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId] = useState(generateOrderId);
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = true;
    if (!form.phone.trim() || !/^\d{10}$/.test(form.phone.trim())) e.phone = true;
    if (!form.address.trim()) e.address = true;
    if (!form.city.trim()) e.city = true;
    if (!form.pincode.trim() || !/^\d{6}$/.test(form.pincode.trim())) e.pincode = true;
    if (payment === "card") {
      if (!card.number || card.number.replace(/\s/g,'').length < 16) e.cardNumber = true;
      if (!card.expiry) e.expiry = true;
      if (!card.cvv || card.cvv.length < 3) e.cvv = true;
      if (!card.holder.trim()) e.holder = true;
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const placeOrder = () => {
    if (validate()) setSuccess(true);
  };

  const formatCard = (v) => v.replace(/\D/g,'').slice(0,16).replace(/(.{4})/g,'$1 ').trim();
  const formatExpiry = (v) => {
    const d = v.replace(/\D/g,'').slice(0,4);
    return d.length > 2 ? d.slice(0,2) + '/' + d.slice(2) : d;
  };

  const applyPromo = () => {
    if (promo.toUpperCase() === "DAILY50") setPromoApplied(true);
  };

  const inputStyle = (hasError) => hasError
    ? { borderColor: '#e05555', boxShadow: '0 0 0 3px rgba(224,85,85,0.12)' }
    : {};

  return (
    <>
      <style>{style}</style>
      <div className="page">
        {/* Header */}
        <header className="header">
          <span className="brand">DailyDeals</span>
          <span className="brand-tag">Checkout</span>
          <div className="header-steps">
            <div className="step-dot done" />
            <div className="step-dot done" />
            <div className="step-dot active" />
            <span style={{ marginLeft: 6, fontSize: 12 }}>Step 3 of 3</span>
          </div>
        </header>

        <div className="layout">
          {/* LEFT COLUMN */}
          <div>
            {/* Delivery Address */}
            <div className="card">
              <div className="card-header">
                <div className="card-num">1</div>
                <div className="card-title">Delivery Address</div>
              </div>
              <div className="card-body">
                <div className="form-row">
                  <div className="form-full">
                    <label>Full Name *</label>
                    <div className="field-icon-wrap">
                      <span className="field-icon">👤</span>
                      <input
                        placeholder="Rahul Sharma"
                        value={form.name}
                        onChange={set("name")}
                        style={inputStyle(errors.name)}
                      />
                    </div>
                  </div>
                  <div className="form-full">
                    <label>Mobile Number *</label>
                    <div className="field-icon-wrap">
                      <span className="field-icon">📞</span>
                      <input
                        placeholder="10-digit number"
                        value={form.phone}
                        onChange={set("phone")}
                        maxLength={10}
                        style={inputStyle(errors.phone)}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-full">
                  <label>Email Address</label>
                  <div className="field-icon-wrap">
                    <span className="field-icon">✉️</span>
                    <input
                      placeholder="rahul@example.com"
                      value={form.email}
                      onChange={set("email")}
                      type="email"
                    />
                  </div>
                </div>
                <div className="form-full">
                  <label>Street Address *</label>
                  <input
                    placeholder="House no., Building, Street, Area"
                    value={form.address}
                    onChange={set("address")}
                    style={inputStyle(errors.address)}
                  />
                </div>
                <div className="form-row">
                  <div className="form-full">
                    <label>City *</label>
                    <input
                      placeholder="Mumbai"
                      value={form.city}
                      onChange={set("city")}
                      style={inputStyle(errors.city)}
                    />
                  </div>
                  <div className="form-full">
                    <label>State</label>
                    <select value={form.state} onChange={set("state")}>
                      <option value="">Select state</option>
                      {["Maharashtra","Delhi","Karnataka","Tamil Nadu","Uttar Pradesh","West Bengal","Gujarat","Rajasthan","Telangana","Himachal Pradesh"].map(s => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div style={{ maxWidth: 200 }}>
                  <label>Pincode *</label>
                  <input
                    placeholder="6-digit pincode"
                    value={form.pincode}
                    onChange={set("pincode")}
                    maxLength={6}
                    style={inputStyle(errors.pincode)}
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="card">
              <div className="card-header">
                <div className="card-num">2</div>
                <div className="card-title">Payment Method</div>
              </div>
              <div className="card-body">
                <div className="pay-options">
                  {PAY_METHODS.map((m) => (
                    <label
                      key={m.id}
                      className={`pay-option${payment === m.id ? " selected" : ""}`}
                      onClick={() => setPayment(m.id)}
                    >
                      <input type="radio" name="payment" value={m.id} checked={payment === m.id} readOnly />
                      <div className="pay-icon">{m.icon}</div>
                      <div>
                        <div className="pay-label">{m.label}</div>
                        <div className="pay-desc">{m.desc}</div>
                      </div>
                      {m.badge && <span className="pay-badge">{m.badge}</span>}
                      <span style={{ marginLeft: m.badge ? 0 : "auto", fontSize: 20 }}>
                        {payment === m.id ? "🔘" : "⚪"}
                      </span>
                    </label>
                  ))}
                </div>

                {payment === "card" && (
                  <div className="card-fields">
                    <div className="form-full">
                      <label>Card Number *</label>
                      <div className="field-icon-wrap">
                        <span className="field-icon">💳</span>
                        <input
                          placeholder="1234 5678 9012 3456"
                          value={card.number}
                          onChange={e => setCard(c => ({ ...c, number: formatCard(e.target.value) }))}
                          maxLength={19}
                          style={inputStyle(errors.cardNumber)}
                        />
                      </div>
                    </div>
                    <div className="form-full">
                      <label>Cardholder Name *</label>
                      <input
                        placeholder="As on card"
                        value={card.holder}
                        onChange={e => setCard(c => ({ ...c, holder: e.target.value }))}
                        style={inputStyle(errors.holder)}
                      />
                    </div>
                    <div className="form-row">
                      <div className="form-full">
                        <label>Expiry *</label>
                        <input
                          placeholder="MM/YY"
                          value={card.expiry}
                          onChange={e => setCard(c => ({ ...c, expiry: formatExpiry(e.target.value) }))}
                          maxLength={5}
                          style={inputStyle(errors.expiry)}
                        />
                      </div>
                      <div className="form-full">
                        <label>CVV *</label>
                        <input
                          placeholder="•••"
                          type="password"
                          value={card.cvv}
                          onChange={e => setCard(c => ({ ...c, cvv: e.target.value.slice(0,4) }))}
                          maxLength={4}
                          style={inputStyle(errors.cvv)}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {payment === "upi" && (
                  <div className="card-fields">
                    <label>UPI ID</label>
                    <div className="field-icon-wrap">
                      <span className="field-icon">📲</span>
                      <input placeholder="yourname@upi" />
                    </div>
                    <div style={{ marginTop: 12, fontSize: 13, color: "var(--muted)", lineHeight: 1.6 }}>
                      You'll receive a payment request on your UPI app. Approve it to complete your order.
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* RIGHT: Order Summary */}
          <div>
            <div className="summary-card">
              <div className="summary-header">
                🛒 Order Summary
                <span className="tag tag-orange" style={{ marginLeft: "auto", background: "rgba(255,255,255,0.15)", color: "#fff" }}>
                  {ITEMS.length} items
                </span>
              </div>

              <div className="summary-items">
                {ITEMS.map(item => (
                  <div className="item" key={item.id}>
                    <div className="item-img">{item.emoji}</div>
                    <div>
                      <div className="item-name">{item.name}</div>
                      <div className="item-qty">Qty: {item.qty}</div>
                    </div>
                    <div className="item-price">₹{(item.price * item.qty).toLocaleString()}</div>
                  </div>
                ))}
              </div>

              {/* Promo */}
              <div className="promo-wrap">
                <input
                  className="promo-input"
                  placeholder="Promo code (try DAILY50)"
                  value={promo}
                  onChange={e => setPromo(e.target.value)}
                  disabled={promoApplied}
                />
                <button className="promo-btn" onClick={applyPromo} disabled={promoApplied}>
                  {promoApplied ? "✓" : "Apply"}
                </button>
              </div>
              {promoApplied && (
                <div style={{ padding: "6px 24px" }}>
                  <div className="promo-ok">✅ Code applied! Extra ₹50 off.</div>
                </div>
              )}

              <div className="summary-totals">
                <div className="total-row">
                  <span>Subtotal</span>
                  <span>₹{SUBTOTAL.toLocaleString()}</span>
                </div>
                <div className="total-row">
                  <span>Shipping</span>
                  <span>₹{SHIPPING}</span>
                </div>
                <div className="total-row">
                  <span>Discount</span>
                  <span className="discount-tag">−₹{promoApplied ? DISCOUNT + 50 : DISCOUNT}</span>
                </div>
                <div className="total-row grand">
                  <span>Total</span>
                  <span>₹{(promoApplied ? TOTAL - 50 : TOTAL).toLocaleString()}</span>
                </div>
              </div>

              <div className="delivery-badge">
                <span>🚚</span>
                <div>Est. delivery: <strong>3–5 business days</strong></div>
              </div>

              <button className="btn-order" onClick={placeOrder}>
                🎉 Place Order — ₹{(promoApplied ? TOTAL - 50 : TOTAL).toLocaleString()}
              </button>

              <div className="secure-note">
                🔒 Secured by SSL · 100% safe checkout
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Overlay */}
      {success && (
        <div className="success-overlay" onClick={() => {}}>
          <div className="success-box">
            <div className="success-icon">✓</div>
            <div className="success-title">Order Placed!</div>
            <div className="success-sub">
              Woohoo! Your order is confirmed. We're already packing your goodies with care. 🎁
            </div>
            <div className="order-id">
              Your Order ID
              <strong>#{orderId}</strong>
            </div>
            <div style={{ fontSize: 13, color: "var(--muted)", marginBottom: 24, lineHeight: 1.6 }}>
              A confirmation has been sent to your email. Track your delivery anytime from the app.
            </div>
            <button className="btn-done" onClick={() => setSuccess(false)}>
              Continue Shopping →
            </button>
          </div>
        </div>
      )}
    </>
  );
}
