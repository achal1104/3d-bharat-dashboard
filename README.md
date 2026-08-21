# 3D Bharat — Investor & Corporate Dashboard

A fully frontend-only, data-rich investor/corporate dashboard built for the
**Full Stack Developer (3D Bharat)** assignment. No backend APIs are used —
all "backend" behavior (fetching, filtering, sorting, pagination, errors) is
simulated on the client.

## Tech Stack

- **Next.js 14** (App Router)
- **Redux Toolkit** for state management (loading/error/empty/cache states)
- **Recharts** for data visualization
- **Tailwind CSS** for styling, with class-based dark mode
- Plain JS (no TypeScript) for speed of iteration — trivially portable to TS

## Getting Started

```bash
npm install
npm run gen:data   # (optional) regenerate mock deals/investors
npm run dev        # http://localhost:3000
```

```bash
npm run build && npm run start   # production build
```

## Architecture

```
src/
  app/                     # Next.js App Router pages (route = folder)
    page.js                # Investor Dashboard Overview
    deals/page.js           # Deal Explorer (search, filters, sort, pagination)
    deals/[id]/page.js      # Deal Details (tabs, accordions, ROI chart)
    corporate/page.js       # Corporate Dashboard analytics
    my-investments/page.js  # Recommendation engine + saved interests
  components/
    ui/                    # Card, Badge, Skeleton — presentational only
    layout/                # Navbar, ThemeToggle, InterestsHydrator
    dashboard/              # Chart components for the overview page
    deals/                  # DealCard, DealFilters, DealList, Pagination
  services/                # "Backend" — the ONLY files allowed to know
    apiSimulator.js         #   about mock data. UI never imports JSON directly.
    dealService.js
    investorService.js
  store/                   # Redux Toolkit slices
    slices/dealsSlice.js    # deals list/filters/pagination + async thunks
    slices/investorsSlice.js
    slices/uiSlice.js       # dark mode
    slices/interestsSlice.js # "My Investments", persisted to localStorage
  hooks/                   # useDebounce, useDarkMode
  utils/
    recommendation.js       # pure, memoizable deal-scoring engine
    format.js                # INR/percent/date formatting
  data/                    # generated JSON (deals.json, investors.json)
scripts/
  generateMockData.js       # seeded RNG generator for 85 deals / 16 investors
```

### Why this separation?

- **No business logic in components.** Every component in `components/`
  receives data as props (or reads Redux state) and renders it — it never
  filters, sorts, scores, or fetches. All of that lives in `services/` and
  `utils/`.
- **Services are the single choke point for "the backend".** `dealService`
  and `investorService` are the only modules that import the JSON data
  files. If a real API is introduced later, only these two files change —
  every component and Redux slice is unaffected.
- **Redux slices own async state**, not components. Each slice exposes
  `status` (`idle | loading | succeeded | failed`) and `error`, so every
  page can render loading skeletons, error states, and empty states
  consistently.

## Data Flow

1. `scripts/generateMockData.js` runs once (or on demand) and writes
   `src/data/deals.json` / `investors.json` using a seeded RNG — deterministic
   across machines, so the dataset doesn't change on every build.
2. A page mounts and dispatches a thunk (e.g. `fetchDeals`).
3. The thunk calls into `dealService`, which:
   - Filters / sorts / paginates the in-memory JSON array.
   - Wraps the result in `simulateRequest()`, which adds a random
     **300–800ms delay** (and can inject random errors) so the UI behaves
     exactly like it would against a real network call.
4. The slice's `extraReducers` update `status`/`items`/`error`, and
   already-fetched deals are cached in `byId` so revisiting a deal's detail
   page is instant (no re-fetch).
5. Components subscribe via `useSelector` and re-render.

## Recommendation Engine

`src/utils/recommendation.js` is a pure function: `scoreDeal(deal, investorProfile)`
returns a 0–100 match score from four weighted sub-scores:

| Factor    | Weight | Logic                                                       |
|-----------|--------|---------------------------------------------------------------|
| Industry  | 30%    | Exact match to investor's preferred industries = 100          |
| Risk      | 25%    | Distance between investor risk appetite and deal risk level   |
| Budget    | 25%    | Deal's minimum ticket falling inside investor's budget range  |
| ROI       | 20%    | Diminishing returns curve — extreme ROI is penalized slightly |

`rankDeals()` maps + sorts the deal list by score. In `my-investments/page.js`
this is wrapped in `useMemo`, keyed on `[deals, activeInvestor]`, so toggling
a "saved" heart icon (which changes unrelated Redux state) does **not**
trigger a full re-score of 85 deals.

## Performance Optimizations

- **Debounced search** (`useDebounce`, 350ms) in Deal Explorer — filters
  don't re-run on every keystroke.
- **Memoized recommendation scoring** via `useMemo`, keyed on
  `[deals, activeInvestor]` in `my-investments/page.js` — switching the
  "saved" heart on a card doesn't force a re-score of all 85 deals.
- **`React.memo` on `DealCard`** — the Deal Explorer / My Investments grids
  render up to a dozen cards at once; without memo, toggling one card's
  interest state re-renders every sibling card even though their props
  didn't change.
- **`useCallback`** on all filter/sort handlers in `DealFilters.js` and on
  the interest-toggle handler in `DealCard.js`, so memoized children
  (`Select`, `DealCard`) actually get stable prop references instead of a
  new function on every render.
- **Redux caching**: individual deals are cached by id (`byId`) after first
  fetch, so Deal Details doesn't re-fetch on repeat visits.
- **Pagination** (12 items/page) instead of rendering the full dataset at
  once; page size is configurable in `dealService.list()`.
- **Code-split charts** via `next/dynamic` (`ssr: false`) on the Overview
  page — Recharts' SVG/D3 dependency tree is only downloaded once that
  route is visited, not bundled into every page. Measured effect: `/`
  dropped from 227 kB to 115 kB first-load JS after this change.
- **Skeleton loading states** everywhere data is async, so layout doesn't
  jump when data resolves.
- Components are split by concern (Card / Chart / List / Filters) to keep
  re-render scope small — updating `filters` doesn't re-render the chart
  components on the overview page.

## State Management (Redux Toolkit)

- `deals` — list, byId cache, filters, sort, pagination, facets, summary,
  `status`/`error` for both list and detail fetches.
- `investors` — investor list, active investor (for recommendations),
  corporate analytics.
- `interests` — "My Investments" saved deal ids, persisted to
  `localStorage`, hydrated client-side after mount to avoid SSR/client
  markup mismatches.
- `ui` — dark mode flag, persisted to `localStorage` and synced with
  `prefers-color-scheme` on first load.

## UI/UX

- Modern fintech look: rounded cards, soft shadows, indigo accent, generous
  spacing, consistent type scale via Tailwind.
- Full dark mode (class-based, toggle in the navbar, persisted).
- Micro-interactions: hover-lift on deal cards, animated chart transitions,
  progress bars on funding raised, tab/accordion transitions on deal detail.

## Known Simplifications / Next Steps

- Mock data uses realistic Indian startup names (Kiraana Connect, Zetwerk,
  Agnikul Cosmos, etc.) generated via `scripts/renameCompanies.js`. Run
  `node scripts/renameCompanies.js` to regenerate if the base JSON is
  replaced.
- Infinite scroll was implemented as classic pagination for predictability;
  swapping to `react-window` + intersection observer is a drop-in change
  inside `DealList`/`Pagination`.

## Screenshots

| Investor Overview | Deal Explorer |
|---|---|
| ![Investor Overview](./screenshots/01-investor-overview.png) | ![Deal Explorer](./screenshots/02-deal-explorer.png) |

| Corporate Dashboard | My Investments |
|---|---|
| ![Corporate Dashboard](./screenshots/03-corporate-dashboard.png) | ![My Investments](./screenshots/04-my-investments.png) |

| Deal Details | Saved Interests |
|---|---|
| ![Deal Details](./screenshots/05-deal-details.png) | ![Saved Interests](./screenshots/06-saved-interests.png) |

## Demo Utilities

The navbar includes a **"Simulate Errors"** toggle (top-right pill button, visible on all screen sizes).
Turning it on sets a ~35% failure rate on `dealService.list()` calls via a `ui.simulateErrors` Redux flag
(`src/store/slices/uiSlice.js` → read in `dealsSlice.js`'s `fetchDeals` thunk → passed as `errorRate` into
`apiSimulator.js`), so the built-in error state in `DealList.js` ("Something went wrong") can be triggered
from the UI itself instead of only by editing code.

## Deployment

Designed for zero-config deployment on **Vercel**:

```bash
vercel deploy
```

No environment variables or backend services are required.

## Testing Checklist

Manual verification steps for all major flows:

1. **Dashboard** — open `/`, verify 4 summary cards load with real numbers, charts animate in
2. **Deal Explorer** — type in search box, wait 350ms, verify list filters; apply industry/risk/stage dropdowns together
3. **Sorting** — change sort dropdown, verify card order changes; select "Best Match", verify match score badges appear on cards
4. **Pagination** — navigate pages, verify deal set changes
5. **Deal Details** — click any deal card, verify tabs (Overview / Financials / Risk), ROI chart, accordions
6. **Interests** — click heart on a deal, navigate to My Investments → Saved tab, verify it appears; refresh browser, verify it persists
7. **Recommendations** — go to My Investments → Recommended, switch investor profile, verify ranked list changes
8. **Corporate Dashboard** — open `/corporate`, verify funding raised, investor count, conversion rate, two charts
9. **Dark Mode** — click moon/sun toggle, verify all pages, charts, inputs look correct in both modes; refresh, verify preference persists
10. **Error State** — click "Simulate Errors" in navbar, navigate to Deal Explorer, verify error UI with Retry button appears
11. **Empty State** — apply filters that match no deals (e.g. ROI min = 999), verify empty state message
12. **Mobile** — resize to 375px, verify bottom tab bar is usable, no horizontal scroll, charts don't overflow
13. **404** — navigate to `/nonexistent`, verify 404 page
14. **Invalid Deal** — navigate to `/deals/invalid-id`, verify "Deal not found" error state
15. **Build** — run `npx next build`, verify zero errors
