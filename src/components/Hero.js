import React from 'react';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <main className="relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Geometric shapes and patterns */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/15 rounded-full blur-lg"></div>
        <div className="absolute bottom-40 left-1/4 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-12 gap-4 h-full">
            {Array.from({ length: 144 }).map((_, i) => (
              <div key={i} className="border border-white/20"></div>
            ))}
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 px-6 py-20 lg:px-12 lg:py-32">
        <div className="max-w-7xl mx-auto">
          <div className="text-center lg:text-right">
            {/* Main Heading */}
            <h1 className="text-4xl lg:text-7xl xl:text-8xl font-bold leading-tight mb-8">
              <span className="text-black">Build Your Dream</span>
              <br />
              <span className="gradient-text text-shadow">
                Team With AI EDIT PART
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg lg:text-xl text-gray-700 mb-12 max-w-2xl mx-auto lg:mx-0 lg:ml-auto">
              Link AI lets you <span className="font-semibold">CREATE</span> and{' '}
              <span className="font-semibold">DEPLOY</span> your AI worker in one click
            </p>

            {/* CTA Section */}
            <div className="flex flex-col items-center lg:items-end space-y-6">
              {/* Input Field with Button */}
              <div className="relative">
                <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-lg border border-white/30 max-w-md">
                  <div className="flex items-center space-x-3">
                    <input
                      type="text"
                      placeholder="Create and deploy them on it"
                      className="flex-1 bg-transparent border-none outline-none text-gray-700 placeholder-gray-500 text-sm"
                    />
                    <button className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors duration-200">
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-1/2 left-1/4 transform -translate-y-1/2">
        <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 shadow-lg border border-white/30 animate-pulse">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg"></div>
        </div>
      </div>

      <div className="absolute bottom-1/3 left-1/3 transform translate-x-1/2">
        <div className="bg-white/15 backdrop-blur-sm rounded-full p-6 shadow-lg border border-white/20">
          <div className="w-8 h-8 bg-gradient-to-r from-pink-400 to-red-400 rounded-full"></div>
        </div>
      </div>
    </main>
  );
};

export default Hero;
