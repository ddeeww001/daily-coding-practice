# Phase 2: Think in Code (Weeks 5–8, Days 9–16)

**Goal:** แก้โจทย์ระดับ Easy 3 ข้อภายใน 45 นาที โดยเลือกรูปแบบ (pattern) ที่เหมาะได้เอง

**Language:** ไทย 70% · หัวข้อ คำสั่งโจทย์ และ code comment เป็นภาษาอังกฤษ

**Run:** `node YYYY-MM-DD/file-name.js`

**Before every task:** answer 3 questions in a comment
1. What must I remember while looping? (ต้องจำอะไรไว้ระหว่างทาง)
2. How many loops do I need? (ต้องวนกี่รอบ)
3. What do I decide in each loop? (แต่ละรอบต้องตัดสินใจอะไร)

---

## Day 9 (Week 5 Mon): Pattern 1 and 2 — best-so-far and accumulator

**Concept**
- Best-so-far: เก็บค่าที่ดีที่สุดไว้ 1 ตัว แล้วเทียบกับทุกตัว
- Accumulator: เริ่มจาก 0 หรือ `""` หรือ `[]` แล้วสะสมทีละรอบ

**Tasks** — file `patterns-1.js`
1. `longestWord(words)` — return the longest string. Empty array returns `""`.
2. `minAndMax(nums)` — return `{ min, max }` in **one** loop.
3. `runningTotal(nums)` — `[1, 2, 3]` returns `[1, 3, 6]`.
4. `secondLargest(nums)` — no `sort`. Hint: keep 2 variables.

**Check:** `secondLargest([5, 1, 5, 3])` returns 3 (not 5).

**New words:** pattern = รูปแบบ · edge case (เอดจ์เคส) = กรณีขอบ เช่น ข้อมูลว่าง · track = ติดตามค่า

---

## Day 10 (Week 5 Wed): Pattern 3 — grouping with `Map` and objects

**Concept**
- นับความถี่ และจัดกลุ่มตามหมวด ใช้ object หรือ `Map`
- `Map` ใช้ key เป็นอะไรก็ได้ และรักษาลำดับที่ใส่

**Commands**
```js
const counts = {};
counts[key] = (counts[key] ?? 0) + 1;

const m = new Map();
m.set(key, (m.get(key) ?? 0) + 1);
m.get(key); m.has(key); m.size;
for (const [k, v] of m) { ... }
```
- `??` = ถ้าซ้ายเป็น `null` หรือ `undefined` ให้ใช้ค่าขวา

**Tasks** — file `grouping.js`
1. `charCount(str)` — `"banana"` returns `{ b: 1, a: 3, n: 2 }`.
2. `groupByCategory(items)` — `[{ name, category }]` returns `{ category: [names] }`.
3. `mostFrequent(nums)` — return the number that appears most.
4. Write task 1 again with `Map`.

**Check:** `mostFrequent([1, 3, 3, 2, 1, 3])` returns 3.

**New words:** frequency (ฟรีเควนซี) = ความถี่ · group = จัดกลุ่ม · nullish (นัลลิช) = null หรือ undefined

---

## Day 11 (Week 6 Mon): `Set` and removing duplicates

**Concept**
- `Set` เก็บค่าไม่ซ้ำ ตรวจว่ามีไหมได้เร็ว (`has`) เร็วกว่า `array.includes` มากเมื่อข้อมูลเยอะ

**Commands**
```js
const s = new Set([1, 2, 2, 3]);  // {1, 2, 3}
s.add(4); s.has(2); s.size;
[...s];                            // back to array
```

**Tasks** — file `sets.js`
1. `unique(nums)` — remove duplicates, keep order.
2. `hasDuplicate(nums)` — return `true` or `false`. Stop as soon as you find one.
3. `intersection(a, b)` — values in both arrays.
4. `firstRepeatedChar(str)` — `"abcbd"` returns `"b"`. No repeat returns `null`.

**Check:** write a comment: why is `Set.has` better than `array.includes` inside a loop?

**New words:** duplicate (ดูพลิเคต) = ซ้ำ · intersection = ส่วนที่ซ้อนกัน · lookup = การค้นหา

---

## Day 12 (Week 6 Wed): Pattern 4 — two pointers

**Concept**
- ตัวชี้ 2 ตัว `left = 0` และ `right = length - 1` แล้วเลื่อนเข้าหากัน
- ใช้กับ palindrome กลับ array และหาคู่ใน array ที่เรียงแล้ว

**Commands**
```js
let left = 0, right = arr.length - 1;
while (left < right) { ...; left++; right--; }
```

**Tasks** — file `two-pointers.js`
1. `isPalindrome(str)` — `"racecar"` returns `true`. Ignore case.
2. `reverseArray(arr)` — reverse **in place** (no `.reverse()`).
3. `pairSum(sortedNums, target)` — return `[i, j]` where the two values add up to target, or `null`.

**Check:** `pairSum([1, 2, 4, 7, 11], 9)` returns `[1, 3]`.

**New words:** pointer (พอยน์เตอร์) = ตัวชี้ · in place = แก้ในที่เดิม · sorted = เรียงแล้ว

---

## Day 13 (Week 7 Mon): String methods

**Commands**
```js
s.length; s[0]; s.at(-1);
s.slice(1, 4); s.split(","); arr.join("-");
s.toUpperCase(); s.trim(); s.includes("x");
s.startsWith("a"); s.replaceAll("a", "b");
```
- Read a method signature on MDN: what goes in, what comes out.

**Tasks** — file `strings.js`
1. `toSlug(title)` — `"  Hello World JS "` returns `"hello-world-js"`.
2. `countVowels(str)` — count a, e, i, o, u.
3. `maskEmail(email)` — `"dewthai@mail.com"` returns `"d*****i@mail.com"`.
4. `titleCase(str)` — every word starts with a capital letter.

**Check:** test task 3 with an email that has a 1-letter name.

**New words:** signature (ซิกเนเจอร์) = หัวของ method · trim = ตัดช่องว่าง · slug = ข้อความสำหรับ URL

---

## Day 14 (Week 7 Wed): Recursion 1

**Concept** — ทุก recursion มี 2 ส่วนเท่านั้น
1. Base case — กรณีเล็กสุดที่ตอบได้ทันที
2. Recursive call — เรียกตัวเองกับปัญหาที่เล็กลง 1 ขั้น แล้วเอาผลมาใช้

อย่าคิดทุกชั้นในหัว ให้เชื่อว่าการเรียกตัวเองให้คำตอบถูก แล้วคิดแค่ชั้นเดียว

```js
function sum(n) {
  if (n === 1) return 1;     // base case
  return n + sum(n - 1);     // recursive call
}
```

**Tasks** — file `recursion-1.js` (no loops allowed)
1. `factorial(n)` — `factorial(4)` returns 24.
2. `countDown(n)` — print n to 1.
3. `sumArray(arr)` — hint: `arr[0] + sumArray(arr.slice(1))`.
4. `power(base, exp)`.

**Check:** for task 1, write the call trace for `factorial(3)` in a comment, like the `sum(4)` trace.

**New words:** base case = จุดหยุด · recursive (รีเคอร์ซิฟ) = เรียกตัวเอง · trace = ไล่การทำงาน

---

## Day 15 (Week 8 Mon): Recursion 2 — with conditions and nested data

**Concept**
- เพิ่ม `if` เพื่อตัดสินใจกับตัวปัจจุบัน ก่อนส่งที่เหลือให้ตัวเอง
- recursion เหมาะกับข้อมูลซ้อนกัน เช่น เมนูหลายชั้น หรือ comment ที่มี reply

**Tasks** — file `recursion-2.js`
1. `countChar(str, ch)` — `countChar("banana", "a")` returns 3. Use `str[0]` and `str.slice(1)`.
2. `flatten(arr)` — `[1, [2, [3, 4]], 5]` returns `[1, 2, 3, 4, 5]`. Hint: `Array.isArray`.
3. `countMenuItems(menu)` — count every item in a nested menu:
```js
const menu = [
  { label: "Home" },
  { label: "Shop", children: [{ label: "Men" }, { label: "Women", children: [{ label: "Shoes" }] }] },
];
```

**Check:** task 3 returns 5.

**New words:** nested = ซ้อนกัน · tree = โครงสร้างต้นไม้ · children = รายการย่อย

---

## Day 16 (Week 8 Wed): Phase 2 test

**Rules:** 45 minutes. No notes. No old files. File `phase-2-test.js`.

1. `isAnagram(a, b)` — `"listen"`, `"silent"` returns `true`.
2. `topN(words, n)` — return the n most frequent words.
3. `compress(str)` — `"aaabcc"` returns `"a3b1c2"`.
4. `deepSum(arr)` — sum of all numbers in a nested array, with recursion.

**Pass:** 3 of 4 correct in 45 minutes, and each file starts with the 3 questions answered.

Commit, then write `/? ส่งแบบทดสอบระยะ 2 แล้ว` in Discord.

---

## Phase 2 command summary

| Command | Use |
| --- | --- |
| `??` | default for null/undefined |
| `new Map()` `.set` `.get` `.has` | key-value with any key |
| `new Set()` `.add` `.has` | unique values |
| `[...set]` | Set to array |
| `while (left < right)` | two pointers |
| `.slice` `.split` `.join` `.trim` | string work |
| `Array.isArray` | check nested arrays |
