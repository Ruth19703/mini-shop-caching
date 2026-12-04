
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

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
  const location = useLocation();

  const [currentPage, setCurrentPage] = useState(
    location.state?.page || 1
  );

  const {
    data,
    isPending,
    isError,
    error,
    isFetching,
    refetch,
  } = useProducts(currentPage);

  const products = data?.products ?? [];
  const totalProducts = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;

  const { toggleFavorite, isUpdatingFavorite } = useFavorites();
  const { addToCart } = useCart();

  const { order } = useOrderStatus();

  const changePage = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const visiblePages = Array.from(
    { length: Math.min(3, totalPages) },
    (_, index) => index + 1
  );

  // Restore the previous scroll position when returning from details
  useEffect(() => {
    if (location.state?.scrollPosition !== undefined) {
      window.scrollTo({
        top: location.state.scrollPosition,
        behavior: "instant",
      });
    }
  }, [location.key, isPending]);

  const openProductDetails = (id) => {
    navigate(`/products/${id}`, {
      state: {
        page: currentPage,
        scrollPosition: window.scrollY,
      },
    });
  };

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
        </section>

        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Shop Our Products
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {totalProducts} products available
              </p>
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
            <>
              <ProductGrid
                products={products}
                onToggleFavorite={toggleFavorite}
                onAddToCart={addToCart}
                onViewDetails={openProductDetails}
              />

              {totalPages > 1 && (
                <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
                  <button
                    type="button"
                    onClick={() => changePage(currentPage - 1)}
                    disabled={currentPage === 1 || isFetching}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Previous
                  </button>

                  {visiblePages.map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => changePage(page)}
                      disabled={isFetching}
                      aria-current={
                        currentPage === page ? "page" : undefined
                      }
                      className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold transition ${
                        currentPage === page
                          ? "bg-blue-900 text-white"
                          : "border border-gray-300 bg-white text-gray-700 hover:bg-blue-50"
                      } disabled:cursor-not-allowed disabled:opacity-60`}
                    >
                      {page}
                    </button>
                  ))}

                  {totalPages > 3 && (
                    <>
                      <span className="px-2 text-gray-500">
                        ...
                      </span>

                      <button
                        type="button"
                        onClick={() => changePage(totalPages)}
                        disabled={isFetching}
                        aria-current={
                          currentPage === totalPages ? "page" : undefined
                        }
                        className={`h-10 min-w-10 rounded-lg px-3 text-sm font-semibold transition ${
                          currentPage === totalPages
                            ? "bg-blue-900 text-white"
                            : "border border-gray-300 bg-white text-gray-700 hover:bg-blue-50"
                        } disabled:cursor-not-allowed disabled:opacity-60`}
                      >
                        {totalPages}
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => changePage(currentPage + 1)}
                    disabled={currentPage === totalPages || isFetching}
                    className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next
                  </button>
                </div>
              )}

              <p className="mt-4 text-center text-sm text-gray-500">
                Page {currentPage} of {totalPages}
              </p>
            </>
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
