import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import instance from "../axios";
import "../App.css";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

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

  return (
    <div className="details-page">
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

          <button className="shop-btn" >
            ADD TO PRODUCT{" "}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
