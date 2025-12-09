import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Instagram,
  Facebook,
  Youtube,
  Phone,
} from "lucide-react";
import codIcon from "../assets/images/cash-on-delivery.png"; // Replace with actual paths
import mastercardIcon from "../assets/images/master-card.png";
import visaIcon from "../assets/images/visa.png";
import maestroIcon from "../assets/images/maestro.png";
import netBankingIcon from "../assets/images/payment-gateway.png";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleInputChange = (e) => {
    setEmail(e.target.value);
  };
  return (
    <>
      <footer className="border-top">
        <div className="container-fluid wrapper">
          <div className="row mx-0 px-2 gy-4">
            <div className="col-lg-3 col-md-6  col-12">
              <Link className="logo " to="/">
                <img src="logo2.png" />
              </Link>
              <p className="my-4 text-muted ">
                With a legacy rooted in tradition, we bring you an exquisite
                collection of Ikat Silk and Cotton Sarees, Dress Materials,
                Fabrics.
              </p>
              <p>
                <Mail size={18} /> <a href="mailto:">info@nazakatthreads.com</a>
              </p>
              <p>
                <Phone size={18} />
                <a href="callto:">+91 1234 93352</a>
              </p>
            </div>
            <div className="col-lg-3 col-md-3 col-12">
              <h5 className="">Quick Links</h5>
              <>
                <p>
                  <Link to="about-us">About Us</Link>
                </p>
                <p>
                  <Link to="terms-conditions">Terms and Conditions</Link>
                </p>
                <p>
                  <Link to="privacy-policy">Privacy Policy</Link>
                </p>
                <p>
                  <Link>Refund and Returns Policy</Link>
                </p>
                <p>
                  <Link>My Account</Link>
                </p>
              </>
            </div>
            <div className="col-lg-3 col-md-3 col-12">
              <h5 className="">Customer service</h5>
              <>
                <p>
                  <Link>SHIPPING & DELIVERY </Link>
                </p>
                <p>
                  <Link>TRACK YOUR ORDER</Link>
                </p>
                <p>
                  <Link>CUSTOMER REVIEWS</Link>
                </p>
                <p>
                  <Link>RETURNS</Link>
                </p>
                <p>
                  <Link to="/contact">CONTACT US</Link>
                </p>
                <p>
                  <Link to="faqs">FAQ's</Link>
                </p>
              </>
            </div>
            <div className="col-lg-3 col-md-6 col-12">
              <h5>Signup and Save</h5>
              <div className="subscribe-col">
                <p className="text-muted">
                  Subscribe to get special offers, free giveaways, and
                  once-in-a-lifetime deals.
                </p>
                <div className="email-subscription">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="email-input"
                    value={email}
                    onChange={handleInputChange}
                  />
                  <div className="icon-container">
                    {!email.trim() ? (
                      <span className="email-icon">
                        <Mail size={20} />
                      </span>
                    ) : (
                      <button className="subscribe-button">Subscribe</button>
                    )}
                  </div>
                </div>
                <div className="social-icons">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Instagram size={24} />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Facebook size={24} />
                  </a>
                  <a
                    href="https://youtube.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Youtube size={24} />
                  </a>
                </div>
              </div>
              <div className="payment-footer">
                <div className="payment-options">
                  <img
                    src={codIcon}
                    alt="Cash on Delivery"
                    className="payment-icon"
                  />
                  <img
                    src={mastercardIcon}
                    alt="MasterCard"
                    className="payment-icon"
                  />
                  <img src={visaIcon} alt="Visa" className="payment-icon" />
                  <img
                    src={maestroIcon}
                    alt="Maestro"
                    className="payment-icon"
                  />
                  <img
                    src={netBankingIcon}
                    alt="Net Banking"
                    className="payment-icon"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          Copyright © 2024 Nazaket Threads. All Right Reserved
        </div>
      </footer>
    </>
  );
};

export default Footer;
