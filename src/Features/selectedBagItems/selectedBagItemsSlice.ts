import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: { items: Iproduct[] } = {
  items: [],
};

export const selectedBagItemsSlice = createSlice({
  name: "selectedBagItems",
  initialState,
  reducers: {
    addOneToSelectedBagItems: (state, action: PayloadAction<Iproduct>) => {
      const isExisted = state.items.some((obj) => obj.id === action.payload.id);
      if (!isExisted) {
        state.items.push(action.payload);
      }
    },
    addManyToSelectedBagItems: (state, action: PayloadAction<Iproduct[]>) => {
      action.payload.forEach((newItem) => {
        if (!state.items.some((obj) => obj.id === newItem.id)) {
          state.items.push(newItem);
        }
      });
    },
    removeFromSelectedBagItems: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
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
