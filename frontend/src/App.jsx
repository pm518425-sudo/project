import { useEffect, useState } from "react";
import { HeroStat } from "./components/HeroStat";

const defaultContent = {
  eyebrow: "Spring Boot + React + PostgreSQL",
  headline: "Launch something sharp before the week is over.",
  subheading:
    "A full-stack landing page starter with a Java backend, a React frontend, and PostgreSQL data persistence.",
  primaryCta: { label: "Get Started", url: "#features" },
  secondaryCta: { label: "See Backend", url: "/api/landing-pages/home" },
  statOne: { value: "5 min", label: "to understand the structure" },
  statTwo: { value: "1 API", label: "powering editable hero content" },
  statThree: { value: "Infinity", label: "space for your own product story" }
};

const featureCards = [
  {
    title: "Fast backend editing",
    body: "Hero copy and CTA data are served from Spring Boot, so content changes can move through the API instead of hardcoded JSX."
  },
  {
    title: "Frontend built to customize",
    body: "The React app uses a single-page structure that is easy to restyle, split into sections, or connect to more endpoints."
  },
  {
    title: "Database-backed content",
    body: "PostgreSQL stores the landing page content, giving you a clean path from starter project to admin-managed marketing site."
  }
];

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? "";

function App() {
  const [content, setContent] = useState(defaultContent);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    let active = true;

    async function loadLandingPage() {
      try {
        const response = await fetch(`${apiBaseUrl}/api/landing-pages/home`);
        if (!response.ok) {
          throw new Error("Failed to fetch landing page content");
        }

        const data = await response.json();
        if (active) {
          setContent(data);
          setStatus("ready");
        }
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

  return (
    <div className="page-shell">
      <header className="hero">
        <nav className="topbar">
          <div className="brand">
            <span className="brand-mark">LP</span>
            <span>LaunchPad</span>
          </div>
          <a className="nav-link" href="#features">
            Features
          </a>
        </nav>

        <div className="hero-grid">
          <section className="hero-copy">
            <p className="eyebrow">{content.eyebrow}</p>
            <h1>{content.headline}</h1>
            <p className="subheading">{content.subheading}</p>
            <div className="cta-row">
              <a className="primary-btn" href={content.primaryCta.url}>
                {content.primaryCta.label}
              </a>
              <a className="secondary-btn" href={content.secondaryCta.url}>
                {content.secondaryCta.label}
              </a>
            </div>
            <p className="status-note">
              {status === "ready"
                ? "Live content loaded from the Spring Boot API."
                : "Showing local fallback content until the backend is available."}
            </p>
          </section>

          <aside className="hero-panel">
            <div className="panel-card">
              <span className="panel-label">Stack Snapshot</span>
              <h2>Everything you need to ship a polished first impression.</h2>
              <div className="stats-grid">
                <HeroStat stat={content.statOne} />
                <HeroStat stat={content.statTwo} />
                <HeroStat stat={content.statThree} />
              </div>
            </div>
          </aside>
        </div>
      </header>

      <main>
        <section className="feature-section" id="features">
          <div className="section-heading">
            <p className="section-kicker">Why this starter works</p>
            <h2>Built for teams that want momentum, not setup drag.</h2>
          </div>
          <div className="feature-grid">
            {featureCards.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <h3>{feature.title}</h3>
                <p>{feature.body}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
