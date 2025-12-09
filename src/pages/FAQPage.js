import { Minus, Plus } from "lucide-react";
import React, { useState } from "react";

const FAQPage = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  const faqs = [
    {
      question: "How do I ship my order back to you?",
      answer: `In the event you require to send your item back to us, please contact us and we will send you a RMA No. (RMA) authorizing your return. 
      We will also send you a return shipping label. You can place the item in its original packaging and ship it back to us by affixing the return label. 
      All products must have the original labels and be in the original condition as when shipped, unless damaged in transit.`,
    },
    {
      question: "Can I return it?",
      answer:
        "Yes, you can return your order within 30 days of receipt. Please ensure the product is in its original condition.",
    },
    {
      question: "Are there discounts for Bridesmaids?",
      answer:
        "Yes, we offer group discounts for bridesmaid orders. Contact our support team for details.",
    },
  ];

  return (
    <div className="container px-3 wrapper footer-pages">
      <h2 className="mb-4">FAQs</h2>
      {faqs.map((faq, index) => (
        <div key={index} className="faq-item mb-3">
          <h5
            className="faq-question"
            onClick={() => toggleFAQ(index)}
            style={{ cursor: "pointer" }}
          >
            {activeIndex === index ? (
              <Minus size={16} color="black" />
            ) : (
              <Plus size={16} color="black" />
            )}{" "}
            {faq.question}
          </h5>
          <div
            className={`faq-answer ${activeIndex === index ? "show" : ""}`}
            style={{
              maxHeight: activeIndex === index ? "500px" : "0",
              opacity: activeIndex === index ? "1" : "0",
              transition: "all 0.5s ease",
              overflow: "hidden",
            }}
          >
            <p className="mt-2 ps-4">{faq.answer}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default FAQPage;
