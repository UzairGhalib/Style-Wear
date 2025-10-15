import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Cart = () => {
  const { cart, removeFromCart, clearCart, addToCart, updateQty } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = cart.reduce((count, item) => count + item.quantity, 0);

  if (cart.length === 0)
    return (
      <div className="py-20 text-center text-lg dark:text-white">
        🛒 Your cart is empty!
      </div>
    );

  return (
    <div className="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <h2 className="text-3xl font-bold mb-4 text-center sm:text-left">
        Your Cart
      </h2>
      <p className="text-gray-600 dark:text-gray-300 mb-8 text-center sm:text-left">
        You have <span className="font-semibold">{totalItems}</span>{" "}
        item{totalItems > 1 ? "s" : ""} in your cart.
      </p>

      {/* Scrollable Cart List */}
      <div className="space-y-6 max-h-[65vh] overflow-y-auto pr-1">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row justify-between sm:items-center bg-gray-100 dark:bg-gray-800 p-4 rounded-lg shadow-md hover:shadow-lg transition"
          >
            {/* Product Info */}
            <div className="flex items-center gap-4 w-full sm:w-auto mb-4 sm:mb-0">
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg object-cover border border-gray-200 dark:border-gray-700"
              />
              <div>
                <h3 className="text-lg font-semibold dark:text-white">
                  {item.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300">
                  Rs. {item.price} × {item.quantity}
                </p>

                {/* Quantity Buttons */}
                <div className="flex items-center gap-2 mt-2">
                  {/* Decrease */}
                  <button
                    onClick={() => updateQty(item.id, item.quantity - 1)}
                    className="bg-gray-300 dark:bg-gray-600 px-2 rounded text-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition"
                    aria-label={`Decrease quantity of ${item.name}`}
                  >
                    −
                  </button>

                  <span className="text-base font-medium dark:text-white">
                    {item.quantity}
                  </span>

                  {/* Increase */}
                  <button
                    onClick={() => updateQty(item.id, item.quantity + 1)}
                    className="bg-gray-300 dark:bg-gray-600 px-2 rounded text-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition"
                    aria-label={`Increase quantity of ${item.name}`}
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <button
                onClick={() => navigate("/")}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition text-sm sm:text-base"
              >
                Continue Shopping
              </button>

              <button
                onClick={() => {
                  // ensure item is in cart and then navigate to checkout
                  navigate("/checkout");
                }}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm sm:text-base"
              >
                Place Order
              </button>

              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm sm:text-base"
              >
                Remove Item
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Cart Summary */}
      <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-6 border-t pt-6">
        <h3 className="text-xl font-semibold dark:text-white text-center sm:text-left">
          Total Amount:{" "}
          <span className="text-green-600">Rs. {total.toFixed(2)}</span>
        </h3>

        <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto justify-center sm:justify-end">
          <button
            onClick={clearCart}
            className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition w-full sm:w-auto"
          >
            Clear Cart
          </button>
          <button
            onClick={() => navigate("/checkout")}
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition w-full sm:w-auto"
          >
            Checkout All
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
