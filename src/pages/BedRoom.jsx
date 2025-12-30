import React, { useState } from "react";
import Modal from "../components/Modal";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Bedroom() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const bedroomProducts = [
    {
      name: "Luxury King Bed",
      price: "₹95,000",
      image:
        "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80",
    },
    {
      name: "Minimal Bedside Table",
      price: "₹18,000",
      image:
        "https://woodensure.in/cdn/shop/files/minimal-bedside-table.jpg?v=1762586547",
    },
    {
      name: "Premium Wardrobe",
      price: "₹1,20,000",
      image:
        "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80",
    },
    {
      name: "Designer Dressing Table",
      price: "₹42,000",
      image:
        "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800&q=80",
    },
    {
      name: "Upholstered Queen Bed",
      price: "₹78,000",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    },
    {
      name: "Luxury Bed Bench",
      price: "₹36,000",
      image:
        "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80",
    },
    {
      name: "Sliding Door Wardrobe",
      price: "₹1,55,000",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    },
    {
      name: "Minimal Nightstand Set",
      price: "₹28,000",
      image:
        "https://images-eu.ssl-images-amazon.com/images/I/71qWnhDlr3L._AC_UL375_SR375,375_.jpg",
    },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}
      <Navbar />
      <section className="py-20 bg-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Bedroom Collection
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Elegant bedroom furniture crafted for peaceful sleep and timeless
          luxury.
        </p>
      </section>

      {/* Grid Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {bedroomProducts.map((item, index) => (
              <div
                key={index}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 bg-white"
              >
                <div className="relative h-96">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                  <h3 className="text-lg font-bold mb-1">{item.name}</h3>
                  <p className="text-amber-400 font-semibold mb-2">
                    {item.price}
                  </p>
                  <button
                    onClick={() => setSelectedProduct(item)}
                    className="text-sm font-medium hover:text-amber-400 transition-all"
                  >
                    View Details →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedProduct && (
        <Modal product={selectedProduct} close={setSelectedProduct} />
      )}
      <Footer />
    </div>
  );
}

export default Bedroom;
