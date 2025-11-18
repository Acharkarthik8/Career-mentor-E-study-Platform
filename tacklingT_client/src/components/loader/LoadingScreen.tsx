import React from "react";
import ThreeDot from "./ThreeDot";

const LoadingScreen = ({ message = "Loading, please wait..." }) => {
  return (
    <div className="fixed inset-0 flex flex-col items-center justify-center bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      {/* Dots Animation */}
      <ThreeDot color={["#32cd32", "#327fcd", "#cd32cd", "#cd8032"]} size={18} />

      {/* Loading Text */}
      <p className="mt-4 text-gray-700 dark:text-gray-200 text-lg font-medium animate-pulse">
        {message}
      </p>
    </div>
  );
};

export default LoadingScreen;
