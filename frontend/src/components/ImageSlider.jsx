import React, { useEffect, useState } from "react";
import "../componentStyles/ImageSlider.css";

const ImageSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const images = [
    "./images/pic1.png",
    "./images/pic2.png",
    "./images/pic3.png",
    "./images/pic4.png",
    "./images/pic5.png",
    "./images/pic6.png",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="image-slider-container">
      <div
        className="slider-images"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <div className="slider-item" key={index}>
            <img src={image} alt={`slider ${index + 1}`} />
          </div>
        ))}
      </div>

      <div className="slider-dots">
        {images.map((_,index) => (
          <span className={`dot ${index===currentIndex?'active':''}`} onClick={()=>setCurrentIndex(index)} key={index}/>
        ))}
      </div>

    </div>
  );
};

export default ImageSlider;
