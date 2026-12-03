const API_URL = "https://dummyjson.com/products";

export const fetchProducts = async () => {
  const response = await fetch(`${API_URL}?limit=30`);

  if (!response.ok) {
    throw new Error("Failed to fetch products. Please try again.");
  }

  const data = await response.json();

  return data.products;
};

export const fetchProductById = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch product details. Please try again.");
  }

  return response.json();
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

  return response.json();
};