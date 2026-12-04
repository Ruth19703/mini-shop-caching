
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { productDetailQueryOptions } from "../queries/queryOptions";
import { productKeys } from "../queries/productKeys";

export const useProductDetails = (id) => {
  const queryClient = useQueryClient();

  // Find the product in any cached product page
  const getCachedProduct = () => {
    const cachedPages = queryClient.getQueriesData({
      queryKey: productKeys.lists(),
    });

    for (const [queryKey, data] of cachedPages) {
      const product = data?.products?.find(
        (item) => item.id === Number(id)
      );

      if (product) {
        return {
          product,
          queryKey,
        };
      }
    }

    return null;
  };

  const detailOptions = productDetailQueryOptions(id);

  return useQuery({
    ...detailOptions,
    enabled: Boolean(id),

    // Use cached product data immediately when available
    initialData: () => getCachedProduct()?.product,

    // Preserve the original cached page timestamp
    initialDataUpdatedAt: () => {
      const cachedProduct = getCachedProduct();

      return cachedProduct
        ? queryClient.getQueryState(
            cachedProduct.queryKey
          )?.dataUpdatedAt
        : undefined;
    },
  });
};
