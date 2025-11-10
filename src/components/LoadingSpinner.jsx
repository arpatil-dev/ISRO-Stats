import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative">
        {/* Outer rotating ring */}
        <div className="w-20 h-20 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
        
        {/* Inner pulsing circle */}
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
          <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-pulse"></div>
        </div>
      </div>
      
      <p className="mt-6 text-indigo-300 font-medium animate-pulse">Loading ISRO Data...</p>
      
      {/* Animated stars */}
      <div className="flex gap-2 mt-4">
        <span className="text-yellow-300 animate-pulse" style={{ animationDelay: '0ms' }}>⭐</span>
        <span className="text-yellow-300 animate-pulse" style={{ animationDelay: '200ms' }}>⭐</span>
        <span className="text-yellow-300 animate-pulse" style={{ animationDelay: '400ms' }}>⭐</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
