import dealsReducer, {
  setFilters,
  setSortBy,
  setPage,
  resetFilters,
  fetchDeals,
} from "@/store/slices/dealsSlice";

const initialState = {
  items: [],
  byId: {},
  total: 0,
  page: 1,
  pageSize: 12,
  totalPages: 1,
  filters: {
    search: "",
    industry: "All",
    riskLevel: "All",
    stage: "All",
    minRoi: null,
    maxRoi: null,
    minInvestment: null,
    maxInvestment: null,
  },
  sortBy: "roi_desc",
  facets: { industries: [], stages: [], riskLevels: [] },
  summary: null,
  status: "idle",
  error: null,
  dealStatus: {},
};

describe("dealsSlice reducers", () => {
  test("setFilters merges partial filter update", () => {
    const state = dealsReducer(initialState, setFilters({ industry: "FinTech" }));
    expect(state.filters.industry).toBe("FinTech");
    expect(state.filters.riskLevel).toBe("All");
  });

  test("setFilters resets page to 1", () => {
    const withPage = { ...initialState, page: 3 };
    const state = dealsReducer(withPage, setFilters({ search: "test" }));
    expect(state.page).toBe(1);
  });

  test("setSortBy updates sortBy", () => {
    const state = dealsReducer(initialState, setSortBy("roi_asc"));
    expect(state.sortBy).toBe("roi_asc");
  });

  test("setPage updates page", () => {
    const state = dealsReducer(initialState, setPage(4));
    expect(state.page).toBe(4);
  });

  test("resetFilters restores initial filters and page", () => {
    const dirty = {
      ...initialState,
      page: 5,
      filters: { ...initialState.filters, search: "test", industry: "FinTech", minRoi: 10 },
    };
    const state = dealsReducer(dirty, resetFilters());
    expect(state.filters).toEqual(initialState.filters);
    expect(state.page).toBe(1);
  });

  test("fetchDeals.pending sets status to loading", () => {
    const state = dealsReducer(initialState, { type: fetchDeals.pending.type });
    expect(state.status).toBe("loading");
    expect(state.error).toBeNull();
  });

  test("fetchDeals.fulfilled sets items and status", () => {
    const payload = {
      items: [{ id: "d1", companyName: "Test Co" }],
      total: 1,
      totalPages: 1,
    };
    const state = dealsReducer(initialState, { type: fetchDeals.fulfilled.type, payload });
    expect(state.status).toBe("succeeded");
    expect(state.items).toHaveLength(1);
    expect(state.byId["d1"]).toBeDefined();
    expect(state.total).toBe(1);
  });

  test("fetchDeals.rejected sets status to failed with error", () => {
    const state = dealsReducer(initialState, {
      type: fetchDeals.rejected.type,
      payload: "Network error",
    });
    expect(state.status).toBe("failed");
    expect(state.error).toBe("Network error");
  });

  test("fetchDeals.fulfilled caches items in byId", () => {
    const payload = {
      items: [
        { id: "d1", companyName: "A" },
        { id: "d2", companyName: "B" },
      ],
      total: 2,
      totalPages: 1,
    };
    const state = dealsReducer(initialState, { type: fetchDeals.fulfilled.type, payload });
    expect(Object.keys(state.byId)).toHaveLength(2);
    expect(state.byId["d2"].companyName).toBe("B");
  });
});
