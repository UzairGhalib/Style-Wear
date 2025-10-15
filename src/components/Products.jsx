import React, { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import { motion } from "framer-motion";
import { FiShoppingBag } from "react-icons/fi";

import men1 from "../images/men1.jpg";
import men2 from "../images/men2.jpg";
import women1 from "../images/womentop.jpg";
import women2 from "../images/women2.jpg";

const products = [
  { id: 1, name: "Men's Classic Shirt", price: 49.99, image: men1 },
  { id: 2, name: "Men's Casual Fit", price: 59.99, image: men2 },
  { id: 3, name: "Women's Elegant Top", price: 39.99, image: women1 },
  { id: 4, name: "Women's Formal Shirt", price: 45.99, image: women2 },
];

const Products = () => {
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const handleOrderNow = (product) => {
    addToCart(product);
    navigate("/checkout");
  };

  return (
    <section className="py-12 px-6 bg-gray-50 dark:bg-gray-900">
      {/* ✨ Animated Heading */}
      <motion.h2
        className="text-3xl font-bold text-center mb-10 flex items-center justify-center gap-3"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <FiShoppingBag className="text-blue-600 text-4xl" />
        Our Collection
      </motion.h2>

      {/* 🛍️ Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {products.map((product, index) => (
          <motion.div
            key={product.id}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform flex flex-col"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            {/* 🖼️ Image Container (Fixed Height, Centered, No Stretch) */}
            <div className="w-full h-72 flex justify-center items-center bg-gray-100 dark:bg-gray-700 overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover object-center"
              />
            </div>

            {/* 📦 Product Info */}
            <div className="p-5 text-center flex flex-col flex-grow">
              <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-4">
                Rs. {product.price}
              </p>

              <div className="flex justify-center gap-4 mt-auto">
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

export default Products;
