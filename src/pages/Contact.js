import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Contact.css";

const API = "https://adish-backend.onrender.com";

function Contact() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(""); // "sending" | "success" | "error"

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.phone.trim() || form.phone.length < 10) e.phone = "Valid phone required";
    if (!form.message.trim()) e.message = "Required";
    return e;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setStatus("sending");
    try {
      // You can add a /api/contact route to backend, or use mailto fallback
      await axios.post(`${API}/api/contact`, form);
      setStatus("success");
      setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    } catch {
      // Fallback: open mailto
      window.location.href = `mailto:info@adishfire.com?subject=${encodeURIComponent(form.subject || "Enquiry")}&body=${encodeURIComponent(`Name: ${form.name}\nPhone: ${form.phone}\nEmail: ${form.email}\n\n${form.message}`)}`;
      setStatus("success");
    }
  };

  return (
    <>
      <Navbar />

      {/* HERO */}
      <section className="contact-hero">
        <span className="contact-badge">REACH OUT</span>
        <h1>GET IN TOUCH</h1>
        <p>Request a quote, book a service, or just ask a question — we respond within 2 hours.</p>
      </section>

      {/* INFO STRIP */}
      <section className="contact-strip">
        {[
          { icon: "📞", label: "Call Us", val: "+91 93723 61236", href: "tel:+919372361236" },
          { icon: "✉", label: "Email Us", val: "info@adishfire.com", href: "mailto:info@adishfire.com" },
          { icon: "📍", label: "Visit Us", val: "Amravati, Maharashtra", href: "#" },
          { icon: "⏰", label: "Working Hours", val: "Mon–Sat, 9am–7pm", href: "#" },
        ].map((c) => (
          <a key={c.label} className="contact-strip-item" href={c.href}>
            <span className="strip-icon">{c.icon}</span>
            <div>
              <div className="strip-label">{c.label}</div>
              <div className="strip-val">{c.val}</div>
            </div>
          </a>
        ))}
      </section>

      {/* FORM + MAP */}
      <section className="contact-main">
        {/* FORM */}
        <div className="contact-form-wrap">
          <h2>SEND US A MESSAGE</h2>
          <div className="section-line" />

          {status === "success" ? (
            <div className="contact-success">
              <span>✅</span>
              <h3>Message Sent!</h3>
              <p>We'll get back to you within 2 hours.</p>
              <button onClick={() => { setStatus(""); navigate("/"); }}>Back to Home</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="form-row-2">
                <div className="cf-group">
                  <label>Full Name *</label>
                  <input name="name" placeholder="Rajesh Kumar" value={form.name} onChange={handleChange} className={errors.name ? "err" : ""} />
                  {errors.name && <span className="ferr">{errors.name}</span>}
                </div>
                <div className="cf-group">
                  <label>Phone *</label>
                  <input name="phone" placeholder="9876543210" value={form.phone} onChange={handleChange} className={errors.phone ? "err" : ""} />
                  {errors.phone && <span className="ferr">{errors.phone}</span>}
                </div>
              </div>

              <div className="form-row-2">
                <div className="cf-group">
                  <label>Email *</label>
                  <input name="email" type="email" placeholder="rajesh@example.com" value={form.email} onChange={handleChange} className={errors.email ? "err" : ""} />
                  {errors.email && <span className="ferr">{errors.email}</span>}
                </div>
                <div className="cf-group">
                  <label>Subject</label>
                  <select name="subject" value={form.subject} onChange={handleChange}>
                    <option value="">Select a topic</option>
                    <option>Product Enquiry</option>
                    <option>Request Quote</option>
                    <option>AMC Services</option>
                    <option>Refilling Service</option>
                    <option>Fire Audit</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="cf-group">
                <label>Message *</label>
                <textarea name="message" rows={5} placeholder="Tell us what you need..." value={form.message} onChange={handleChange} className={errors.message ? "err" : ""} />
                {errors.message && <span className="ferr">{errors.message}</span>}
              </div>

              <button type="submit" className="contact-submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending..." : "SEND MESSAGE →"}
              </button>
            </form>
          )}
        </div>

        {/* INFO PANEL */}
        <div className="contact-info-panel">
          <h3>WHY CONTACT US?</h3>
          <ul className="contact-reasons">
            {[
              "Free site visit & consultation",
              "Instant quote for bulk orders",
              "AMC contract enquiries",
              "Emergency refilling service",
              "ISI certification queries",
              "Dealer/distributor enquiries",
            ].map((r) => (
              <li key={r}><span className="check">✓</span>{r}</li>
            ))}
          </ul>

          <div className="contact-emergency">
            <h4>🚨 EMERGENCY?</h4>
            <p>For urgent fire safety requirements, call us directly:</p>
            <a href="tel:+919372361236" className="emergency-call">📞 +91 93723 61236</a>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default Contact;