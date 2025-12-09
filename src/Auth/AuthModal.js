import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { Eye, EyeClosed, UserCog, UserRound } from "lucide-react";

const AuthModal = () => {
  const location = useLocation();
  // Determine whether to show the icon or text based on the current route
  const isHomePage = location.pathname === "/";
  const [view, setView] = useState("login"); // Tracks the current view ("login", "register", "forgot")
  const [isLoggedIn, setIsLoggedIn] = useState(true); // Tracks if user is logged in
  const modalId = "authModal"; // Unique ID for the modal
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };
  const handleLogin = (e) => {
    e.preventDefault();
    // Simulate login logic
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <>
      {/* Trigger Button */}
      {!isLoggedIn ? (
        <>
          <button
            className="nav-link"
            data-bs-toggle="modal"
            data-bs-target={`#${modalId}`}
            onClick={() => setView("login")}
          >
            {isHomePage ? <UserRound size={20} /> : "Log in"}
          </button>

          {/* Modal */}
          <div
            className="modal fade"
            id={modalId}
            tabIndex="-1"
            aria-labelledby="authModalLabel"
            aria-hidden="true"
          >
            <div className="modal-dialog modal-dialog-centered modal-lg">
              <div className="modal-content rounded-0">
                <div className="row g-0">
                  {/* Left Side: Logo */}
                  <div className="col-md-5 d-flex align-items-center justify-content-center">
                    <img
                      src="logo.png"
                      alt="Logo"
                      className="img-fluid p-4"
                      style={{ maxWidth: "100%" }}
                    />
                  </div>

                  {/* Right Side: Content */}
                  <div
                    className="col-md-7 bg-white"
                    style={{ borderRadius: "20px 0 0 20px" }}
                  >
                    <div className="modal-header border-0">
                      <h5
                        className="modal-title font-primary"
                        id="authModalLabel"
                      >
                        {view === "login"
                          ? "Login"
                          : view === "register"
                          ? "Register"
                          : "Forgot Password"}
                      </h5>
                      <button
                        type="button"
                        className="btn-close shadow-none"
                        data-bs-dismiss="modal"
                        aria-label="Close"
                      ></button>
                    </div>
                    <div className="modal-body">
                      {view === "login" && (
                        // Login Form
                        <form>
                          <div className="mb-3">
                            <input
                              type="email"
                              className="form-control"
                              id="loginEmail"
                              placeholder="Email"
                              required
                            />
                          </div>
                          <div className="mb-3">
                            <div className="input-group">
                              <input
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                id="Password"
                                placeholder="Password*"
                                required
                              />
                              <button
                                type="button"
                                className="btn border"
                                onClick={togglePasswordVisibility}
                              >
                                {showPassword ? (
                                  <Eye size={18} />
                                ) : (
                                  <EyeClosed size={18} />
                                )}
                              </button>
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn btn-link p-0 mb-2"
                            onClick={() => setView("forgot")}
                          >
                            Forgot Password
                          </button>
                          <button
                            type="submit"
                            className="fill-btn w-100 mb-3 font-primary"
                          >
                            Login
                          </button>
                          {/* Divider */}
                          <div className="d-flex align-items-center my-3">
                            <hr className="flex-grow-1" />
                            <span
                              className="mx-2 text-muted"
                              style={{ fontSize: "14px" }}
                            >
                              Or login with
                            </span>
                            <hr className="flex-grow-1" />
                          </div>

                          {/* Google Login */}
                          <button
                            type="button"
                            className="main-btn w-100 d-flex align-items-center justify-content-center mb-3"
                          >
                            <img
                              src={require("../assets/images/google-symbol.png")}
                              alt="Google Icon"
                              style={{
                                width: "20px",
                                height: "20px",
                                marginRight: "10px",
                              }}
                            />
                            Google
                          </button>
                          <div className="text-center">
                            <span>Don't have an account? </span>
                            <button
                              type="button"
                              className="main-btn px-1 py-0"
                              onClick={() => setView("register")}
                            >
                              Register
                            </button>
                          </div>
                        </form>
                      )}

                      {view === "register" && (
                        // Register Form
                        <form>
                          <div className="mb-3">
                            <input
                              type="text"
                              className="form-control"
                              id="firstName"
                              placeholder="Full Name*"
                              required
                            />
                          </div>
                          <div className="mb-3">
                            <input
                              type="email"
                              className="form-control"
                              id="Email"
                              placeholder="Email*"
                              required
                            />
                          </div>
                          <div className="mb-3">
                            <div className="input-group">
                              <input
                                type={showPassword ? "text" : "password"}
                                className="form-control"
                                id="Password"
                                placeholder="Password*"
                                required
                              />
                              <button
                                type="button"
                                className="btn border"
                                onClick={togglePasswordVisibility}
                              >
                                {showPassword ? (
                                  <Eye size={18} />
                                ) : (
                                  <EyeClosed size={18} />
                                )}
                              </button>
                            </div>
                          </div>

                          <div className="mb-3">
                            <input
                              type="text"
                              className="form-control"
                              id="Mobile"
                              placeholder="Mobile*"
                              required
                            />
                          </div>
                          <div className="form-check mb-2">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              id="agreeTerms"
                              required
                            />
                            <label
                              className="form-check-label"
                              htmlFor="agreeTerms"
                            >
                              I have read and agree to the{" "}
                              <a href="#">terms and conditions</a>
                            </label>
                          </div>
                          <div className="form-check mb-3">
                            <input
                              className="form-check-input"
                              type="checkbox"
                              id="subscribeNewsletter"
                            />
                            <label
                              className="form-check-label"
                              htmlFor="subscribeNewsletter"
                            >
                              Subscribe to the newsletter
                            </label>
                          </div>
                          <button
                            type="submit"
                            className="fill-btn font-primary w-100 mb-3"
                          >
                            Register
                          </button>
                          {/* Divider */}
                          <div className="d-flex align-items-center my-3">
                            <hr className="flex-grow-1" />
                            <span
                              className="mx-2 text-muted"
                              style={{ fontSize: "14px" }}
                            >
                              Or Sign up with
                            </span>
                            <hr className="flex-grow-1" />
                          </div>

                          {/* Google Login */}
                          <button
                            type="button"
                            className="main-btn w-100 d-flex align-items-center justify-content-center mb-3"
                          >
                            <img
                              src={require("../assets/images/google-symbol.png")}
                              alt="Google Icon"
                              style={{
                                width: "20px",
                                height: "20px",
                                marginRight: "10px",
                              }}
                            />
                            Google
                          </button>
                          <div className="text-center">
                            <span>Already have an account? </span>
                            <button
                              type="button"
                              className="btn btn-link"
                              onClick={() => setView("login")}
                            >
                              Login
                            </button>
                          </div>
                        </form>
                      )}

                      {view === "forgot" && (
                        // Forgot Password Form
                        <form>
                          <p
                            className="text-muted"
                            style={{ fontSize: "14px" }}
                          >
                            Please enter your registered email address. We will
                            send you a link to reset your password.
                          </p>
                          <div className="my-3">
                            <input
                              type="email"
                              className="form-control"
                              id="forgotEmail"
                              placeholder="Email Id- eg: mailid@xyz.com"
                              required
                            />
                          </div>
                          <button
                            type="submit"
                            className="fill-btn w-100 mb-3 font-primary"
                          >
                            Reset
                          </button>
                          <div
                            className="d-flex justify-content-center align-items-center"
                            style={{ fontSize: "14px" }}
                          >
                            Already have an account
                            <button
                              type="button"
                              className="btn btn-link"
                              onClick={() => setView("login")}
                            >
                              Back to Login
                            </button>
                          </div>
                        </form>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      ) : (
        // Dropdown for logged-in user
        <div className="dropdown position-relative">
          <button
            className="btn mt-1 dropdown-toggle d-flex align-items-center "
            type="button"
            id="dropdownMenuButton"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            data-bs-display="dynamic"
          >
            <UserCog color="green" size={20} />
          </button>

          <ul
            className="dropdown-menu position-absolute "
            aria-labelledby="dropdownMenuButton"
          >
            <li className="p-3 border-bottom bg-light">
              <span className="ms-1">Hello, Hardik</span>
            </li>
            <li>
              <Link className="dropdown-item" to="/myaccount/orders">
                My Account
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/myaccount/orders">
                Order History
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/myaccount/profile">
                Edit Profile
              </Link>
            </li>
            <li>
              <Link className="dropdown-item" to="/myaccount/wishlist">
                Wishlist
              </Link>
            </li>

            <li>
              <Link className="dropdown-item" onClick={handleLogout}>
                Logout
              </Link>
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default AuthModal;
