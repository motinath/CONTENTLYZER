import React from 'react';
import { Instagram, Search, TrendingUp } from 'lucide-react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-xl p-8 border border-white/20 shadow-lg max-w-md mx-auto">
      <div className="flex flex-col items-center space-y-6">
        <div className="relative">
          <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-pulse">
            <Instagram className="h-8 w-8 text-white" />
          </div>
          <div className="absolute inset-0 w-16 h-16 border-4 border-purple-200 rounded-full animate-spin border-t-transparent"></div>
        </div>
        
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Analyzing Instagram Profile
          </h3>
          <p className="text-gray-600 text-sm">
            Scraping real data with Python backend...
          </p>
        </div>
        
        <div className="space-y-3 w-full">
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <Search className="h-4 w-4 text-purple-500" />
            <span>Fetching profile information</span>
            <div className="flex space-x-1 ml-auto">
              <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce"></div>
              <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
              <div className="w-1 h-1 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <TrendingUp className="h-4 w-4 text-green-500" />
            <span>Analyzing recent posts</span>
            <div className="flex space-x-1 ml-auto">
              <div className="w-1 h-1 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }}></div>
              <div className="w-1 h-1 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
              <div className="w-1 h-1 bg-green-500 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
            </div>
          </div>
          <div className="flex items-center space-x-3 text-sm text-gray-600">
            <Instagram className="h-4 w-4 text-pink-500" />
            <span>Calculating SEO score</span>
            <div className="flex space-x-1 ml-auto">
              <div className="w-1 h-1 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.6s' }}></div>
              <div className="w-1 h-1 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.7s' }}></div>
              <div className="w-1 h-1 bg-pink-500 rounded-full animate-bounce" style={{ animationDelay: '0.8s' }}></div>
            </div>
          </div>
        </div>
        
        <div className="text-xs text-gray-500 text-center">
          This may take 10-30 seconds for real Instagram data
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;