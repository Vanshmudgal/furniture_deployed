import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useContext } from "react";

function LivingRoom() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const livingProducts = [
    {
      name: "Luxury Sofa Set",
      price: "₹85,000",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    },
    {
      name: "Modern Coffee Table",
      price: "₹22,000",
      image:
        "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80",
    },
    {
      name: "Premium Armchair",
      price: "₹32,000",
      image:
        "https://www.estre.in/cdn/shop/files/1-min_1a7b23d8-e00c-4bca-86fe-9c65a55bcd1d.jpg?v=1743763633",
    },
    {
      name: "TV Console Unit",
      price: "₹45,000",
      image:
        "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800&q=80",
    },
    {
      name: "Designer Bookshelf",
      price: "₹38,000",
      image:
        "data:image/jpeg;base64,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",
    },
    {
      name: "Accent Lounge Chair",
      price: "₹29,000",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    },
    {
      name: "Minimal Side Table",
      price: "₹18,000",
      image:
        "https://woodworm.in/cdn/shop/files/House-of-woodworm-premium-furniture-affordable-Mudo-Bedside-Table-solidwood-minimal-design-bleached-Finish.jpg?v=1718539131",
    },
    {
      name: "Luxury Floor Lamp",
      price: "₹26,000",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen">
      <Navbar />
      {/* Header */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <span className="inline-block px-4 py-2 bg-amber-100 text-amber-800 rounded-full text-sm font-semibold mb-4">
            Living Room Collection
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Elegant Living Room Furniture
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Premium living room furniture crafted for comfort, luxury, and
            timeless design.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {livingProducts.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
              >
                <div className="relative h-80">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                  <p className="text-amber-400 font-semibold mb-3">
                    {item.price}
                  </p>
                  <button
                    onClick={() => setSelectedProduct(item)}
                    className="flex items-center gap-2 text-sm font-semibold hover:text-amber-400 transition-all"
                  >
                    View Details
                    <svg
                      className="w-4 h-4"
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

      {/* POPUP MODAL */}
      {selectedProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-lg w-full mx-4 shadow-2xl animate-[scaleUp_0.3s_ease-out]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Image */}
            <div className="relative h-72">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.name}
                className="w-full h-full object-cover rounded-t-2xl"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 bg-white rounded-full px-3 py-1 text-sm shadow hover:bg-gray-100"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                {selectedProduct.name}
              </h2>
              <p className="text-amber-600 text-xl font-semibold mb-4">
                {selectedProduct.price}
              </p>

              <p className="text-gray-600 mb-6 leading-relaxed">
                Crafted with premium materials, this piece combines modern
                elegance with lasting comfort — perfect for luxurious living
                spaces.
              </p>

              <div className="flex gap-4">
                <button className="flex-1 bg-amber-600 hover:bg-amber-700 text-white py-3 rounded-full font-semibold transition-all">
                  Add to Cart
                </button>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="flex-1 border border-gray-300 hover:bg-gray-100 py-3 rounded-full font-semibold transition-all"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
}

export default LivingRoom;
