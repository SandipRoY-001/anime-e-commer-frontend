import { configureStore } from "@reduxjs/toolkit";
import selectedBagItemsSlice from "../Features/selectedBagItems/selectedBagItemsSlice";
import userOrderAddressSlice from "../Features/orderAddressSlice";
import counterSlice from "../Features/counter/counterSlice";
import { backendApi } from "../services/backendProducts";

export const store = configureStore({
  reducer: {
    counter: counterSlice,
    selectedBagItems: selectedBagItemsSlice,
    userOrderAddress: userOrderAddressSlice,

    [backendApi.reducerPath]: backendApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(backendApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
