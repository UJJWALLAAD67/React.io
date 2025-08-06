import { createStore, combineReducers, applyMiddleware } from "redux";
import { cakeReducer } from "./cakeReducer.js";
import { icecreamReducer } from "./iceCreamReducer.js";
const rootReducer = combineReducers({
  cake: cakeReducer,
  icecream: icecreamReducer,
});

const store = createStore(rootReducer);

export default store;
