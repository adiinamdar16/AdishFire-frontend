import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">🛡 ADISH <span>FIRE</span></div>
          <p>India's trusted fire safety equipment provider. Protecting lives and property with ISI certified products since 2005.</p>
          <div className="footer-socials">
            <a href="tel:+919372361236">📞 +91 93723 61236</a>
            <a href="mailto:info@adishfire.com">✉ info@adishfire.com</a>
          </div>
        </div>

        <div className="footer-col">
          <h4>QUICK LINKS</h4>
          <Link to="/products">Products</Link>
          <Link to="/services">Services</Link>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-col">
          <h4>PRODUCTS</h4>
          <Link to="/products?category=ABC">ABC Extinguishers</Link>
          <Link to="/products?category=CO2">CO₂ Extinguishers</Link>
          <Link to="/products?category=Water%20%26%20Foam">Water & Foam</Link>
          <Link to="/products?category=Clean%20Agent">Clean Agent</Link>
        </div>

        <div className="footer-col">
          <h4>SERVICES</h4>
          <Link to="/services">Refilling Services</Link>
          <Link to="/services">AMC Contracts</Link>
          <Link to="/services">Fire Audit</Link>
          <Link to="/services">Installation</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Adish Fire Sales and Services. All rights reserved.</p>
        <p>ISI Certified · Made in India 🇮🇳</p>
      </div>
    </footer>
  );
}

export default Footer;