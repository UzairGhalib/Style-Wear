import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Footer from "./components/Footer";
import MenCollection from "./components/MenCollection";
import About from "./components/About";
import WomenCollection from "./components/WomenCollection";
import Shop from "./components/Shop";
import ContactUs from "./components/ContactUs";
import { CartProvider } from "./context/CartContext";
import ScrollToTop from "./components/ScrollToTop";

const App = () => {
  return (
    <CartProvider>
      <Router>
        {/* ✅ Always run ScrollToTop when route changes */}
        <ScrollToTop />

        <div className="bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 min-h-screen flex flex-col">
          <Navbar />

          <main className="flex-grow">
            <Routes>
              <Route
                path="/"
                element={
                  <>
                    <Hero />
                    <Products />
                    <About />
                    <ContactUs />
                  </>
                }
              />
              <Route path="/shop" element={<Shop />} />
              <Route path="/men" element={<MenCollection />} />
              <Route path="/women" element={<WomenCollection />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<ContactUs />} />
              <Route path="/checkout" element={<Checkout />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </Router>
    </CartProvider>
  );
};

export default App;
