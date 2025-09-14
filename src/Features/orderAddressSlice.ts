import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

const initialState: { items: IuserAddress | null } = {
  items: null,
};

export const userOrderAddress = createSlice({
  name: "userOrderAddress",
  initialState,
  reducers: {
    setUserOrderAddress: (state, action: PayloadAction<IuserAddress>) => {
      state.items = action.payload;
    },
  },
});

export const { setUserOrderAddress } = userOrderAddress.actions;

export default userOrderAddress.reducer;
