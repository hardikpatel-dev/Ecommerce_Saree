import { Check, CheckCircle, ChevronDown, ChevronUp, CircleCheck, CornerDownRight, Heart, ShoppingBag, ShoppingCart, Sparkles, Star, User } from "lucide-react";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Slider from "react-slick"; // Import react-slick
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ProductSlider from "../components/ProductSlider";

const ProductDetails = () => {

  const navigate = useNavigate();
  // Example product data
  const product = {
    title: "Wine Stonework Satin Designer Saree",
    sku: "163-10079",
    price: 7895,
    description:
      "Discover elegance with the Pistachio Enchant Peplum Style Indo Western Set with Jacket, designed in an ethereal pista green hue. The organza peplum top features a graceful center cut with intricate thread and sequin work, adorned with zari and bead detailing, and finished with 3/4 sleeves.",
    color: "Pista Green",
    country: "India",
    sizes: ["XS", "S", "M", "L", "XL"],
    images: [
      require("../assets/images/products/product1.jpg"),
      require("../assets/images/products/product1-hover.jpg"),
      require("../assets/images/products/product2.jpg"),
    ],
  };

  const accordionItems = [
    {
      title: "NEED HELP",
      content: (
        <ul>
          <li>
            <b>Packed and Marketed By:</b>
          </li>
          <li>Call :+918046163052</li>
          <li>Email : support@nazakatthreads.com</li>
          <li>WhatsApp: +919035536481</li>
          <li>Grievance officer: Asha R</li>
        </ul>
      ),
    },
    {
      title: "How to avail the Buy 2 Get 1 Free offer",
      content: (
        <ul>
          <li>
            Buy 2 Get 1 Free offer is available on Designer Sarees, Unstitched
            Salwar Suits, Blouses and Dupatta. To avail the Buy 2 Get 1 Free
            offer add any 3 products with the BUY 2 GET 1 OFFER to the cart. The
            product with the lowest price will be added to the cart as a free
            product
          </li>
        </ul>
      ),
    },
    {
      title: "FAQ's",
      content: (
        <ul>
          <li>
            <b>1. How can I track track my order?</b>
          </li>
          <li>
            To check the status of your order, click on ‘Track your order’ to
            see the real-time update
          </li>
          <li>
            <b>
              2. Are the colours of the products shown on the website accurate?
            </b>
          </li>
          <li>
            The colours of the products on our website have been portrayed as
            accurately as possible, however, monitors and screens of electronics
            devices differ in their display of colour, so it may slightly vary
            depending on the display screen.
          </li>
          <li>
            <b>3. What is your return and exchange policy?</b>
          </li>
          <li>
            Our returns and exchange policy gives you an option to return or
            exchange items purchased from our website for any reason within 7
            days of receipt of the item. We only ask that you don't use the
            product and preserve its original condition, tags and packaging.
          </li>
          <li>
            <b>
              4. What is the difference between unstitched, semi-stitched and
              readymade products?
            </b>
          </li>
          <li>
            <b>Unstitched</b> products are fabric materials which can be
            stitched by the customer to your exact size.
          </li>
          <li>
            <b>Semi-stitched</b> products come half-stitched. For example,
            semi-stitched lehengas have a blouse material but the skirt is
            half-stitched. So, you will have to tailor it to your size.
          </li>
          <li>
            <b>Readymade products</b> are ready to wear according to pre-set
            sizes like S, M L, XL etc.
          </li>
        </ul>
      ),
    },
    {
      title: "Returns Policy",
      content: (
        <ul>
          <li>
            <b>1. Easy Returns</b>
          </li>
          <li>
            Looking at returning/exchanging your product? It’s simple. You have
            to raise a return request within 7 days of delivery of the product.
          </li>
          <li>
            <b>2. How can I raise a return request?</b>
          </li>
          <li>
            Please reach out to support@koskii.com within 7 days of order
            delivery. Our customer support team will get back to you within 48
            hours of receiving the request.
          </li>
          <li>
            <b>
              3. Can I return some products from a bundle offer (Buy 2 and Get 1
              Free, Buy 3 and Get 50% OFF etc.) and still remain eligible for
              the offer?
            </b>
          </li>
          <li>
            No, if you decide to return only a portion of the products included
            in a bundle offer, the offer for the bundle discount ( Buy 2 and Get
            1 Free, Buy 3 and Get 50% OFF etc.) may no longer be valid.
          </li>
        </ul>
      ),
    },
  ];

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState(null);
  const handleSizeClick = (size) => {
    setSelectedSize(size); // Update the selected size
  };

  // wishlist state manage
  const [isWishlist, setIsWishlist] = useState(false);
  const handleWishlistToggle = () => {
    if (!isWishlist) {
      alert("Item Added to Wishlist");
    } else {
      alert("Item Removed from Wishlist");
    }
    setIsWishlist(!isWishlist);
  };

  //   accordian state
  const [activeIndex, setActiveIndex] = useState(null);

  const handleToggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <>
      <div className="product-details-page container-fluid py-md-5">
        <div className="product-details-content row g-md-4 mx-0 ">
          <nav className="breadcrumb d-block d-md-none ps-2 pt-3">
            <Link to="/">Home</Link> / <Link to="/products">products</Link> /{" "}
            <span>{product.title}</span>
          </nav>
          {/* Image Section */}
          <div className="col-lg-7 col-md-6 col-12">
            <div className="product-images d-none d-md-flex">
              {/* Desktop Grid View */}
              <div
                className="image-thumbnails"
                // style={{ display: "flex", gap: "1rem" }}
              >
                {product.images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    className={
                      selectedImage === image ? "active-thumbnail" : ""
                    }
                    onClick={() => setSelectedImage(image)}
                    style={{
                      cursor: "pointer",
                      border:
                        selectedImage === image
                          ? "2px solid var(--accent)"
                          : "2px solid transparent",
                    }}
                  />
                ))}
              </div>
              <div className="main-image">
                <img
                  src={selectedImage}
                  alt={product.title}
                  style={{ width: "100%", height: "auto" }}
                />
              </div>
            </div>

            {/* Mobile Slider */}
            <div className="product-images d-block d-md-none mb-5">
              <Slider {...sliderSettings}>
                {product.images.map((image, index) => (
                  <div key={index}>
                    <img
                      src={image}
                      alt={`Slide ${index + 1}`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />
                  </div>
                ))}
              </Slider>
            </div>
          </div>

          {/* Product Details Section */}
          <div className="col-lg-5 col-md-6 col-12 product-info ps-lg-4">
            {/* Breadcrumb */}
            <nav className="breadcrumb d-md-block d-none">
              <Link to="/">Home</Link> / <Link to="/products">products</Link> /{" "}
              <span>{product.title}</span>
            </nav>
            <h4 className="product-title">{product.title}</h4>
            <div className="d-flex justify-content-between align-items-center border-bottom">
              <p className="product-price">
                <span>MRP</span> ₹{product.price.toLocaleString()}
                <p className="product-tax">Inclusive of all taxes</p>
              </p>
              <a
                href="#reviews"
                className="product-review pe-md-5 text-end d-block"
              >
                <span className="text-success">Review</span>{" "}
                <span>4.5 / 5</span>
                <em className="review-count text-muted d-block">1 review</em>
              </a>
            </div>

            <div className="product-sizes">
              <p>Size</p>
              <div className="sizes">
                {product.sizes.map((size, index) => (
                  <button
                    key={index}
                    className={`size-btn ${
                      selectedSize === size ? "active" : ""
                    }`}
                    onClick={() => handleSizeClick(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <div class="product-color-section">
              <p class="product-color-title">Color</p>
              <div class="product-color-image">
                <img
                  src={require("../assets/images/products/product1-hover.jpg")}
                  alt="Product color"
                />
                <img
                  src={require("../assets/images/products/product4.jpg")}
                  alt="Product color"
                />
              </div>
            </div>

            <div className="action-buttons">
              <button className="fill-btn" onClick={() => navigate("/cart")}>
                <ShoppingBag className="me-2" />
                Add to Cart
              </button>
              {/* desktop Wishlist */}
              <button
                className="main-btn d-sm-inline-block d-none"
                onClick={handleWishlistToggle}
              >
                <Heart
                  className="me-2"
                  color={isWishlist ? "#ffffff" : "#000000"}
                  style={{
                    backgroundColor: isWishlist ? "#ce005a" : "#e0e0e0",
                    borderRadius: "50%",
                    padding: "5px",
                    transition: "all 0.3s ease",
                  }}
                />
                {isWishlist ? "On your wishlist" : "Add to Wishlist"}
              </button>

              <button className="main-btn d-inline-block d-sm-none">
                <Link className="nav-link" to="/cart">
                  <ShoppingCart size={20} /> Buy Now
                </Link>
              </button>

              {/* mobile view wishlist heart */}
              <span
                className="d-inline-block d-sm-none"
                onClick={handleWishlistToggle}
                data-bs-toggle="tooltip"
                data-bs-placement="right"
                title={isWishlist ? "On your wishlist" : "Add to Wishlist"}
              >
                <Heart
                  size={40}
                  className="me-2"
                  color={isWishlist ? "#ffffff" : "#1b3333"}
                  style={{
                    backgroundColor: isWishlist ? "#ce005a" : "transparent",
                    borderRadius: "50%",
                    padding: "5px",
                    transition: "all 0.3s ease",
                  }}
                />
              </span>
            </div>
            <div className="product-details">
              <h6>Product Details</h6>
              <p>{product.description}</p>
            </div>
            <div className="product-details">
              <h6>Size & Fit</h6>
              <p>Saree: 5.5 Mtrs; Blouse: 0.80 Mtrs</p>
            </div>
            <div className="product-details">
              <h6>Material & Care</h6>
              <p>Satin </p>
              <p>Dry Wash Only</p>
            </div>
            <div className="product-details border-bottom">
              <h6>Product Code</h6>
              <p>SAUS0029624_WINE </p>
              <p className="note">
                Note: Product color may slightly vary due to photographic
                lighting sources or your monitor settings.
              </p>
            </div>
          </div>
          <div className="col-12">
            <div className="accordion mt-4">
              {accordionItems.map((accordionItems, index) => (
                <div className="accordion-item" key={index}>
                  <button
                    className={`accordion-header ${
                      activeIndex === index ? "active" : ""
                    }`}
                    onClick={() => handleToggle(index)}
                  >
                    <span>{accordionItems.title}</span>
                    <span className="icon">
                      {activeIndex === index ? <ChevronUp /> : <ChevronDown />}
                    </span>
                  </button>
                  {activeIndex === index && (
                    <div className="accordion-content">
                      {accordionItems.content}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="col-12">
            <div className="review-card p-md-3 mt-3" id="reviews">
              {/* Review Header */}
              <h6>
                <Sparkles size={18} /> Our Customer Love is Mutual
              </h6>
              <div className="d-flex align-items-center">
                <div className="position-relative user-icon bg-light rounded-circle d-flex justify-content-center align-items-center">
                  <User />
                  <span
                    className="position-absolute"
                    data-bs-toggle="tooltip"
                    data-bs-placement="top"
                    title="Verified user"
                  >
                    <CircleCheck fill="#000" color="#fff" />
                  </span>
                </div>

                <div className="ms-3">
                  <div className="mt-2">
                    <Star fill="#000" size={18} />
                    <Star fill="#000" size={18} />
                    <Star fill="#000" size={18} />
                    <Star fill="#000" size={18} />
                    <Star size={18} />
                  </div>
                  <p className="d-flex justify-content-center align-items-end gap-2">
                    <span>Umama Kibria </span>
                    <em className="text-muted " style={{ fontSize: "12px" }}>
                      05/01/2023
                    </em>
                  </p>
                </div>
              </div>

              {/* Star Ratings */}

              {/* Review Content */}
              <div className="mt-3">
                <p className=" review-text-heading">
                  AMAZING Quality and Service!!
                </p>
                <p className="m-0 text-muted review-text">
                  Wow obsessed. This was SO easy to purchase, get a custom
                  blouse designed and shipped so quickly! I'll definitely be
                  ordering again.
                </p>
              </div>

              {/* Reply Section */}
              <div className="mt-3 p-3 bg-pink rounded">
                <p className="m-0 reply-text">
                  <CornerDownRight className="me-1" />
                  <span className="me-2  fst-italic">
                    nazakatthreads replied:
                  </span>
                  Thank you Umama! We really appreciate your feedback and happy
                  you are happy
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <ProductSlider title="You may also like" />
    </>
  );
};

export default ProductDetails;
