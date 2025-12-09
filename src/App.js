import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Store-carts/Cart";
import Address from "./pages/myaccount/Address";
import Payment from "./pages/Store-carts/Payment";
import Categories from "./pages/Categories";
import ScrollToTop from "./components/ScrollToTop"; // Import the component

// Account Management Pages
import Account from "./pages/myaccount/index";
import Orders from "./pages/myaccount/Orders";
import Profile from "./pages/myaccount/Profile";
import Wishlist from "./pages/myaccount/Wishlist";
import ReturnRequest from "./pages/myaccount/ReturnRequest";
import Contact from "./pages/Contact";
import TermsConditions from "./pages/TermsConditions";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import AboutUs from "./pages/AboutUs";
import FAQPage from "./pages/FAQPage";

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* Add this here */}
      <div className="overflow-hidden">
        {/* Navbar */}
        <Navbar />

        {/* Main Content Area */}
        <div>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/address" element={<Address />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/terms-conditions" element={<TermsConditions />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/faqs" element={<FAQPage />} />
            {/* Account Management Routes */}
            <Route path="/myaccount" element={<Account />}>
              <Route path="orders" element={<Orders />} />
              <Route path="profile" element={<Profile />} />
              <Route path="wishlist" element={<Wishlist />} />
              <Route path="returns" element={<ReturnRequest />} />
              <Route path="address" element={<Address />} />
            </Route>
          </Routes>
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
