import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    darkMode: false,
    // Demo-only switch: when true, service calls simulate a network failure
    // so the built-in error UI (DealList "Something went wrong" state) is
    // actually reachable from the app instead of requiring a code edit.
    simulateErrors: false,
  },
  reducers: {
    setDarkMode(state, action) {
      state.darkMode = action.payload;
    },
    toggleDarkMode(state) {
      state.darkMode = !state.darkMode;
    },
    toggleSimulateErrors(state) {
      state.simulateErrors = !state.simulateErrors;
    },
  },
});

export const { setDarkMode, toggleDarkMode, toggleSimulateErrors } = uiSlice.actions;
export default uiSlice.reducer;
