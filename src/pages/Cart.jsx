
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTrash,
  faPlus,
  faMinus,
  faShoppingBag,
} from "@fortawesome/free-solid-svg-icons";

import Navbar from "../components/Navbar";
import { useCart } from "../context/CartContext";

function Cart() {
  const navigate = useNavigate();

  const {
    cartItems,
    cartCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Your Shopping
          </p>

          <h1 className="text-3xl font-bold text-blue-950">
            Shopping Cart
          </h1>

          <p className="mt-2 text-gray-600">
            Review your selected products before checkout.
          </p>
        </div>

        {cartItems.length === 0 ? (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <FontAwesomeIcon
              icon={faShoppingBag}
              className="mb-5 text-5xl text-gray-300"
            />

            <h2 className="text-xl font-bold text-gray-800">
              Your cart is empty
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't added any products to your cart yet.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-6 rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <section className="space-y-4 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg font-bold text-gray-900">
                  Cart Items ({cartCount})
                </h2>

                <button
                  type="button"
                  onClick={clearCart}
                  className="text-sm font-semibold text-red-600 transition hover:text-red-800"
                >
                  Clear Cart
                </button>
              </div>

              {cartItems.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col gap-5 rounded-xl border border-gray-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >
                  <div className="flex h-28 w-full items-center justify-center rounded-lg bg-gray-50 p-3 sm:w-32 sm:shrink-0">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                      {item.category}
                    </p>

                    <h3 className="mt-1 font-bold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="mt-2 font-semibold text-blue-900">
                      ${Number(item.price).toFixed(2)}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      <div className="flex items-center gap-3 rounded-lg border border-gray-200 p-1">
                        <button
                          type="button"
                          onClick={() => decreaseQuantity(item.id)}
                          aria-label={`Decrease quantity of ${item.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-gray-600 transition hover:bg-gray-100"
                        >
                          <FontAwesomeIcon icon={faMinus} size="xs" />
                        </button>

                        <span className="min-w-5 text-center font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          type="button"
                          onClick={() => increaseQuantity(item.id)}
                          aria-label={`Increase quantity of ${item.title}`}
                          className="flex h-8 w-8 items-center justify-center rounded-md text-gray-600 transition hover:bg-gray-100"
                        >
                          <FontAwesomeIcon icon={faPlus} size="xs" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-2 text-sm font-semibold text-red-600 transition hover:text-red-800"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="text-left sm:text-right">
                    <p className="text-xs text-gray-500">
                      Item Total
                    </p>

                    <p className="mt-1 text-lg font-bold text-gray-900">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                </article>
              ))}
            </section>

            <aside className="h-fit rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-xl font-bold text-gray-900">
                Order Summary
              </h2>

              <div className="space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Total Items</span>
                  <span>{cartCount}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">
                    Free
                  </span>
                </div>

                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-lg font-bold text-blue-950">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled
                className="mt-6 w-full cursor-not-allowed rounded-lg bg-blue-900 px-5 py-3 font-semibold text-white opacity-60"
              >
                Checkout Coming Soon
              </button>

              <button
                type="button"
                onClick={() => navigate("/")}
                className="mt-3 w-full rounded-lg border border-blue-900 px-5 py-3 font-semibold text-blue-900 transition hover:bg-blue-50"
              >
                Continue Shopping
              </button>
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}

export default Cart;
