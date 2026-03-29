import React from "react";
import placeholder from "../assets/logo.jpg";

const ProductCard = ({ product }) => {
  return (
    <div className="product-card">
      <img src={product.image || placeholder} alt={product.title} />
      <h2>{product.title}</h2>
      <p>${product.price}</p>
      <button>Add to Cart</button>
    </div>
  );
};

export default ProductCard;