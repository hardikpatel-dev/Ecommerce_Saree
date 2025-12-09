import React from "react";
import Slider from "react-slick";
import { ChevronLeft, ChevronRight } from "lucide-react";

const categories = [
  {
    image: require("../assets/images/category/saree.png"),
    label: "SAREES",
  },
  {
    image: require("../assets/images/category/dress-materials.png"),
    label: "DRESS MATERIALS",
  },
  {
    image: require("../assets/images/category/salwar-suits.png"),
    label: "SALWAR SUITS",
  },
  {
    image: require("../assets/images/category/lehengas.png"),
    label: "LEHENGAS",
  },
  {
    image: require("../assets/images/category/gowns.png"),
    label: "GOWNS",
  },
  {
    image: require("../assets/images/category/silk-sarees.png"),
    label: "Pure silk sarees",
  },
  {
    image: require("../assets/images/category/blouses.png"),
    label: "Blouses",
  },
];


// Custom Arrow Components
const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="arrow next" onClick={onClick}>
      <ChevronRight size={24} />
    </div>
  );
};

const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <div className="arrow prev" onClick={onClick}>
      <ChevronLeft size={24} />
    </div>
  );
};

const CategoryCarousel = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    autoplay: true, // Enables autoplay
    autoplaySpeed: 3000, // 3 seconds per slide
    slidesToScroll: 1,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    responsive: [
      {
        breakpoint: 1500,
        settings: {
          slidesToShow: 5,
        },
      },
      {
        breakpoint: 1250,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 876,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="category-carousel container-fluid">
      <Slider {...settings}>
        {categories.map((category, index) => (
          <div className="carousel-item" key={index}>
            <div className="circle">
              <img
                src={category.image}
                alt={category.label}
                className="category-image"
              />
            </div>
            <p className="category-label">{category.label}</p>
          </div>
        ))}
      </Slider>
      
    </div>
  );
};

export default CategoryCarousel;
