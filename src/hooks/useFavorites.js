
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProductFavorite } from "../api/productApi";
import { productKeys } from "../queries/productKeys";

export const useFavorites = () => {
  const queryClient = useQueryClient();

  const favoriteMutation = useMutation({
    mutationFn: (product) =>
      updateProductFavorite(product.id, !product.isFavorite),

    onMutate: async (product) => {
      const newFavoriteStatus = !product.isFavorite;

      // Cancel ongoing product requests
      await queryClient.cancelQueries({
        queryKey: productKeys.all,
      });

      // Save previous cached data for rollback
      const previousLists = queryClient.getQueriesData({
        queryKey: productKeys.lists(),
      });

      const previousDetails = queryClient.getQueriesData({
        queryKey: productKeys.details(),
      });

      // Update the products inside every cached page
      queryClient.setQueriesData(
        { queryKey: productKeys.lists() },
        (oldData) => {
          if (!oldData || !Array.isArray(oldData.products)) {
            return oldData;
          }

          return {
            ...oldData,
            products: oldData.products.map((item) =>
              item.id === product.id
                ? {
                    ...item,
                    isFavorite: newFavoriteStatus,
                  }
                : item
            ),
          };
        }
      );

      // Update the individual product detail cache
      queryClient.setQueryData(
        productKeys.detail(product.id),
        (oldData) =>
          oldData
            ? {
                ...oldData,
                isFavorite: newFavoriteStatus,
              }
            : oldData
      );

      return { previousLists, previousDetails };
    },

    // Restore previous data if the request fails
    onError: (_error, _product, context) => {
      context?.previousLists.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });

      context?.previousDetails.forEach(([key, data]) => {
        queryClient.setQueryData(key, data);
      });
    },

    // Mark product queries stale after the mutation
    onSettled: () => {
      queryClient.invalidateQueries({
        queryKey: productKeys.lists(),
      });

      queryClient.invalidateQueries({
        queryKey: productKeys.details(),
      });
    },
  });

  return {
    toggleFavorite: favoriteMutation.mutate,
    isUpdatingFavorite: favoriteMutation.isPending,
  };
};
