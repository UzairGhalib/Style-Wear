import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import heroImg from "../images/heroImg.png";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gradient-to-r from-blue-50 via-white to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-20 overflow-hidden">
      <div className="container mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between">
        {/* Left Content */}
        <motion.div
          className="text-center md:text-left md:w-1/2 mt-10 md:mt-0"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 text-gray-900 dark:text-white">
            Elevate <span className="text-blue-600">Your Style</span>
          </h1>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-md mx-auto md:mx-0">
            Discover premium fashion crafted for comfort, confidence, and class.
            Redefine your wardrobe today.
          </p>

          <motion.button
            onClick={() => navigate("/shop")}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:bg-blue-700 transition-all duration-300"
          >
            🛍️ Shop Now
          </motion.button>
        </motion.div>

        {/* Right Image */}
        <motion.div
          className="md:w-1/2 flex justify-center relative"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <div className="absolute -top-10 -left-10 w-72 h-72 bg-blue-200 dark:bg-blue-500/20 rounded-full blur-3xl opacity-30"></div>
          <img
            src={heroImg}
            alt="Fashion Model"
            className="relative w-3/4 md:w-full rounded-3xl shadow-2xl border-4 border-white dark:border-gray-700"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
