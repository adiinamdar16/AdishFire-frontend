import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Auth.css";

function Register() {
  const { login, API } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password)
      return setError("All fields are required");
    if (form.password.length < 6)
      return setError("Password must be at least 6 characters");
    if (form.password !== form.confirm)
      return setError("Passwords do not match");

    setLoading(true);
    try {
      const { data } = await axios.post(`${API}/api/auth/register`, {
        name: form.name, email: form.email, password: form.password,
      });
      login(data.user, data.token);
      navigate("/my-orders");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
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
            <h1>Create Account</h1>
            <p>Register to track your orders easily</p>
          </div>

          {error && <div className="auth-error">⚠ {error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="auth-field">
              <label>Full Name</label>
              <input
                name="name" placeholder="Rajesh Kumar"
                value={form.name} onChange={handleChange}
              />
            </div>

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
                placeholder="Minimum 6 characters"
                value={form.password} onChange={handleChange}
              />
            </div>

            <div className="auth-field">
              <label>Confirm Password</label>
              <input
                name="confirm" type="password"
                placeholder="Re-enter password"
                value={form.confirm} onChange={handleChange}
              />
            </div>

            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? "Creating account..." : "REGISTER →"}
            </button>
          </form>

          <p className="auth-switch">
            Already have an account?{" "}
            <Link to="/login">Login here</Link>
          </p>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Register;