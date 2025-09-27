// DogCard.js
import React from "react";

const DogCard = ({ img, title }) => {
  return (
    <div className="dog-card">
      <img src={img} alt={title} />
      <p>{title}</p>
    </div>
  );
};

export default DogCard;

