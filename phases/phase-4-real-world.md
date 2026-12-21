# Phase 4: Real-World Code (Weeks 13–18, Days 25–36)

**Goal:** Build an app that loads data from an API and handles loading, empty and error states correctly.

**Language:** English 80%. Thai only for hard ideas (ไทยเฉพาะเรื่องยาก).

**Run:** `node YYYY-MM-DD/file.js` · DOM days: open `index.html` in the browser, or use the VS Code extension **Live Server**.

**Practice API (free, no key):** `https://jsonplaceholder.typicode.com` — `/users`, `/posts`, `/posts/1/comments`

---

## Day 25 (Week 13 Mon): The event loop

**Concept.** JavaScript runs one thing at a time. Slow work (timers, network) waits in a queue. Order: normal code first, then **microtasks** (Promise `.then`), then **tasks** (`setTimeout`).
> ไทย: โค้ดปกติทำก่อน → Promise → setTimeout

```js
console.log("A");
setTimeout(() => console.log("B"), 0);
Promise.resolve().then(() => console.log("C"));
console.log("D");
// A D C B
```

**Tasks** — file `event-loop.js`
1. Predict the output of 3 snippets you write yourself (mix `setTimeout`, `Promise`, `console.log`). Write your guess in a comment, then run.
2. Write `sleep(ms)` that returns a Promise and resolves after ms.

**Check:** all 3 guesses correct. If not, write why in a comment.

---

## Day 26 (Week 13 Wed): Promises

**Concept.** A Promise is a value that arrives later. It is `pending`, then `fulfilled` or `rejected`.

```js
const p = new Promise((resolve, reject) => { ... });
p.then(value => ...).catch(err => ...).finally(() => ...);
Promise.all([p1, p2]);        // all must succeed
Promise.allSettled([p1, p2]); // wait for all, success or fail
Promise.race([p1, p2]);       // first to finish
```

**Tasks** — file `promises.js`
1. `randomDelay(name)` — resolve with name after 100–1000 ms. 20% of the time, reject.
2. Run 3 with `Promise.all`. Then with `Promise.allSettled`. Write what is different.
3. `timeout(promise, ms)` — reject with `"timeout"` if the promise is too slow. Hint: `Promise.race`.

---

## Day 27 (Week 14 Mon): `async` / `await`

**Concept.** `await` pauses the function until the Promise finishes. It reads like normal code. Use `try/catch` for errors.

```js
async function load() {
  try {
    const user = await getUser(1);
    return user.name;
  } catch (err) {
    console.error("load failed:", err);
    return null;
  }
}
```

**Tasks** — file `async-await.js`
1. Rewrite Day 26 tasks with `async`/`await`.
2. **Sequential vs parallel:** load 3 items one by one, then with `Promise.all`. Measure time with `console.time`. Write the difference.

**Check:** parallel must be about 3× faster. This is the frontend version of the N+1 problem.

---

## Day 28 (Week 14 Wed): `fetch`

**Commands**
```js
const res = await fetch("https://jsonplaceholder.typicode.com/users");
if (!res.ok) throw new Error(`HTTP ${res.status}`);
const users = await res.json();
```
- `fetch` only rejects on network errors. A 404 or 500 does **not** reject. Always check `res.ok`.
> ไทย: 404 ไม่ทำให้ fetch error ต้องเช็ก `res.ok` เอง

**Tasks** — file `fetch.js`
1. `getUsers()` — return users. Throw on bad status.
2. `getPostsByUser(id)` — use `/posts?userId=<id>`.
3. Call a URL that returns 404 (`/users/9999` returns `{}`, try `/nothing`). Handle it.

---

## Day 29 (Week 15 Mon): Error handling the professional way

**Concept.**
- Never swallow errors: `catch (e) {}` hides bugs.
- Catch only where you can do something useful (show a message, retry, use a default).
- Throw `Error` objects, not strings. Add context to the message.

**Tasks** — file `errors.js`
1. `retry(fn, times)` — try fn up to `times`, wait 500 ms between tries, throw the last error.
2. `safeJsonParse(text)` — return `{ ok: true, value }` or `{ ok: false, error }`.
3. Find the 3 error-handling bugs in this code and fix them:
```js
async function save(data) {
  try {
    const res = await fetch("/api", { method: "POST", body: data });
    return res.json();
  } catch (e) {}
}
```
Hint: body format, `res.ok`, empty catch.

---

## Day 30 (Week 15 Wed): Modules

**Concept.** Split code into files. `export` from one file, `import` in another. Use `.mjs` or add `"type": "module"` to `package.json`.

```js
// api.js
export async function getUsers() { ... }
// main.js
import { getUsers } from "./api.js";
```

**Tasks** — folder `YYYY-MM-DD/modules/`
1. `api.js` — all fetch functions from Day 28.
2. `format.js` — `formatDate`, `formatPrice` (use `Intl.NumberFormat("th-TH", { style: "currency", currency: "THB" })`).
3. `main.js` — import both and print a user report.

---

## Day 31 (Week 16 Mon): DOM basics

**Commands**
```js
const el = document.querySelector("#list");
const li = document.createElement("li");
li.textContent = "Hello";     // safe
el.append(li);
button.addEventListener("click", () => { ... });
```
- Use `textContent`, not `innerHTML`, for user data. `innerHTML` can run attacker code (XSS).
> ไทย: ข้อมูลจากผู้ใช้ใส่ด้วย textContent เสมอ

**Tasks** — folder `YYYY-MM-DD/dom/` with `index.html` and `app.js`
1. Page with an input, a button and a list. Add the input text to the list on click.
2. Do not add empty text. Clear the input after adding.
3. Click an item to delete it.

---

## Day 32 (Week 16 Wed): Fetch + DOM: loading, empty, error

**Concept.** Every data screen has 4 states: **loading**, **error**, **empty**, **success**. UX/UI designers draw all 4. Developers must build all 4.

**Tasks** — folder `YYYY-MM-DD/user-list/`
1. Show "Loading..." while fetching `/users`.
2. Show the list of names and emails.
3. Show an error message and a **Retry** button if it fails (test by changing the URL).
4. Show "No users" if the array is empty (test with `[]`).

---

## Day 33 (Week 17 Mon): Events, forms, and debounce

**Concept.** A search box that fetches on every key press sends too many requests. **Debounce** waits until the user stops typing.

**Tasks** — continue `user-list/`
1. Add a search input that filters users by name.
2. Write `debounce(fn, ms)` yourself. Use it on the input (300 ms).
3. Count how many times the filter runs with and without debounce. Write the numbers.

---

## Day 34 (Week 17 Wed): Mini project 1 — Post viewer (part 1)

**Spec**
- List of posts from `/posts`. Click a post to show its comments from `/posts/<id>/comments`.
- 4 states for both lists.
- Code split into `api.js`, `render.js`, `main.js`.

---

## Day 35 (Week 18 Mon): Mini project 1 — Post viewer (part 2) and the race condition

**Concept.** Click post 1, then quickly click post 2. If post 1's comments arrive **after** post 2's, the screen shows the wrong comments. This is a **race condition**.
> ไทย: คำตอบของ request เก่ามาทีหลัง แล้วทับของใหม่

**Tasks**
1. Reproduce the bug: add a random delay before showing comments.
2. Fix it with `AbortController`: cancel the old request when a new one starts.
```js
let controller;
controller?.abort();
controller = new AbortController();
fetch(url, { signal: controller.signal });
```
3. Ignore the `AbortError` in your catch. Show other errors.

---

## Day 36 (Week 18 Wed): Phase 4 test

**Rules:** 60 minutes. No notes. Folder `phase-4-test/`.

Build a "Todo by user" page with `/users` and `/todos?userId=<id>`:
1. Select box of users. Change user → load their todos.
2. All 4 states. Retry button on error.
3. No race condition when the user changes the select quickly.
4. A checkbox "Hide completed" that filters without a new request.
5. No `innerHTML` with API data. No empty `catch`.

**Pass:** all 5 rules work. Commit, then write `/? ส่งแบบทดสอบระยะ 4 แล้ว` in Discord.
