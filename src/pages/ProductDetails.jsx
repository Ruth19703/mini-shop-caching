
import {
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartPlus } from "@fortawesome/free-solid-svg-icons";

import { useProductDetails } from "../hooks/useProductDetails";
import { useCart } from "../context/CartContext";

import Navbar from "../components/Navbar";
import LoadingSkeleton from "../components/LoadingSkeleton";

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const { addToCart } = useCart();

  const {
    data: product,
    isPending,
    isError,
    error,
    isFetching,
  } = useProductDetails(id);

  if (isPending) {
    return (
      <main className="min-h-screen bg-gray-50 px-6 py-10">
        <Navbar />
        <LoadingSkeleton />
      </main>
    );
  }

  if (isError) {
    return (
      <main className="min-h-screen bg-gray-50 px-6 py-10">
        <Navbar />

        <div className="mx-auto mt-10 max-w-3xl rounded-xl bg-white p-8 text-center shadow-sm">
          <p className="font-semibold text-red-600">
            {error.message}
          </p>

          <button
            onClick={() =>
              navigate("/", {
                state: location.state,
              })
            }
            className="mt-5 rounded-lg bg-blue-900 px-5 py-2 text-white"
          >
            Back to Products
          </button>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-5xl px-6 py-10">
        <button
          onClick={() =>
            navigate("/", {
              state: location.state,
            })
          }
          className="mb-8 font-semibold text-blue-900 hover:text-blue-600"
        >
          ← Back to Products
        </button>

        <section className="grid gap-10 rounded-2xl bg-white p-6 shadow-sm md:grid-cols-2 md:p-10">
          <div className="flex min-h-80 items-center justify-center rounded-xl bg-gray-50 p-6">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="max-h-80 w-full object-contain"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">
              {product.category}
            </p>

            <h1 className="mb-4 text-3xl font-bold text-blue-950">
              {product.title}
            </h1>

            <p className="mb-5 leading-7 text-gray-600">
              {product.description}
            </p>

            <p className="mb-3 text-2xl font-bold text-blue-900">
              ${product.price}
            </p>

            <p className="mb-6 text-gray-500">
              ⭐ {product.rating} / 5
            </p>

            <button
              type="button"
              onClick={() => addToCart(product)}
              className="flex w-full items-center justify-center gap-3 rounded-lg bg-blue-900 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"
            >
              <FontAwesomeIcon icon={faCartPlus} />
              Add to Cart
            </button>

            <p className="mt-5 text-sm text-gray-500">
              {isFetching
                ? "Checking for updated product information..."
                : "Product information is up to date."}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default ProductDetails;
