import React from "react";

const Orders = () => {
  return (
    <div>
      <h6>My Orders</h6>
      <div className="table-responsive">
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Order No.</th>
              <th>Order Date</th>
              <th>Amount</th>
              <th>Payment Status</th>
              <th>Delivery Status</th>
              <th>Detail</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <a href="#">17381</a>
              </td>
              <td>24-Jan-2025</td>
              <td>INR 21775</td>
              <td>Pending</td>
              <td>Pending</td>
              <td>
                <a href="#">View</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Orders;
