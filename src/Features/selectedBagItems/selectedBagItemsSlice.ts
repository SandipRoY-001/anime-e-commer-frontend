import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: { items: IProduct[] } = {
  items: [],
};

export const selectedBagItemsSlice = createSlice({
  name: "selectedBagItems",
  initialState,
  reducers: {
    addOneToSelectedBagItems: (state, action: PayloadAction<IProduct>) => {
      const isExisted = state.items.some(
        (obj) => obj._id === action.payload._id
      );
      if (!isExisted) {
        state.items.push(action.payload);
      }
    },
    addManyToSelectedBagItems: (state, action: PayloadAction<IProduct[]>) => {
      action.payload.forEach((newItem) => {
        if (!state.items.some((obj) => obj._id === newItem._id)) {
          state.items.push(newItem);
        }
      });
    },
    removeFromSelectedBagItems: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item._id !== action.payload);
    },
    clearSelectedBagItems: (state) => {
      state.items = [];
    },
  },
});

export const {
  addOneToSelectedBagItems,
  addManyToSelectedBagItems,
  removeFromSelectedBagItems,
  clearSelectedBagItems,
} = selectedBagItemsSlice.actions;

export default selectedBagItemsSlice.reducer;
