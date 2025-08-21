import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface homeProducts {
  success: boolean;
  message: string;
  newProducts: IProduct[];
  bestSellsProducts: IProduct[];
  topComics: IProduct[];
  topLightNovels: IProduct[];
  topManga: IProduct[];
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

// Define a service using a base URL and expected endpoints
export const backendApi = createApi({
  reducerPath: "products",
  baseQuery: fetchBaseQuery({ baseUrl: "http://localhost:5000/api/v1" }),
  endpoints: (build) => ({
    getHomeProducts: build.query<homeProducts, void>({
      query: () => "/home",
    }),
    getProducts: build.query<IapiProducts, string>({
      query: (query?: string) => (query ? `/product?${query}` : "/product"),
    }),
    getSingleProduct: build.query<IapiSingleProduct, string>({
      query: (prdId: string) => `/product/${prdId}`,
    }),
  }),
});

export const {
  useGetHomeProductsQuery,
  useGetProductsQuery,
  useGetSingleProductQuery,
} = backendApi;
