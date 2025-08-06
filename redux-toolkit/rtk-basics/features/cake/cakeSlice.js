import { createSlice } from "@reduxjs/toolkit";

const initialCakeState = {
  quantity: 10,
};

const cakeSlice = createSlice({
  name: "cake",
  initialState: initialCakeState,
  reducers: {
    ordered: (state) => {
      state.quantity--;
    },
    restocked: (state, action) => {
      state.quantity += action.payload;
    },
  },
 
});

export const cakeActions = cakeSlice.actions;
export default cakeSlice.reducer;
