import React, { useState } from "react";
import { Link } from "react-router-dom";

const ProductCard = ({ images, name, price, shippingInfo, colors, }) => {
  const [selectedColor, setSelectedColor] = useState(colors[0]);

  return (
    <div className="product-card">
      <Link to="/products" className="product-image">
        {/* First Image */}
        <img
          src={images[0]}
          alt={name}
          className="primary-image"
          style={{ borderColor: selectedColor }}
        />
        {/* Second Image */}
        <img
          src={images[1]}
          alt={name}
          className="secondary-image"
          style={{ borderColor: selectedColor }}
        />
      </Link>
      <div className="product-details">
        <Link to="/products">
        <h6 className="product-name">{name}</h6>

        </Link>
        <p className="product-price">₹{price.toLocaleString()}</p>
        <div className="shipping-info">
          <img
            src={require("../assets/images/delivery-truck.png")}
            alt="Shipping Icon"
          />
          <span>{shippingInfo}</span>
        </div>
        <div className="product-colors">
          {colors.map((color, index) => (
            <span
              key={index}
              className={`color-dot ${selectedColor === color ? "active" : ""}`}
              style={{
                backgroundColor: color,
                boxShadow:
                  selectedColor === color
                    ? `0 0 0 2px white, 0 0 0 3px ${color}`
                    : "none",
              }}
              onClick={() => setSelectedColor(color)}
            ></span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
