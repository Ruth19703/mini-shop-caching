
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCartPlus,
  faHeart,
} from "@fortawesome/free-solid-svg-icons";

function ProductCard({
  product,
  onToggleFavorite,
  onViewDetails,
  onAddToCart,
}) {
  return (
    <article className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="relative flex h-52 items-center justify-center bg-gray-50 p-4">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="h-full w-full object-contain"
        />

        <button
          type="button"
          onClick={() => onToggleFavorite(product)}
          aria-label={
            product.isFavorite
              ? "Remove from favorites"
              : "Add to favorites"
          }
          className={`absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-xl shadow transition hover:scale-110 ${
            product.isFavorite
              ? "text-[#8B0000]"
              : "text-gray-400"
          }`}
        >
          <FontAwesomeIcon icon={faHeart} />
        </button>
      </div>

      <div className="p-4">
        <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-blue-600">
          {product.category}
        </p>

        <h2 className="mb-2 line-clamp-2 min-h-12 font-semibold text-gray-800">
          {product.title}
        </h2>

        <div className="mb-4 flex items-center justify-between">
          <span className="text-xl font-bold text-blue-900">
            ${product.price}
          </span>

          <span className="text-sm text-gray-500">
            ⭐ {product.rating}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={() => onViewDetails(product.id)}
            className="w-full rounded-lg border border-blue-900 px-4 py-2 font-semibold text-blue-900 transition hover:bg-blue-50"
          >
            View Details
          </button>

          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-900 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
          >
            <FontAwesomeIcon icon={faCartPlus} />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
