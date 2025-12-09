import React, { useState } from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";

const HomeCarousel = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const settings = {
    dots: true,
    infinite: true,
    fade: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000, // Slide change interval
    arrows: true,
    beforeChange: (current, next) => setActiveSlide(next),
  };

  return (
    <div className="carousel-container">
      <Slider {...settings}>
        {/* Slide 1 */}
        <div className="carousel-slide">
          <img
            src={require("../assets/images/carousel-img-1.webp")}
            alt="Slide 1"
          />
          <div
            className={`carousel-content ${
              activeSlide === 0 ? "animate-content" : ""
            }`}
          >
            <h2>New | Ultra Black</h2>
            <p>Available now in 8 & 12oz Joco Cup – Classic</p>
            <Link to="/shop" className="main-btn">
              Shop Now
            </Link>
          </div>
        </div>

        {/* Slide 2 */}
        <div className="carousel-slide">
          <video
            src={require("../assets/videos/sareeshowing.mp4")}
            alt="Slide 2"
            autoPlay
            loop
            muted
            className="video-slide"
          />
          <div
            className={`carousel-content ${
              activeSlide === 1 ? "animate-content" : ""
            }`}
          >
            <h2>Eco-Friendly Design</h2>
            <p>Join the sustainable movement with our eco-friendly products.</p>
            <Link to="/shop" className="main-btn">
              Shop Now
            </Link>
          </div>
        </div>

        {/* Slide 3 */}
        <div className="carousel-slide">
          <img
            src={require("../assets/images/carousel-img-2.webp")}
            alt="Slide 3"
          />
          <div
            className={`carousel-content ${
              activeSlide === 2 ? "animate-content" : ""
            }`}
          >
            <h2>Eco-Friendly Design</h2>
            <p>Join the sustainable movement with our eco-friendly products.</p>
            <Link to="/shop" className="main-btn">
              Shop Now
            </Link>
          </div>
        </div>

        {/* Add more slides as needed */}
      </Slider>
    </div>
  );
};

export default HomeCarousel;
