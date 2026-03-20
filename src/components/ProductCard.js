import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import "./ProductCard.css";
import API from "../config";

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);

  // Fix image URL — avoid double /uploads/ prefix
  const imageUrl = product.image?.startsWith("http")
    ? product.image
    : `${API}${product.image}`;

  return (
    <div className="product-card">
      <div className="product-img-wrap" onClick={() => navigate(`/product/${product._id}`)}>
        <img src={imageUrl} alt={product.name} className="product-image" />
        {product.isFeatured && <span className="isi-badge">ISI CERTIFIED</span>}
      </div>

      <div className="product-body">
        <h3 className="product-name">{product.name}</h3>
        {product.capacity && (
          <p className="product-meta">{product.capacity} | {product.fireClass}</p>
        )}
        <p className="price">₹{Number(product.price).toLocaleString("en-IN")}</p>

        <div className="btn-group">
          <button className="details-btn" onClick={() => navigate(`/product/${product._id}`)}>
            View Details
          </button>
          <button className="cart-btn" onClick={() => addToCart(product)}>
            + Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;