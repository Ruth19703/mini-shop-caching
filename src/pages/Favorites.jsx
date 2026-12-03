
import { useNavigate } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useFavorites } from "../hooks/useFavorites";
import { useCart } from "../context/CartContext";

import Navbar from "../components/Navbar";
import ProductGrid from "../components/ProductGrid";
import LoadingSkeleton from "../components/LoadingSkeleton";

function Favorites() {
  const navigate = useNavigate();

  // Get products from the React Query cache
  const {
    data: products = [],
    isPending,
    isError,
    error,
  } = useProducts();

  // Manage favourite products
  const { toggleFavorite } = useFavorites();

  // Manage shopping cart
  const { addToCart } = useCart();

  // Display only favourite products
  const favoriteProducts = products.filter(
    (product) => product.isFavorite
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-6 py-10">
        <button
          onClick={() => navigate("/")}
          className="mb-8 font-semibold text-blue-900 hover:text-blue-600"
        >
          ← Continue Shopping
        </button>

        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
            Your Collection
          </p>

          <h1 className="text-3xl font-bold text-blue-950">
            My Favourites
          </h1>

          <p className="mt-2 text-gray-600">
            Keep track of the products you love.
          </p>
        </div>

        {isPending ? (
          <LoadingSkeleton />
        ) : isError ? (
          <div className="rounded-xl bg-red-50 p-6 text-center text-red-700">
            {error.message}
          </div>
        ) : favoriteProducts.length > 0 ? (
          <ProductGrid
            products={favoriteProducts}
            onToggleFavorite={toggleFavorite}
            onAddToCart={addToCart}
            onViewDetails={(id) => navigate(`/products/${id}`)}
          />
        ) : (
          <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
            <div className="mb-4 text-5xl">♡</div>

            <h2 className="text-xl font-bold text-gray-800">
              No favourites yet
            </h2>

            <p className="mt-2 text-gray-500">
              Explore our collection and save the products you love.
            </p>

            <button
              onClick={() => navigate("/")}
              className="mt-6 rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white hover:bg-blue-700"
            >
              Explore Products
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default Favorites;
