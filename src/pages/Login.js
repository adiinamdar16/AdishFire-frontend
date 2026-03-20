import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Auth.css";

function Login() {
  const { login, API } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) {
      setError("Please fill in all fields");
      return;
    }
    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/api/auth/login`, form);
      login(data.user, data.token);
      navigate("/my-orders");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
    setLoading(false);
  };

  return (
    <>
      <Navbar />
      <div className="auth-wrapper">
        <div className="auth-card">
          <div className="auth-header">
            <span className="auth-logo">🛡</span>
            <h1>Welcome Back</h1>
            <p>Login to track your orders</p>
          </div>

          {error && <div className="auth-error">⚠ {error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label>Email</label>
              <input
                name="email" type="email"
                placeholder="rajesh@example.com"
                value={form.email} onChange={handleChange}
              />
            </div>

            <div className="auth-field">
              <label>Password</label>
              <input
                name="password" type="password"
                placeholder="Enter your password"
                value={form.password} onChange={handleChange}
              />
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? "Logging in..." : "LOGIN →"}
            </button>
          </form>

          <p className="auth-switch">
            Don't have an account?{" "}
            <Link to="/register">Register here</Link>
          </p>

          <p className="auth-guest">
            <span onClick={() => navigate("/products")}>
              Continue as Guest →
            </span>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Login;