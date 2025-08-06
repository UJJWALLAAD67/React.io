import { produce } from "immer";
const ICECREAM_ORDERED = "ICECREAM_ORDERED";
const ICECREAM_RESTOCKED = "ICECREAM_RESTOCKED";

const initialIceCreamState = {
  noOfIceCream: 10,
};

function orderIceCream(qty = 1) {
  return {
    type: ICECREAM_ORDERED,
    payload: qty,
  };
}

function restockIceCream(qty = 1) {
  return {
    type: ICECREAM_RESTOCKED,
    payload: qty,
  };
}

const icecreamReducer = produce((draftstate, action) => {
  switch (action.type) {
    case ICECREAM_ORDERED:
      draftstate.noOfIceCream -= action.payload;
      break;
    case ICECREAM_RESTOCKED:
      draftstate.noOfIceCream += action.payload;
      break;
    default:
      break;
  }
}, initialIceCreamState);

export { icecreamReducer, orderIceCream, restockIceCream };
