import { useQuery, useQueryClient } from "@tanstack/react-query";
import { fetchProductById } from "../api/productApi";
import { productKeys } from "../queries/productKeys";

export const useProductDetails = (id) => {
  const queryClient = useQueryClient();

  const listKey = productKeys.list();

  return useQuery({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProductById(id),
    enabled: Boolean(id),
    staleTime: 60 * 1000,

    // Use the product from the cached list immediately
    initialData: () => {
      const products = queryClient.getQueryData(listKey);

      return products?.find((product) => product.id === Number(id));
    },

    // Preserve the original list cache timestamp
    initialDataUpdatedAt: () =>
      queryClient.getQueryState(listKey)?.dataUpdatedAt,
  });
};