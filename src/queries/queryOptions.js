
import { queryOptions } from "@tanstack/react-query";
import {
  fetchProducts,
  fetchProductById,
} from "../api/productApi";
import { productKeys } from "./productKeys";

// Query options for numbered product pages
export const productsQueryOptions = (page = 1) =>
  queryOptions({
    queryKey: productKeys.list(page),
    queryFn: () => fetchProducts(page),
    staleTime: 30 * 1000,
  });

// Query options for individual product details
export const productDetailQueryOptions = (id) =>
  queryOptions({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProductById(id),
    staleTime: 60 * 1000,
  });
