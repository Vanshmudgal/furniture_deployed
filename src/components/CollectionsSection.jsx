import React from "react";

const CollectionsSection = ({ navigate }) => {
  const collections = [
    {
      title: "Living Room",
      route: "/living-room",
      description: "Contemporary designs for modern living",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
      items: "150+ Items",
    },
    {
      title: "Bedroom",
      route: "/bed",
      description: "Serene and comfortable sanctuaries",
      image:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
      items: "120+ Items",
    },
    {
      title: "Dining",
      route: "/dining",
      description: "Elegant spaces for gathering",
      image:
        "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
      items: "80+ Items",
    },
    {
      title: "Office",
      route: "/office",
      description: "Productive and inspiring workspaces",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
      items: "90+ Items",
    },
  ];

  return (
    <section id="collections" className="py-20 md:py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold mb-4">
            Our Collections
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Curated For Every Space
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore our carefully designed collections that blend functionality
            with aesthetic excellence
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {collections.map((collection, index) => (
            <div
              key={index}
              onClick={() => navigate(collection.route)}
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 cursor-pointer"
            >
              <div className="relative h-96">
                <img
                  src={collection.image}
                  alt={collection.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-medium mb-3">
                  {collection.items}
                </span>

                <h3 className="text-2xl font-bold mb-2">{collection.title}</h3>

                <p className="text-gray-200 mb-4">{collection.description}</p>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(collection.route);
                  }}
                  className="flex items-center gap-2 text-amber-400 font-semibold group-hover:gap-3 transition-all"
                >
                  Explore Collection
                  <svg
                    className="w-5 h-5"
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
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
