import React, { useState, useEffect, useRef } from "react";
import { CircleChevronLeft, Facebook, Globe, Heart, Instagram, MapPinCheck, Menu, MessageCircle, Search, SearchIcon, ShoppingBag, Truck, User, UserRound, X } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import AuthModal from "../Auth/AuthModal";
import debounce from 'lodash.debounce';


function Navbar() {
  const [topBarContent, setTopBarContent] = useState(0);
  const [animationState, setAnimationState] = useState("swipe-in-active");
  const [showTopBar, setShowTopBar] = useState(true); // State to control top bar visibility
  const [isCartOpen, setIsCartOpen] = useState(false);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState([]);

  const navigate = useNavigate();

  const handleCartToggle = () => {
    setIsCartOpen(!isCartOpen);
  };

  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Ruby Flame Saree",
      sku: "202R-SR C G B 11-unstitched-1",
      image: require("../assets/images/products/product1.jpg"),
      price: 3995,
      quantity: 1,
      options: "Blouse Stitching: Unstitched",
    },
    {
      id: 2,
      name: "Krishika Earrings",
      sku: "420-ElephantEr",
      image: require("../assets/images/products/product1-hover.jpg"),
      price: 195,
      quantity: 1,
    },
    {
      id: 3,
      name: "Eclipse Ornament Bangles",
      sku: "251-TajTreasure",
      image: require("../assets/images/products/product2.jpg"),
      price: 595,
      quantity: 1,
    },
    {
      id: 4,
      name: "Petal Perfection Ring",
      sku: "251-snflr ring",
      image: require("../assets/images/products/product4.jpg"),
      price: 195,
      quantity: 1,
    },
    {
      id: 5,
      name: "Petal Perfection Ring",
      sku: "251-snflr ring",
      image: require("../assets/images/products/product4.jpg"),
      price: 195,
      quantity: 10,
    },
  ]);

  const suggestions = [
    "ajrakh sarees",
    "Banarasi Breeze Saree",
    "Banarasi saree",
    "BEIGE SAREE",
    "Black colour sarees",
    "Black Party wear saree",
  ];

  const handleSuggestionClick = (query) => {
    navigate(`/search?query=${query}`);
  };

  const handleSearch = debounce((e) => {
    const query = e.target.value;
    setSearchText(query);

    // Filter suggestions based on the search text
    const filtered = suggestions.filter((item) =>
      item.toLowerCase().includes(query.toLowerCase())
    );
    setSearchResults(filtered);
  }, 300); // Wait 300ms between calls

  // Close search bar on clicking outside
  const handleCloseSearch = () => {
    const searchContainer = document.querySelector(".search-container");
    searchContainer.style.animation = "slideUp 0.3s ease forwards"; // Trigger slide-up animation
    setTimeout(() => {
      setSearchOpen(false); // Hide the container after animation ends
    }, 300); // Matches animation duration
  };

  // Remove an item from the cart
  const removeItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  // Increase item quantity
  const handleIncrease = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  // Decrease item quantity (ensuring it doesn't go below 1)
  const handleDecrease = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  // Calculate the total amount
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const contentList = [
    {
      text: "Personalised Styling and Fit Guidance",
      icon: <User size={16} />,
    },
    { text: "Styled 150,000+ Clients", icon: <Heart size={16} /> },
    { text: "Delivering Love Worldwide", icon: <Globe size={16} /> },
    {
      text: "Free Global Shipping on Orders Over 300 USD",
      icon: <Truck size={16} />,
    },
    {
      text: "Free Shipping on Domestic Orders Over 1500 INR",
      icon: <ShoppingBag size={16} />,
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      // Trigger swipe-out animation
      setAnimationState("swipe-out");

      // Update content and trigger swipe-in animation
      setTimeout(() => {
        setTopBarContent((prev) => (prev + 1) % contentList.length);
        setAnimationState("swipe-in");
      }, 500); // Duration of the swipe-out animation

      // Finish swipe-in animation
      setTimeout(() => {
        setAnimationState("swipe-in-active");
      }, 1000); // Duration for both swipe-out and swipe-in combined
    }, 4000); // Content changes every 3 seconds

    return () => clearInterval(interval); // Cleanup on unmount
  }, [contentList.length]);

  return (
    <>
      {/* Top Bar */}
      {showTopBar && (
        <div className="top-bar">
          <span className={`top-bar-content ${animationState}`}>
            {contentList[topBarContent].icon} {contentList[topBarContent].text}
          </span>
          <button
            className="close-top-bar border-0 bg-transparent p-0"
            onClick={() => setShowTopBar(false)} // Hide the top bar
          >
            <X size={20} color="white" />
          </button>
        </div>
      )}

      <nav className="navbar  navbar-expand-lg navbar-light bg-light shadow-md">
        <div className="container-fluid align-items-md-end ">
          {/* Offcanvas for menu */}
          <div
            className="offcanvas offcanvas-start bg-white"
            tabIndex="-1"
            id="offcanvasNavbar"
            aria-labelledby="offcanvasNavbarLabel"
            // style={{ maxWidth: "fit-content" }}
          >
            <div className="offcanvas-header justify-content-between">
              <h5 className="offcanvas-title" id="offcanvasNavbarLabel">
                <Link className="logo " to="/">
                  <img src="logo2.png" />
                </Link>
              </h5>
              <button
                type="button"
                className=" border-0 bg-transparent"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              >
                <CircleChevronLeft size={38} color="#777" />
              </button>
            </div>
            <div className="offcanvas-body">
              <ul className="navbar-nav gap-0">
                <li className="nav-item">
                  <Link className="nav-link active" aria-current="page" to="/">
                    Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/about-us">
                    About Us
                  </Link>
                </li>

                <li className="nav-item dropdown ">
                  <div className="nav-link dropdown-toggle " to="/women">
                    Women
                  </div>
                  <ul className="dropdown-menu">
                    <li>
                      <Link className="dropdown-item" to="/categories">
                        Imported Collection
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/categories">
                        Sharara Set
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/categories">
                        Kurta Pant Set
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/categories">
                        Ethnic Wear
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/categories">
                        Lehenga Set
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/categories">
                        Women T-Shirts
                      </Link>
                    </li>
                    <li>
                      <Link className="dropdown-item" to="/categories">
                        Festive Wear
                      </Link>
                    </li>
                  </ul>
                </li>

                <li className="nav-item">
                  <Link className="nav-link" to="/contact">
                    Contact
                  </Link>
                </li>
              </ul>
              {/* Bottom Section */}
              <div className="offcanvas-footer my-4 d-block d-lg-none bottom-0">
                {/* Locate Stores */}
                <div className="locate-stores d-flex align-items-center mb-3">
                  <button className="main-btn w-100 d-flex align-items-center justify-content-center">
                    <MapPinCheck size={20} className="me-2" />
                    <span>Locate Stores</span>
                  </button>
                </div>

                {/* Social Media Icons */}
                <div className="social-icons d-flex justify-content-center gap-5">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram size={20} />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Facebook size={20} />
                  </a>

                  <a
                    href="https://pinterest.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MessageCircle size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Toggler and Logo */}
          <div>
            <span
              className="border-0 pe-auto pl-0 shadow-none bg-transparent navbar-toggler w-25 text-start"
              // type="button"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasNavbar"
              aria-controls="offcanvasNavbar"
            >
              <Menu size={28} color="#244244" />
            </span>
            <Link className="logo mx-auto" to="/">
              <img src="logo.png" className="d-lg-inline-block d-none" />
              <img
                src="logo2.png"
                style={{ width: "100px" }}
                className="d-inline-block d-lg-none"
              />
            </Link>
          </div>

          {/* RIGHT SIDE NAV */}
          <div className="w-25 right-nav">
            <ul className="navbar-nav gap-2 flex-row justify-content-end">
              <li className="nav-item">
                <Link className="nav-link">
                  <SearchIcon
                    size={20}
                    onClick={() => setSearchOpen(!searchOpen)}
                  />
                  {/* Search sliding container */}
                  {searchOpen && (
                    <div className="search-container">
                      <div className="input-group">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Search for products..."
                          value={searchText}
                          onChange={handleSearch}
                          style={{ padding: "16px" }}
                          autoFocus
                        />
                        <button className="btn btn-secondary p-3">
                          <Search size={20} />
                        </button>
                        <button
                          className="close-search"
                          onClick={handleCloseSearch}
                        >
                          ×
                        </button>
                      </div>

                      {searchText && (
                        <ul className="suggestions-list">
                          {searchResults.length > 0 ? (
                            searchResults.map((result, index) => (
                              <li
                                key={index}
                                className="suggestion-item"
                                onClick={() => handleSuggestionClick(result)}
                              >
                                {result}
                              </li>
                            ))
                          ) : (
                            <li className="suggestion-item">
                              No results found
                            </li>
                          )}
                        </ul>
                      )}
                    </div>
                  )}
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link wishlist position-relative"
                  to="/cart"
                >
                  <Heart size={20} />
                  <span className="wishlist-count position-absolute top-0">
                    0
                  </span>
                </Link>
              </li>
              <li className="nav-item">
                <AuthModal />
              </li>
              <li className="nav-item">
                <Link
                  className="nav-link cart"
                  // to="/cart"
                  onClick={handleCartToggle}
                >
                  <ShoppingBag size={20} />
                  <span className="cart-count">0</span>
                </Link>
              </li>
            </ul>
          </div>
          {/* Sliding Cart */}
          <div className={`cart-modal ${isCartOpen ? "open" : ""}`}>
            <div className="cart-header">
              <p className="text-muted">Your Shopping Cart</p>
              <span className="close-btn" onClick={handleCartToggle}>
                <X size={20} />
              </span>
            </div>
            <div className="cart-body overflow-auto">
              {/* Free Shipping Banner */}
              <div className="free-shipping-banner">
                <p>
                  <span>🚚 Great news! You've earned Free Shipping!</span>
                </p>
              </div>

              {/* Items */}
              <div className="cart-items">
                {cartItems.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img
                      src={item.image}
                      alt={item.name}
                      className="item-image"
                    />
                    <div className="item-details">
                      <h6>
                        <Link to="/products">{item.name}</Link>
                      </h6>
                      <p>SKU: {item.sku}</p>
                      {item.options && <p>{item.options}</p>}
                      <div className="cart-item-container">
                        <div className="quantity-controls">
                          <button
                            className="quantity-button"
                            onClick={() => handleDecrease(item.id)}
                          >
                            -
                          </button>
                          <span className="quantity-value">
                            {item.quantity}
                          </span>
                          <button
                            className="quantity-button"
                            onClick={() => handleIncrease(item.id)}
                          >
                            +
                          </button>
                        </div>
                        <p>
                          Price: ₹
                          {(item.price * item.quantity).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <button
                      className="remove-item"
                      onClick={() => removeItem(item.id)}
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div className="cart-footer">
                <div className="total">
                  <p>Total: ₹{totalAmount.toLocaleString()}</p>
                </div>
                <button className="fill-btn w-100 mb-2">Checkout</button>
                <button
                  className="main-btn w-100 mb-2"
                  onClick={() => {
                    navigate("/cart");
                    setIsCartOpen(false);
                  }}
                >
                  View Bag
                </button>
                <button className="main-btn w-100 mb-2">
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>

          {/* Overlay for Cart */}
          {isCartOpen && (
            <div className="cart-overlay" onClick={handleCartToggle}></div>
          )}
        </div>
      </nav>
    </>
  );
}

export default Navbar;
