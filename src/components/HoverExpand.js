import React, { useState } from "react";
import { Link } from "react-router-dom";

const sections = [
  {
    title: "Our History",
    image: require("../assets/images/Our-History.webp"),
    link: "#",
  },
  {
    title: "Nalli Promise",
    image: require("../assets/images/Promise.webp"),
    link: "#",
  },
  {
    title: "Lookbook",
    image: require("../assets/images/Lookbook.webp"),
    link: "#",
  },
  {
    title: "Press",
    image: require("../assets/images/Press.webp"),
    link: "#",
  },
];
const HoverExpand = () => {
  const [activeIndex, setActiveIndex] = useState(0); // Default to first child
  return (
    <div className="hover-expand-container">
      {sections.map((section, index) => (
        <Link
          to={section.link}
          key={index}
          className={`hover-expand-section ${activeIndex === index ? "active" : ""}`}
          onMouseEnter={() => setActiveIndex(index)}
          style={{ backgroundImage: `url(${section.image})` }}
        >
          <div className="hover-expand-content">
            <h4>{section.title}</h4>
          </div>
        </Link>
      ))}
    </div>
  );
};

export default HoverExpand;
