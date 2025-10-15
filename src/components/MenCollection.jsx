import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";

import men1 from "../images/men1.jpg";
import men2 from "../images/men2.jpg";
import men3 from "../images/men3.png";
import men4 from "../images/men4.png";
import men5 from "../images/men5.png";

const menProducts = [
  { id: 1, name: "Men’s Classic Shirt", price: 49.99, image: men1 },
  { id: 2, name: "Men’s Formal Shirt", price: 59.99, image: men2 },
  { id: 3, name: "Men’s Casual Shirt", price: 39.99, image: men3 },
  { id: 4, name: "Men’s Denim Shirt", price: 44.99, image: men4 },
  { id: 5, name: "Men’s Summer Tee", price: 29.99, image: men5 },
];

const MenCollection = () => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleOrderNow = (product) => {
    addToCart(product);
    navigate("/checkout");
  };

  return (
    <section className="py-12 px-6 bg-gray-50 dark:bg-gray-900">
      <h2 className="text-3xl font-bold text-center mb-8">Men’s Collection</h2>

      {/* Responsive grid layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 max-w-7xl mx-auto">
        {menProducts.map((product, index) => (
          <motion.div
            key={product.id}
            className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-5 text-center">
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                Rs. {product.price}
              </p>

              <div className="flex justify-center gap-4">
                <button
                  onClick={() => addToCart(product)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>

                <button
                  onClick={() => handleOrderNow(product)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                >
                  Order Now
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default MenCollection;
