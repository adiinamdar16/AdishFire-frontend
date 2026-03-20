import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./AdminOrders.css";
import API from "../config";

const ORDER_STATUSES = [
  "Pending",
  "Confirmed",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
];

const STATUS_COLORS = {
  Pending:           { bg: "#fff3cd", color: "#856404" },
  Confirmed:         { bg: "#cce5ff", color: "#004085" },
  Packed:            { bg: "#d4edff", color: "#0c5460" },
  Shipped:           { bg: "#d1ecf1", color: "#0c5460" },
  "Out for Delivery":{ bg: "#d4edda", color: "#155724" },
  Delivered:         { bg: "#c3e6cb", color: "#155724" },
  Cancelled:         { bg: "#f8d7da", color: "#721c24" },
};

const PAYMENT_COLORS = {
  Paid:    { bg: "#c3e6cb", color: "#155724" },
  Pending: { bg: "#fff3cd", color: "#856404" },
  Failed:  { bg: "#f8d7da", color: "#721c24" },
};

function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [filter, setFilter] = useState("All");
  const [updatingId, setUpdatingId] = useState(null);

  useEffect(() => { fetchOrders(); }, []);

  const fetchOrders = async () => {
    try {
      const res = await axios.get(`${API}/api/orders`);
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
    setLoading(false);
  };

  const updateStatus = async (orderId, status) => {
    setUpdatingId(orderId);
    try {
      await axios.put(`${API}/api/orders/${orderId}/status`, { status });
      setOrders(prev =>
        prev.map(o => o._id === orderId ? { ...o, orderStatus: status } : o)
      );
    } catch (err) {
      alert("Failed to update status");
    }
    setUpdatingId(null);
  };

  const filtered = filter === "All"
    ? orders
    : orders.filter(o => o.orderStatus === filter);

  // Stats
  const stats = {
    total: orders.length,
    pending: orders.filter(o => o.orderStatus === "Pending").length,
    delivered: orders.filter(o => o.orderStatus === "Delivered").length,
    revenue: orders
      .filter(o => o.paymentStatus === "Paid")
      .reduce((sum, o) => sum + (o.totalAmount || 0), 0),
  };

  return (
    <>
      <Navbar />

      <div className="ao-wrapper">
        <div className="ao-header">
          <h1>Order Management</h1>
          <button className="ao-refresh" onClick={fetchOrders}>↻ Refresh</button>
        </div>

        {/* STATS */}
        <div className="ao-stats">
          <div className="ao-stat">
            <div className="ao-stat-num">{stats.total}</div>
            <div className="ao-stat-label">Total Orders</div>
          </div>
          <div className="ao-stat warning">
            <div className="ao-stat-num">{stats.pending}</div>
            <div className="ao-stat-label">Pending</div>
          </div>
          <div className="ao-stat success">
            <div className="ao-stat-num">{stats.delivered}</div>
            <div className="ao-stat-label">Delivered</div>
          </div>
          <div className="ao-stat revenue">
            <div className="ao-stat-num">
              ₹{stats.revenue.toLocaleString("en-IN")}
            </div>
            <div className="ao-stat-label">Revenue (Paid)</div>
          </div>
        </div>

        {/* FILTER TABS */}
        <div className="ao-filters">
          {["All", ...ORDER_STATUSES].map(s => (
            <button
              key={s}
              className={`ao-filter-btn ${filter === s ? "active" : ""}`}
              onClick={() => setFilter(s)}
            >
              {s}
              {s !== "All" && (
                <span className="ao-filter-count">
                  {orders.filter(o => o.orderStatus === s).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* ORDERS LIST */}
        {loading ? (
          <div className="ao-loading">
            <div className="ao-spinner" />
            <p>Loading orders...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="ao-empty">
            <span>📦</span>
            <p>No {filter !== "All" ? filter.toLowerCase() : ""} orders yet</p>
          </div>
        ) : (
          <div className="ao-list">
            {filtered.map(order => (
              <div key={order._id} className="ao-card">

                {/* ORDER HEADER */}
                <div
                  className="ao-card-header"
                  onClick={() => setExpanded(expanded === order._id ? null : order._id)}
                >
                  <div className="ao-card-left">
                    <div className="ao-order-id">
                      #{order._id.slice(-8).toUpperCase()}
                    </div>
                    <div className="ao-customer-name">
                      {order.customer?.name || "Guest"}
                    </div>
                    <div className="ao-order-date">
                      {new Date(order.createdAt).toLocaleDateString("en-IN", {
                        day: "numeric", month: "short", year: "numeric",
                        hour: "2-digit", minute: "2-digit"
                      })}
                    </div>
                  </div>

                  <div className="ao-card-right">
                    <div className="ao-order-amount">
                      ₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}
                    </div>

                    <span
                      className="ao-badge"
                      style={PAYMENT_COLORS[order.paymentStatus] || PAYMENT_COLORS.Pending}
                    >
                      {order.paymentStatus || "Pending"}
                    </span>

                    <span
                      className="ao-badge"
                      style={STATUS_COLORS[order.orderStatus] || STATUS_COLORS.Pending}
                    >
                      {order.orderStatus}
                    </span>

                    <span className="ao-expand-icon">
                      {expanded === order._id ? "▲" : "▼"}
                    </span>
                  </div>
                </div>

                {/* EXPANDED DETAILS */}
                {expanded === order._id && (
                  <div className="ao-card-body">

                    {/* CUSTOMER INFO */}
                    <div className="ao-section">
                      <h4>📍 Customer Details</h4>
                      <div className="ao-customer-grid">
                        <div>
                          <span className="ao-label">Name</span>
                          <span>{order.customer?.name}</span>
                        </div>
                        <div>
                          <span className="ao-label">Phone</span>
                          <a href={`tel:${order.customer?.phone}`} className="ao-phone">
                            📞 {order.customer?.phone}
                          </a>
                        </div>
                        <div>
                          <span className="ao-label">Email</span>
                          <span>{order.customer?.email}</span>
                        </div>
                        <div>
                          <span className="ao-label">Pincode</span>
                          <span>{order.customer?.pincode}</span>
                        </div>
                        <div className="ao-full-width">
                          <span className="ao-label">Address</span>
                          <span>{order.customer?.address}</span>
                        </div>
                      </div>
                    </div>

                    {/* ORDER ITEMS */}
                    <div className="ao-section">
                      <h4>🛒 Items Ordered</h4>
                      <div className="ao-items">
                        {order.products?.map((item, i) => (
                          <div key={i} className="ao-item">
                            <img
                              src={item.image?.startsWith("http")
                                ? item.image
                                : `${API}${item.image}`}
                              alt={item.name}
                              className="ao-item-img"
                              onError={e => { e.target.style.display = "none"; }}
                            />
                            <div className="ao-item-info">
                              <span className="ao-item-name">{item.name}</span>
                              <span className="ao-item-qty">Qty: {item.quantity}</span>
                            </div>
                            <span className="ao-item-price">
                              ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* TOTALS */}
                      <div className="ao-totals">
                        <div className="ao-total-row">
                          <span>Subtotal</span>
                          <span>₹{Number(order.subtotal || 0).toLocaleString("en-IN")}</span>
                        </div>
                        <div className="ao-total-row">
                          <span>GST (18%)</span>
                          <span>₹{Number(order.gst || 0).toLocaleString("en-IN")}</span>
                        </div>
                        <div className="ao-total-row">
                          <span>Shipping</span>
                          <span>₹{Number(order.shipping || 0).toLocaleString("en-IN")}</span>
                        </div>
                        <div className="ao-total-row grand">
                          <span>Total</span>
                          <span>₹{Number(order.totalAmount || 0).toLocaleString("en-IN")}</span>
                        </div>
                      </div>
                    </div>

                    {/* UPDATE STATUS */}
                    <div className="ao-section">
                      <h4>🔄 Update Order Status</h4>
                      <div className="ao-status-buttons">
                        {ORDER_STATUSES.map(status => (
                          <button
                            key={status}
                            className={`ao-status-btn ${order.orderStatus === status ? "current" : ""}`}
                            onClick={() => updateStatus(order._id, status)}
                            disabled={updatingId === order._id}
                            style={order.orderStatus === status
                              ? STATUS_COLORS[status]
                              : {}}
                          >
                            {updatingId === order._id && order.orderStatus !== status
                              ? "..." : status}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </>
  );
}

export default AdminOrders;