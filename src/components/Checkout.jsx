import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    // 🛒 Fetch items (from localStorage or API)
    const storedCart = JSON.parse(localStorage.getItem("cartItems")) || [];
    setCartItems(storedCart);

    const totalAmount = storedCart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    setTotal(totalAmount);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("✅ Order placed successfully!");
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 px-6 flex items-center justify-center">
      <motion.div
        className="w-full max-w-5xl bg-white dark:bg-gray-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* Left Side - Order Summary */}
        <div className="md:w-1/2 bg-gray-50 dark:bg-gray-900 p-10 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 mb-6">
              {cartItems.length > 0 ? (
                cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center border-b border-gray-200 dark:border-gray-700 pb-3"
                  >
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-gray-100">
                        {item.name}
                      </p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item.quantity} × Rs. {item.price}
                      </p>
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      Rs. {item.price * item.quantity}
                    </p>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 dark:text-gray-400 text-center">
                  Your cart is empty.
                </p>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="border-t border-gray-300 dark:border-gray-700 pt-4">
                <div className="flex justify-between text-gray-700 dark:text-gray-300 mb-2">
                  <span>Subtotal</span>
                  <span>Rs. {total}</span>
                </div>
                <div className="flex justify-between text-gray-700 dark:text-gray-300 mb-2">
                  <span>Shipping</span>
                  <span>Rs. 250</span>
                </div>
                <div className="flex justify-between text-lg font-semibold text-gray-900 dark:text-white mt-3">
                  <span>Total</span>
                  <span>Rs. {total + 250}</span>
                </div>
              </div>
            )}
          </div>

          <div className="mt-8">
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center md:text-left">
              Orders are processed within 2–3 business days.
            </p>
          </div>
        </div>

        {/* Right Side - Shipping Info */}
        <div className="md:w-1/2 p-10">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white mb-8 text-center md:text-left">
            Shipping Information
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Full Name"
                required
                className="p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <input
                type="email"
                placeholder="Email Address"
                required
                className="p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <input
              type="text"
              placeholder="Phone Number"
              required
              className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <textarea
              placeholder="Full Shipping Address"
              required
              rows="3"
              className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
            ></textarea>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full py-3 mt-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-lg rounded-xl shadow-md transition-all duration-300"
            >
              Confirm Order
            </motion.button>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Checkout;
