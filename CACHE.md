# Mini-Shop Caching Project
## Step-by-Step Documentation: Implementing the Query Freshness Policy

### 1. Introduction

This document explains how we implemented the query freshness policy in the Mini-Shop React application using TanStack Query.

The purpose of this work was to:
- Identify all queries used in the application.
- Understand the existing caching configuration.
- Define appropriate `staleTime` and `gcTime` values for every query.
- Centralize product query configurations using `queryOptions`.
- Reuse shared query configurations in custom hooks.
- Preserve the instant product details feature.
- Document the caching policy in `CACHE.md`.
- Commit every changed file separately.

---

### 2. Step One: Identify All Queries

Before changing the code, we needed to identify every query in the application.

We opened Git Bash in the project directory and executed:

```bash
grep -R -n -E "useQuery|useInfiniteQuery|queryOptions|fetchQuery|prefetchQuery" src
```

This command searches the `src` directory for TanStack Query functions and related query configurations.

The search returned the following files:

```text
src/hooks/useFavorites.js
src/hooks/useOrderStatus.js
src/hooks/useProductDetails.js
src/hooks/useProducts.js
src/queries/queryOptions.js
```

We identified three actual queries:

1. Products list query.
2. Product details query.
3. Order status query.

**Important:** `useFavorites.js` contains a mutation rather than a query. Mutations do not require their own `staleTime` or `gcTime` settings.

---

### 3. Step Two: Inspect the Existing Configuration

We inspected four files using:

```bash
cat src/config/queryClient.js
cat src/queries/queryOptions.js
cat src/hooks/useProductDetails.js
cat src/hooks/useOrderStatus.js
```

The original global configuration was:

```javascript
import { QueryClient } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30 * 1000,
      gcTime: 5 * 60 * 1000,
      refetchOnWindowFocus: true,
      refetchOnReconnect: true,
      retry: 1,
    },
  },
});

export default queryClient;
```

We found that the application already had:

- A default `staleTime` of 30 seconds.
- A default `gcTime` of 5 minutes.
- Automatic refetching of stale queries when the browser window regains focus.
- Automatic refetching of stale queries after reconnecting to the internet.
- One retry when a query fails.

However, not every query had its own explicit freshness configuration.

We decided to define individual freshness policies for all three queries.

---

### 4. Step Three: Establish the Freshness Policy

We selected the following values:

| Query | staleTime | gcTime | Reason |
|---|---:|---:|---|
| Products list | 30 seconds | 5 minutes | Product listings can remain fresh briefly. Cached pages make returning to previously visited pages faster. |
| Product details | 60 seconds | 5 minutes | Product details are less likely to change frequently, so they can remain fresh longer. |
| Order status | 0 seconds | 1 minute | Order status should be considered stale immediately so it can be refreshed. It is also a temporary piece of data. |

#### Understanding the two settings

**staleTime**

`staleTime` determines how long fetched data is considered fresh.

For example:

```javascript
staleTime: 30 * 1000
```

This means the data remains fresh for 30 seconds.

While data is fresh, TanStack Query normally does not need to refetch it simply because the component mounts again.

**gcTime**

`gcTime` determines how long inactive query data remains in the cache before garbage collection.

For example:

```javascript
gcTime: 5 * 60 * 1000
```

This means inactive query data can remain cached for five minutes.

Keeping data in the cache helps the application reuse previously fetched information.

---

### 5. Step Four: Update the Shared Query Options

File modified:

`src/queries/queryOptions.js`

Previously, the product query configurations had `staleTime` settings but did not explicitly define `gcTime`.

We updated the file to:

```javascript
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
```

#### Explanation

We used TanStack Query's `queryOptions` helper to centralize query configurations.

The products list query:
- Uses the product list query key.
- Calls `fetchProducts(page)`.
- Keeps data fresh for 30 seconds.
- Keeps inactive data cached for five minutes.

The product details query:
- Uses the product details query key.
- Calls `fetchProductById(id)`.
- Keeps data fresh for 60 seconds.
- Keeps inactive data cached for five minutes.

This approach makes query configurations reusable and easier to maintain.

#### Commit

After saving the file, we executed:

```bash
git add src/queries/queryOptions.js
git commit -m "Define product query freshness policies"
```

---

### 6. Step Five: Update the Product Details Hook

File modified:

`src/hooks/useProductDetails.js`

The application already had an instant product details feature.

When a user opens a product details page, the hook searches the cached product listing pages for that product.

If the product is already available in the cache, it can be displayed immediately using `initialData`.

We wanted to preserve this functionality while reusing the shared query options.

The updated code was:

```javascript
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
```

#### Explanation

**useQueryClient()**

Allows us to access the TanStack Query cache.

**getQueriesData()**

Finds the cached product listing pages.

**initialData**

Uses an existing cached product as the initial data for the details query.

This prevents the details page from having to wait for another network request before displaying information that is already available.

**initialDataUpdatedAt**

Preserves the timestamp of the original cached product listing.

This is important because TanStack Query can use the original timestamp to determine whether the initial data is still fresh.

**productDetailQueryOptions(id)**

Reuses the shared product details query configuration instead of repeating its query key, query function, and freshness settings.

#### Commit

```bash
git add src/hooks/useProductDetails.js
git commit -m "Reuse shared freshness policy for product details"
```

---

### 7. Step Six: Update the Order Status Query

File modified:

`src/hooks/useOrderStatus.js`

The application contains an order status widget that displays three possible statuses:

1. Processing.
2. Shipped.
3. Delivered.

The query uses a five-second polling interval.

We made its freshness settings explicit.

The updated code was:

```javascript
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
```

#### Explanation

**staleTime: 0**

The order status is immediately considered stale.

**gcTime: 60 * 1000**

Inactive order status data remains cached for one minute.

**refetchInterval: 5000**

The query checks for updates every five seconds.

**refetchIntervalInBackground: false**

Polling stops while the browser tab is in the background.

**Stop condition**

```javascript
refetchInterval: (query) =>
  query.state.data?.status === "delivered" ? false : 5000
```

This tells TanStack Query to stop polling when the status becomes `delivered`.

**Important testing note:** The current implementation still uses `advanceOrder()` to change the simulated status. The polling itself does not increment `statusIndex`. Therefore, automatic progression from processing to shipped to delivered has not yet been implemented or verified. The stop condition works when the query data reaches `delivered`.

#### Commit

```bash
git add src/hooks/useOrderStatus.js
git commit -m "Set order status query freshness policy"
```

---

### 8. Step Seven: Document the Freshness Policy

File modified:

`CACHE.md`

We added documentation describing:
- All three queries.
- Their query keys.
- Their `staleTime` values.
- Their `gcTime` values.
- The reason for each setting.
- The global query defaults.
- Where the query configurations are implemented.

The purpose of this file is to provide a written explanation of the application's caching strategy.

The commit command was:

```bash
git add CACHE.md
git commit -m "Document query freshness policy"
```

---

### 9. Final Freshness Policy

The completed policy is:

| Query | staleTime | gcTime |
|---|---:|---:|
| Products list | 30 seconds | 5 minutes |
| Product details | 60 seconds | 5 minutes |
| Order status | 0 seconds | 1 minute |

The application also retains these global defaults:

| Configuration | Value |
|---|---|
| Default staleTime | 30 seconds |
| Default gcTime | 5 minutes |
| Refetch on window focus | Enabled |
| Refetch on reconnect | Enabled |
| Retry | Once |

Individual query settings override the corresponding global defaults.

---

### 10. Git Commit History

We committed each modified file separately.

The commit messages used were:

```text
Define product query freshness policies
Reuse shared freshness policy for product details
Set order status query freshness policy
Document query freshness policy
```

To inspect the commits, run:

```bash
git log --oneline -5
```

---

### 11. Testing Still Required

After implementing the policy, we still need to verify that the application behaves as expected.

Recommended tests:

**Products list**
- Open the Products page.
- Navigate to a product details page.
- Return to Products within 30 seconds.
- Check whether the cached data is reused.
- Wait more than 30 seconds and revisit the page.
- Observe whether a refetch occurs.

**Product details**
- Open a product from the listing.
- Confirm that details appear immediately when the product is already cached.
- Check React Query Devtools to inspect the detail query.
- Confirm the freshness behaviour after 60 seconds.

**Order status**
- Observe the order status query in React Query Devtools.
- Confirm that polling occurs every five seconds.
- Test the transition to `delivered`.
- Confirm that polling stops once the query data reaches `delivered`.

**Garbage collection**
- Navigate away from a query so it becomes inactive.
- Inspect the cache before and after its configured `gcTime`.
- Confirm that inactive data is eventually removed.

---

### 12. Conclusion

We identified three queries in the Mini-Shop application and established a separate freshness policy for each one.

We used `queryOptions` to centralize product query configurations, updated the product details hook to reuse shared settings, and assigned explicit freshness and cache retention values to the order status query.

We also documented the caching strategy in `CACHE.md` and committed the changes separately.

The next step is to test the actual caching behaviour using React Query Devtools and the browser Network tab. We must also finish verifying automatic order status progression and the remaining caching assignment requirements.

This work improves cache consistency, makes the code easier to maintain, and helps the application reuse previously fetched data efficiently.