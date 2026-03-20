import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import "./Home.css";
import Footer from "../components/Footer";

function Home() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  // ===============================
  // LOAD CART FROM LOCAL STORAGE
  // ===============================
  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart"));
    if (savedCart) {
      setCart(savedCart);
    }
  }, []);

  // ===============================
  // SAVE CART TO LOCAL STORAGE
  // ===============================
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // ===============================
  // FETCH PRODUCTS
  // ===============================
  useEffect(() => {
    axios
      .get("https://adish-backend.onrender.com/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  // ===============================
  // ADD TO CART
  // ===============================
  const addToCart = (product) => {
    const exist = cart.find((i) => i._id === product._id);

    if (exist) {
      setCart(
        cart.map((i) =>
          i._id === product._id
            ? { ...i, qty: i.qty + 1 }
            : i
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // ===============================
  // INCREASE QTY
  // ===============================
  const increaseQty = (item) => {
    setCart(
      cart.map((i) =>
        i._id === item._id
          ? { ...i, qty: i.qty + 1 }
          : i
      )
    );
  };

  // ===============================
  // DECREASE QTY
  // ===============================
  const decreaseQty = (item) => {
    setCart(
      cart
        .map((i) =>
          i._id === item._id
            ? { ...i, qty: i.qty - 1 }
            : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  // ===============================
  // TOTAL
  // ===============================
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <>
      {/* NAVBAR */}
      <div className="navbar">
        <h2>🔥 Fire Safety Store</h2>
        <div>
          <Link to="/login">Login</Link>
          <Link to="/register">Register</Link>
          <Link to="/admin">Admin</Link>
        </div>
      </div>

      {/* MAIN */}
      <div className="container">
        <h2>Fire Extinguishers</h2>

        {/* PRODUCTS */}
        <div className="products">
          {products.map((p) => (
            <div
              className="card"
              key={p._id}
              onClick={() => navigate(`/product/${p._id}`)}
              style={{ cursor: "pointer" }}
            >
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <h4>₹{p.price}</h4>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(p);
                }}
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* CART */}
        <div className="cart">
          <h3>🛒 Cart</h3>

          {cart.length === 0 && <p>Cart is empty</p>}

          {cart.map((item) => (
            <div className="cart-item" key={item._id}>
              <div>
                <b>{item.name}</b>
                <br />
                ₹{item.price} × {item.qty}
              </div>

              <div className="cart-controls">
                <button onClick={() => increaseQty(item)}>+</button>
                <button onClick={() => decreaseQty(item)}>−</button>
              </div>
            </div>
          ))}

          <div className="cart-total">
            Total: ₹{total}
          </div>

          {cart.length > 0 && (
            <button
              className="checkout-btn"
              onClick={() =>
                navigate("/checkout", {
                  state: { cart, total },
                })
              }
            >
              Proceed to Checkout
            </button>
          )}
        </div>
      </div>
    </>
  );
}
<>
  {/* Your page content */}
  <Footer />
</>

export default Home;
