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
  bagProducts?: IBagProducts[];
  manga?: IProduct[];
  lightNovel?: IProduct[];
  comics?: IProduct[];
}
interface IOrderProductItem {
  productId: string;
  sellerId: string;
  qty: number;
  discount: number;
  discountMRP: number;
  mrp: number;
  currency: string;
  name: string;
  discription: string;
  images: string;
}

interface IOrderCreate {
  userId: string;
  orderProducts: IOrderProductItem[];
  paymentMode: string;
}

export const backendApi = createApi({
  reducerPath: "products",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5000/api/v1",
  }),

  endpoints: (build) => ({
    getHomeProducts: build.query<IHomeProducts, void>({
      query: () => "/home",
    }),
    getProducts: build.query<IapiProducts, string | void>({
      query: (query) => (query ? `/product?${query}` : "/product"),
    }),
    getSingleProduct: build.query<IapiSingleProduct, string>({
      query: (prdId) => `/product/${prdId}`,
    }),

    getWishListProduct: build.query<IapiProducts, string>({
      query: (string) => `/product/wishlist/${string}`,
    }),

    getBagProducts: build.query<IBagApiRes, string>({
      query: (string) => ({
        url: "/product/bag",
        method: "GET",
        headers: { Authorization: `Bearer ${string}` },
      }),
    }),

    createOrder: build.mutation<
      { success: boolean; message: string; orderId?: string; url?: string },
      IOrderCreate
    >({
      query: (ordObj) => ({
        url: "/order",
        method: "POST",
        body: ordObj,
      }),
    }),

    orderConfirmed: build.mutation<
      { success: boolean; message: string; orderProductsIds?: string[] },
      {
        id: string;
        status:
          | "pending"
          | "confirmed"
          | "processing"
          | "dispatched"
          | "out-for-delivery"
          | "delivered"
          | "cancelled"
          | "refunded"
          | "failed";
      }
    >({
      query: ({ id, status }) => ({
        url: `/order/status/${id}`,
        method: "PATCH",
        body: { status },
      }),
    }),

    getOrders: build.query<IGetOrderResponse, { token: string; page: number }>({
      query: ({ token, page }) => ({
        url: `/order?page=${page.toString()}`,
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      }),
    }),
  }),
});

export const {
  useGetHomeProductsQuery,
  useGetProductsQuery,
  useGetSingleProductQuery,
  useGetWishListProductQuery,
  useGetBagProductsQuery,
  useCreateOrderMutation,
  useOrderConfirmedMutation,
  useGetOrdersQuery,
} = backendApi;
