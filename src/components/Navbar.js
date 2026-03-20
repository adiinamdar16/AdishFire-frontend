import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const { cartCount } = useContext(CartContext);
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => { setMenuOpen(false); setUserMenuOpen(false); }, [location]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <nav className="navbar">
        {/* LOGO */}
        <div className="navbar-logo">
          <Link to="/">
            <span className="logo-icon">🛡</span>
            <span className="logo-text">
              FIREGUARD <span className="logo-accent">PRO</span>
            </span>
          </Link>
        </div>

        {/* DESKTOP LINKS */}
        <div className={`navbar-links ${menuOpen ? "open" : ""}`}>
          <Link to="/">HOME</Link>
          <Link to="/products">PRODUCTS</Link>
          <Link to="/services">SERVICES</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/contact">CONTACT</Link>
        </div>

        {/* RIGHT */}
        <div className="navbar-right">
          {/* Cart */}
          <button className="cart-btn" onClick={() => navigate("/cart")} aria-label="Cart">
            🛒
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>

          {/* Auth */}
          {user ? (
            <div className="user-menu-wrap">
              <button
                className="user-btn"
                onClick={() => setUserMenuOpen(!userMenuOpen)}
              >
                <span className="user-avatar">
                  {user.name?.charAt(0).toUpperCase()}
                </span>
                <span className="user-name">{user.name.split(" ")[0]}</span>
                <span className="user-chevron">▾</span>
              </button>

              {userMenuOpen && (
                <div className="user-dropdown">
                  <div className="user-dropdown-header">
                    <div className="ud-name">{user.name}</div>
                    <div className="ud-email">{user.email}</div>
                  </div>
                  <button onClick={() => navigate("/my-orders")}>📦 My Orders</button>
                  <button onClick={() => { logout(); navigate("/"); }}>🚪 Logout</button>
                </div>
              )}
            </div>
          ) : (
            <button className="login-btn" onClick={() => navigate("/login")}>
              Login
            </button>
          )}

          {/* Hamburger */}
          <button
            className={`hamburger ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="nav-backdrop" onClick={() => setMenuOpen(false)} />
      )}
    </>
  );
}

export default Navbar;