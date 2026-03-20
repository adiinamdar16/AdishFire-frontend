import { useState, useContext } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Checkout.css";
import API from "../config";


function Checkout() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    pincode: "",
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const subtotal = cart.reduce(
    (sum, item) => sum + Number(item.price) * Number(item.qty || 1),
    0
  );
  const gst = subtotal * 0.18;
  const shipping = subtotal > 0 ? 200 : 0;
  const total = subtotal + gst + shipping;

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email))
      errs.email = "Valid email required";
    if (!form.phone.trim() || form.phone.length < 10)
      errs.phone = "Valid phone number required";
    if (!form.address.trim()) errs.address = "Address is required";
    if (!form.pincode.trim() || form.pincode.length < 6)
      errs.pincode = "Valid pincode required";
    return errs;
  };

  // Save order to DB after payment
  const saveOrder = async (paymentStatus, razorpayOrderId = "", razorpayPaymentId = "") => {
    await axios.post(`${API}/api/orders`, {
      products: cart.map((item) => ({
        productId: item._id,
        name: item.name,
        price: item.price,
        quantity: item.qty || 1,
        image: item.image,
      })),
      customer: form,
      subtotal,
      gst,
      shipping,
      totalAmount: total,
      paymentStatus,
      razorpayOrderId,
      razorpayPaymentId,
    });
  };

  // ← handlePayment is NOW INSIDE the component — has access to form, total, cart
  const handlePayment = async () => {
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    setLoading(true);

    try {
      const { data } = await axios.post(`${API}/api/payment/create-order`, {
        amount: total,
      });

      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID || "rzp_test_xxxxx",
        amount: data.amount,
        currency: "INR",
        name: "FireGuard Pro",
        description: "Fire Safety Products",
        order_id: data.id,

        handler: async function (response) {
          // Verify payment
          await axios.post(`${API}/api/payment/verify`, response);
          // Save order as Paid
          await saveOrder("Paid", response.razorpay_order_id, response.razorpay_payment_id);
          clearCart();
          navigate("/order-success");
        },

        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },

        modal: {
          ondismiss: () => setLoading(false),
        },

        theme: { color: "#e63946" },
      };

      const razor = new window.Razorpay(options);
      razor.open();
    } catch (err) {
      console.error("Payment error:", err);
      alert("Payment failed. Please try again.");
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <>
        <Navbar />
        <div className="checkout-empty">
          <h2>Your cart is empty</h2>
          <button onClick={() => navigate("/products")}>Browse Products</button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="checkout-wrapper">
        {/* LEFT: Delivery Details */}
        <div className="checkout-left">
          <h2>Delivery Details</h2>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name</label>
              <input
                name="name"
                placeholder="Rajesh Kumar"
                value={form.name}
                onChange={handleChange}
                className={errors.name ? "error" : ""}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Email</label>
              <input
                name="email"
                type="email"
                placeholder="rajesh@example.com"
                value={form.email}
                onChange={handleChange}
                className={errors.email ? "error" : ""}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Phone</label>
              <input
                name="phone"
                placeholder="9876543210"
                value={form.phone}
                onChange={handleChange}
                className={errors.phone ? "error" : ""}
              />
              {errors.phone && <span className="field-error">{errors.phone}</span>}
            </div>

            <div className="form-group">
              <label>Pincode</label>
              <input
                name="pincode"
                placeholder="444601"
                value={form.pincode}
                onChange={handleChange}
                className={errors.pincode ? "error" : ""}
              />
              {errors.pincode && <span className="field-error">{errors.pincode}</span>}
            </div>
          </div>

          <div className="form-group full">
            <label>Full Address</label>
            <textarea
              name="address"
              placeholder="House No, Street, City, State"
              value={form.address}
              onChange={handleChange}
              className={errors.address ? "error" : ""}
              rows={3}
            />
            {errors.address && <span className="field-error">{errors.address}</span>}
          </div>

          <button
            className={`place-order-btn ${loading ? "loading" : ""}`}
            onClick={handlePayment}
            disabled={loading}
          >
            {loading ? "Processing..." : `Pay ₹${total.toFixed(2)}`}
          </button>

          <p className="secure-note">🔒 Secured by Razorpay · 100% Safe Checkout</p>
        </div>

        {/* RIGHT: Order Summary */}
        <div className="checkout-right">
          <h3>Order Summary</h3>

          <div className="checkout-items">
            {cart.map((item) => (
              <div key={item._id} className="checkout-item">
                <div className="checkout-item-name">
                  {item.name}
                  <span className="checkout-item-qty"> × {item.qty || 1}</span>
                </div>
                <span className="checkout-item-price">
                  ₹{(item.price * (item.qty || 1)).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>

          <hr className="checkout-divider" />

          <div className="checkout-totals">
            <div className="total-row">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="total-row">
              <span>GST (18%)</span>
              <span>₹{gst.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
            </div>
            <div className="total-row">
              <span>Shipping</span>
              <span>₹{shipping}</span>
            </div>
            <div className="total-row grand">
              <span>Total</span>
              <span>₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default Checkout;