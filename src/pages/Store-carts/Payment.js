import React from "react";

const Payment = () => {
  return (
    <div className="payment-container">
      <h1>Payment</h1>
      <div className="order-summary">
        <p>Item Total: ₹21,580.00</p>
        <button>Pay Now</button>
      </div>
    </div>
  );
};

export default Payment;
