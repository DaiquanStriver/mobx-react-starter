# mobx-react-starter

A tiny, well-commented **MobX + React + TypeScript** starter that teaches the core of MobX by
building one small app: a truck weigh-station **bypass dashboard**. Every MobX concept appears
exactly once, with a comment explaining *why* it's there.

If you're coming from `useState`/Redux and want the MobX mental model to click, read the code
in `src/`, then walk the "Learn by breaking it" section below.

---

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. You'll see two trucks; toggle their bypass status, and hit
**Refresh** to simulate an async load.

Stack: React 19, TypeScript, Vite, `mobx`, `mobx-react-lite`.

---

## The mental model (30 seconds)

MobX is three ideas:

1. **Observable state** — data MobX watches (`BypassStore.trucks`, `loading`).
2. **Actions** — where you mutate that state (the store's methods).
3. **Reactions** — things that auto-re-run when the observables they used change. In React,
   a reaction is a component wrapped in **`observer()`**.

The superpower is **automatic dependency tracking**: MobX records which observables a
component (or computed) actually *reads*, and re-runs it only when *those* change. No
dependency arrays, no selectors.

---

## What each piece shows (`src/BypassStore.ts`, `src/App.tsx`)

| Concept | Where | Why it matters |
|---|---|---|
| `makeAutoObservable(this)` | store constructor | Auto-marks fields→observable, methods→action, getters→computed |
| **Direct mutation** | `toggleBypass` | `truck.bypassed = !truck.bypassed` — no immutable copy needed; MobX tracks it via a proxy |
| **`observer()`** | `App`, `Summary` | Subscribes the component to the observables it reads; without it the UI won't update |
| **`computed` getter** | `bypassedCount`, `totalMiles` | Cached derived state — recomputes only when a dependency changes (unlike `useMemo`, no deps array) |
| **`runInAction`** | `refreshTrucks` | Code after `await` is outside the action, so post-await mutations get re-wrapped |
| **Fine-grained re-render** | `Summary` split out | A component re-renders only when the observables *it* read change |

---

## Learn by breaking it (the fastest way to understand MobX)

Each experiment makes one concept undeniable. Do them one at a time and watch the browser
console.

1. **Remove `observer` from `App`.** Toggle a truck. The store still changes (log it in
   `toggleBypass`) but the **UI freezes** — proof that observable state changing isn't enough;
   something has to *observe* it.

2. **Log inside the `bypassedCount` getter**, then trigger an unrelated re-render (add a dummy
   `useState` counter button). The log **doesn't fire** on unrelated renders — that's the
   computed cache.

3. **Drop `runInAction`** in `refreshTrucks` (assign `this.trucks`/`this.loading` directly
   after the `await`). You'll get a MobX **strict-mode warning** — mutations must live in an
   action.

---

## MobX vs the alternatives

| Concern | React `useState` | Redux | MobX |
|---|---|---|---|
| Update style | Immutable `setState` | Immutable reducers | **Direct mutation in an action** |
| Derived state | `useMemo` + deps array | reselect selectors | **`computed` getter (cached)** |
| Re-render trigger | State identity change | Store subscription + selector | **Auto-tracked reads** |
| Dependency arrays | You write them | You write selectors | **Automatic** |

**When *not* to reach for MobX:** its implicit reactivity can hide *why* something re-rendered.
A large team that wants explicit, greppable data flow and time-travel debugging may prefer
Redux Toolkit. MobX shines when you want minimal boilerplate and fine-grained reactivity.

---

## License

MIT
