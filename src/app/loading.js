import React from "react";

const Loading = () => {
  return (
    <main className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-4">
      {/* Header Hero Skeleton / Container */}
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center border border-gray-100 animate-pulse">
        {/* Animated Spinner Icon */}
        <div className="flex justify-center mb-6">
          <div className="relative w-16 h-16">
            <div className="w-16 h-16 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin"></div>
            <div className="absolute top-0 left-0 w-16 h-16 rounded-full border-4 border-purple-200 border-b-purple-600 animate-spin opacity-50"></div>
          </div>
        </div>

        {/* Loading Text */}
        <h2 className="text-2xl font-bold text-gray-800 mb-2">
          Loading Resume Details...
        </h2>
        <p className="text-gray-500 max-w-md mx-auto mb-8 text-sm md:text-base">
          Preparing full-stack experience, MERN stack skills, Docker & AWS
          configurations.
        </p>

        {/* Skeleton UI Preview */}
        <div className="space-y-4 max-w-lg mx-auto">
          <div className="h-4 bg-gradient-to-r from-blue-200 via-purple-200 to-blue-200 rounded-full w-3/4 mx-auto animate-pulse"></div>
          <div className="h-3 bg-gray-200 rounded-full w-1/2 mx-auto"></div>
          <div className="h-3 bg-gray-200 rounded-full w-2/3 mx-auto"></div>
        </div>
      </div>
    </main>
  );
};

export default Loading;
