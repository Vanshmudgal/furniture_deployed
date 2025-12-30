import { useCart } from "../context/CartContext";
import { useState } from "react";

function Modal({ product, close }) {
  const { addToCart } = useCart();
  const [showToast, setShowToast] = useState(false);

  const handleAddToCart = () => {
    addToCart(product);
    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
      close(null);
    }, 1500);
  };

  return (
    <>
      {/* Modal */}
      <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-40">
        <div className="bg-white rounded-2xl p-6 max-w-md w-full">
          <img
            src={product.image}
            alt={product.name}
            className="h-64 w-full object-cover rounded-xl mb-4"
          />

          <h2 className="text-xl font-bold">{product.name}</h2>
          <p className="text-amber-500 font-semibold text-lg">
            {product.price}
          </p>

          <button
            onClick={handleAddToCart}
            className="w-full mt-6 bg-black text-white py-3 rounded-xl"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-6 right-6 bg-black text-white px-5 py-3 rounded-xl shadow-lg z-50">
          ✅ Item added to cart
        </div>
      )}
    </>
  );
}

export default Modal;
