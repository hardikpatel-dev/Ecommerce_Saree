import { Pen } from "lucide-react";
import React, { useState } from "react";

const Address = () => {
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      name: "Hardik Kumar (Home)",
      details: "Varanasi, Uttar Pradesh, 221104",
      country: "India",
      phone: "06386921922",
      isDefault: true,
    },
  ]);

  const [currentAddress, setCurrentAddress] = useState({});
  const [isEditing, setIsEditing] = useState(false);
  const [showModal, setShowModal] = useState(false);

  // Modal Open/Close
  const handleModalOpen = (address = {}) => {
    setCurrentAddress(address);
    setIsEditing(!!address.id); // If address has an ID, we are editing
    setShowModal(true);
  };
  const handleModalClose = () => {
    setCurrentAddress({});
    setShowModal(false);
  };

  // Save Address
  const handleSaveAddress = () => {
    if (isEditing) {
      setAddresses((prevAddresses) =>
        prevAddresses.map((addr) =>
          addr.id === currentAddress.id ? currentAddress : addr
        )
      );
    } else {
      setAddresses((prevAddresses) => [
        ...prevAddresses,
        { ...currentAddress, id: Date.now(), isDefault: false },
      ]);
    }
    handleModalClose();
  };

  // Set Default Address
  const handleSetDefault = (id) => {
    setAddresses((prevAddresses) =>
      prevAddresses.map((addr) =>
        addr.id === id
          ? { ...addr, isDefault: true }
          : { ...addr, isDefault: false }
      )
    );
  };

  // Delete Address
  const handleDeleteAddress = (id) => {
    setAddresses((prevAddresses) =>
      prevAddresses.filter((address) => address.id !== id)
    );
  };

  return (
    <div className="container address-page">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Your Addresses</h5>
        <button
          className="btn btn-outline-dark"
          onClick={() => handleModalOpen()}
        >
          + Add Address
        </button>
      </div>
      {addresses.map((address) => (
        <div className="card mb-3" key={address.id}>
          <div className="card-body">
            <div className="d-flex justify-content-between align-items-start">
              <div>
                {address.isDefault && (
                  <span className="badge bg-success mb-2">Default</span>
                )}
                <h6>{address.name}</h6>
                <p className="mb-1">{address.details}</p>
                <p className="mb-1">{address.country}</p>
                <p>Phone Number: {address.phone}</p>
              </div>
              <div>
                <button
                  className="btn btn-outline-dark btn-sm me-2"
                  onClick={() => handleModalOpen(address)}
                >
                  <Pen size={18}/>
                </button>
                {!address.isDefault && (
                  <>
                    <button
                      className="btn btn-outline-primary rounded-4 btn-sm me-2"
                      onClick={() => handleSetDefault(address.id)}
                    >
                      Set Default
                    </button>
                    <button
                      className="btn btn-outline-danger rounded-4 btn-sm"
                      onClick={() => handleDeleteAddress(address.id)}
                    >
                      Delete
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Add/Edit Address Modal */}
      {showModal && (
        <div
          className="modal fade show"
          style={{ display: "block", backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {isEditing ? "Edit Address" : "Add Address"}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleModalClose}
                ></button>
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    className="form-control"
                    value={currentAddress.name || ""}
                    onChange={(e) =>
                      setCurrentAddress({
                        ...currentAddress,
                        name: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Address Details</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    value={currentAddress.details || ""}
                    onChange={(e) =>
                      setCurrentAddress({
                        ...currentAddress,
                        details: e.target.value,
                      })
                    }
                  ></textarea>
                </div>
                <div className="mb-3">
                  <label className="form-label">Country</label>
                  <input
                    type="text"
                    className="form-control"
                    value={currentAddress.country || ""}
                    onChange={(e) =>
                      setCurrentAddress({
                        ...currentAddress,
                        country: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="text"
                    className="form-control"
                    value={currentAddress.phone || ""}
                    onChange={(e) =>
                      setCurrentAddress({
                        ...currentAddress,
                        phone: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <div className="modal-footer gap-3">
                <button
                  className="fill-btn py-2"
                  onClick={handleModalClose}
                >
                  Close
                </button>
                <button className="main-btn py-2 " onClick={handleSaveAddress}>
                  {isEditing ? "Save Changes" : "Add Address"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Address;
