
import { useQuery } from "@tanstack/react-query";
import { productsQueryOptions } from "../queries/queryOptions";

export const useProducts = (page = 1) => {
  return useQuery(productsQueryOptions(page));
};
