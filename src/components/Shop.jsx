import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// ✅ Local images
import menBg from "../images/men4.png";
import womenBg from "../images/women1.jpg";

const Shop = () => {
  const navigate = useNavigate();

  return (
    <motion.section
      className="py-12 px-6 bg-gray-50 dark:bg-gray-900 min-h-[80vh]"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.h2
        className="text-4xl font-bold text-center mb-10 text-gray-900 dark:text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        Choose Your Collection
      </motion.h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
        {/* Men's Collection */}
        <motion.div
          onClick={() => navigate("/men")}
          className="relative cursor-pointer group overflow-hidden rounded-2xl shadow-2xl h-80 transition-all duration-700 ease-in-out transform hover:scale-[1.02]"
          style={{
            backgroundImage: `url(${menBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          whileHover={{ scale: 1.04 }}
        >
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 flex flex-col justify-center items-center text-center transition duration-500">
            <h3 className="text-white text-3xl md:text-4xl font-semibold mb-2 drop-shadow-md">
              Men’s Collection
            </h3>
            <p className="text-gray-200 text-lg opacity-90">
              Trendy & premium styles for every season.
            </p>
          </div>
        </motion.div>

        {/* Women's Collection */}
        <motion.div
          onClick={() => navigate("/women")}
          className="relative cursor-pointer group overflow-hidden rounded-2xl shadow-2xl h-80 transition-all duration-700 ease-in-out transform hover:scale-[1.02]"
          style={{
            backgroundImage: `url(${womenBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          whileHover={{ scale: 1.04 }}
        >
          <div className="absolute inset-0 bg-black/50 group-hover:bg-black/70 flex flex-col justify-center items-center text-center transition duration-500">
            <h3 className="text-white text-3xl md:text-4xl font-semibold mb-2 drop-shadow-md">
              Women’s Collection
            </h3>
            <p className="text-gray-200 text-lg opacity-90">
              Elegant designs that define confidence.
            </p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Shop;
