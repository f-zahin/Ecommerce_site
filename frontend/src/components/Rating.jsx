import React, { useState } from "react";
import '../componentStyles/Rating.css'
const Rating = ({ value, onRatingChange, disabled }) => {
  const [hoveredRating, setHoverdRating] = useState(0);
  const [selectedRating, setSelectedRating] = useState(value || 0);

  // handle mouse enter
  const handleMouseEnter = (rating) => {
    if (!disabled) {
      setHoverdRating(rating);
    }
  };

  // handle mouse leave
  const handleMouseLeave = () => {
    if (!disabled) {
      setHoverdRating(0);
    }
  };

  // handle click
  const handleClick = (rating) => {
    if (!disabled) {
      setSelectedRating(rating);
      if (onRatingChange) {
        onRatingChange(rating);
      }
    }
  };

  // generate stars
  const generateStars = () => {
    const stars = [];

    for (let i = 1; i <= 5; i++) {
      const isFilled = i <= (hoveredRating || selectedRating);

      stars.push(
        <span
          key={i}
          className={`star ${isFilled ? "filled" : "empty"}`}
          onMouseEnter={() => handleMouseEnter(i)}
          onMouseLeave={handleMouseLeave}
          onClick={() => handleClick(i)}
        >
          ★
        </span>
      );
    }

    return stars;
  };

  return (
    <div>
      <div className="rating">{generateStars()}</div>
    </div>
  );
};

export default Rating;