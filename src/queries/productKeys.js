
export const productKeys = {
  all: ["products"],

  lists: () => [...productKeys.all, "list"],

  list: (page = 1) => [
    ...productKeys.lists(),
    { page },
  ],

  details: () => [...productKeys.all, "detail"],

  detail: (id) => [...productKeys.details(), id],
};
