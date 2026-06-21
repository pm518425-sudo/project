import { useState } from "react";
import { HeroStat } from "./components/HeroStat";

const heroStats = [
  { value: "7 Days", label: "to start seeing visible glow" },
  { value: "COD", label: "cash on delivery available" },
  { value: "Free Ship", label: "limited-time delivery offer" }
];

const painPoints = [
  {
    title: "Acne flare-ups",
    body: "Unexpected breakouts can leave your skin feeling inflamed and your confidence lower than usual."
  },
  {
    title: "Dark spots",
    body: "Post-acne marks and uneven tone can make your skin look less fresh, even after makeup."
  },
  {
    title: "Dry skin",
    body: "Tight, dehydrated skin often looks rough, tired, and harder to care for every day."
  },
  {
    title: "Tired-looking complexion",
    body: "When skin loses softness and glow, it affects how polished and radiant you feel."
  }
];

const solutionPoints = [
  "Natural-inspired skincare approach",
  "Safe for all skin types",
  "Deep hydration and skin renewal support",
  "Designed to boost clarity, softness, and glow"
];

const usageSteps = [
  "Clean your face gently before application.",
  "Apply a small amount of Kreem ACM evenly.",
  "Use twice daily, morning and night."
];

const testimonials = [
  {
    name: "Mariam, Tripoli",
    quote: "بعد أسبوع بشرتي صارت أوضح بوايد 🔥",
    highlight: "Glow started showing fast"
  },
  {
    name: "Huda, Benghazi",
    quote: "الحبوب خفت بشكل كبير وحسيت وجهي ارتاح",
    highlight: "Breakouts looked calmer"
  },
  {
    name: "Aya, Misrata",
    quote: "أفضل منتج عناية جربته، نعومة ولمعة من أول استعمال",
    highlight: "Soft finish and healthy shine"
  }
];

const packages = [
  { id: "single", title: "1 Jar", price: "$29", note: "Perfect for first-time use" },
  { id: "duo", title: "2 Jars", price: "$49", note: "Most popular offer" },
  { id: "trio", title: "3 Jars", price: "$69", note: "Best value for long-term care" }
];

const initialForm = {
  fullName: "",
  phone: "",
  city: "",
  packageName: "2 Jars"
};

const productImageUrl = "/images/acm-sebionex-hydra-creme-40ml.jpg";
const beforeAfterImageUrl = "/images/before-after-acm.jpg";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

function App() {
  const [form, setForm] = useState(initialForm);
  const [submitState, setSubmitState] = useState("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  function handleInputChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
  }

  function validateForm() {
    const errors = {};

    if (!form.fullName.trim()) {
      errors.fullName = "Please enter your full name.";
    }

    if (!form.phone.trim()) {
      errors.phone = "Please enter your phone number.";
    }

    if (!form.city.trim()) {
      errors.city = "Please enter your city.";
    }

    return errors;
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const clientErrors = validateForm();
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setSubmitState("error");
      setServerMessage("Please complete the form before ordering.");
      return;
    }

    setSubmitState("submitting");
    setServerMessage("");
    setFieldErrors({});

    try {
      const response = await fetch(`${apiBaseUrl}/api/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        setSubmitState("error");
        setServerMessage(data.message ?? "We could not send your order right now.");
        setFieldErrors(data.errors ?? {});
        return;
      }

      setSubmitState("success");
      setServerMessage("Your order was received successfully. We will contact you soon.");
      setForm(initialForm);
    } catch (error) {
      setSubmitState("error");
      setServerMessage("Connection issue. Please try again in a moment.");
    }
  }

  return (
    <div className="page-shell">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      <main className="landing">
        <section className="hero section-card" id="top">
          <div className="hero-copy">
            <span className="section-pill">Premium skincare essential</span>
            <h1>Reveal Clear, Glowing Skin with Kreem ACM</h1>
            <p className="hero-subtitle">
              Visible results from the first week — hydration, glow, and skin renewal.
            </p>

            <div className="trust-inline">
              <span>Derm-inspired care</span>
              <span>Free shipping</span>
              <span>Cash on delivery</span>
            </div>

            <div className="cta-row">
              <a className="primary-btn" href="#order">
                Order Now - Cash on Delivery Available
              </a>
              <a className="secondary-btn" href="#offer">
                View Limited Offer
              </a>
            </div>

            <div className="stats-grid">
              {heroStats.map((stat) => (
                <HeroStat key={stat.label} stat={stat} />
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="product-frame">
              <span className="floating-tag floating-tag-top">Best seller</span>
              <img
                alt="Kreem ACM skincare product"
                className="hero-product-image"
                src={productImageUrl}
              />
              <div className="floating-note floating-note-left">
                <strong>Glow</strong>
                <span>Healthy radiant finish</span>
              </div>
              <div className="floating-note floating-note-right">
                <strong>Hydration</strong>
                <span>Comfort and softness</span>
              </div>
            </div>
          </div>
        </section>

        <section className="problem section-stack" id="problem">
          <div className="section-heading">
            <span className="section-pill">The problem</span>
            <h2>Struggling with dull skin, acne, or dark spots that affect your confidence?</h2>
            <p>
              Your skin deserves more than temporary cover-ups. Kreem ACM is made for the real
              concerns that show up in the mirror every day.
            </p>
          </div>

          <div className="card-grid four-up">
            {painPoints.map((item) => (
              <article className="info-card" key={item.title}>
                <span className="card-icon">+</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="solution section-card" id="solution">
          <div className="solution-layout">
            <div className="solution-copy">
              <span className="section-pill">Why Kreem ACM</span>
              <h2>The daily skincare answer for clearer, softer, more luminous skin.</h2>
              <p>
                Kreem ACM combines a gentle, natural-inspired feel with deep hydration support to
                help your skin look renewed, more balanced, and visibly healthier.
              </p>

              <div className="bullet-list">
                {solutionPoints.map((point) => (
                  <div className="bullet-item" key={point}>
                    <span className="bullet-dot" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="solution-panel">
              <div className="benefit-strip">
                <span>Glow support</span>
                <span>Skin comfort</span>
                <span>Daily care</span>
              </div>
            </div>
          </div>
        </section>

        <section className="results section-stack" id="results">
          <div className="section-heading">
            <span className="section-pill">Before & after</span>
            <h2>Visible transformation in just days of use</h2>
          </div>

          <div className="comparison-grid">
            <article className="comparison-card comparison-card-wide">
              <img alt="Kreem ACM before and after results" src={beforeAfterImageUrl} />
              <div className="comparison-label">Before & After</div>
            </article>
          </div>
        </section>

        <section className="how-to section-stack" id="how-to">
          <div className="section-heading narrow">
            <span className="section-pill">How to use</span>
            <h2>Simple skincare that fits beautifully into your routine.</h2>
          </div>

          <div className="card-grid three-up">
            {usageSteps.map((step, index) => (
              <article className="step-card" key={step}>
                <span className="step-index">0{index + 1}</span>
                <p>{step}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="testimonials section-card" id="reviews">
          <div className="section-heading narrow">
            <span className="section-pill">Real customer reactions</span>
            <h2>People are sharing results because they can see the difference.</h2>
          </div>

          <div className="card-grid three-up">
            {testimonials.map((item) => (
              <article className="review-card" key={item.name}>
                <div className="stars">★★★★★</div>
                <p className="review-quote">{item.quote}</p>
                <strong>{item.highlight}</strong>
                <span>{item.name}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="offer section-card" id="offer">
          <div className="offer-banner">Limited Offer: Free Delivery + Cash on Delivery Available</div>
          <div className="offer-layout">
            <div className="offer-copy">
              <span className="section-pill">Urgency + trust</span>
              <h2>Limited stock available - order now before it runs out!</h2>
              <p>
                This offer is designed to remove hesitation: free shipping, pay when it arrives,
                and a premium product experience built for fast conversion.
              </p>
            </div>

            <div className="offer-card">
              <div className="offer-line">Free Shipping</div>
              <div className="offer-line">Cash on Delivery</div>
              <div className="offer-line">Fast-moving stock</div>
            </div>
          </div>
        </section>

        <section className="final-cta section-card" id="order">
          <div className="final-layout">
            <div className="final-copy">
              <span className="section-pill">Final call</span>
              <h2>Order Now Before It&apos;s Gone</h2>
              <p>
                Secure your Kreem ACM offer today and let your skincare routine start working in
                your favor from the very first week.
              </p>

              <div className="package-list">
                {packages.map((item) => (
                  <label
                    className={`package-card${
                      form.packageName === item.title ? " active" : ""
                    }`}
                    key={item.id}
                  >
                    <input
                      checked={form.packageName === item.title}
                      name="packageName"
                      onChange={handleInputChange}
                      type="radio"
                      value={item.title}
                    />
                    <div>
                      <strong>{item.title}</strong>
                      <span>{item.note}</span>
                    </div>
                    <b>{item.price}</b>
                  </label>
                ))}
              </div>
            </div>

            <form className="order-form" onSubmit={handleSubmit}>
              <label>
                <span>Full Name</span>
                <input
                  name="fullName"
                  onChange={handleInputChange}
                  placeholder="Enter your full name"
                  type="text"
                  value={form.fullName}
                />
                {fieldErrors.fullName ? (
                  <small className="field-error">{fieldErrors.fullName}</small>
                ) : null}
              </label>

              <label>
                <span>Phone Number</span>
                <input
                  name="phone"
                  onChange={handleInputChange}
                  placeholder="Type your phone number"
                  type="tel"
                  value={form.phone}
                />
                {fieldErrors.phone ? (
                  <small className="field-error">{fieldErrors.phone}</small>
                ) : null}
              </label>

              <label>
                <span>City</span>
                <input
                  name="city"
                  onChange={handleInputChange}
                  placeholder="Enter your city"
                  type="text"
                  value={form.city}
                />
                {fieldErrors.city ? (
                  <small className="field-error">{fieldErrors.city}</small>
                ) : null}
              </label>

              <button className="submit-btn" disabled={submitState === "submitting"} type="submit">
                {submitState === "submitting"
                  ? "Sending Your Order..."
                  : "Order Now - Cash on Delivery Available"}
              </button>

              <p className="trust-caption">
                Free delivery. COD available. Limited stock remaining.
              </p>

              {serverMessage ? (
                <p
                  className={`form-feedback${
                    submitState === "success" ? " success" : " error"
                  }`}
                >
                  {serverMessage}
                </p>
              ) : null}
            </form>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
