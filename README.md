# Daniel Tasks

A small Angular 18 app for managing operational team tasks. Built as a home assignment, scoped to roughly a day or two of work — the goal is to demonstrate solid engineering judgment, clean code, and realistic decision-making, not to ship a polished product.

---

## Tech stack

| | |
| --- | --- |
| **Framework** | Angular 18 (standalone components, control flow `@if` / `@for`, `inject()` API) |
| **Language** | TypeScript with `strict: true` |
| **Forms** | Reactive Forms (`nonNullable` form group, custom validator) |
| **State** | RxJS `BehaviorSubject` inside the service + Angular signals in components |
| **Persistence** | `localStorage`, behind a `TaskApi` interface so a real backend can be dropped in later |
| **Routing** | `provideRouter`, lazy-loaded `loadComponent` per feature |
| **Testing** | Karma + Jasmine, `ChromeHeadless` |

---

## Running it

```bash
npm install
npm start          # dev server on http://localhost:4200
npm test           # Karma + Jasmine, headed
npm run build      # production build → dist/
```

Headless test run (CI-friendly):

```bash
npx ng test --watch=false --browsers=ChromeHeadless
```

Seed data is written to `localStorage` on first load. Clear the `daniel-tasks/v1` key (DevTools → Application → Local Storage) to reset.

---

## What's built

- **List view** at `/tasks` — search across title / description / assignee, status filter, sort by recently updated, oldest, title, or priority. Inline status changer per row.
- **Detail view** at `/tasks/:id` — full task info, edit/delete actions, simulated async load and delete.
- **Create / edit form** at `/tasks/new` and `/tasks/:id/edit` — Reactive Forms with required title, length constraints, and a "no past due dates" validator.
- **States**: loading skeleton, empty state with CTA, simulated error banners.
- **Persistence**: `localStorage`, behind an interface that mirrors a typical REST surface so `HttpTaskApi` would slot in cleanly.
- **Routing**: every feature route is lazy via `loadComponent`, so the initial bundle stays small.
- **Tests**: 11 across the service, list, and form. Cover CRUD, hydration, filtering, sorting, and form validation.

---

## Folder structure

```
src/app/
├── app.config.ts                      # provideRouter, change-detection providers
├── app.routes.ts                      # lazy routes for tasks/new/:id/:id/edit
├── core/
│   ├── models/task.model.ts           # types, label maps, derived helpers
│   └── services/
│       ├── task-api.ts                # TaskApi interface (the swap-point)
│       ├── task.service.ts            # Local-storage impl that satisfies TaskApi
│       └── task.service.spec.ts
├── features/tasks/                    # feature folder — never imported across features
│   ├── task-list/
│   ├── task-detail/
│   └── task-form/                     # shared between create + edit
└── shared/
    └── status-badge/                  # presentational, reused across list and detail
```

The split is feature-based, not type-based. `core/` holds singletons, `features/` is a thin tree of feature folders, and `shared/` is for small reusable presentational pieces.

---

## Architecture decisions

### 1. `TaskApi` interface as the swap-point

`core/services/task-api.ts` defines the contract. `TaskService` implements it with `localStorage` + a `BehaviorSubject` + a small artificial latency. To swap for a real backend later, write an `HttpTaskApi` that satisfies the same interface and replace the binding. Components don't change.

I kept the interface minimal — it mirrors a normal REST surface (`list`, `getById`, `create`, `update`, `remove`, plus a `setStatus` shorthand). No repository, no facade, no mediator. Those are the patterns that age badly when you have one implementation.

### 2. Standalone components + lazy `loadComponent`

No `NgModule`s. Every feature route is `loadComponent: () => import(...)`, so the initial JS payload is the shell + the list. The form and detail views are split into their own chunks.

### 3. Signals for component state, RxJS for the data layer

The list component is the only one with both — it `combineLatest`s the live store + form-control streams and writes the result into a signal so the template stays simple. Form, detail, and badge components are signal-only. The data layer stays RxJS because the service contract is `Observable`-shaped and async by nature.

### 4. `OnPush` change detection everywhere

Every feature component uses `ChangeDetectionStrategy.OnPush`. Safe because the components depend only on:

- signals (which mark for check on `set`),
- form-control events (host events trigger CD),
- `@Input` references on the dumb badge component.

### 5. No state-management library

A `BehaviorSubject` inside the service plus per-component view state is plenty for this surface. NgRx would be ceremony for the sake of ceremony, and it'd be the first thing a senior reviewer would call out as over-engineering.

### 6. Simulated 250 ms latency on every service call

Without it, the loading state never renders, and you wouldn't see the kind of races a real backend would surface. Short enough to stay snappy in dev; long enough to be visible.

### 7. Single shared form for create + edit

The route shape (`/tasks/new` vs `/tasks/:id/edit`) decides which mode the component is in. The form group, validators, and template are identical — only the submit handler branches between `create()` and `update()`. Saves a whole component, no duplicated validation.

---

## Tests

11 specs across three files, all run on `ChromeHeadless`.

| File | Covers |
| --- | --- |
| `task.service.spec.ts` | seeding, hydration from existing `localStorage`, create / setStatus / remove flows, error on unknown id |
| `task-list.component.spec.ts` | status filter, search query, sort key all change the rendered list correctly |
| `task-form.component.spec.ts` | title required + min length, no past due dates, invalid form does not call the service |

```bash
npx ng test --watch=false --browsers=ChromeHeadless
# TOTAL: 11 SUCCESS
```

---

## Trade-offs (a.k.a. things I'd do with more time)

- **No optimistic UI.** Status changes from the list wait for the simulated round-trip. With a real API I'd flip the local state immediately and roll back on error.
- **Delete uses `window.confirm()`.** Quick and good enough; a proper modal is the obvious next step.
- **No global error / toast component.** Each view renders its own error banner — fine at this scale, would centralize once a third or fourth surface needs the same UI.
- **Validation messages are inline strings.** No directive abstraction — would extract one if there were more forms.
- **Styling is hand-rolled CSS variables.** No Tailwind / Material — the app is small enough that a UI library would cost more than it saves. Looks decent, isn't a design system.
- **Accessibility** is "reasonable but not audited". Labels are wired up, focus rings are visible, but I haven't gone through with a screen reader.
- **No e2e tests.** The unit tests cover the parts that would actually break; Cypress / Playwright would be the next layer.
- **No HTTP layer yet.** That was deliberate — see decision (1). Replacement lives entirely behind `TaskApi`.

---

## What I would add for production

- `HttpTaskApi` + an HTTP interceptor for auth headers and error normalization.
- Optimistic updates with rollback on failure.
- Pagination + virtual scroll on the list once it grows past a few hundred rows.
- A toast / notification service for success + error feedback.
- Route guards for unsaved-form-leave and (with auth) protected routes.
- A small e2e suite covering the create → edit → delete flow.
- CI: lint + build + headless test on PRs.
- Telemetry hooks so async failures actually get logged somewhere.
