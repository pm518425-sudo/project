import { useEffect, useState } from "react";
import { HeroStat } from "./components/HeroStat";

const defaultContent = {
  eyebrow: "مزيل شعر الوجه",
  headline: "إزالة سريعة وأنيقة.",
  subheading: "جهاز عملي بحجم صغير ولمسة ناعمة للاستخدام اليومي.",
  primaryCta: { label: "اطلبي الآن", url: "#order" },
  secondaryCta: { label: "تفاصيل العرض", url: "#order" },
  statOne: { value: "149 د.ل", label: "قطعة واحدة" },
  statTwo: { value: "199 د.ل", label: "زوج اقتصادي" },
  statThree: { value: "279 د.ل", label: "3 قطع" }
};

const productPoints = ["أنيق", "سريع", "سهل الحمل"];

const packages = [
  { id: "single", title: "قطعة واحدة", price: "149 د.ل", note: "للتجربة" },
  { id: "duo", title: "زوج اقتصادي", price: "199 د.ل", note: "الأكثر طلباً" },
  { id: "trio", title: "3 قطع", price: "279 د.ل", note: "أفضل توفير" }
];

const initialForm = {
  fullName: "",
  phone: "",
  city: "",
  packageName: "زوج اقتصادي"
};

const productImageUrl =
  "https://commons.wikimedia.org/wiki/Special:Redirect/file/Xbox-360-S-Controller.png";

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

function isStarterContent(data) {
  return (
    typeof data?.eyebrow === "string" &&
    typeof data?.headline === "string" &&
    (data.eyebrow.includes("Spring Boot") || data.headline.includes("Launch"))
  );
}

function App() {
  const [content, setContent] = useState(defaultContent);
  const [status, setStatus] = useState("loading");
  const [form, setForm] = useState(initialForm);
  const [submitState, setSubmitState] = useState("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    let active = true;

    async function loadLandingPage() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/landing-pages/home`);
        if (!response.ok) {
          throw new Error("Failed to fetch landing page content");
        }

        const data = await response.json();
        if (!active) {
          return;
        }

        if (!isStarterContent(data)) {
          setContent(data);
          setStatus("ready");
          return;
        }

        setStatus("fallback");
      } catch (error) {
        if (active) {
          setStatus("fallback");
        }
      }
    }

    loadLandingPage();

    return () => {
      active = false;
    };
  }, []);

  function handleInputChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setFieldErrors((current) => ({ ...current, [name]: "" }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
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
        setServerMessage(data.message ?? "تعذر إرسال الطلب.");
        setFieldErrors(data.errors ?? {});
        return;
      }

      setSubmitState("success");
      setServerMessage(data.message ?? "تم إرسال الطلب بنجاح.");
      setForm(initialForm);
    } catch (error) {
      setSubmitState("error");
      setServerMessage("تعذر الاتصال بالخادم. حاولي مرة أخرى.");
    }
  }

  return (
    <div className="page-shell" dir="rtl">
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />
      <main className="content-flow" id="top">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{content.eyebrow}</p>
            <h1>{content.headline}</h1>
            <p className="subheading">{content.subheading}</p>

            <div className="mini-points">
              {productPoints.map((point) => (
                <span className="mini-point" key={point}>
                  {point}
                </span>
              ))}
            </div>

            <div className="cta-row">
              <a className="primary-btn" href={content.primaryCta.url}>
                {content.primaryCta.label}
              </a>
              <a className="secondary-btn" href={content.secondaryCta.url}>
                {content.secondaryCta.label}
              </a>
            </div>

            <div className="stats-grid">
              <HeroStat stat={content.statOne} />
              <HeroStat stat={content.statTwo} />
              <HeroStat stat={content.statThree} />
            </div>

            <p className="status-note">
              {status === "ready"
                ? "المحتوى متصل بالواجهة الخلفية."
                : "واجهة جاهزة للعرض والطلب."}
            </p>
          </div>

          <aside className="hero-visual">
            <div className="product-stage">
              <div className="product-badge">عرض اليوم</div>
              <img
                alt="مزيل شعر الوجه"
                className="product-image"
                src={productImageUrl}
              />
              <div className="product-card product-card-left">
                <strong>لطيف</strong>
                <span>على البشرة</span>
              </div>
              <div className="product-card product-card-right">
                <strong>عملي</strong>
                <span>داخل الحقيبة</span>
              </div>
            </div>
          </aside>
        </section>

        <section className="order-shell" id="order">
          <div className="order-heading">
            <p className="eyebrow">نموذج الطلب</p>
            <h2>اطلبي المنتج الآن</h2>
          </div>

          <div className="order-layout">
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

            <form className="order-form" onSubmit={handleSubmit}>
              <label>
                <span>الاسم الكامل</span>
                <input
                  name="fullName"
                  onChange={handleInputChange}
                  placeholder="اكتب الاسم"
                  type="text"
                  value={form.fullName}
                />
                {fieldErrors.fullName ? (
                  <small className="field-error">{fieldErrors.fullName}</small>
                ) : null}
              </label>

              <label>
                <span>رقم الهاتف</span>
                <input
                  name="phone"
                  onChange={handleInputChange}
                  placeholder="06XXXXXXXX"
                  type="tel"
                  value={form.phone}
                />
                {fieldErrors.phone ? (
                  <small className="field-error">{fieldErrors.phone}</small>
                ) : null}
              </label>

              <label>
                <span>المدينة</span>
                <input
                  name="city"
                  onChange={handleInputChange}
                  placeholder="اكتب المدينة"
                  type="text"
                  value={form.city}
                />
                {fieldErrors.city ? (
                  <small className="field-error">{fieldErrors.city}</small>
                ) : null}
              </label>

              <button
                className="submit-btn"
                disabled={submitState === "submitting"}
                type="submit"
              >
                {submitState === "submitting" ? "جاري الإرسال..." : "تأكيد الطلب"}
              </button>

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
