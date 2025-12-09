import React from "react";
import Slider from "react-slick";

const TestimonialsSlider = () => {
  const testimonials = [
    {
      name: "Sachi Baghel",
      location: "Berlin, Germany",
      feedback: `Yes! It's really lovely.. exactly the same as I saw online.. and so glad that you guys altered it and got it delivered in 3-4 days to Germany. 
                 It’s always nakhrali or nothing for me when it comes to shopping traditional! Thank you team❤️`,
    },
    {
      name: "Nisarga",
      location: "Sharjah, UAE",
      feedback: `Great experience shopping here. I live abroad so visit this shop every time I visit home. 
                 Lots of modern collection & attentive service given by them. Will be back again!❤️`,
    },
    {
      name: "Ayushi Mumgad",
      location: "Rajasthan, India",
      feedback: `I wore the powder blue lehenga I bought from Nakhrali at my wedding on the day of Sangeet! 
                 And everyone just loved the lehenga. Would like to again thank you for the same. Sharing you some of the memories of the day! ❤️`,
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <div className="testimonials-slider-container container-fluid wrapper">
      <h3>What our customers say!</h3>
      <Slider {...settings}>
        {testimonials.map((item, index) => (
          <div key={index} className="testimonial-card">
            <div className="testimonial-content">
              <h4>{item.name}</h4>
              <p className="location">{item.location}</p>
              <p className="feedback">{item.feedback}</p>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default TestimonialsSlider;
