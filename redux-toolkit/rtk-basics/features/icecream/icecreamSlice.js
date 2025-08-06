import { createSlice } from "@reduxjs/toolkit";
import { cakeActions } from "../cake/cakeSlice.js";
const initialState = {
  quantity: 10,
};

const icecreamSlice = createSlice({
  name: "icecream",
  initialState,
  reducers: {
    ordered: (state) => {
      state.quantity--;
    },
    restocked: (state, action) => {
      state.quantity += action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(cakeActions.ordered, (state) => {
      state.quantity--;
    });
  },
});

export const icecreamActions = icecreamSlice.actions;
export default icecreamSlice.reducer;
