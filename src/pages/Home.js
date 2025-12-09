import React from "react";
import HomeCarousel from "../components/HomeCarousel";
import CategoryCarousel from "../components/CategoryCarousel";
import CategoryTiles from "../components/CategoryTiles";
import ProductSlider from "../components/ProductSlider";
import HoverExpand from "../components/HoverExpand";
import TestimonialsSlider from "../components/TestimonialsSlider";

const Home = () => {
  return (
    <>
      <HomeCarousel />
      <CategoryCarousel />
      <div className="border-bottom mb-4"></div>
      <ProductSlider title="Haldi-Mehendi Palette"/>
      <div className="border-bottom mt-5"></div>
      <CategoryTiles />
      <div className="border-bottom mb-5"></div>
      <ProductSlider title="title here"/>
      <div className="border-bottom my-5"></div>
      {/* <div>
        <h2 className="container-fluid">Discover Nazaket</h2>
        <h4 className=" container-fluid mb-4 text-muted">First & The Finest Since 1928</h4>
        <HoverExpand />
      </div> */}
      <TestimonialsSlider/>
      
    </>
  );
};

export default Home;
