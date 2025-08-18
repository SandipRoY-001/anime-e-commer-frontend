import { configureStore } from "@reduxjs/toolkit";
import selectedBagItemsSlice from "../Features/selectedBagItems/selectedBagItemsSlice";
import counterSlice from "../Features/counter/counterSlice";

export const store = configureStore({
  reducer: {
    counter: counterSlice,
    selectedBagItems: selectedBagItemsSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
