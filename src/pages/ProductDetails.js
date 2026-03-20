import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { CartContext } from "../context/CartContext";
import "./ProductDetails.css";
import API from "../config";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    axios
      .get(`${API}/api/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="pd-skeleton">
          <div className="skeleton-img" />
          <div className="skeleton-info">
            <div className="skeleton-line w60" />
            <div className="skeleton-line w30" />
            <div className="skeleton-line w90" />
            <div className="skeleton-line w80" />
          </div>
        </div>
        <Footer />
      </>
    );
  }

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="pd-not-found">
          <h2>Product not found</h2>
          <button onClick={() => navigate("/products")}>← Back to Products</button>
        </div>
        <Footer />
      </>
    );
  }

  // Fix image URL — avoid double /uploads/uploads/
  const imageUrl = product.image?.startsWith("http")
    ? product.image
    : `${API}${product.image}`;

  return (
    <>
      <Navbar />

      <div className="pd-wrapper">
        {/* Breadcrumb */}
        <div className="pd-breadcrumb">
          <span onClick={() => navigate("/")}>Home</span>
          <span> / </span>
          <span onClick={() => navigate("/products")}>Products</span>
          <span> / </span>
          <span className="pd-breadcrumb-current">{product.name}</span>
        </div>

        <div className="pd-layout">
          {/* LEFT: Image */}
          <div className="pd-image-box">
            <img src={imageUrl} alt={product.name} className="pd-image" />
            {product.isFeatured && (
              <span className="pd-badge">ISI CERTIFIED</span>
            )}
          </div>

          {/* RIGHT: Info */}
          <div className="pd-info">
            <h1 className="pd-name">{product.name}</h1>
            <div className="pd-price">₹{Number(product.price).toLocaleString("en-IN")}</div>

            <div className="pd-meta">
              {product.capacity && (
                <div className="pd-meta-item">
                  <span className="pd-meta-label">Capacity</span>
                  <span className="pd-meta-value">{product.capacity}</span>
                </div>
              )}
              {product.fireClass && (
                <div className="pd-meta-item">
                  <span className="pd-meta-label">Fire Class</span>
                  <span className="pd-meta-value">{product.fireClass}</span>
                </div>
              )}
              {product.category && (
                <div className="pd-meta-item">
                  <span className="pd-meta-label">Category</span>
                  <span className="pd-meta-value">{product.category}</span>
                </div>
              )}
              <div className="pd-meta-item">
                <span className="pd-meta-label">Availability</span>
                <span className={`pd-stock ${product.stock > 0 ? "in-stock" : "out-stock"}`}>
                  {product.stock > 0 ? `In Stock (${product.stock} units)` : "Out of Stock"}
                </span>
              </div>
            </div>

            {product.description && (
              <p className="pd-description">{product.description}</p>
            )}

            <div className="pd-actions">
              <button
                className={`pd-btn-cart ${added ? "added" : ""}`}
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                {added ? "✓ Added to Cart!" : "Add to Cart"}
              </button>

              <button
                className="pd-btn-buy"
                onClick={() => {
                  addToCart(product);
                  navigate("/checkout");
                }}
                disabled={product.stock === 0}
              >
                Buy Now
              </button>
            </div>

            <button className="pd-btn-back" onClick={() => navigate("/products")}>
              ← Back to Products
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
}

export default ProductDetails;