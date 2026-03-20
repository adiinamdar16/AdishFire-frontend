import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./About.css";

const TEAM = [
  { name: "Adish Sharma", role: "Founder & CEO", emoji: "👨‍💼" },
  { name: "Priya Sharma", role: "Operations Head", emoji: "👩‍💼" },
  { name: "Ravi Patil", role: "Lead Technician", emoji: "👨‍🔧" },
  { name: "Suresh Kumar", role: "Sales Manager", emoji: "👨‍💻" },
];

function About() {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="about-hero">
        <span className="about-badge">OUR STORY</span>
        <h1>PROTECTING INDIA<br />SINCE 2005</h1>
        <p>From a single shop in Sangli to serving 500+ businesses across Maharashtra — Adish Fire Sales and Services has been built on trust, quality, and commitment to safety.</p>
      </section>

      {/* MISSION + VISION */}
      <section className="about-mv">
        <div className="mv-card">
          <span className="mv-icon">🎯</span>
          <h3>OUR MISSION</h3>
          <p>To make fire safety accessible, affordable, and reliable for every home, business, and institution across India — backed by ISI certified products and expert service.</p>
        </div>
        <div className="mv-divider" />
        <div className="mv-card">
          <span className="mv-icon">🔭</span>
          <h3>OUR VISION</h3>
          <p>To be India's most trusted fire safety partner — known not just for selling equipment, but for building a culture of fire preparedness in every community we serve.</p>
        </div>
      </section>

      {/* STATS */}
      <section className="about-stats">
        {[
          { n: "2005", label: "Founded" },
          { n: "500+", label: "Clients Served" },
          { n: "10,000+", label: "Products Sold" },
          { n: "15+", label: "Years of Trust" },
        ].map((s) => (
          <div key={s.label} className="about-stat">
            <div className="stat-num">{s.n}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </section>

      {/* STORY */}
      <section className="about-story">
        <div className="story-text">
          <h2>HOW WE STARTED</h2>
          <div className="section-line" />
          <p>Adish Fire Sales and Services was founded in 2005 by Adish Sharma in Amravati, Maharashtra. What started as a small fire extinguisher dealership has grown into a full-service fire safety company trusted by factories, hospitals, schools, and commercial establishments across the region.</p>
          <p>We are an authorised dealer for leading ISI certified manufacturers and our team of trained technicians handles everything from supply and installation to annual maintenance and fire audits.</p>
          <p>Every product we sell and every service we provide carries the weight of our commitment — that when the moment of danger arrives, your equipment will work.</p>
          <button onClick={() => navigate("/contact")}>GET IN TOUCH →</button>
        </div>
        <div className="story-img">
          <div className="story-img-inner">
            <span>🏢</span>
            <p>Adish Fire HQ<br />Sangli, Maharashtra</p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="about-values">
        <h2>OUR VALUES</h2>
        <div className="section-line" />
        <div className="values-grid">
          {[
            { icon: "✅", title: "Quality First", desc: "Every product is ISI certified. No shortcuts, ever." },
            { icon: "🤝", title: "Customer Trust", desc: "We build long-term relationships, not just transactions." },
            { icon: "⚡", title: "Fast Response", desc: "Emergency calls answered within 2 hours, always." },
            { icon: "🎓", title: "Expert Knowledge", desc: "Certified technicians trained on all major equipment types." },
          ].map((v) => (
            <div className="value-card" key={v.title}>
              <span>{v.icon}</span>
              <h4>{v.title}</h4>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <h2>READY TO WORK WITH US?</h2>
        <p>Get in touch for a free consultation or site visit.</p>
        <div className="cta-buttons">
          <button className="cta-white" onClick={() => navigate("/contact")}>CONTACT US</button>
          <button className="cta-outline" onClick={() => navigate("/products")}>VIEW PRODUCTS</button>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default About;