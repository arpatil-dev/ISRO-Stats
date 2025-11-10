import React from 'react';

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-8 max-w-md text-center backdrop-blur-sm">
        <div className="text-6xl mb-4">🛸</div>
        <h3 className="text-xl font-bold text-red-400 mb-2">Houston, we have a problem!</h3>
        <p className="text-gray-300 mb-6">{message}</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-6 py-3 bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-[0_0_20px_rgba(239,68,68,0.5)]"
          >
            🔄 Retry Mission
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;
