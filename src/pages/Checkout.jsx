import { useState } from "react";
import { useCart } from "../context/CartContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function Checkout() {
  const { cartItems } = useCart();
  const [shippingMethod, setShippingMethod] = useState("standard");

  // Helper: Safely parse currency
  const parsePrice = (priceStr) => Number(priceStr.replace(/[^0-9.-]+/g, ""));

  const subtotal = cartItems.reduce((sum, item) => {
    return sum + parsePrice(item.price) * item.quantity;
  }, 0);

  // Enterprise logic: Dynamic shipping calculation
  const shippingCost = shippingMethod === "express" ? 500 : 0;
  const total = subtotal + shippingCost;

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-20 font-medium text-gray-500">
        Your cart is currently empty.
      </div>
    );
  }

  return (
    <div className="bg-neutral-50 min-h-screen text-neutral-900">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT: Shipping & Item Details (8 Columns) */}
          <div className="lg:col-span-7 space-y-8">
            <section>
              <h2 className="text-2xl font-bold mb-6">Shipping Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="w-full p-3 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-black outline-none transition"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="w-full p-3 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-black outline-none transition"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full md:col-span-2 p-3 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-black outline-none transition"
                />
                <input
                  type="text"
                  placeholder="Street Address"
                  className="w-full md:col-span-2 p-3 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-black outline-none transition"
                />
                <input
                  type="text"
                  placeholder="City"
                  className="w-full p-3 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-black outline-none transition"
                />
                <input
                  type="text"
                  placeholder="PIN Code"
                  className="w-full p-3 border border-neutral-200 rounded-lg focus:ring-2 focus:ring-black outline-none transition"
                />
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6">Delivery Method</h2>
              <div className="space-y-3">
                <label
                  className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition ${
                    shippingMethod === "standard"
                      ? "border-black bg-neutral-100"
                      : "border-neutral-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === "standard"}
                      onChange={() => setShippingMethod("standard")}
                      className="accent-black"
                    />
                    <div>
                      <p className="font-semibold">Standard Delivery</p>
                      <p className="text-sm text-neutral-500">
                        3-5 Business Days
                      </p>
                    </div>
                  </div>
                  <span className="font-medium text-green-600">Free</span>
                </label>

                <label
                  className={`flex items-center justify-between p-4 border rounded-xl cursor-pointer transition ${
                    shippingMethod === "express"
                      ? "border-black bg-neutral-100"
                      : "border-neutral-200"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shipping"
                      checked={shippingMethod === "express"}
                      onChange={() => setShippingMethod("express")}
                      className="accent-black"
                    />
                    <div>
                      <p className="font-semibold">Express Delivery</p>
                      <p className="text-sm text-neutral-500">
                        Next Day Delivery
                      </p>
                    </div>
                  </div>
                  <span className="font-medium">₹500.00</span>
                </label>
              </div>
            </section>
          </div>

          {/* RIGHT: Order Summary (5 Columns) */}
          <div className="lg:col-span-5">
            <div className="bg-white p-8 rounded-2xl border border-neutral-200 shadow-sm sticky top-24">
              <h2 className="text-xl font-bold mb-6">Order Summary</h2>

              {/* Condensed Item List */}
              <div className="max-h-64 overflow-y-auto mb-6 space-y-4 pr-2 custom-scrollbar">
                {cartItems.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="relative">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-16 h-16 object-cover rounded-lg border border-neutral-100"
                      />
                      <span className="absolute -top-2 -right-2 bg-neutral-800 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold truncate w-40">
                        {item.name}
                      </p>
                      <p className="text-xs text-neutral-500">{item.price}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-neutral-100">
                <div className="flex justify-between text-neutral-600">
                  <span>Subtotal</span>
                  <span>₹{subtotal.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-neutral-600">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0
                      ? "Free"
                      : `₹${shippingCost.toLocaleString("en-IN")}`}
                  </span>
                </div>
                <div className="flex justify-between text-lg font-bold text-neutral-900 pt-3">
                  <span>Total</span>
                  <span>₹{total.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <button className="w-full mt-8 bg-black text-white py-4 rounded-xl font-bold hover:bg-neutral-800 transition shadow-lg shadow-neutral-200">
                Proceed to Payment
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Checkout;
