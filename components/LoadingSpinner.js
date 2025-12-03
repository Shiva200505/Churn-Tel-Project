'use client';

import { useState, useEffect } from 'react';
import { Zap, Target, Shield } from 'lucide-react';

export default function LoadingSpinner() {
  const [currentIcon, setCurrentIcon] = useState(0);
  const icons = [Zap, Target, Shield];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIcon((prev) => (prev + 1) % icons.length);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const CurrentIcon = icons[currentIcon];

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative">
        {/* Main spinning ring */}
        <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
        
        {/* Pulsing background */}
        <div className="absolute inset-0 bg-gradient-primary rounded-full opacity-20 animate-pulse-slow"></div>
        
        {/* Animated icon in center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-medium animate-bounce-slow">
            <CurrentIcon className="w-4 h-4 text-primary-600" />
          </div>
        </div>
        
        {/* Floating dots */}
        <div className="absolute -top-2 -right-2 w-3 h-3 bg-primary-400 rounded-full animate-pulse-slow"></div>
        <div className="absolute -bottom-2 -left-2 w-3 h-3 bg-primary-400 rounded-full animate-pulse-slow" style={{animationDelay: '0.5s'}}></div>
        <div className="absolute -top-2 -left-2 w-2 h-2 bg-primary-300 rounded-full animate-pulse-slow" style={{animationDelay: '1s'}}></div>
        <div className="absolute -bottom-2 -right-2 w-2 h-2 bg-primary-300 rounded-full animate-pulse-slow" style={{animationDelay: '1.5s'}}></div>
      </div>
      
      {/* Loading text with typing effect */}
      <div className="mt-4 text-center">
        <div className="text-sm font-medium text-gray-600 animate-pulse-slow">
          Processing...
        </div>
        <div className="text-xs text-gray-500 mt-1">
          Analyzing customer data
        </div>
      </div>
    </div>
  );
} 