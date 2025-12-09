import React from "react";
import Slider from "react-slick";
import ProductCard from "./ProductCard";
import { ChevronLeft, ChevronRight } from "lucide-react";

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

const ProductSlider = ({title,}) => {
  const products = [
    {
      images: [
        require("../assets/images/products/product1.jpg"),
        require("../assets/images/products/product1-hover.jpg"),
      ],
      name: "Crown Cape Set",
      price: 7895,
      shippingInfo: "Ships in 7 Days",
      colors: ["#000", "#EAE6CA", "#B8860B"],
    },
    {
      images: [
        require("../assets/images/products/product2.jpg"),
        require("../assets/images/products/product2-hover.jpg"),
      ],
      name: "Pistachio Enchant Peplum Set",
      price: 12895,
      shippingInfo: "Ships in 4 Days",
      colors: ["#000", "#EAE6CA", "#B8860B"],
    },
    {
      images: [
        require("../assets/images/products/product3.jpg"),
        require("../assets/images/products/product3-hover.jpg"),
      ],
      name: "Sunflower Serenity Dhoti Kurta Set with Dupatta",
      price: 13895,
      shippingInfo: "Ships in 4 Days",
      colors: ["#000", "#EAE6CA", "#B8860B"],
    },
    {
      images: [
        require("../assets/images/products/product4.jpg"),
        require("../assets/images/products/product4-hover.jpg"),
      ],
      name: "Gulnaar Suit Set",
      price: 9895,
      shippingInfo: "Ships in 4 Days",
      colors: ["#000", "#EAE6CA", "#B8860B"],
    },
    {
      images: [
        require("../assets/images/products/product5.jpg"),
        require("../assets/images/products/product5-hover.jpg"),
      ],
      name: "Sea Blossom Ensemble",
      price: 11395,
      shippingInfo: "Ships in 3 Days",
      colors: ["#000", "#EAE6CA", "#B8860B"],
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4, // Number of cards visible
    slidesToScroll: 1,
    autoplay: false,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    autoplaySpeed: 3000,  
    arrows: true,
    responsive: [
      {
        breakpoint: 1500, // Tablet view
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 1200, // Tablet view
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 678, // Mobile view
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 480, // Small mobile view
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="product-slider container-fluid">
      <h4 className="text-center my-4">{title}</h4>
      <Slider {...settings}>
        {products.map((product, index) => (
          <ProductCard key={index} {...product} />
        ))}
      </Slider>
    </div>
  );
};

export default ProductSlider;
