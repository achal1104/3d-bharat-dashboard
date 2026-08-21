import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { investorService } from "@/services/investorService";

export const fetchInvestors = createAsyncThunk(
  "investors/fetchInvestors",
  async () => investorService.list(),
  {
    // Investor list doesn't change during a session — skip re-fetching (and
    // the artificial delay) when a page that needs it mounts again.
    condition(_, { getState }) {
      const { list, status } = getState().investors;
      return !(status === "succeeded" && list.length);
    },
  }
);

export const fetchCorporateAnalytics = createAsyncThunk(
  "investors/fetchCorporateAnalytics",
  async () => investorService.getCorporateAnalytics(),
  {
    condition(_, { getState }) {
      return getState().investors.corporateAnalytics === null;
    },
  }
);

const investorsSlice = createSlice({
  name: "investors",
  initialState: {
    list: [],
    activeInvestorId: null,
    corporateAnalytics: null,
    corporateError: null,
    status: "idle",
    error: null,
  },
  reducers: {
    setActiveInvestor(state, action) {
      state.activeInvestorId = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchInvestors.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchInvestors.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.list = action.payload;
        if (!state.activeInvestorId && action.payload.length) {
          state.activeInvestorId = action.payload[0].id;
        }
      })
      .addCase(fetchInvestors.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error.message;
      })
      .addCase(fetchCorporateAnalytics.pending, (state) => {
        state.corporateError = null;
      })
      .addCase(fetchCorporateAnalytics.fulfilled, (state, action) => {
        state.corporateAnalytics = action.payload;
      })
      .addCase(fetchCorporateAnalytics.rejected, (state, action) => {
        state.corporateError = action.error.message || "Failed to load analytics";
      });
  },
});

export const { setActiveInvestor } = investorsSlice.actions;
export default investorsSlice.reducer;
