import React, { useEffect, useState } from 'react';
import { LOADING_MESSAGES } from '../constants';

const LoadingView: React.FC = () => {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % LOADING_MESSAGES.length);
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-chef-50 relative">
       {/* Center Animation */}
      <div className="relative mb-12">
        {/* Pan Handle */}
        <div className="absolute right-0 top-1/2 w-20 h-4 bg-gray-700 rounded-r-md transform -translate-y-1/2 translate-x-10 shadow-md"></div>
        
        {/* Pan Body */}
        <div className="w-32 h-32 border-4 border-gray-800 rounded-full bg-gray-900 flex items-center justify-center relative shadow-xl overflow-hidden">
          {/* Inner food/liquid animating */}
          <div className="absolute bottom-0 w-full h-2/3 bg-orange-400 opacity-80 animate-bounce-slight rounded-b-full"></div>
          
          {/* Steam bubbles */}
          <div className="absolute top-1/3 left-1/3 w-3 h-3 bg-white rounded-full animate-ping opacity-75"></div>
          <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-white rounded-full animate-ping opacity-75" style={{animationDelay: '0.5s'}}></div>
        </div>

        {/* Flame */}
        <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-1">
          <div className="w-4 h-6 bg-red-500 rounded-full animate-pulse blur-sm"></div>
          <div className="w-4 h-8 bg-orange-500 rounded-full animate-pulse blur-sm" style={{animationDelay: '0.2s'}}></div>
          <div className="w-4 h-6 bg-yellow-500 rounded-full animate-pulse blur-sm" style={{animationDelay: '0.4s'}}></div>
        </div>
      </div>

      {/* Text Animation */}
      <div className="h-8 overflow-hidden relative w-full text-center">
        <h2 
          key={messageIndex}
          className="text-xl md:text-2xl font-serif font-medium text-gray-700 animate-fade-in-up"
        >
          {LOADING_MESSAGES[messageIndex]}
        </h2>
      </div>
      
      <div className="mt-6 w-64 h-1 bg-gray-200 rounded-full overflow-hidden">
        <div className="h-full bg-orange-500 rounded-full animate-[width_4s_ease-in-out_infinite] w-1/2"></div>
      </div>
    </div>
  );
};

export default LoadingView;