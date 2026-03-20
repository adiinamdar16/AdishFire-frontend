import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProductCard from "../components/ProductCard";
import "./Landing.css";

const API = "https://adish-backend.onrender.com";

const CATEGORIES = [
  {
    name: "ABC Fire Extinguishers",
    sub: "Multi-Purpose Extinguishers",
    key: "ABC",
    bg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    name: "CO₂ Fire Extinguishers",
    sub: "For Electrical Fires",
    key: "CO2",
    bg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    name: "Water & Foam Type",
    sub: "Best for Class A Fires",
    key: "Water & Foam",
    bg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    name: "Clean Agent Extinguishers",
    sub: "For Sensitive Equipment",
    key: "Clean Agent",
    bg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    name: "Fire Safety Accessories",
    sub: "Alarms, Signs & More",
    key: "Accessories",
    bg: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
];

function Landing() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`${API}/api/products`)
      .then((res) => {
        // Show featured first, fallback to first 4
        const featured = res.data.filter((p) => p.isFeatured);
        setFeaturedProducts(featured.length >= 4 ? featured.slice(0, 4) : res.data.slice(0, 4));
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />

      {/* ── HERO ─────────────────────────────────── */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <div className="hero-badge">🛡 ISI Certified · Trusted Since 2005</div>
          <h1 className="hero-title">
            YOUR SAFETY,<br />OUR PRIORITY
          </h1>
          <p className="hero-sub">
            India's Most Trusted Fire Safety Equipment Provider.<br />
            ISI Certified Products, Expert Installation &amp; AMC Services.
          </p>
          <div className="hero-buttons">
            <button className="hero-btn-primary" onClick={() => navigate("/products")}>
              BUY NOW →
            </button>
            <button className="hero-btn-outline" onClick={() => navigate("/contact")}>
              REQUEST QUOTE
            </button>
          </div>
        </div>
        <div className="hero-scroll-hint">↓</div>
      </section>

      {/* ── TRUST STRIP ──────────────────────────── */}
      <section className="trust-strip">
        {[
          { icon: "🛡", title: "ISI CERTIFIED", sub: "100% Genuine Products" },
          { icon: "⚡", title: "FAST DELIVERY", sub: "Across India" },
          { icon: "🎖", title: "AMC SERVICES", sub: "Annual Maintenance" },
          { icon: "⏰", title: "24/7 SUPPORT", sub: "Emergency Assistance" },
        ].map((f) => (
          <div className="trust-item" key={f.title}>
            <span className="trust-icon">{f.icon}</span>
            <div>
              <div className="trust-title">{f.title}</div>
              <div className="trust-sub">{f.sub}</div>
            </div>
          </div>
        ))}
      </section>

      {/* ── PRODUCT CATEGORIES ───────────────────── */}
      <section className="categories-section">
        <div className="section-header">
          <h2>PRODUCT CATEGORIES</h2>
          <div className="section-line" />
        </div>
        <div className="categories-grid">
          {/* Big card left */}
          <div
            className="cat-card cat-big"
            style={{ backgroundImage: `url(${CATEGORIES[0].bg})` }}
            onClick={() => navigate(`/products?category=${CATEGORIES[0].key}`)}
          >
            <div className="cat-overlay" />
            <div className="cat-info">
              <h3>{CATEGORIES[0].name}</h3>
              <p>{CATEGORIES[0].sub}</p>
            </div>
          </div>
          {/* 4 small cards right */}
          <div className="cat-small-grid">
            {CATEGORIES.slice(1).map((cat) => (
              <div
                key={cat.key}
                className="cat-card cat-small"
                style={{ backgroundImage: `url(${cat.bg})` }}
                onClick={() => navigate(`/products?category=${cat.key}`)}
              >
                <div className="cat-overlay" />
                <div className="cat-info">
                  <h3>{cat.name}</h3>
                  <p>{cat.sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ────────────────────── */}
      <section className="featured-section">
        <div className="section-header">
          <h2>FEATURED PRODUCTS</h2>
          <div className="section-line" />
        </div>

        {loading ? (
          <div className="featured-loading">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="skeleton-card" />
            ))}
          </div>
        ) : featuredProducts.length === 0 ? (
          <p className="no-products">
            No products yet.{" "}
            <span onClick={() => navigate("/admin/products")} style={{ color: "#e63946", cursor: "pointer" }}>
              Add products from Admin
            </span>
          </p>
        ) : (
          <div className="featured-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        <button className="view-all-btn" onClick={() => navigate("/products")}>
          VIEW ALL PRODUCTS →
        </button>
      </section>

      {/* ── SERVICES ─────────────────────────────── */}
      <section className="services-section">
        <div className="section-header">
          <h2>OUR SERVICES</h2>
          <div className="section-line" />
        </div>
        <div className="services-grid">
          {[
            {
              icon: "🔧",
              title: "FIRE EXTINGUISHER REFILLING",
              desc: "Professional refilling services with quality checks and ISI compliance.",
            },
            {
              icon: "📋",
              title: "AMC SERVICES",
              desc: "Comprehensive annual maintenance contracts to keep your equipment ready.",
            },
            {
              icon: "🔍",
              title: "FIRE AUDIT & INSTALLATION",
              desc: "Expert fire safety audits and complete installation services.",
            },
          ].map((s) => (
            <div className="service-card" key={s.title}>
              <span className="service-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <button className="service-link" onClick={() => navigate("/contact")}>
                LEARN MORE →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────── */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>NEED FIRE SAFETY SOLUTIONS?</h2>
          <p>Get expert consultation and customized fire safety solutions for your business.</p>
          <div className="cta-buttons">
            <button className="cta-white" onClick={() => navigate("/contact")}>
              📞 CONTACT US
            </button>
            <a className="cta-outline" href="tel:+919372361236">
              CALL NOW: +91 93723 61236
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Landing;