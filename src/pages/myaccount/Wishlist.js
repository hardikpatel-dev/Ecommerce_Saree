import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Wishlist = () => {
  const navigate = useNavigate();

  // Sample wishlist data
  const [wishlist, setWishlist] = useState([
    {
      id: 1,
      name: "Yellow Organza Thread Embroidered Lehenga with Sequins",
      price: 11895,
      image: require("../../assets/images/products/product1.jpg"),
    },
    {
      id: 2,
      name: "Virasat Green Party Wear Saree With Readymade Blouse",
      price: 10895,
      image: require("../../assets/images/products/product2.jpg"),
    },
  ]);

  // Remove item from wishlist
  const handleRemove = (id) => {
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  // Navigate to product page
  const handleNavigate = (id) => {
    navigate(`/product/${id}`);
  };

  return (
    <div className="container wishlist-page">
      <h3>My Wishlist</h3>
      <div className="row">
        {wishlist.map((item) => (
          <div className="col-md-3 mb-4" key={item.id}>
            <div className="card">
              <div
                className="card-img-top position-relative"
                style={{ cursor: "pointer" }}
                onClick={() => handleNavigate(item.id)}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="img-fluid"
                  
                />
                <button
                  className="btn btn-sm btn-danger btn-close position-absolute top-0 end-0 m-2"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleRemove(item.id);
                  }}
                >
                  
                </button>
              </div>
              <div className="card-body text-center">
                <h6 className="card-title">{item.name}</h6>
                <p className="card-text">₹{item.price.toLocaleString()}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
