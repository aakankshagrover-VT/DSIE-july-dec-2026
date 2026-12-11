# TaskBoard Frontend Reliability Demo

A pnpm workspace containing a React dashboard and a separate SvelteKit widget app. Both consume shared TypeScript contracts and design tokens.

## Requirements
- Node.js 20.19+ (or a currently supported Node 22 release)
- pnpm 10+

## Setup
```bash
corepack enable
pnpm install
```

## Run apps
```bash
pnpm dev:react   # http://localhost:5173
pnpm dev:svelte  # http://localhost:5174 (if 5173 is occupied, Vite chooses the next port)
```

To force SvelteKit to port 5174, run `pnpm --filter svelte-widgets dev -- --port 5174`.

## Checks
```bash
pnpm typecheck
pnpm --filter react-dashboard build
pnpm --filter svelte-widgets build
pnpm security:audit
pnpm release:check
```

## Implemented starter evidence
- **S1:** React render Error Boundary, component context + timestamp diagnostics in console/session storage, retry/reset UI, and API query error/retry UI. Error Boundaries do not catch event-handler or arbitrary async callback errors; those must be handled explicitly.
- **S2:** Lazy route loading, Suspense fallback, memoized filtering and React Query cache. A real Profiler recording and route-guard tests remain to be performed and attached; do not claim measured improvement without baseline data.
- **S3:** Shared `Task` and discriminated API result contracts, generic `DataTable<T>`, typed columns and query function. Add more reusable components and compile-time tests to satisfy the full five-component/five-validation criteria.
- **S4:** Svelte 5 snippet-based `WidgetPanel`, reusable `FocusInput`, custom `focusAndValidate` action with listener cleanup, and local debug trace. Build a second distinct composition component and document the devtools workflow for full evidence.
- **S5:** Tailwind v4 shared tokens and three utilities: `focus-ring`, `interactive-transition`, `text-balance`. Audit five components and capture before/after conflict evidence.
- **S6:** Deterministic query keys, stale time, retry/backoff, query-provided AbortSignal and loading/empty/error UI. Current API is deterministic demo data; connect a real endpoint and test three API flows before claiming completion.
- **S7:** Semantic table, labels, status/alert regions, keyboard focus styles and audit scripts. Run axe/Lighthouse/manual keyboard checks on ten pages/components; configure CSP and environment validation in deployment before claiming release readiness.
- **S8:** Separate React and SvelteKit apps share contracts/tokens. Deployment, real test runs, four measured improvements and full accessibility evidence remain outstanding.

## Evidence log template
Record command, date, commit, outcome and link/screenshot for each run:
| Check | Command / method | Result | Evidence |
|---|---|---|---|
| Type safety | `pnpm typecheck` | Pending | Add CI link |
| React build | `pnpm --filter react-dashboard build` | Pending | Add build log |
| Svelte build | `pnpm --filter svelte-widgets build` | Pending | Add build log |
| Dependency audit | `pnpm security:audit` | Pending | Add audit report |
| Accessibility | axe + keyboard + screen reader | Pending | Add report |
| Performance | React Profiler + bundle analyzer | Pending | Add before/after measurements |

## Important production follow-ups
1. Add an API server and replace local demo data in `apps/react-dashboard/src/lib/api.ts`.
2. Add route-level auth loader/guard tests once authentication requirements are known.
3. Add Vitest + Testing Library (React) and Svelte Testing Library/Playwright tests.
4. Add a real error reporting service or a structured telemetry endpoint; local session storage is only a demo diagnostic buffer.
5. Add environment schema validation, CSP response headers, and CI release gates.
6. Use `pnpm install --frozen-lockfile` in CI after committing `pnpm-lock.yaml`.

## Recovery guide
- Recoverable query/API error: use the Retry action; query state will refetch.
- Component render error: use the Error Boundary reset action; if it repeats, reload the app and inspect diagnostics.
- Route not found: unknown React paths redirect to the dashboard in this starter; replace with a designed 404 if required.
- Persistent application failure: reload, inspect browser console/network, capture reproduction steps and route to the support/incident process.
