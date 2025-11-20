import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { canAddToBag } from "../../utils/bagHelper";

interface IselectBagItems extends IProduct {
  orderQty: number;
}

const initialState: { items: IselectBagItems[] } = {
  items: [],
};

export const selectedBagItemsSlice = createSlice({
  name: "selectedBagItems",
  initialState,
  reducers: {
    addOneToSelectedBagItems: (
      state,
      action: PayloadAction<IselectBagItems>
    ) => {
      if (canAddToBag(state.items, action.payload)) {
        state.items.push(action.payload);
      }
    },

    addManyToSelectedBagItems: (
      state,
      action: PayloadAction<IselectBagItems[]>
    ) => {
      action.payload.forEach((productObj) => {
        if (canAddToBag(state.items, productObj)) {
          state.items.push(productObj);
        }
      });
    },

    updateSelectedBagProductQty: (
      state,
      action: PayloadAction<{ productId: string; newQty: number }>
    ) => {
      const { productId, newQty } = action.payload;
      const item = state.items.find((item) => item._id === productId);
      if (item) {
        item.orderQty = newQty;
      }
    },

    removeFromSelectedBagItems: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item._id !== action.payload);
    },

    removeManyFromSelectedBagItems: (
      state,
      action: PayloadAction<string[]>
    ) => {
      const idsToRemove = new Set(action.payload);
      state.items = state.items.filter((item) => !idsToRemove.has(item._id));
    },

    clearSelectedBagItems: (state) => {
      state.items = [];
    },
  },
});

export const {
  addOneToSelectedBagItems,
  addManyToSelectedBagItems,
  updateSelectedBagProductQty,
  removeFromSelectedBagItems,
  removeManyFromSelectedBagItems,
  clearSelectedBagItems,
} = selectedBagItemsSlice.actions;

export default selectedBagItemsSlice.reducer;
