import React from "react";
import { useNavigate } from "react-router-dom";

const Address = () => {
  const navigate = useNavigate();

  return (
    <div className="address-container">
      <h1>Address</h1>
      <form>
        <div>
          <label>Email:</label>
          <input type="email" required />
        </div>
        <div>
          <label>Password:</label>
          <input type="password" required />
        </div>
        <div>
          <label>Shipping Address:</label>
          <textarea required></textarea>
        </div>
        <button type="button" onClick={() => navigate("/payment")}>
          Continue to Payment
        </button>
      </form>
    </div>
  );
};

export default Address;
