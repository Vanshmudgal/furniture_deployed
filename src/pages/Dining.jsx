import React, { useState } from "react";
import Modal from "../components/Modal";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

function Dining() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  const diningProducts = [
    {
      name: "Luxury Dining Table",
      price: "₹1,10,000",
      image:
        "https://images.unsplash.com/photo-1617806118233-18e1de247200?w=800&q=80",
    },
    {
      name: "Designer Dining Chair",
      price: "₹25,000",
      image:
        "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=800&q=80",
    },
    {
      name: "Sideboard Cabinet",
      price: "₹58,000",
      image:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    },
    {
      name: "Luxury Crockery Unit",
      price: "₹72,000",
      image:
        "https://www.beautifulhomes.asianpaints.com/content/dam/asianpaintsbeautifulhomes/gallery/crockery-unit-design/modern-crockery-unit-with-glass-wardrobe-and-bevelled-mirror/glass-crockery-unit.jpg.transform/bh-gallery-listing/image.webp",
    },
    {
      name: "Marble Top Dining Table",
      price: "₹1,45,000",
      image:
        "https://www.getmycouch.com/cdn/shop/files/Untitleddesign_2_f133f557-3f0e-4b35-b7b4-3d3d6395b081.png?v=1708434212",
    },
    {
      name: "Velvet Dining Chairs (Set of 2)",
      price: "₹48,000",
      image:
        "https://m.media-amazon.com/images/I/71wu9h26oML._AC_UF894,1000_QL80_.jpg",
    },
    {
      name: "Modern Bar Cabinet",
      price: "₹68,000",
      image:
        "https://shop.ultrafreshindia.com/cdn/shop/files/Artboard1_57800605-3d10-43da-89d2-91d33b141281.jpg?v=1716292785",
    },
    {
      name: "Minimal Serving Console",
      price: "₹54,000",
      image:
        "https://m.media-amazon.com/images/I/81u7y6nCSwL._AC_UF894,1000_QL80_.jpg",
    },
  ];

  return (
    <div className="bg-neutral-50 min-h-screen">
      {/* Header */}

      <Navbar />
      <section className="py-20 bg-white text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Dining Collection
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Fine dining furniture crafted for memorable gatherings and luxury
          experiences.
        </p>
      </section>

      {/* Grid Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {diningProducts.map((item, index) => (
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

export default Dining;
