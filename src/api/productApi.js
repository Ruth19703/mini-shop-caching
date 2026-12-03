
const API_URL = "https://dummyjson.com/products";

// Keep favourite IDs during the current browser session
const favoriteIds = new Set();

export const fetchProducts = async () => {
  const response = await fetch(`${API_URL}?limit=30`);

  if (!response.ok) {
    throw new Error("Failed to fetch products. Please try again.");
  }

  const data = await response.json();

  return data.products.map((product) => ({
    ...product,
    isFavorite: favoriteIds.has(product.id),
  }));
};

export const fetchProductById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product details. Please try again.");
  }

  const product = await response.json();

  return {
    ...product,
    isFavorite: favoriteIds.has(product.id),
  };
};

export const updateProductFavorite = async (id, isFavorite) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      isFavorite,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to update favorite.");
  }

  const updatedProduct = await response.json();

  // Save the favourite status locally for future refetches
  if (isFavorite) {
    favoriteIds.add(id);
  } else {
    favoriteIds.delete(id);
  }

  return {
    ...updatedProduct,
    isFavorite,
  };
};
