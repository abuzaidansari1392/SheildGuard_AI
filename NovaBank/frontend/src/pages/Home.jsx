import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

const stats = [
  { value: "$2.4T", label: "Assets Under Management" },
  { value: "18M+", label: "Active Customers" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "4.9★", label: "App Store Rating" },
];

const features = [
  {
    icon: "⚡",
    title: "Instant Transfers",
    desc: "Move money globally in seconds with zero hidden fees.",
  },
  {
    icon: "🛡️",
    title: "Bank-Grade Security",
    desc: "256-bit encryption with biometric authentication.",
  },
  {
    icon: "📈",
    title: "Smart Investments",
    desc: "AI-powered portfolio management that grows with you.",
  },
  {
    icon: "🤖",
    title: "Nova AI Assistant",
    desc: "24/7 intelligent support for every banking need.",
  },
  {
    icon: "🌍",
    title: "Global Cards",
    desc: "Spend in 150+ currencies at interbank exchange rates.",
  },
  {
    icon: "💡",
    title: "Spend Insights",
    desc: "Real-time analytics that reveal your financial habits.",
  },
];

export default function Home() {
  return (
    <div className="home">
      {/* Navbar */}
      <nav className="nav">
        <div className="nav-inner">
          <div className="nav-logo">
            <span className="logo-mark">N</span>
            <span className="logo-text">NovaBank</span>
          </div>
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#stats">About</a></li>
            <li><a href="#cta">Pricing</a></li>
          </ul>
          <div className="nav-actions">
            <Link to="/login" className="btn-ghost">Sign In</Link>
            <Link to="/login" className="btn-primary">Open Account</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="orb orb-1" />
          <div className="orb orb-2" />
          <div className="grid-overlay" />
        </div>
        <div className="hero-content">
          <div className="hero-badge fade-up">
            <span className="badge-dot" />
            Trusted by 18 million customers worldwide
          </div>
          <h1 className="hero-title fade-up-1">
            Banking built for<br />
            <span className="gradient-text">the future.</span>
          </h1>
          <p className="hero-sub fade-up-2">
            NovaBank combines institutional-grade finance with consumer-first design.
            Open your account in 2 minutes. No paperwork. No branches.
          </p>
          <div className="hero-cta fade-up-3">
            <Link to="/login" className="btn-hero">
              Go to Dashboard
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </Link>
            <button className="btn-video">
              <span className="play-icon">▶</span>
              Watch Demo
            </button>
          </div>

          {/* Floating card mockup */}
          <div className="hero-card fade-up-4">
            <div className="card-chip" />
            <div className="card-logo">NOVA</div>
            <div className="card-number">•••• •••• •••• 4821</div>
            <div className="card-meta">
              <span>AURORA CHEN</span>
              <span>12/28</span>
            </div>
            <div className="card-brand">VISA</div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-strip" id="stats">
        {stats.map((s) => (
          <div className="stat-item" key={s.label}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </section>

      {/* Features */}
      <section className="features" id="features">
        <div className="section-header">
          <p className="section-eyebrow">CAPABILITIES</p>
          <h2 className="section-title">Everything you need,<br />nothing you don't.</h2>
        </div>
        <div className="features-grid">
          {features.map((f) => (
            <div className="feature-card" key={f.title}>
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" id="cta">
        <div className="cta-inner">
          <h2 className="cta-title">Ready to upgrade<br />your banking?</h2>
          <p className="cta-sub">Join millions who've already made the switch. Free forever on essentials.</p>
          <Link to="/login" className="btn-hero">
            Open Free Account
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </Link>
        </div>
        <div className="cta-orb" />
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-logo">
            <span className="logo-mark sm">N</span>
            <span>NovaBank © 2025</span>
          </div>
          <p className="footer-note">Demo application for academic purposes only. Not a real financial institution.</p>
        </div>
      </footer>
    </div>
  );
}