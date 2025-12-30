import React from "react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-20"
    >
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80"
          alt="Luxury furniture"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-20 py-20">
        <div className="max-w-4xl">
          <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/10 backdrop-blur-md text-white rounded-full text-sm font-medium mb-8 border border-white/20">
            <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
            New Collection 2025
          </span>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 leading-[1.1]">
            Crafting <br />
            <span className="text-amber-400">Timeless</span> Spaces
          </h1>

          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl leading-relaxed">
            Discover premium furniture designed to transform your living spaces
            into extraordinary environments. Each piece tells a story of
            craftsmanship, sustainability, and modern elegance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <button className="group bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl flex items-center justify-center gap-2">
              Explore Collections
              <svg
                className="w-5 h-5 group-hover:translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </button>

            <button className="group bg-white/10 backdrop-blur-md hover:bg-white/20 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 border border-white/30 flex items-center justify-center gap-2">
              <svg
                className="w-5 h-5 group-hover:scale-110 transition-transform"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
              Watch Story
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
            <div className="text-center sm:text-left">
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">
                15+
              </h3>
              <p className="text-gray-300 text-sm md:text-base">
                Years Experience
              </p>
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">
                50K+
              </h3>
              <p className="text-gray-300 text-sm md:text-base">
                Happy Customers
              </p>
            </div>
            <div className="text-center sm:text-left">
              <h3 className="text-4xl md:text-5xl font-bold text-white mb-2">
                200+
              </h3>
              <p className="text-gray-300 text-sm md:text-base">
                Product Range
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <div className="flex flex-col items-center text-white">
          <span className="text-sm mb-2 uppercase tracking-wider">Scroll</span>
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
