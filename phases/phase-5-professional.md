# Phase 5: Professional Level (Weeks 19–26, Days 37–52)

**Goal:** Review 60 lines of code and find 4 real problems in 15 minutes. Write React + TypeScript code with tests that a senior developer would approve.

**Language:** English only.

**Setup:** run step 5 in [SETUP.md](../SETUP.md). For React days, create one app and keep using it:

```bash
npm create vite@latest react-practice -- --template react-ts
cd react-practice
npm install
npm run dev        # open the URL it prints
```

---

## Part A: Clean code and testing (Days 37–42)

### Day 37 (Week 19 Mon): Naming and small functions
- Rules: names say *what*, not *how* (`activeUsers`, not `arr2`). One function = one job. Max ~20 lines. Booleans start with `is`, `has`, `can`.
- **Task:** take your Phase 4 test code. Rename and split it until every function fits on one screen. Commit "before" and "after" as two commits.

### Day 38 (Week 19 Wed): Pure functions and immutability
- A pure function: same input → same output, no side effects. Easy to test.
- **Task:** find 3 functions in your old code that change their input or read global state. Rewrite them as pure functions. Explain each change in a comment.

### Day 39 (Week 20 Mon): First tests with Vitest
```ts
import { describe, it, expect } from "vitest";
import { sum } from "./sum";
describe("sum", () => {
  it("adds numbers", () => expect(sum([1, 2])).toBe(3));
  it("returns 0 for empty", () => expect(sum([])).toBe(0));
});
```
- **Task:** write tests for 5 Phase 1–2 functions. Each needs a normal case, an edge case (empty, null), and a wrong-input case.
- **Run:** `npm test`

### Day 40 (Week 20 Wed): Test first (TDD)
- Write a failing test → write the minimum code to pass → clean up. Repeat.
- **Task:** build `formatDuration(seconds)` → `"1h 2m 5s"` with TDD. Commit after each green test.

### Day 41 (Week 21 Mon): Testing async code
- Use `async` tests and `vi.fn()` to fake `fetch`.
```ts
globalThis.fetch = vi.fn().mockResolvedValue({ ok: true, json: async () => [] });
```
- **Task:** test `getUsers()` from Phase 4: success, HTTP 500, network error.

### Day 42 (Week 21 Wed): Code review 1
- Checklist: correctness · edge cases · error handling · naming · duplication · performance (loops inside loops, repeated requests) · security (`innerHTML`, secrets in code).
- **Task:** review this code. Write each problem as a review comment: line, problem, why it matters, suggestion.
```ts
export async function loadDashboard(ids: any[]) {
  let result = [];
  for (let i = 0; i <= ids.length; i++) {
    const res = await fetch("/api/user/" + ids[i]);
    const u = await res.json();
    if (u.role == "admin") result.push(u);
  }
  document.getElementById("out")!.innerHTML = result.map(u => `<b>${u.name}</b>`).join("");
  return result;
}
```
- Target: find at least 6 problems.

---

## Part B: React + TypeScript (Days 43–48)

### Day 43 (Week 22 Mon): Components and props
```tsx
type CardProps = { title: string; price: number; onBuy: () => void };
function ProductCard({ title, price, onBuy }: CardProps) { ... }
```
- **Task:** build `ProductCard` and `ProductList` from the Phase 1 products data. Props must be typed.

### Day 44 (Week 22 Wed): State and events
- `useState`, controlled inputs, lifting state up.
- **Task:** a cart: add, remove, change quantity, show total. Never mutate state (use `map`, `filter`, spread).

### Day 45 (Week 23 Mon): Effects and data fetching
- `useEffect` with a dependency array. Clean up with `AbortController` on unmount.
- **Task:** rebuild the Phase 4 user list in React with all 4 states.

### Day 46 (Week 23 Wed): Custom hooks
- **Task:** extract `useFetch<T>(url)` that returns `{ data, error, loading, retry }`. Use it in 2 components. Write a test for it with `@testing-library/react` (`npm i -D @testing-library/react jsdom`).

### Day 47 (Week 24 Mon): Race conditions and stale state in React
- Bugs to know: an old request overwrites a new one; a `setTimeout` reads an old state value (stale closure); missing dependencies in `useEffect`.
- **Task:** build a search box with debounce + abort. Prove there is no race: add random delays and type fast.

### Day 48 (Week 24 Wed): Performance
- Rules: measure first (React DevTools Profiler). Don't fetch in a loop (waterfall / N+1). Fetch in parallel or ask for a batch endpoint. Use `useMemo` only for expensive work.
- **Task:** a page that shows posts with author names. Version 1: fetch the author for each post (N+1). Version 2: fetch users once and join with a `Map`. Count requests for both in the Network tab.

---

## Part C: Final project and professional review (Days 49–52)

### Day 49 (Week 25 Mon): Final project — plan
- Build a small product for your 1,000 THB/day goal (for example a booking page, a price calculator, a portfolio with contact form).
- **Task:** write `PROJECT.md`: problem, users, 3 main screens, data types (TS), API or data source, and the 4 states of each screen.

### Day 50 (Week 25 Wed): Final project — build core
- Typed data layer (`api.ts`), one custom hook, main screen with all states. Tests for the data layer.

### Day 51 (Week 26 Mon): Final project — finish and self-review
- Finish screens. Run the Day 42 checklist on your own code. Fix everything you find. Open a pull request on your own repo and write the review comments yourself.

### Day 52 (Week 26 Wed): Final test — professional code review

**Rules:** 15 minutes. No notes. Review the code below and find at least 4 problems. Then 30 minutes: rewrite it correctly with tests.

```ts
let cache: any = {};
let requests = 0;

export async function getOrderSummary(userIds: string[]) {
  const out: any[] = [];
  for (const id of userIds) {
    requests++;
    try {
      const orders = await (await fetch(`/api/orders?user=${id}`)).json();
      const paid = orders.filter((o: any) => o.status == "PAID");
      for (const o of paid) {
        const customer = await (await fetch(`/api/customers/${o.customerId}`)).json();
        out.push({ name: customer.name.toUpperCase(), total: o.total });
      }
      cache[id] = out;
    } catch (e) {}
  }
  return out;
}

export function SummaryView({ ids }: { ids: string[] }) {
  const [rows, setRows] = useState<any[]>([]);
  useEffect(() => {
    getOrderSummary(ids).then(setRows);
  }, []);
  return <div dangerouslySetInnerHTML={{ __html: rows.map(r => `<p>${r.name}: ${r.total}</p>`).join("") }} />;
}
```

**Pass:** at least 4 real problems found in 15 minutes, and the rewrite passes your own tests with no `any`.

This is the same level as the Java `OrderService` question from the first level test. When you pass, you have reached the goal.

Commit, then write `/? ส่งแบบทดสอบสุดท้ายแล้ว` in Discord.
