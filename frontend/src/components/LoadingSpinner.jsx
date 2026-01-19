import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-900 via-black to-dark-900">
      <div className="text-center">
        <div className="relative">
          <div className="absolute -inset-8 bg-gradient-to-r from-primary-500/20 to-purple-500/20 rounded-full blur-2xl"></div>
          <div className="relative">
            <div className="animate-spin rounded-full h-32 w-32 border-t-4 border-b-4 border-primary-500"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="animate-pulse h-16 w-16 rounded-full bg-gradient-to-r from-primary-500/20 to-purple-500/20"></div>
            </div>
          </div>
        </div>
        <p className="mt-8 text-lg text-gray-400 animate-pulse">
          Loading portfolio...
        </p>
      </div>
    </div>
  );
};

export default LoadingSpinner;