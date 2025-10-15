import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { FaFacebookF, FaInstagram, FaTwitter, FaPinterest } from "react-icons/fa";
import logo from "../images/logo.png";

const Footer = () => {
  return (
    <motion.footer
      className="bg-gradient-to-r from-purple-500 via-blue-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-white pt-10 pb-6 mt-12 shadow-lg"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true }}
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Brand Section */}
        <motion.div whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 200 }}>
          <div className="flex items-center gap-2 mb-3">
            <img src={logo} alt="Logo" className="w-10 h-10 rounded-full border-2 border-white shadow-md" />
            <h2 className="text-2xl font-bold">ShirtStyle</h2>
          </div>
          <p className="text-sm opacity-90">
            Elevating your fashion game with premium quality and timeless designs.
          </p>
        </motion.div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link to="/" className="hover:text-yellow-300 transition">Home</Link></li>
            <li><Link to="/shop" className="hover:text-yellow-300 transition">Shop</Link></li>
            <li><Link to="/men" className="hover:text-yellow-300 transition">Men</Link></li>
            <li><Link to="/women" className="hover:text-yellow-300 transition">Women</Link></li>
            <li><Link to="/about" className="hover:text-yellow-300 transition">About</Link></li>
          </ul>
        </div>

        {/* Customer Service */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
          <ul className="space-y-2 text-sm opacity-90">
            <li><Link to="/contact" className="hover:text-yellow-300 transition">Contact Us</Link></li>
          </ul>
          <div className="mt-4">
            <p className="text-sm mb-2 opacity-90">Subscribe to our newsletter</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-3 py-2 rounded-md text-sm text-gray-800 bg-white focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
              <button className="px-4 py-2 bg-yellow-400 text-gray-900 font-semibold rounded-md text-sm hover:bg-yellow-300 transition">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
          <div className="flex gap-4">
            {[
              { icon: <FaFacebookF />, color: "hover:text-blue-300" },
              { icon: <FaInstagram />, color: "hover:text-pink-300" },
              { icon: <FaTwitter />, color: "hover:text-sky-300" },
              { icon: <FaPinterest />, color: "hover:text-red-300" },
            ].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className={`transition text-lg ${item.color}`}
                whileHover={{ scale: 1.3, rotate: 8 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.icon}
              </motion.a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <motion.div
        className="border-t border-white/30 mt-8 pt-4 text-sm text-center opacity-90"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <p>
          © {new Date().getFullYear()}{" "}
          <span className="font-semibold">ShirtStyle</span>. All rights reserved.
        </p>
      </motion.div>
    </motion.footer>
  );
};

export default Footer;
