import React from "react";

const ThreeDot = ({ color = ["#32cd32", "#327fcd", "#cd32cd"], size = 16 }) => {
  return (
    <div className="flex space-x-2 items-center justify-center">
      {color.map((c, index) => (
        <span
          key={index}
          className="w-4 h-4 rounded-full animate-bounce"
          style={{
            backgroundColor: c,
            width: size,
            height: size,
            animationDelay: `${index * 0.2}s`,
          }}
        ></span>
      ))}
    </div>
  );
};

export default ThreeDot;
