import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface IHomeProducts {
  success: boolean;
  message: string;
  newProducts?: IProduct[];
  bestSellsProducts: IProduct[];
  topComics?: IProduct[];
  topLightNovels?: IProduct[];
  topManga?: IProduct[];
}
interface IapiProducts {
  success: boolean;
  merssage: string;
  products?: IProduct[];
  genres: string[];
  total: number;
  totalPages: number;
  nextPage: number;
}
interface IapiSingleProduct {
  success: boolean;
  message: string;
  product?: IProduct;
}
interface IBagApiRes {
  success: boolean;
  message: string;
  bagProducts?: IProduct[];
  manga?: IProduct[];
  lightNovel?: IProduct[];
  comics?: IProduct[];
}

// Define a service using a base URL and expected endpoints
export const backendApi = createApi({
  reducerPath: "products",
  baseQuery: fetchBaseQuery({ baseUrl: "http://192.168.1.34:5000/api/v1" }),
  endpoints: (build) => ({
    getHomeProducts: build.query<IHomeProducts, void>({
      query: () => "/home",
    }),
    getProducts: build.query<IapiProducts, string>({
      query: (query?: string) => (query ? `/product?${query}` : "/product"),
    }),
    getSingleProduct: build.query<IapiSingleProduct, string>({
      query: (prdId: string) => `/product/${prdId}`,
    }),
    getWishListProduct: build.query<IapiProducts, string>({
      query: (ids: string) => `/product/wishlist/${ids}`,
    }),
    getBagProducts: build.query<IBagApiRes, string>({
      query: (ids: string) => `/product/bag/${ids}`,
    }),
  }),
});

export const {
  useGetHomeProductsQuery,
  useGetProductsQuery,
  useGetSingleProductQuery,
  useGetWishListProductQuery,
  useGetBagProductsQuery,
} = backendApi;
