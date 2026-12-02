import { configureStore } from "@reduxjs/toolkit";
import villaReducer from "./slices/villaSlice";

export const store = configureStore({
  reducer: {
    villas: villaReducer,
  },
});