# Phase 3: TypeScript (Weeks 9–12, Days 17–24)

**Goal:** Convert 50 lines of JS to TS with no `any`. Read type errors and fix them yourself.

**Language:** 50/50. Each concept is in short English, then a Thai summary (สรุป).

**Setup:** run step 4 in [SETUP.md](../SETUP.md) once.

**Run:** `npx tsx YYYY-MM-DD/file-name.ts` · **Type check:** `npx tsc --noEmit`

**Rule:** never use `any`. If you don't know the type, use `unknown` and narrow it.

---

## Day 17 (Week 9 Mon): Basic types

**Concept.** TypeScript adds types to JavaScript. The type goes **after** the name, with `:`. TS checks your code before it runs.
> สรุป: TS = JS + type · เขียน type หลังชื่อ · error จะขึ้นตอนเขียน ไม่ใช่ตอนรัน

```ts
const name: string = "Dew";
let count: number = 0;
const ok: boolean = true;
const nums: number[] = [1, 2, 3];
function add(a: number, b: number): number { return a + b; }
const double = (n: number): number => n * 2;
```

**Tasks** — file `basic-types.ts`
1. Copy 5 functions from Phase 1 and add types to all parameters and return values.
2. Call one function with a wrong type (for example `add("1", 2)`). Read the error. Write in a comment what it says.
3. Remove one type and hover the variable in VS Code. Write what type TS **inferred**.

**Check:** `npx tsc --noEmit` shows 0 errors (after you remove the wrong call).

**New words:** infer = เดาเอง · annotation = การเขียน type กำกับ · compile = แปลงโค้ด

---

## Day 18 (Week 9 Wed): `type` and `interface` for objects

**Concept.** Describe the shape of an object once, then reuse it. Use `?` for optional fields and `readonly` for fields that must not change.
> สรุป: ประกาศรูปร่างของ object ครั้งเดียวแล้วใช้ซ้ำ · `?` = มีหรือไม่มีก็ได้

```ts
type Product = {
  readonly id: number;
  name: string;
  price: number;
  stock?: number;
};
interface User { name: string; age: number; }
const p: Product = { id: 1, name: "Mouse", price: 350 };
```

**Tasks** — file `objects.ts`
1. Write the `Product` type and convert all Phase 1 Day 5–7 functions to TS.
2. Make `withVat` return a new type `ProductWithVat` (hint: `Product & { priceWithVat: number }`).
3. Try `p.id = 2`. Read the error.

**Check:** no `any`, 0 errors.

**New words:** shape = รูปร่าง · optional = ไม่บังคับ · intersection (`&`) = รวม type

---

## Day 19 (Week 10 Mon): Union types and literal types

**Concept.** A union type (`|`) means "one of these". A literal type allows only exact values. This replaces magic strings like `"PAID"`.
> สรุป: `|` = อย่างใดอย่างหนึ่ง · ใช้ literal แทน string ที่พิมพ์ผิดได้

```ts
type Status = "pending" | "paid" | "cancelled";
type Id = number | string;
function label(s: Status): string { ... }
label("paid");    // ok
label("PAID");    // error
```

**Tasks** — file `unions.ts`
1. `type Order = { id: number; status: Status; total: number }`.
2. `paidTotal(orders: Order[]): number` — sum of paid orders.
3. `statusLabel(s: Status): string` — Thai label for each status, with `switch`.
4. Add a new status `"refunded"`. See which function TS tells you to fix.

**Check:** write a comment: how does this prevent the `"PAID"` bug from the Java test?

**New words:** union = รวมหลายแบบ · literal = ค่าตายตัว · exhaustive = ครบทุกกรณี

---

## Day 20 (Week 10 Wed): Narrowing

**Concept.** When a value can be many types, check it first. After the check, TS knows the exact type inside the `if`. This is called narrowing.
> สรุป: ตรวจชนิดก่อนใช้ แล้ว TS จะรู้ type ในบล็อกนั้นเอง

```ts
function len(x: string | string[]): number {
  if (typeof x === "string") return x.length;
  return x.length;
}
if (user !== null) { ... }
if ("children" in item) { ... }
if (Array.isArray(x)) { ... }
```

**Tasks** — file `narrowing.ts`
1. `formatId(id: number | string): string` — numbers get the prefix `"#"`.
2. `getName(user: User | null): string` — null returns `"Guest"`. Use `?.` and `??` too.
3. `parseAge(input: unknown): number | null` — return a number only if input is a number from 0 to 120.
4. Convert Phase 2 Day 15 `countMenuItems` to TS with a recursive type `MenuItem`.

**Check:** 0 errors. No `as` casts.

**New words:** narrow = ทำให้แคบลง · guard = ตัวตรวจ · optional chaining (`?.`) = เข้าถึงแบบปลอดภัย

---

## Day 21 (Week 11 Mon): Function types and callbacks

**Concept.** Functions are values, so they have types too. Type a callback by its input and output.
> สรุป: function ก็มี type · ระบุว่ารับอะไร คืนอะไร

```ts
type Predicate = (n: number) => boolean;
function myFilter(nums: number[], test: Predicate): number[] { ... }
const isEven: Predicate = n => n % 2 === 0;
```

**Tasks** — file `function-types.ts`
1. Write `myMap(nums: number[], fn: (n: number) => number): number[]` without `.map`.
2. Write `myFilter` without `.filter`.
3. Write `myReduce(nums, fn, initial)` with full types.

**Check:** use your functions to redo Phase 1 Day 7 task 1. Same result.

**New words:** callback type = type ของ function ที่ส่งเข้าไป · higher-order function = function ที่รับหรือคืน function

---

## Day 22 (Week 11 Wed): Generics 1

**Concept.** A generic is a type parameter, written `<T>`. It lets one function work with many types and still keep the exact type.
> สรุป: `<T>` = ช่องว่างของ type ที่จะเติมตอนเรียกใช้

```ts
function first<T>(arr: T[]): T | undefined { return arr[0]; }
first([1, 2]);        // number | undefined
first(["a", "b"]);    // string | undefined
```

**Tasks** — file `generics-1.ts`
1. Make `myMap` and `myFilter` from Day 21 generic: `myMap<T, U>(arr: T[], fn: (x: T) => U): U[]`.
2. `last<T>(arr: T[]): T | undefined`.
3. `groupBy<T>(items: T[], getKey: (item: T) => string): Record<string, T[]>`.

**Check:** hover the result of `groupBy(products, p => p.category)` in VS Code. It must show `Record<string, Product[]>`.

**New words:** generic = ใช้ได้ทั่วไป · type parameter = ตัวแปรของ type · `Record<K, V>` = object ที่มี key K และ value V

---

## Day 23 (Week 12 Mon): Utility types

**Concept.** TS has built-in types that change other types. Use them instead of writing new types by hand.
> สรุป: type สำเร็จรูปสำหรับแปลง type อื่น

| Utility | Meaning |
| --- | --- |
| `Partial<T>` | every field optional |
| `Pick<T, "a" \| "b">` | only these fields |
| `Omit<T, "id">` | all fields except these |
| `Readonly<T>` | no field can change |
| `ReturnType<typeof fn>` | type of what fn returns |

**Tasks** — file `utility-types.ts`
1. `updateProduct(p: Product, changes: Partial<Product>): Product` — return a new object.
2. `type NewProduct = Omit<Product, "id">` — write `createProduct(input: NewProduct, id: number): Product`.
3. `type ProductCard = Pick<Product, "name" | "price">` — write `toCard(p): ProductCard`.

**Check:** `updateProduct(p, { price: "100" })` must show an error.

---

## Day 24 (Week 12 Wed): Phase 3 test

**Rules:** 60 minutes. No notes. File `phase-3-test.ts`. Copy this JS and convert it to TS:

```js
function summarize(orders) {
  const result = {};
  for (const o of orders) {
    if (!o || o.status === "cancelled") continue;
    const key = o.customer?.name ?? "unknown";
    result[key] = (result[key] ?? 0) + o.items.reduce((t, i) => t + i.price * i.qty, 0);
  }
  return result;
}
function topCustomer(summary) {
  let best = null;
  for (const [name, total] of Object.entries(summary)) {
    if (best === null || total > best.total) best = { name, total };
  }
  return best;
}
```

1. Write the types `Item`, `Customer`, `Order`, `Status`.
2. Add types to both functions. No `any`, no `as`.
3. Write 3 test calls in comments with the expected result.

**Pass:** `npx tsc --noEmit` shows 0 errors, and the types cover `null` orders and missing customers.

Commit, then write `/? ส่งแบบทดสอบระยะ 3 แล้ว` in Discord.
