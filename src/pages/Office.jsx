import React, { useState } from "react";
import Modal from "../components/Modal";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Office() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const officeProducts = [
    {
      name: "Executive Office Desk",
      price: "₹78,000",
      image:
        "https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=800&q=80",
    },
    {
      name: "Ergonomic Office Chair",
      price: "₹35,000",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuU_zPCoQnrtUg8AidO9mInp5_cb123ZimQA&s",
    },
    {
      name: "Office Storage Cabinet",
      price: "₹48,000",
      image:
        "data:image/jpeg;base64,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",
    },
    {
      name: "Minimal Bookshelf",
      price: "₹42,000",
      image:
        "https://images.unsplash.com/photo-1567016432779-094069958ea5?w=800&q=80",
    },
    {
      name: "Premium Workstation Desk",
      price: "₹92,000",
      image:
        "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80",
    },
    {
      name: "Leather Executive Chair",
      price: "₹56,000",
      image:
        "https://images.unsplash.com/photo-1540574163026-643ea20ade25?w=800&q=80",
    },
    {
      name: "Modular Office Drawer Unit",
      price: "₹31,000",
      image:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
    },
    {
      name: "Conference Room Table",
      price: "₹1,35,000",
      image:
        "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=800&q=80",
    },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}
      <Navbar />
      <section className="py-20 bg-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Office Collection
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Functional, modern office furniture designed for productivity and
          everyday comfort.
        </p>
      </section>

      {/* Grid Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {officeProducts.map((item, index) => (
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

export default Office;
