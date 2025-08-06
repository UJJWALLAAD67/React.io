import store from "./app/store.js";
import { cakeActions } from "./features/cake/cakeSlice.js";
import { icecreamActions } from "./features/icecream/icecreamSlice.js";
import { fetchUsers } from "./features/users/usersSlice.js";
console.log("Initial State : ", store.getState());

const unsubscribe = store.subscribe(() => {
  console.log(store.getState());
});

store.dispatch(cakeActions.ordered());
store.dispatch(cakeActions.ordered());
store.dispatch(cakeActions.ordered());
store.dispatch(cakeActions.ordered());
store.dispatch(cakeActions.ordered());
store.dispatch(cakeActions.restocked(2));

store.dispatch(icecreamActions.ordered());
store.dispatch(icecreamActions.ordered());
store.dispatch(icecreamActions.ordered());
store.dispatch(icecreamActions.ordered());
store.dispatch(icecreamActions.restocked(5));

store.dispatch(fetchUsers());


