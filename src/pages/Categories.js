import React, { useState } from "react";
import ProductCard from "../components/ProductCard";


const Products = () => {
  const products = [
    {
      images: [
        require("../assets/images/products/product1.jpg"),
        require("../assets/images/products/product1-hover.jpg"),
      ],
      name: "Crown Cape Set",
      price: 7895,
      shippingInfo: "Ships in 7 Days",
      colors: ["#000", "#EAE6CA", "#B8860B"],
    },
    {
      images: [
        require("../assets/images/products/product2.jpg"),
        require("../assets/images/products/product2-hover.jpg"),
      ],
      name: "Pistachio Enchant Peplum Set",
      price: 12895,
      shippingInfo: "Ships in 4 Days",
      colors: ["#000", "#EAE6CA", "#B8860B"],
    },
    {
      images: [
        require("../assets/images/products/product3.jpg"),
        require("../assets/images/products/product3-hover.jpg"),
      ],
      name: "Sunflower Serenity Dhoti Kurta Set with Dupatta",
      price: 13895,
      shippingInfo: "Ships in 4 Days",
      colors: ["#000", "#EAE6CA", "#B8860B"],
    },
    {
      images: [
        require("../assets/images/products/product4.jpg"),
        require("../assets/images/products/product4-hover.jpg"),
      ],
      name: "Gulnaar Suit Set",
      price: 9895,
      shippingInfo: "Ships in 4 Days",
      colors: ["#000", "#EAE6CA", "#B8860B"],
    },
    {
      images: [
        require("../assets/images/products/product5.jpg"),
        require("../assets/images/products/product5-hover.jpg"),
      ],
      name: "Sea Blossom Ensemble",
      price: 11395,
      shippingInfo: "Ships in 3 Days",
      colors: ["#000", "#EAE6CA", "#B8860B"],
    },
  ];

  const [minPrice, setMinPrice] = useState(1395);
  const [maxPrice, setMaxPrice] = useState(17095);

  const handleMinChange = (e) => {
    const value = Number(e.target.value);
    if (value < maxPrice) {
      setMinPrice(value);
    }
  };

  const handleMaxChange = (e) => {
    const value = Number(e.target.value);
    if (value > minPrice) {
      setMaxPrice(value);
    }
  };


  return (
    <div className="category-page container-fluid wrapper">
      <div className="row">
        {/* Sidebar for Filters */}
        <aside className="col-lg-2 col-md-3 col-12 filter-section">
          <div className="filter-group">
            <label className="filter-label">Price Range</label>
            <div className="range-slider-container">
              <input
                type="range"
                min="1000"
                max="20000"
                value={minPrice}
                onChange={handleMinChange}
                className="range-slider"
              />
              <input
                type="range"
                min="1000"
                max="20000"
                value={maxPrice}
                onChange={handleMaxChange}
                className="range-slider"
              />
            </div>
            <div className="price-inputs">
              <input
                type="text"
                value={`₹${minPrice}`}
                readOnly
                className="price-input"
              />
              <input
                type="text"
                value={`₹${maxPrice}`}
                readOnly
                className="price-input"
              />
            </div>
          </div>
          <div className="filter-group">
            <label className="filter-label">Delivery</label>
            <div className="input-container">
              <input type="checkbox" id="readyToShip" />
              <label htmlFor="readyToShip">Ready to Ship</label>
            </div>
          </div>
          <div className="filter-group">
            <label className="filter-label">Style</label>
            <div className="input-container">
              <input type="checkbox" id="printedSaree" />
              <label htmlFor="printedSaree">Printed Saree</label>
            </div>
            <div className="input-container">
              <input type="checkbox" id="blockPrintSaree" />
              <label htmlFor="blockPrintSaree">Block Print Saree</label>
            </div>
          </div>
          <div className="filter-group">
            <label className="filter-label">Colors</label>
            <div className="input-container">
              <input type="checkbox" id="blackColor" />
              <label htmlFor="blackColor">Black</label>
            </div>
            <div className="input-container">
              <input type="checkbox" id="goldColor" />
              <label htmlFor="goldColor">Gold</label>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <section className="col-lg-10 col-md-9 col-12">
          <div className="sort-section">
            <button className="btn btn-outline-primary d-md-none">
              Filters
            </button>
            <select className="form-select">
              <option value="priceAsc">Price: Low to High</option>
              <option value="priceDesc">Price: High to Low</option>
            </select>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <ProductCard
                key={index}
                name={product.name}
                price={product.price}
                shippingInfo={product.shippingInfo}
                colors={product.colors}
                images={product.images}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default Products;
