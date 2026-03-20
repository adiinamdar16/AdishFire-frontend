import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Cart.css";

const API = "http://localhost:5000";

function Cart() {
  const { cart, updateQty, removeFromCart } = useContext(CartContext);
  const navigate = useNavigate();

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.qty || 1),
    0
  );
  const gst = subtotal * 0.18;
  const shipping = subtotal > 0 ? 200 : 0;
  const total = subtotal + gst + shipping;

  // Fix image URL
  const getImageUrl = (image) => {
    if (!image) return "/placeholder.jpg";
    if (image.startsWith("http")) return image;
    return `${API}${image}`;
  };

  if (cart.length === 0) {
    return (
      <>
        <Navbar />
        <div className="cart-empty">
          <div className="cart-empty-icon">🛒</div>
          <h2>Your cart is empty</h2>
          <p>Add fire safety products to get started</p>
          <button onClick={() => navigate("/products")}>Browse Products</button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="cart-wrapper">
        <h2>Your Cart <span className="cart-count">({cart.length} item{cart.length > 1 ? "s" : ""})</span></h2>

        <div className="cart-layout">
          {/* LEFT: Cart Items */}
          <div className="cart-items">
            {cart.map((item) => (
              <div className="cart-card" key={item._id}>
                <img
                  src={getImageUrl(item.image)}
                  alt={item.name}
                  className="cart-img"
                />

                <div className="cart-info">
                  <h3>{item.name}</h3>
                  {item.capacity && <p className="cart-meta">{item.capacity}</p>}
                  <p className="price">₹{Number(item.price).toLocaleString("en-IN")}</p>

                  <div className="qty-box">
                    <button
                      className="qty-btn"
                      onClick={() => updateQty(item._id, Math.max(1, (item.qty || 1) - 1))}
                    >
                      −
                    </button>
                    <span>{item.qty || 1}</span>
                    <button
                      className="qty-btn"
                      onClick={() => updateQty(item._id, (item.qty || 1) + 1)}
                    >
                      +
                    </button>
                  </div>

                  <button className="remove-btn" onClick={() => removeFromCart(item._id)}>
                    Remove
                  </button>
                </div>

                <div className="item-total">
                  ₹{(Number(item.price) * Number(item.qty || 1)).toLocaleString("en-IN")}
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT: Order Summary */}
          <div className="cart-summary">
            <h3>Order Summary</h3>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="summary-row">
              <span>GST (18%)</span>
              <span>₹{gst.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total</span>
              <span>₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
            </div>

            <button className="checkout-btn" onClick={() => navigate("/checkout")}>
              Proceed to Checkout
            </button>

            <button className="continue-btn" onClick={() => navigate("/products")}>
              ← Continue Shopping
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Cart;