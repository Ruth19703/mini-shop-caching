
import ProductCard from "./ProductCard";

function ProductGrid({
  products,
  onToggleFavorite,
  onViewDetails,
  onAddToCart,
}) {
  if (!products || products.length === 0) {
    return (
      <div className="rounded-xl bg-white py-16 text-center shadow-sm">
        <p className="text-lg font-semibold text-gray-700">
          No products found.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onToggleFavorite={onToggleFavorite}
          onViewDetails={onViewDetails}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}

export default ProductGrid;
