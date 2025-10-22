import React from 'react';

const SupportedBy = () => {
  return (
    <section className="relative z-10 px-6 pb-16 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="text-center lg:text-right">
          {/* Supported by text */}
          <p className="text-sm text-gray-600 mb-6 lg:mb-8">
            Supported by
          </p>

          {/* Partner logos */}
          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-end space-y-4 lg:space-y-0 lg:space-x-8">
            {/* Google for Startups */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/30 hover:bg-white/90 transition-all duration-200">
              <div className="flex items-center space-x-3">
                <div className="flex items-center space-x-1">
                  <span className="text-blue-500 font-bold text-lg">G</span>
                  <span className="text-red-500 font-bold text-lg">o</span>
                  <span className="text-yellow-500 font-bold text-lg">o</span>
                  <span className="text-blue-500 font-bold text-lg">g</span>
                  <span className="text-green-500 font-bold text-lg">l</span>
                  <span className="text-red-500 font-bold text-lg">e</span>
                </div>
                <span className="text-gray-700 font-medium text-sm">
                  for Startups
                </span>
              </div>
            </div>

            {/* Meta */}
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-lg border border-white/30 hover:bg-white/90 transition-all duration-200">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-sm">∞</span>
                </div>
                <span className="text-gray-900 font-bold text-lg">
                  Meta
                </span>
                <span className="text-gray-500 text-xs">
                  Third Party Partner
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SupportedBy;