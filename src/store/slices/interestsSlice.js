import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "3dbharat_interests";

function loadInitial() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function persist(ids) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // ignore quota / privacy-mode errors
  }
}

const interestsSlice = createSlice({
  name: "interests",
  initialState: {
    dealIds: [], // hydrated on client via hydrate() to avoid SSR mismatch
    hydrated: false,
  },
  reducers: {
    hydrate(state) {
      state.dealIds = loadInitial();
      state.hydrated = true;
    },
    toggleInterest(state, action) {
      const id = action.payload;
      state.dealIds = state.dealIds.includes(id)
        ? state.dealIds.filter((d) => d !== id)
        : [...state.dealIds, id];
      persist(state.dealIds);
    },
  },
});

export const { hydrate, toggleInterest } = interestsSlice.actions;
export default interestsSlice.reducer;
