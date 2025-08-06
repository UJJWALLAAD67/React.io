import { configureStore } from "@reduxjs/toolkit";

import cakeReducer from "../features/cake/cakeSlice.js";
import icecreamReducer from "../features/icecream/icecreamSlice.js";
import userReducer from "../features/users/usersSlice.js";
import pkg from "redux-logger";

const { createLogger } = pkg;
const loggerMiddleware = createLogger();

const store = configureStore({
  reducer: {
    cake: cakeReducer,
    icecream: icecreamReducer,
    user: userReducer,
  },
  //   middleware: (getDefaultMiddleware) =>
  //     getDefaultMiddleware().concat(loggerMiddleware),
});

export default store;
