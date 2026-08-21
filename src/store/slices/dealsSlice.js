import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { dealService } from "@/services/dealService";

const initialFilters = {
  search: "",
  industry: "All",
  riskLevel: "All",
  stage: "All",
  minRoi: null,
  maxRoi: null,
  minInvestment: null,
  maxInvestment: null,
};

export const fetchDeals = createAsyncThunk(
  "deals/fetchDeals",
  async ({ filters, sortBy, page, pageSize }, { getState, rejectWithValue }) => {
    // Reads the ui.simulateErrors demo toggle so the built-in error state
    // (DealList "Something went wrong") is reachable from the app itself.
    const errorRate = getState().ui.simulateErrors ? 0.35 : 0;
    try {
      return await dealService.list({ filters, sortBy, page, pageSize, errorRate });
    } catch (err) {
      return rejectWithValue(err.message);
    }
  },
  {
    // Skip the round-trip entirely when a page is re-mounted (e.g. flipping
    // between nav tabs) with the exact same query it already has fresh data
    // for — this is what makes revisiting a tab feel instant instead of
    // re-showing a skeleton on every switch. Any change in filters/sort/
    // page/pageSize still fetches normally.
    condition({ filters, sortBy, page, pageSize }, { getState }) {
      const state = getState().deals;
      const key = JSON.stringify({ filters, sortBy, page, pageSize });
      if (state.status === "succeeded" && state.lastRequestKey === key) return false;
      return true;
    },
  }
);

// Overview's Risk vs ROI chart and My Investments' recommendation engine
// both need the full unfiltered deal set — kept as its own cache slot
// (separate from Deal Explorer's filtered/paginated `items`) so the two
// pages don't stomp on each other's fetch and can both load instantly on
// repeat visits within a session.
export const fetchAllDeals = createAsyncThunk(
  "deals/fetchAllDeals",
  async () => dealService.list({ filters: {}, sortBy: "roi_desc", page: 1, pageSize: 1000 }),
  {
    condition(_, { getState }) {
      return getState().deals.allDealsStatus !== "succeeded";
    },
  }
);

export const fetchFacets = createAsyncThunk("deals/fetchFacets", async () => {
  return dealService.getFacets();
}, {
  condition(_, { getState }) {
    const { facets } = getState().deals;
    return !(facets.industries.length && facets.stages.length);
  },
});

export const fetchSummary = createAsyncThunk("deals/fetchSummary", async () => {
  return dealService.getSummary();
}, {
  // Summary is a portfolio-wide aggregate independent of any filters, so
  // once it's loaded there's nothing to invalidate it within a session.
  condition(_, { getState }) {
    return getState().deals.summary === null;
  },
});

// Cache single-deal lookups by id so re-visiting a deal page is instant.
export const fetchDealById = createAsyncThunk(
  "deals/fetchDealById",
  async (id, { getState, rejectWithValue }) => {
    const cached = getState().deals.byId[id];
    if (cached) return cached;
    try {
      return await dealService.getById(id);
    } catch (err) {
      return rejectWithValue(err.message);
    }
  }
);

const dealsSlice = createSlice({
  name: "deals",
  initialState: {
    items: [],
    byId: {},
    total: 0,
    page: 1,
    pageSize: 12,
    totalPages: 1,
    filters: initialFilters,
    sortBy: "roi_desc",
    facets: { industries: [], stages: [], riskLevels: [] },
    summary: null,
    status: "idle", // idle | loading | succeeded | failed
    error: null,
    dealStatus: {}, // per-id status for detail page
    lastRequestKey: null,
    allDeals: [],
    allDealsStatus: "idle",
  },
  reducers: {
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
      state.page = 1;
    },
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
    setPage(state, action) {
      state.page = action.payload;
    },
    resetFilters(state) {
      state.filters = initialFilters;
      state.page = 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDeals.pending, (state, action) => {
        state.status = "loading";
        state.error = null;
        const { filters, sortBy, page, pageSize } = action.meta.arg;
        state.lastRequestKey = JSON.stringify({ filters, sortBy, page, pageSize });
      })
      .addCase(fetchDeals.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload.items;
        state.total = action.payload.total;
        state.totalPages = action.payload.totalPages;
        action.payload.items.forEach((d) => {
          state.byId[d.id] = d;
        });
      })
      .addCase(fetchDeals.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || "Failed to load deals";
      })
      .addCase(fetchAllDeals.pending, (state) => {
        state.allDealsStatus = "loading";
      })
      .addCase(fetchAllDeals.fulfilled, (state, action) => {
        state.allDealsStatus = "succeeded";
        state.allDeals = action.payload.items;
        action.payload.items.forEach((d) => {
          state.byId[d.id] = d;
        });
      })
      .addCase(fetchAllDeals.rejected, (state) => {
        state.allDealsStatus = "failed";
      })
      .addCase(fetchFacets.fulfilled, (state, action) => {
        state.facets = action.payload;
      })
      .addCase(fetchSummary.fulfilled, (state, action) => {
        state.summary = action.payload;
      })
      .addCase(fetchDealById.pending, (state, action) => {
        state.dealStatus[action.meta.arg] = "loading";
      })
      .addCase(fetchDealById.fulfilled, (state, action) => {
        state.byId[action.payload.id] = action.payload;
        state.dealStatus[action.payload.id] = "succeeded";
      })
      .addCase(fetchDealById.rejected, (state, action) => {
        state.dealStatus[action.meta.arg] = "failed";
      });
  },
});

export const { setFilters, setSortBy, setPage, resetFilters } = dealsSlice.actions;
export default dealsSlice.reducer;
