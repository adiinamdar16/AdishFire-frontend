import { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Admin.css";
import API from "../config";

const EMPTY_FORM = {
  name: "", description: "", price: "", stock: "",
  category: "", fireClass: "", capacity: "", isFeatured: false,
};

function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [tab, setTab] = useState("list"); // "list" | "add"

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = () => {
    axios.get(`${API}/api/products`).then((res) => setProducts(res.data));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const data = new FormData();
    Object.keys(form).forEach((key) => data.append(key, form[key]));
    if (image) data.append("image", image);

    try {
      if (editId) {
        await axios.put(`${API}/api/products/${editId}`, data);
      } else {
        await axios.post(`${API}/api/products`, data);
      }
      setForm(EMPTY_FORM);
      setImage(null);
      setEditId(null);
      setTab("list");
      fetchProducts();
    } catch (err) {
      alert("Error saving product");
    }
    setLoading(false);
  };

  const startEdit = (product) => {
    setForm({
      name: product.name || "",
      description: product.description || "",
      price: product.price || "",
      stock: product.stock || "",
      category: product.category || "",
      fireClass: product.fireClass || "",
      capacity: product.capacity || "",
      isFeatured: product.isFeatured || false,
    });
    setEditId(product._id);
    setTab("add");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await axios.delete(`${API}/api/products/${id}`);
    fetchProducts();
  };

  const cancelEdit = () => {
    setForm(EMPTY_FORM);
    setEditId(null);
    setTab("list");
  };

  return (
    <>
      <Navbar />
      <div className="admin-wrapper">
        <div className="admin-header">
          <h1>Product Management</h1>
          <div className="admin-tabs">
            <button className={tab === "list" ? "active" : ""} onClick={() => setTab("list")}>
              All Products ({products.length})
            </button>
            <button className={tab === "add" ? "active" : ""} onClick={() => { setForm(EMPTY_FORM); setEditId(null); setTab("add"); }}>
              + Add Product
            </button>
          </div>
        </div>

        {/* ADD / EDIT FORM */}
        {tab === "add" && (
          <div className="admin-form-card">
            <h2>{editId ? "Edit Product" : "Add New Product"}</h2>
            <form onSubmit={handleSubmit} className="admin-form">
              <div className="form-grid">
                <div className="admin-field">
                  <label>Product Name *</label>
                  <input required placeholder="ABC Powder Fire Extinguisher 6kg"
                    value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                </div>
                <div className="admin-field">
                  <label>Category</label>
                  <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
                    <option value="">Select Category</option>
                    <option>ABC</option>
                    <option>CO2</option>
                    <option>Water & Foam</option>
                    <option>Clean Agent</option>
                    <option>Accessories</option>
                  </select>
                </div>
                <div className="admin-field">
                  <label>Price (₹) *</label>
                  <input required type="number" placeholder="1850"
                    value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
                </div>
                <div className="admin-field">
                  <label>Stock *</label>
                  <input required type="number" placeholder="50"
                    value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
                </div>
                <div className="admin-field">
                  <label>Fire Class</label>
                  <input placeholder="A, B, C"
                    value={form.fireClass} onChange={(e) => setForm({ ...form, fireClass: e.target.value })} />
                </div>
                <div className="admin-field">
                  <label>Capacity</label>
                  <input placeholder="6 kg"
                    value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
                </div>
              </div>

              <div className="admin-field">
                <label>Description</label>
                <textarea rows={3} placeholder="Product description..."
                  value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
              </div>

              <div className="admin-field-row">
                <div className="admin-field">
                  <label>Product Image {editId ? "(leave blank to keep current)" : ""}</label>
                  <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} />
                </div>
                <label className="featured-toggle">
                  <input type="checkbox" checked={form.isFeatured}
                    onChange={(e) => setForm({ ...form, isFeatured: e.target.checked })} />
                  Mark as Featured (shows on homepage)
                </label>
              </div>

              <div className="admin-form-actions">
                <button type="submit" className="btn-save" disabled={loading}>
                  {loading ? "Saving..." : editId ? "Update Product" : "Add Product"}
                </button>
                {editId && (
                  <button type="button" className="btn-cancel" onClick={cancelEdit}>
                    Cancel
                  </button>
                )}
              </div>
            </form>
          </div>
        )}

        {/* PRODUCT LIST */}
        {tab === "list" && (
          <div className="admin-product-list">
            {products.length === 0 ? (
              <p className="admin-empty">No products yet. Add your first product!</p>
            ) : (
              products.map((p) => (
                <div key={p._id} className="admin-product-row">
                  <img
                    src={p.image?.startsWith("http") ? p.image : `${API}${p.image}`}
                    alt={p.name}
                    className="admin-product-img"
                  />
                  <div className="admin-product-info">
                    <h4>{p.name}</h4>
                    <div className="admin-product-meta">
                      {p.category && <span className="tag">{p.category}</span>}
                      {p.fireClass && <span className="tag">Class: {p.fireClass}</span>}
                      {p.capacity && <span className="tag">{p.capacity}</span>}
                      {p.isFeatured && <span className="tag featured">⭐ Featured</span>}
                    </div>
                  </div>
                  <div className="admin-product-price">₹{Number(p.price).toLocaleString("en-IN")}</div>
                  <div className={`admin-stock ${p.stock > 0 ? "ok" : "low"}`}>
                    Stock: {p.stock}
                  </div>
                  <div className="admin-product-actions">
                    <button className="btn-edit" onClick={() => startEdit(p)}>Edit</button>
                    <button className="btn-delete" onClick={() => deleteProduct(p._id)}>Delete</button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
}

export default AdminProducts;