import {
  Heart,
  LogOut,
  MapPinned,
  ShoppingBag,
  User,
  UserCog,
} from "lucide-react";
import React from "react";
import { Link, Outlet, NavLink } from "react-router-dom";

const Account = () => {
  return (
    <div className="container-fluid my-5 account-page">
      <div className="row row-gap-5">
        {/* Sidebar */}
        <aside className="col-md-3">
          <div className="card mx-4">
            <div className="card-body text-center">
              <div
                className="avatar bg-success text-white rounded-circle mb-3"
                style={{
                  width: "60px",
                  height: "60px",
                  lineHeight: "60px",
                  fontSize: "24px",
                  margin: "auto",
                }}
              >
                HK
              </div>
              <h6>Hardik Kumar</h6>
            </div>
            <ul className="list-group list-group-flush">
              <li className="list-group-item">
                <NavLink
                  to="/myaccount/orders"
                  className={({ isActive }) => (isActive ? "active-link" : "")}
                >
                <ShoppingBag size={18} />
                  My Orders
                </NavLink>
              </li>
              <li className="list-group-item">
                <NavLink
                  to="/myaccount/profile"
                  className={({ isActive }) => (isActive ? "active-link" : "")}
                >
                <User size={18} />
                  My Profile
                </NavLink>
              </li>
              <li className="list-group-item">
                <NavLink
                  to="/myaccount/wishlist"
                  className={({ isActive }) => (isActive ? "active-link" : "")}
                >
                <Heart size={18} />
                  Wishlist
                </NavLink>
              </li>
              <li className="list-group-item">
                <NavLink
                  to="/myaccount/returns"
                  className={({ isActive }) => (isActive ? "active-link" : "")}
                >
                <UserCog size={18} />
                  Return Requests
                </NavLink>
              </li>
              <li className="list-group-item">
                <NavLink
                  to="/myaccount/address"
                  className={({ isActive }) => (isActive ? "active-link" : "")}
                >
                <MapPinned size={18} />
                  Addresses
                </NavLink>
              </li>
              <li className="list-group-item">
                <NavLink
                  to="/logout"
                  className={({ isActive }) => (isActive ? "active-link" : "")}
                >
                <LogOut size={18} />
                  Logout
                </NavLink>
              </li>
            </ul>
          </div>
        </aside>

        {/* Main Content Area */}
        <section className="col-md-9 ps-4">
          <Outlet />
        </section>
      </div>
    </div>
  );
};

export default Account;
