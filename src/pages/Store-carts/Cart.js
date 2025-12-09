import React, { useState } from "react";
import "react-phone-input-2/lib/style.css";
import PhoneInput from "react-phone-input-2";
import { Link } from "react-router-dom";
import { Country, State, City } from "country-state-city";
import { Check, ChevronLeft, Trash2 } from "lucide-react";
import AuthModal from "../../Auth/AuthModal";

const Cart = () => {
  const [activeStep, setActiveStep] = useState(1); // Track the active step
  const [phone, setPhone] = useState("");
  const [selectedCountry, setSelectedCountry] = useState(null);
  const [selectedState, setSelectedState] = useState(null);
  const [selectedCity, setSelectedCity] = useState(null);
  const countries = Country.getAllCountries();
  const states = selectedCountry
    ? State.getStatesOfCountry(selectedCountry)
    : [];
  const cities = selectedState
    ? City.getCitiesOfState(selectedCountry, selectedState)
    : [];

  const handleNext = () => {
    if (activeStep < 3) setActiveStep(activeStep + 1); // Move to the next step
  };

  const handlePrevious = () => {
    if (activeStep > 1) setActiveStep(activeStep - 1); // Move to the previous step
  };
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Ruby Flame Saree",
      sku: "202R-SR C G B 11-unstitched-1",
      image: require("../../assets/images/products/product1.jpg"),
      price: 3995,
      quantity: 1,
      options: "Blouse Stitching: Unstitched",
    },
    {
      id: 2,
      name: "Krishika Earrings",
      sku: "420-ElephantEr",
      image: require("../../assets/images/products/product1-hover.jpg"),
      price: 195,
      quantity: 1,
    },
    {
      id: 3,
      name: "Eclipse Ornament Bangles",
      sku: "251-TajTreasure",
      image: require("../../assets/images/products/product2.jpg"),
      price: 595,
      quantity: 1,
    },
    {
      id: 4,
      name: "Petal Perfection Ring",
      sku: "251-snflr ring",
      image: require("../../assets/images/products/product4.jpg"),
      price: 195,
      quantity: 1,
    },
    {
      id: 5,
      name: "Petal Perfection Ring",
      sku: "251-snflr ring",
      image: require("../../assets/images/products/product4.jpg"),
      price: 195,
      quantity: 10,
    },
  ]);

  const paymentOptions = [
    {
      src: require("../../assets/images/visa.png"),
      alt: "Visa",
    },
    {
      src: require("../../assets/images/payment-gateway.png"),
      alt: "payment-gateway",
    },
    {
      src: require("../../assets/images/master-card.png"),
      alt: "MasterCard",
    },
    {
      src: require("../../assets/images/cash-on-delivery.png"),
      alt: "cash-on-delivery",
    },
    {
      src: require("../../assets/images/maestro.png"),
      alt: "maestro",
    },
  ];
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
  const calculateTotalAmount = () =>
    cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const totalAmount = calculateTotalAmount();

  return (
    <div className=" my-4 cart-page">
      {cartItems.length === 0 ? (
        <div className="text-center py-5">
          <img
            src={require("../../assets/images/empty-cart.png")}
            style={{ width: "250px" }}
          />
          <h4>Your cart is empty.</h4>
          <Link to="/" className="fill-btn mt-3">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {/* Stepper */}
          <div className="stepper-container d-flex flex-column align-items-center my-4 mx-auto">
            <ul className="stepper">
              {/* Step 1 */}
              <li
                className={`step-item ${
                  activeStep === 1
                    ? "active"
                    : activeStep > 1
                    ? "completed"
                    : ""
                }`}
              >
                <span className="step-number">
                  {activeStep > 1 ? <Check size={15} /> : "1"}
                </span>
                <span className="step-text">Bag</span>
              </li>

              {/* Divider */}
              <li
                className={`step-divider ${
                  activeStep > 1
                    ? activeStep === 2
                      ? "active"
                      : "completed"
                    : ""
                }`}
              ></li>

              {/* Step 2 */}
              <li
                className={`step-item ${
                  activeStep === 2
                    ? "active"
                    : activeStep > 2
                    ? "completed"
                    : ""
                }`}
              >
                <span className="step-number">
                  {activeStep > 2 ? <Check size={15} /> : "2"}
                </span>
                <span className="step-text">Address</span>
              </li>

              {/* Divider */}
              <li
                className={`step-divider ${
                  activeStep > 2
                    ? activeStep === 3
                      ? "active"
                      : "completed"
                    : ""
                }`}
              ></li>

              {/* Step 3 */}
              <li className={`step-item ${activeStep === 3 ? "active" : ""}`}>
                <span className="step-number">
                  {activeStep > 3 ? <Check size={15} /> : "3"}
                </span>
                <span className="step-text">Payment</span>
              </li>
            </ul>
          </div>

          {/* Tab Content */}
          <div className="tab-content mt-4 container-fluid">
            {activeStep === 1 && (
              <div className="bag-container">
                <div className="row mx-0 ">
                  <div className="col-md-6 col-12 ">
                    <div className="cart">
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
                                  {(
                                    item.price * item.quantity
                                  ).toLocaleString()}
                                </p>
                              </div>
                            </div>
                            <button
                              className="remove-item"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 size={18} color="#ce005a" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6 col-12 p-lg-3 bg-light">
                    <div className=" p-4">
                      <h6 className="text-muted">({cartItems.length}) Items</h6>
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Sub Total</span>
                        <span className="">
                          ₹{totalAmount.toLocaleString()}
                        </span>
                      </div>
                      <hr />
                      <div className="d-flex justify-content-between">
                        <span className="text-muted">Total Amount</span>
                        <span className="">
                          ₹{totalAmount.toLocaleString()}
                        </span>
                      </div>
                      <button
                        className="fill-btn w-100 mt-3"
                        onClick={handleNext}
                      >
                        CONTINUE
                      </button>
                      <div className="d-flex justify-content-center gap-4 align-items-center mt-3">
                        {paymentOptions.map((option, index) => (
                          <img
                            key={index}
                            src={option.src}
                            alt={option.alt}
                            className="img-fluid"
                            style={{ height: "30px" }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeStep === 2 && (
              <div className="row mx-0">
                {/* Left Column: Customer Information & Shipping Details */}
                <div className="col-md-6 col-12">
                  <div className="p-4">
                    <div className="d-flex justify-content-between">
                      <h6>Customer information</h6>
                      <div
                        style={{ fontSize: "14px" }}
                        className="d-flex flex-nowrap align-items-center gap-1"
                      >
                        <span className="text-muted">Have an account?</span>{" "}
                        <AuthModal />
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-6">
                        <div className="form-group mb-3">
                          <label>Email</label>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="Enter email"
                          />
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="form-group mb-3">
                          <label>Password</label>
                          <input
                            type="password"
                            className="form-control"
                            placeholder="Enter password"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="form-check mb-3">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="subscribeNewsletter"
                        checked
                      />
                      <label
                        className="form-check-label"
                        htmlFor="subscribeNewsletter"
                      >
                        Subscribe for newsletter
                      </label>
                    </div>
                    <h6 className="mt-4">Shipping Detail(s)</h6>
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Full Name"
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <div className="form-group ">
                          <PhoneInput
                            country={"in"} // Pre-select India
                            value={phone}
                            onChange={(phone) => setPhone(phone)} // Update state on change
                            // inputClass="form-control"
                            placeholder="Mobile"
                            inputStyle={{
                              width: "100%",
                              fontSize: "14px",
                              padding: "10px",
                              paddingLeft: "50px",
                            }}
                            buttonStyle={{
                              backgroundColor: "#f8f9fa", // Optional: Matches a light theme
                              // border: "1px solid #ced4da",
                            }}
                            enableSearch
                          />
                        </div>
                      </div>
                    </div>

                    <div className="row">
                      <div className="col-md-12 mb-3">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Address (Villa/Apt#, Building Name & Street)"
                        />
                      </div>
                      {/* Country Selector */}
                      <div className="col-md-4 mb-3">
                        <select
                          className="form-select"
                          onChange={(e) => {
                            setSelectedCountry(e.target.value);
                            setSelectedState(""); // Reset state when country changes
                            setSelectedCity(""); // Reset city when country changes
                          }}
                        >
                          <option value="">Select Country</option>
                          {countries.map((country) => (
                            <option
                              key={country.isoCode}
                              value={country.isoCode}
                            >
                              {country.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* State Selector */}
                      <div className="col-md-4 mb-3">
                        <select
                          className="form-select"
                          onChange={(e) => {
                            setSelectedState(e.target.value);
                            setSelectedCity(""); // Reset city when state changes
                          }}
                          disabled={!selectedCountry}
                        >
                          <option value="">Select State</option>
                          {states.map((state) => (
                            <option key={state.isoCode} value={state.isoCode}>
                              {state.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* City Selector */}
                      <div className="col-md-4 mb-3">
                        <select
                          className="form-select"
                          onChange={(e) => setSelectedCity(e.target.value)}
                          disabled={!selectedState}
                        >
                          <option value="">Select City</option>
                          {cities.map((city) => (
                            <option key={city.name} value={city.name}>
                              {city.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="form-group mb-3">
                      <label>Postal Code</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Enter postal code"
                      />
                    </div>
                    <div className="form-check mb-3">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="sameAsBilling"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="sameAsBilling"
                      >
                        My billing address is the same as shipping address
                      </label>
                    </div>
                    <div className="form-check">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        id="termsAndConditions"
                      />
                      <label
                        className="form-check-label"
                        htmlFor="termsAndConditions"
                      >
                        I have read and agree to the Terms & Conditions.
                      </label>
                    </div>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <Link
                        style={{ fontSize: "14px" }}
                        onClick={handlePrevious}
                      >
                        {" "}
                        <ChevronLeft /> Return to Cart
                      </Link>
                      <div className="fill-btn" onClick={handleNext}>
                        Continue to shipping
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Order Summary */}
                <div className="col-md-6 col-12 bg-light">
                  <div className="p-4">
                    <h6>Order Summary</h6>
                    <ul className="list-unstyled">
                      {cartItems.map((item) => (
                        <li
                          className="d-flex align-items-start mb-3 border-bottom w-75 pb-3"
                          key={item.id}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            style={{
                              width: "60px",
                              height: "60px",
                              objectFit: "cover",
                              borderRadius: "4px",
                              marginRight: "10px",
                            }}
                          />
                          <div className="flex-grow-1">
                            <p className="mb-0" style={{ fontSize: "14px" }}>
                              {item.name}
                            </p>
                            <p
                              className="mb-0 text-muted"
                              style={{ fontSize: "12px" }}
                            >
                              ₹{item.price} | Qty: {item.quantity}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                    <div className="d-flex justify-content-between mt-3">
                      <span>Sub Total</span>
                      <span>₹{totalAmount.toLocaleString()}</span>
                    </div>
                    <div className="d-flex justify-content-between mt-3">
                      <span>Total Amount</span>
                      <span>₹{totalAmount.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeStep === 3 && (
              <div>
                Step 3: Payment Content
                <button onClick={handlePrevious}>Back</button>
              </div>
            )}
          </div>

          {/* Buttons */}
          {/* <div className="d-flex justify-content-between mt-4">
            <button
              className="btn btn-secondary"
              disabled={activeStep === 1}
              onClick={handlePrevious}
            >
              Previous
            </button>
            <button
              className="btn btn-primary"
              disabled={activeStep === 3}
              onClick={handleNext}
            >
              Continue
            </button>
          </div> */}
        </>
      )}
    </div>
  );
};

export default Cart;
