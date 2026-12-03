function ProductCard({ product, onToggleFavorite, onViewDetails }) {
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
          aria-label="Toggle favorite"
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-2xl shadow transition hover:scale-110"
        >
          {product.isFavorite ? "❤️" : "🤍"}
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

        <button
          type="button"
          onClick={() => onViewDetails(product.id)}
          className="w-full rounded-lg bg-blue-900 px-4 py-2 font-semibold text-white transition hover:bg-blue-700"
        >
          View Details
        </button>
      </div>
    </article>
  );
}

export default ProductCard;