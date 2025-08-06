import { produce } from "immer";

const CAKE_ORDERED = "CAKE_ORDERED";
const CAKE_RESTOCKED = "CAKE_RESTOCKED";

const initialCakeState = {
  numOfCakes: 10,
};
function orderCake(qty = 1) {
  return {
    type: CAKE_ORDERED,
    payload: qty,
  };
}
function restockCake(qty = 1) {
  return {
    type: CAKE_RESTOCKED,
    payload: qty,
  };
}

const cakeReducer = produce((draftstate, action) => {
  switch (action.type) {
    case "CAKE_ORDERED":
      draftstate.numOfCakes -= action.payload;
      break;
    case "CAKE_RESTOCKED":
      draftstate.numOfCakes += action.payload;
    default:
      break;
  }
}, initialCakeState);
export { cakeReducer, orderCake, restockCake };
