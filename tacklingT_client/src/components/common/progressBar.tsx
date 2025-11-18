import React from "react";

const ProgressBar = ({ value }: { value: number }) => {
  return (
    <div className="relative w-full bg-gray-200 rounded-full h-4 m-2">
      {/* Filled portion */}
      <div
        className="bg-blue-600 h-4 rounded-full transition-all duration-500"
        style={{ width: `${value}%` }}
      ></div>

      {/* Text inside the bar */}
      <span className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-white">
        {value}%
      </span>
    </div>
  );
};

export default ProgressBar;
