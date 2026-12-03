
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faPlus,
  faMinus,
  faArrowLeft,
  faShoppingCart,
} from "@fortawesome/free-solid-svg-icons";

import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    cartCount,
    cartTotal,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
    clearCart,
  } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <button
          onClick={() => navigate("/")}
          className="mb-8 flex items-center gap-2 font-semibold text-blue-900 hover:text-blue-600"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          Continue Shopping
        </button>

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Your Shopping
          </p>

          <h1 className="text-3xl font-bold text-blue-950">
            Shopping Cart
          </h1>

          <p className="mt-2 text-gray-600">
            You have {cartCount} item(s) in your cart.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <FontAwesomeIcon
              icon={faShoppingCart}
              className="mb-5 text-5xl text-gray-300"
            />

            <h2 className="text-xl font-bold text-gray-800">
              Your cart is empty
            </h2>

            <p className="mt-2 text-gray-500">
              Add some products to your cart to see them here.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-6 rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <section className="space-y-4 lg:col-span-2">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-blue-950">
                  Cart Items
                </h2>

                <button
                  onClick={clearCart}
                  className="text-sm font-semibold text-red-600 hover:text-red-800"
                >
                  Clear Cart
                </button>
              </div>

              {cartItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-4 rounded-xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className="h-28 w-full rounded-lg bg-gray-100 object-contain sm:w-28"
                  />

                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                      {item.category}
                    </p>

                    <p className="mt-2 font-bold text-blue-900">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                    <div className="flex items-center gap-3 rounded-lg border border-gray-200 px-3 py-2">
                      <button
                        onClick={() => decreaseQuantity(item.id)}
                        aria-label="Decrease quantity"
                        className="text-gray-600 hover:text-blue-900"
                      >
                        <FontAwesomeIcon icon={faMinus} />
                      </button>

                      <span className="min-w-5 text-center font-semibold">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => increaseQuantity(item.id)}
                        aria-label="Increase quantity"
                        className="text-gray-600 hover:text-blue-900"
                      >
                        <FontAwesomeIcon icon={faPlus} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-sm font-semibold text-red-600 hover:text-red-800"
                    >
                      <FontAwesomeIcon icon={faTrash} className="mr-2" />
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <aside className="h-fit rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-xl font-bold text-blue-950">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Items ({cartCount})</span>
                  <span className="font-semibold">
                    ${cartTotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-gray-600">Shipping</span>
                  <span className="font-semibold text-green-600">
                    Free
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-base font-bold text-blue-950">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-lg bg-gray-300 px-6 py-3 font-semibold text-gray-600"
              >
                Checkout Coming Soon
              </button>

              <p className="mt-3 text-center text-xs text-gray-500">
                Checkout functionality is not implemented yet.
              </p>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

export default Cart;
