import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Admin.css";

function Admin() {
  const navigate = useNavigate();

  return (
    <>
      <Navbar />
      <div className="admin-wrapper">
        <div className="admin-hub-header">
          <h1>Admin Dashboard</h1>
          <p>Manage your products and orders from here.</p>
        </div>

        <div className="admin-hub-grid">
          <div className="admin-hub-card" onClick={() => navigate("/admin/products")}>
            <span className="hub-icon">📦</span>
            <h2>Product Management</h2>
            <p>Add, edit, delete products. Mark featured items for homepage.</p>
            <button>Go to Products →</button>
          </div>

          <div className="admin-hub-card" onClick={() => navigate("/admin/orders")}>
            <span className="hub-icon">🧾</span>
            <h2>Order Management</h2>
            <p>View all orders, update delivery status, track revenue.</p>
            <button>Go to Orders →</button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default Admin;