import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Services.css";

const SERVICES = [
  {
    icon: "🔧",
    title: "Fire Extinguisher Refilling",
    desc: "Professional on-site and workshop refilling for all types — ABC Dry Powder, CO₂, Foam, and Clean Agent. Every cylinder is pressure-tested and ISI compliant after refilling.",
    points: ["All extinguisher types", "ISI compliance check", "Pressure testing", "On-site service available"],
  },
  {
    icon: "📋",
    title: "Annual Maintenance Contracts (AMC)",
    desc: "Keep your fire safety equipment in peak condition year-round. Our AMC covers routine inspections, refilling, repairs, and documentation for audits and compliance.",
    points: ["Quarterly inspections", "Priority service calls", "Compliance documentation", "Dedicated service team"],
  },
  {
    icon: "🔍",
    title: "Fire Safety Audit",
    desc: "Comprehensive fire risk assessment of your premises by certified experts. We identify hazards, recommend equipment placement, and provide a detailed report.",
    points: ["Risk assessment report", "Equipment placement plan", "Compliance gap analysis", "Post-audit support"],
  },
  {
    icon: "🏗",
    title: "Installation Services",
    desc: "End-to-end installation of fire safety systems — extinguishers, hose reels, hydrant systems, smoke detectors, and alarm panels for commercial and industrial premises.",
    points: ["Hydrant systems", "Smoke & heat detectors", "Fire alarm panels", "Hose reel installation"],
  },
  {
    icon: "🎓",
    title: "Fire Safety Training",
    desc: "Hands-on training programs for employees on fire prevention, extinguisher usage, and emergency evacuation procedures. Certified trainers, customised for your workplace.",
    points: ["Extinguisher drill", "Evacuation planning", "First responder training", "Training certificates"],
  },
  {
    icon: "🚚",
    title: "Supply & Delivery",
    desc: "Fast pan-India delivery of ISI certified fire extinguishers and accessories. Bulk orders for corporates, factories, hospitals, and government institutions.",
    points: ["Pan-India delivery", "Bulk order discounts", "ISI certified stock", "Same-day dispatch"],
  },
];

function Services() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="services-hero">
        <div className="services-hero-content">
          <span className="services-hero-badge">WHAT WE DO</span>
          <h1>COMPLETE FIRE SAFETY<br />SOLUTIONS</h1>
          <p>From supply and installation to audits and annual maintenance — we cover every aspect of fire safety for your home, office, or industrial facility.</p>
          <button onClick={() => navigate("/contact")}>GET A FREE QUOTE →</button>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="services-main">
        <div className="services-intro">
          <h2>OUR SERVICES</h2>
          <div className="section-line" />
          <p>Trusted by 500+ businesses across Maharashtra. ISI certified. Expert technicians.</p>
        </div>

        <div className="services-cards">
          {SERVICES.map((s) => (
            <div className="svc-card" key={s.title}>
              <span className="svc-icon">{s.icon}</span>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
              <ul>
                {s.points.map((pt) => (
                  <li key={pt}><span className="check">✓</span> {pt}</li>
                ))}
              </ul>
              <button onClick={() => navigate("/contact")}>ENQUIRE →</button>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="why-us">
        <h2>WHY CHOOSE US?</h2>
        <div className="section-line" />
        <div className="why-grid">
          {[
            { n: "500+", label: "Clients Served" },
            { n: "15+", label: "Years Experience" },
            { n: "10,000+", label: "Cylinders Serviced" },
            { n: "24/7", label: "Emergency Support" },
          ].map((s) => (
            <div className="why-stat" key={s.label}>
              <div className="why-num">{s.n}</div>
              <div className="why-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="services-cta">
        <h2>READY TO SECURE YOUR PREMISES?</h2>
        <p>Call us or request a callback — our team responds within 2 hours.</p>
        <div className="cta-buttons">
          <button className="cta-white" onClick={() => navigate("/contact")}>CONTACT US</button>
          <a className="cta-outline" href="tel:+919372361236">📞 +91 93723 61236</a>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Services;