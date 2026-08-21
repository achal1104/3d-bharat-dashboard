import { configureStore } from "@reduxjs/toolkit";
import dealsReducer from "./slices/dealsSlice";
import investorsReducer from "./slices/investorsSlice";
import uiReducer from "./slices/uiSlice";
import interestsReducer from "./slices/interestsSlice";

export function makeStore() {
  return configureStore({
    reducer: {
      deals: dealsReducer,
      investors: investorsReducer,
      ui: uiReducer,
      interests: interestsReducer,
    },
  });
}
