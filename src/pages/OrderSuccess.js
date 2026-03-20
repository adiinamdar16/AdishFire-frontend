import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./OrderSuccess.css";

function OrderSuccess() {
  const navigate = useNavigate();
  return (
    <>
      <Navbar />
      <div className="success-wrapper">
        <div className="success-card">
          <div className="success-icon">✅</div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for your purchase. Our team will contact you shortly to confirm delivery details.</p>
          <p className="success-sub">For queries, call <a href="tel:+919372361236">+91 93723 61236</a></p>
          <div className="success-actions">
            <button className="btn-primary" onClick={() => navigate("/products")}>Continue Shopping</button>
            <button className="btn-secondary" onClick={() => navigate("/")}>Back to Home</button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default OrderSuccess;