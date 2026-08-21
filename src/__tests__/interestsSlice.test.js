import interestsReducer, { hydrate, toggleInterest } from "@/store/slices/interestsSlice";

const initialState = { dealIds: [], hydrated: false };

describe("interestsSlice reducers", () => {
  test("initial state is empty and not hydrated", () => {
    const state = interestsReducer(undefined, { type: "@@INIT" });
    expect(state.dealIds).toEqual([]);
    expect(state.hydrated).toBe(false);
  });

  test("toggleInterest adds a deal id", () => {
    const state = interestsReducer(initialState, toggleInterest("deal-1"));
    expect(state.dealIds).toContain("deal-1");
  });

  test("toggleInterest removes an already-saved deal id", () => {
    const withDeal = { ...initialState, dealIds: ["deal-1", "deal-2"] };
    const state = interestsReducer(withDeal, toggleInterest("deal-1"));
    expect(state.dealIds).not.toContain("deal-1");
    expect(state.dealIds).toContain("deal-2");
  });

  test("toggleInterest does not create duplicates", () => {
    const withDeal = { ...initialState, dealIds: ["deal-1"] };
    const state = interestsReducer(withDeal, toggleInterest("deal-1"));
    expect(state.dealIds).toHaveLength(0);
  });

  test("hydrate sets hydrated to true", () => {
    const state = interestsReducer(initialState, hydrate());
    expect(state.hydrated).toBe(true);
  });

  test("multiple toggles work correctly", () => {
    let state = interestsReducer(initialState, toggleInterest("d1"));
    state = interestsReducer(state, toggleInterest("d2"));
    state = interestsReducer(state, toggleInterest("d3"));
    expect(state.dealIds).toHaveLength(3);
    state = interestsReducer(state, toggleInterest("d2"));
    expect(state.dealIds).toHaveLength(2);
    expect(state.dealIds).not.toContain("d2");
  });
});
