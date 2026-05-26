// import { configureStore } from "@reduxjs/toolkit";
// // import authSlice from "./authSlice";
// import authReducer from "./authSlice";

// export const store = configureStore({
//   reducer: {
//     auth: authReducer,
//   },
// });

// export default store;

import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";

const store = configureStore({
  reducer: {
    auth: authReducer,
  },
  devTools: true, // ✅ important
});

export default store;
