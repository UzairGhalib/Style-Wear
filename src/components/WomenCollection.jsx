import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import { FaShoppingBag } from "react-icons/fa";
import { GiSparkles } from "react-icons/gi";

import women1 from "../images/women1.png";
import women2 from "../images/women2.jpg";
import women3 from "../images/women3.jpg";
import women4 from "../images/women4.jpg";
import women5 from "../images/women5.jpg";

const womenProducts = [
  { id: 1, name: "Women's Elegant Top", price: 39.99, image: women1 },
  { id: 2, name: "Women's Formal Shirt", price: 45.99, image: women2 },
  { id: 3, name: "Women's Casual Blouse", price: 35.99, image: women3 },
  { id: 4, name: "Women's Summer Tee", price: 29.99, image: women4 },
  { id: 5, name: "Women's Printed Shirt", price: 42.99, image: women5 },
];

const WomenCollection = () => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleOrderNow = (product) => {
    addToCart(product);
    navigate("/checkout");
  };

  return (
    <section className="py-12 px-6 bg-gray-50 dark:bg-gray-900">
      {/* Header with icons */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="flex justify-center items-center gap-3 mb-3">
          <FaShoppingBag className="text-blue-600 text-3xl" />
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
            Women’s Collection
          </h2>
          <GiSparkles className="text-yellow-500 text-2xl" />
        </div>
        <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-lg mx-auto">
          Explore elegant and trendy fashion for every occasion — made to make you shine ✨
        </p>
      </motion.div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8 max-w-7xl mx-auto">
        {womenProducts.map((product, index) => (
          <motion.div
            key={product.id}
            className="bg-white dark:bg-gray-800 shadow-lg rounded-xl overflow-hidden hover:shadow-2xl hover:ring-2 hover:ring-blue-500/30 transition-all duration-300"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-5 text-center">
              <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
                {product.name}
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                Rs. {product.price}
              </p>

              <div className="flex justify-center gap-4">
                <motion.button
                  onClick={() => addToCart(product)}
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Add to Cart
                </motion.button>

                <motion.button
                  onClick={() => handleOrderNow(product)}
                  className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Order Now
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WomenCollection;
