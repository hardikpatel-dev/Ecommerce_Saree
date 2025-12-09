import React, { useState } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

const Profile = () => {
  const [showBasicModal, setShowBasicModal] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);

  // State for editing user details
  const [name, setName] = useState("Hardik Kumar");
  const [phone, setPhone] = useState("06386921922");
  const [email, setEmail] = useState("hkpatelvns05@gmail.com");

  const handleBasicModal = () => setShowBasicModal(!showBasicModal);
  const handleLoginModal = () => setShowLoginModal(!showLoginModal);

  return (
    <div className="container  profile-page">
      <h6>My Profile</h6>
      <div className="card mb-3">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <h6>Basic Info</h6>
            <button
              className="btn btn-outline-dark btn-sm"
              onClick={handleBasicModal}
            >
              <i className="bi bi-pencil"></i> Edit
            </button>
          </div>
          <hr />
          <p>Name: {name}</p>
        </div>
      </div>
      <div className="card">
        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <h6>Login Details</h6>
            <button
              className="btn btn-outline-dark btn-sm"
              onClick={handleLoginModal}
            >
              <i className="bi bi-pencil"></i> Edit
            </button>
          </div>
          <hr />
          <p>Mobile: {phone}</p>
          <p>Email: {email}</p>
          <p>
            Password: ****** <a href="#">Change Password</a>
          </p>
        </div>
      </div>

      {/* Basic Info Modal */}
      {showBasicModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Basic Info</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleBasicModal}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={handleBasicModal}
                >
                  Close
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    handleBasicModal();
                  }}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Login Details Modal */}
      {showLoginModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Edit Login Details</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleLoginModal}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Phone</label>
                  <PhoneInput
                    country={"in"}
                    value={phone}
                    onChange={(phone) => setPhone(phone)}
                    inputStyle={{
                      width: "100%",
                      fontSize: "14px",
                      padding: "10px 50px",
                    }}
                    buttonStyle={{
                      backgroundColor: "#f8f9fa",
                    }}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  onClick={handleLoginModal}
                >
                  Close
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    handleLoginModal();
                  }}
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
