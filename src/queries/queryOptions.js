
import { queryOptions } from "@tanstack/react-query";
import {
  fetchProducts,
  fetchProductById,
} from "../api/productApi";
import { productKeys } from "./productKeys";

// Product list: fresh for 30 seconds, cached for 5 minutes
export const productsQueryOptions = (page = 1) =>
  queryOptions({
    queryKey: productKeys.list(page),
    queryFn: () => fetchProducts(page),
    staleTime: 30 * 1000,
    gcTime: 5 * 60 * 1000,
  });

// Product details: fresh for 60 seconds, cached for 5 minutes
export const productDetailQueryOptions = (id) =>
  queryOptions({
    queryKey: productKeys.detail(id),
    queryFn: () => fetchProductById(id),
    staleTime: 60 * 1000,
    gcTime: 5 * 60 * 1000,
  });
