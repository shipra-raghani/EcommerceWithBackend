import React, { use, useEffect, useState } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import instance from "../axios";
import "../App.css";
import { useAuth } from "../contexts/AuthProvider";
import { useCart } from "../contexts/CartProvider";

const ProductDetails = () => {
  const { id } = useParams();
  const { isAuth } = useAuth();
  const {
    addToCart,
    decreaseQuantity,
    cart,
    increaseQuantity,
    removeFromCart,
  } = useCart();
  const navigate = useNavigate();

  const location = useLocation();
  // console.log(location.pathname);
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [successMessage, setSuccessMessage] = useState("");
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await instance.get(`/products/${id}`);
        setProduct(response.data.product);
      } catch (error) {
        console.error("Error fetching product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="loading">Loading product...</p>;

  if (!product) {
    return (
      <div className="not-found">
        <h2>Product Not Found</h2>
        <button onClick={() => navigate("/")}>Back to Products</button>
      </div>
    );
  }
  const cartProduct = cart.find((item) => item._id === product?._id);

  async function handleAddToCart() {
    try {
      await instance.get("/auth/me");

      const response = await instance.post("/cart/add", {
        productId: product._id,
      });
      addToCart(product);
      setSuccessMessage("Product added to cart successfully!");

      setTimeout(() => {
        setSuccessMessage("");
      }, 3000);
    } catch (error) {
      if (error.response?.status === 401) {
        navigate("/login?next=" + location.pathname);
      } else {
        console.log(error);
      }
    }
  }
  // console.log(location.pathname);

  return (
    <div className="details-page">
      {successMessage && (
        <div className="success-message">
          <span>✓</span>
          {successMessage}
        </div>
      )}
      <button className="back-btn" onClick={() => navigate("/")}>
        ← Back to Products
      </button>

      <div className="details-container">
        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-content">
          <span className="product-label">PRODUCT DETAILS</span>

          <h1>{product.name}</h1>

          <h2 className="product-price">₹{product.price}</h2>

          <div className="details-divider"></div>

          <h3>Description</h3>
          <p className="product-description">{product.description}</p>

          {cartProduct ? (
            <div className="quantity">
              <button
                onClick={() => {
                  cartProduct.quantity === 1
                    ? removeFromCart(product._id)
                    : decreaseQuantity(product._id);
                }}
              >
                -
              </button>
              <p>{cartProduct.quantity}</p>
              <button
                onClick={() => {
                  increaseQuantity(product._id);
                }}
              >
                +
              </button>
              <button
                onClick={() => {
                  removeFromCart(product._id);
                }}
              >
                🗑️
              </button>
            </div>
          ) : (
            <button className="shop-btn" onClick={handleAddToCart}>
              ADD TO CART{" "}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
