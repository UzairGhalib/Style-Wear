import React from "react";
import { motion } from "framer-motion";
import { FaBullseye, FaEye, FaBookOpen, FaShoppingBag } from "react-icons/fa"; // ✅ Icons
import aboutImg from "../images/about1.jpg";

const About = () => {
  return (
    <section className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 overflow-hidden">
      {/* About Header */}
      <motion.div
        className="max-w-6xl mx-auto px-6 py-24 text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          className="flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.img
            src={aboutImg}
            alt="About"
            className="w-36 h-36 rounded-full object-cover shadow-lg mb-6"
            whileHover={{ scale: 1.05, rotate: 2 }}
            transition={{ type: "spring", stiffness: 200 }}
          />
          <motion.h1
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            About <span className="text-blue-600">StyleWear</span>
          </motion.h1>
          <motion.p
            className="max-w-2xl text-gray-600 dark:text-gray-300 text-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            We believe fashion should empower confidence. At StyleWear, we blend
            classic design with modern comfort to create apparel that fits your
            lifestyle — elegantly and effortlessly.
          </motion.p>
        </motion.div>
      </motion.div>

      {/* Info Section */}
      <motion.div
        className="bg-gray-50 dark:bg-gray-800 py-20"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
          {[
            {
              title: "Our Mission",
              text: "To craft premium, sustainable shirts that redefine simplicity and comfort — so you can look great and feel confident every day.",
              icon: <FaBullseye className="text-4xl text-blue-600 mb-4" />,
            },
            {
              title: "Our Vision",
              text: "We aim to be a global style icon — inspiring individuals to embrace authenticity and elegance through every outfit they wear.",
              icon: <FaEye className="text-4xl text-blue-600 mb-4" />,
            },
            {
              title: "Our Story",
              text: "What began as a small passion project grew into a movement of modern fashion lovers. We continue to evolve — inspired by you.",
              icon: <FaBookOpen className="text-4xl text-blue-600 mb-4" />,
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-md p-10 border border-gray-100 dark:border-gray-700 hover:shadow-xl transition text-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex justify-center">{item.icon}</div>
              <h2 className="text-2xl font-semibold mb-3 text-blue-600">
                {item.title}
              </h2>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                {item.text}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        className="text-center py-20 bg-white dark:bg-gray-900"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        <FaShoppingBag className="text-5xl text-blue-600 mx-auto mb-6" />
        <h3 className="text-3xl md:text-4xl font-bold mb-4">
          Join the <span className="text-blue-600">StyleWear</span> Movement
        </h3>
        <p className="max-w-xl mx-auto text-gray-600 dark:text-gray-300 mb-8 text-lg">
          Explore shirts designed for those who value elegance, comfort, and
          confidence — every single day.
        </p>
        <motion.a
          href="/shop"
          className="inline-block px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
        >
          Shop Now
        </motion.a>
      </motion.div>
    </section>
  );
};

export default About;
