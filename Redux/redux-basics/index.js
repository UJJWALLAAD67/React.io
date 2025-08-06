import store from './store/store.js'
import { bindActionCreators } from "redux";
import { restockCake, orderCake } from "./store/cakeReducer.js";
import { restockIceCream, orderIceCream } from "./store/iceCreamReducer.js";
console.log(store.getState().cake);
console.log(store.getState().icecream);

const actions = bindActionCreators(
  { restockCake, orderCake, restockIceCream, orderIceCream },
  store.dispatch
);

const unSubscribe = store.subscribe(() =>
  console.log(
    "updated state : ",
    store.getState().cake,
    store.getState().icecream
  )
);
actions.orderCake(4);

actions.restockCake(5);
unSubscribe();
