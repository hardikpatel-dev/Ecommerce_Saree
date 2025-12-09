import React from "react";

const Contact = () => {
  return (
    <div className="container-fluid px-3 wrapper contact-page">
      <div className="row row-gap-4">
        {/* Contact Us Section */}
        <div className="col-md-5">
          <h4>Contact Us</h4>
          <hr />
          <div className="mt-4">
            <p className="fs-6 ">
              <span>Email:</span>{" "}
              <a href="mailto:sales@nakhali.com" className="text-muted">
                sales@nakhali.com
              </a>
            </p>
            <p className="fs-6 ">
              <span>Mob:</span>{" "}
              <a href="tel:+918878630008" className="text-muted">
                +918878630008
              </a>
            </p>
            <p className="fs-6 mt-4">
              <em>(Mon - Sat 11:00 AM - 6:00 PM)</em>
            </p>
          </div>
        </div>

        {/* Get in Touch Form */}
        <div className="col-md-7">
          <h4>Get in Touch</h4>
          <hr />
          <form>
            <p className="text-muted">
              Fields marked <span className="text-danger">*</span> are mandatory
            </p>
            {/* Title, First Name, Last Name */}
            <div className="row mb-3">
              <div className="col-md-3">
                <label>
                  Title<span className="text-danger">*</span>
                </label>
                <select className="form-control">
                  <option>Mr.</option>
                  <option>Ms.</option>
                  <option>Mrs.</option>
                </select>
              </div>
              <div className="col-md-4">
                <label>
                  First Name<span className="text-danger">*</span>
                </label>
                <input type="text" className="form-control" required />
              </div>
              <div className="col-md-5">
                <label>
                  Last Name<span className="text-danger">*</span>
                </label>
                <input type="text" className="form-control" required />
              </div>
            </div>

            {/* Company Name */}
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Company Name (Optional)"
              />
            </div>

            {/* Street Address */}
            <div className="mb-3">
              <input
                type="text"
                className="form-control"
                placeholder="Street Address"
              />
            </div>

            {/* Postal Code and City */}
            <div className="row mb-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Postal Code"
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="City"
                />
              </div>
            </div>

            {/* Country */}
            <div className="mb-3">
              <label>Country</label>
              <select className="form-control">
                <option>India</option>
                <option>USA</option>
                <option>UK</option>
              </select>
            </div>

            {/* Email and Phone */}
            <div className="row mb-3">
              <div className="col-md-6">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email Address *"
                  required
                />
              </div>
              <div className="col-md-6">
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Telephone Number"
                  required
                />
              </div>
            </div>

            {/* Message */}
            <div className="mb-3">
              <textarea
                className="form-control"
                rows="3"
                placeholder="Message"
              ></textarea>
            </div>

            {/* Submit Button */}
            <button type="submit" className="main-btn">
              Submit
            </button>
          </form>
        </div>
      </div>
      {/* Google Map Section */}
      <div className="mt-5">
        <h4 className="mb-4">Find Us Here</h4>
        <div style={{ width: "100%", height: "400px" }} className="p-3 border">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.0211079002!2d144.96315771532165!3d-37.81421797975151!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642af0f11fd81%3A0xf577d27c99a4510!2sFederation%20Square!5e0!3m2!1sen!2sau!4v1695891597826!5m2!1sen!2sau"
            width="100%"
            height="100%"
            style={{ border: "0" }}
            allowFullScreen
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
