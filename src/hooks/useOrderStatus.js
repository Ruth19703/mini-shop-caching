
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

const orderStatuses = ["processing", "shipped", "delivered"];

const fetchOrderStatus = async (statusIndex) => {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return {
    id: 1001,
    status: orderStatuses[statusIndex],
    updatedAt: new Date().toISOString(),
  };
};

export const useOrderStatus = () => {
  const [statusIndex, setStatusIndex] = useState(0);

  const orderQuery = useQuery({
    queryKey: ["order", 1001],
    queryFn: () => fetchOrderStatus(statusIndex),

    initialData: () => ({
      id: 1001,
      status: "processing",
      updatedAt: new Date().toISOString(),
    }),

    staleTime: 0,
    gcTime: 60 * 1000,

    refetchInterval: (query) =>
      query.state.data?.status === "delivered" ? false : 5000,

    refetchIntervalInBackground: false,
  });

  const advanceOrder = () => {
    setStatusIndex((current) =>
      Math.min(current + 1, orderStatuses.length - 1)
    );

    orderQuery.refetch();
  };

  return {
    order: orderQuery.data,
    isFetching: orderQuery.isFetching,
    advanceOrder,
  };
};
