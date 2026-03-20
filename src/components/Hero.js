import "./Hero.css";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>YOUR SAFETY, OUR PRIORITY</h1>
        <p>
          India's Most Trusted Fire Safety Equipment Provider. ISI Certified
          Products, Expert Installation & AMC Services.
        </p>

        <div className="hero-buttons">
          <button
          className="btn-primary"
          onClick={() => navigate("/products")}
        >
          BUY NOW →
        </button>
          <button className="btn-outline">REQUEST QUOTE</button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
