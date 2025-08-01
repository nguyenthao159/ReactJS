import React, { useEffect, useState } from "react";
import BannerService from "../../../services/BannerServices";
import { imageURL } from "../../../constants";

const Sliders = () => {
  const [sliders, setSliders] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    (async () => {
      const data = await BannerService.getListSlider("slideshow", 5);
      setSliders(data.banners);
    })();
  }, []);

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? sliders.length - 1 : prevIndex - 1
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === sliders.length - 1 ? 0 : prevIndex + 1
    );
  };

  return (
    <div className="relative w-full overflow-hidden">
      <div className="flex transition-transform ease-out duration-700" style={{ transform: `translateX(-${currentIndex * 100}%)` }}>
        {sliders.map((slider, index) => (
          <div className="w-full flex-shrink-0" key={index}>
            <img
              src={`${imageURL}/banners/${slider.image}`}
              className="w-full h-auto object-cover"
              alt={`Slide ${index + 1}`}
            />
          </div>
        ))}
      </div>
      
      {/* Navigation Buttons */}
      <button
        className="absolute top-1/2 left-4 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
        onClick={handlePrev}
      >
        &#10094;
      </button>
      <button
        className="absolute top-1/2 right-4 transform -translate-y-1/2 bg-gray-800 bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-75"
        onClick={handleNext}
      >
        &#10095;
      </button>
    </div>
  );
};

export default Sliders;
