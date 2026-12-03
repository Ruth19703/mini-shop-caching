import { queryOptions } from "@tanstack/react-query";
import { fetchProducts, fetchProductById } from "../api/productApi";
import { productKeys } from "./productKeys";

export const productsQueryOptions = () =>
  queryOptions({
    queryKey: productKeys.list(),
    queryFn: fetchProducts,
    staleTime: 30 * 1000,
  });

export const productDetailQueryOptions = (id) =>
  queryOptions({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProductById(id),
    staleTime: 60 * 1000,
  });