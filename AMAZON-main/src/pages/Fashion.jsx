import React from "react";

function MenFashion() {
  return (
    <div>
      <h1>Men's Fashion</h1>
      <p>Explore our latest men's collection.</p>

      <div className="product-container">
        <div className="product-card">
          <h2>👕 T-Shirts</h2>
          <p>Starting at ₹499</p>
          <button>Add to Cart</button>
        </div>

        <div className="product-card">
          <h2>👖 Jeans</h2>
          <p>Starting at ₹999</p>
          <button>Add to Cart</button>
        </div>

        <div className="product-card">
          <h2>👟 Shoes</h2>
          <p>Starting at ₹1499</p>
          <button>Add to Cart</button>
        </div>
      </div>
    </div>
  );
}

export default MenFashion;