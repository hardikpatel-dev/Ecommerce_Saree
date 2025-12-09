import React from "react";
import { Link } from "react-router-dom";

const categories = [
  {
    image: require("../assets/images/category-tile-1.jpg"),
    title: "Category 1",
    subtitle: "Saree",
  },
  {
    image: require("../assets/images/category-tile-2.webp"),
    title: "Category 2",
    subtitle: "Kanjiwaram",
  },
  {
    image: require("../assets/images/category-tile-3.webp"),
    title: "Category 3",
    subtitle: "Jari Saree",
  },
  {
    image: require("../assets/images/category-tile-4.webp"),
    title: "Category 4",
    subtitle: "Kurti",
  },
];
const CategoryTiles = () => {

  return (
    <div className=" wrapper category-tiles-div">
      <div className="row mx-0 gy-3">
        {categories.map((category, index) => (
          <div className="col-md-6 col-12" key={index}>
            <Link className="category-box">
              <div className="category-box-image">
                <img src={category.image} alt={category.subtitle} />
              </div>
              <div className="content">
                <h2>{category.title}</h2>
                <h6>{category.subtitle}</h6>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryTiles;
