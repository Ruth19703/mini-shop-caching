import { useQuery } from "@tanstack/react-query";
import { productDetailQueryOptions } from "../queries/queryOptions";

export const useProductDetails = (id) => {
  return useQuery({
    ...productDetailQueryOptions(id),
    enabled: Boolean(id),
  });
};