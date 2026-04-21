import React, { useState } from "react";
import ReviewCard from "./ReviewCard";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

export default function Review() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      name: "Jessie Owner",
      role: "Founder",
      company: "XYZ Company",
      review:
        "If you haven't tried Ritespace yet, you need to give it a shot for your next event. It's so easy and intuitive to get a new event setup and if you need any help their customer service is seriously amazing.",
      image: "/Review/1.jpg",
      rating: 5,
      highlighted: true,
    },
    {
      name: "Jessie Owner",
      role: "Founder",
      company: "XYZ Company",
      review:
        "If you haven't tried Ritespace yet, you need to give it a shot for your next event. Its so easy and intuitive to get a new event setup and if you need any help their customer service is seriously amazing.",
      image: "/Review/2.webp",
      rating: 5,
      highlighted: false,
    },
    {
      name: "Jessie Owner",
      role: "Founder",
      company: "XYZ Company",
      review:
        "If you haven't tried Ritespace yet, you need to give it a shot for your next event. It's so easy and intuitive to get a new event setup and if you need any help their customer service is seriously amazing.",
      image: "/Review/3.jpg",
      rating: 5,
      highlighted: false,
    },
  ];

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === reviews.length - 1 ? 0 : prev + 1));
  };

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? reviews.length - 1 : prev - 1));
  };

  return (
    <section className="w-full bg-[#F5F5F5] py-12 md:py-24 overflow-hidden">
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8">
        
        <div className="text-center mb-10 md:mb-16">
          <h2 className="relative inline-block text-3xl md:text-5xl font-bold text-[#212529] leading-tight px-4">
            <span className="relative z-10">
              See what our trusted users Say
            </span>
            <span className="absolute left-1/2 bottom-1 h-2 md:h-4 w-3/4 md:w-[280px] -translate-x-1/2 translate-y-1 md:translate-y-2 bg-[#FFE492]" />
          </h2>
        </div>

        <div className="relative w-full max-w-full overflow-hidden">
          {/* Mobile View: Single Card Carousel */}
          <div className="flex md:hidden flex-col items-center">
            <div className="w-full transition-all duration-300">
              <ReviewCard {...reviews[currentIndex]} />
            </div>
          </div>

          {/* Desktop View: Multi-Card Grid */}
          <div className="hidden md:flex flex-row justify-center gap-6 lg:gap-8">
            {reviews.map((item, index) => (
              <div key={index} className="flex-1 max-w-[400px]">
                <ReviewCard {...item} />
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center gap-6 mt-10 md:mt-12">
          <button 
            onClick={prevReview}
            className="w-12 h-12 rounded-full bg-[#E6F0FF] flex items-center justify-center text-[#4F9CF9] hover:bg-[#4F9CF9] hover:text-white transition-all active:scale-95"
            aria-label="Previous review"
          >
            <FaArrowLeft />
          </button>
          <button 
            onClick={nextReview}
            className="w-12 h-12 rounded-full bg-[#E6F0FF] flex items-center justify-center text-[#4F9CF9] hover:bg-[#4F9CF9] hover:text-white transition-all active:scale-95"
            aria-label="Next review"
          >
            <FaArrowRight />
          </button>
        </div>

      </div>
    </section>
  );
}