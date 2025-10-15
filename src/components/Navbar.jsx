import React, { useContext, useState } from "react";
import { Link } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import logo from "../images/logo.png";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useContext(CartContext);
  const [menuOpen, setMenuOpen] = useState(false);

  // Calculate total item count in cart
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav
      className="sticky top-0 z-50 shadow-md
      bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500
      dark:from-gray-800 dark:via-gray-700 dark:to-gray-900
      text-white transition-all duration-500"
    >
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <img
            src={logo}
            alt="Logo"
            className="w-10 h-10 rounded-full border-2 border-white shadow-md"
          />
          <span className="text-xl font-bold tracking-wide drop-shadow-sm">
            StyleWear
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6 items-center font-medium">
          <Link to="/" className="hover:text-yellow-300 transition">
            Home
          </Link>
          <Link to="/shop" className="hover:text-yellow-300 transition">
            Shop
          </Link>
          <Link to="/men" className="hover:text-yellow-300 transition">
            Men
          </Link>
          <Link to="/women" className="hover:text-yellow-300 transition">
            Women
          </Link>
          <Link to="/about" className="hover:text-yellow-300 transition">
            About
          </Link>

          {/* Cart Icon with Counter */}
          <Link to="/cart" className="relative hover:text-yellow-300 transition">
            <FaShoppingCart size={20} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                {itemCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile Cart + Menu Button */}
        <div className="flex items-center gap-4 md:hidden">
          {/* Cart Icon */}
          <Link to="/cart" className="relative hover:text-yellow-300 transition">
            <FaShoppingCart size={22} />
            {itemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-1.5 py-0.5 rounded-full">
                {itemCount}
              </span>
            )}
          </Link>

          {/* Hamburger Button */}
          <button
            className="text-2xl focus:outline-none"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gradient-to-b from-purple-500 via-pink-500 to-blue-500 py-4 border-t border-white/20 text-center">
          <div className="flex flex-col items-center gap-4 font-medium">
            <Link to="/" onClick={() => setMenuOpen(false)} className="hover:text-yellow-300 transition">
              Home
            </Link>
            <Link to="/shop" onClick={() => setMenuOpen(false)} className="hover:text-yellow-300 transition">
              Shop
            </Link>
            <Link to="/men" onClick={() => setMenuOpen(false)} className="hover:text-yellow-300 transition">
              Men
            </Link>
            <Link to="/women" onClick={() => setMenuOpen(false)} className="hover:text-yellow-300 transition">
              Women
            </Link>
            <Link to="/about" onClick={() => setMenuOpen(false)} className="hover:text-yellow-300 transition">
              About
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
