import { useQuery } from "@tanstack/react-query";
import { productsQueryOptions } from "../queries/queryOptions";

export const useProducts = () => {
  return useQuery(productsQueryOptions());
};