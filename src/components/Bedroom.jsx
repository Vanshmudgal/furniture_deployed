import React from "react";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 md:py-24 bg-neutral-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center">
          <div className="relative">
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80"
                alt="Craftsmanship"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 bg-amber-200 rounded-2xl -z-0"></div>
          </div>

          <div>
            <span className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold mb-6">
              About Luxoria
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Crafting Excellence Since 2010
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Luxoria, we believe that furniture is more than just functional
              pieces—it's an expression of your personality and lifestyle. Each
              item in our collection is carefully crafted by skilled artisans
              who pour their passion into every detail.
            </p>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              We source sustainable materials, employ traditional techniques
              combined with modern innovation, and maintain rigorous quality
              standards to ensure every piece stands the test of time.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-white p-6 rounded-xl shadow-md border border-neutral-200/50">
                <h4 className="text-3xl font-bold text-amber-600 mb-2">100%</h4>
                <p className="text-gray-600">Sustainable Materials</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-md border border-neutral-200/50">
                <h4 className="text-3xl font-bold text-amber-600 mb-2">24/7</h4>
                <p className="text-gray-600">Customer Support</p>
              </div>
            </div>

            <button className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
              Learn More About Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
