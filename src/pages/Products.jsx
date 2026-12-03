
import { useNavigate } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useFavorites } from "../hooks/useFavorites";
import { useOrderStatus } from "../hooks/useOrderStatus";
import { useCart } from "../context/CartContext";

import Navbar from "../components/Navbar";
import ProductGrid from "../components/ProductGrid";
import LoadingSkeleton from "../components/LoadingSkeleton";
import OrderStatus from "../components/OrderStatus";

function Products() {
  const navigate = useNavigate();

  const {
    data: products = [],
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useProducts();

  const { toggleFavorite, isUpdatingFavorite } = useFavorites();
  const { addToCart } = useCart();

  const {
    order,
    isFetching: isPolling,
    advanceOrder,
  } = useOrderStatus();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <section className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Discover Our Collection
          </p>

          <h1 className="mb-3 text-3xl font-bold text-blue-950 sm:text-4xl">
            Find Your Next Favorite
          </h1>

          <p className="max-w-2xl text-gray-600">
            Explore our collection of quality products at great prices.
            Browse the latest arrivals, discover great deals, and find
            something you'll love.
          </p>
        </section>

        <section className="mb-10">
          <OrderStatus order={order} />

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={advanceOrder}
              disabled={order.status === "delivered"}
              className="rounded-lg bg-blue-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Simulate Next Order Status
            </button>

            <span className="text-sm text-gray-500">
              {isPolling
                ? "Checking order..."
                : "Order status is up to date"}
            </span>
          </div>
        </section>

        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Shop Our Products
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {products.length} products available
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">
                {isFetching ? "Updating products..." : "Latest products"}
              </span>

              <button
                type="button"
                onClick={() => refetch()}
                disabled={isFetching}
                className="rounded-lg border border-blue-900 px-4 py-2 text-sm font-semibold text-blue-900 transition hover:bg-blue-50 disabled:opacity-50"
              >
                Refresh Products
              </button>
            </div>
          </div>

          {isPending ? (
            <LoadingSkeleton />
          ) : isError ? (
            <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center">
              <p className="font-semibold text-red-700">
                {error.message}
              </p>

              <button
                type="button"
                onClick={() => refetch()}
                className="mt-4 rounded-lg bg-red-600 px-5 py-2 font-semibold text-white hover:bg-red-700"
              >
                Try Again
              </button>
            </div>
          ) : (
            <ProductGrid
              products={products}
              onToggleFavorite={toggleFavorite}
              onAddToCart={addToCart}
              onViewDetails={(id) => navigate(`/products/${id}`)}
            />
          )}

          {isUpdatingFavorite && (
            <p className="mt-4 text-sm text-blue-600">
              Updating your favorites...
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

export default Products;
