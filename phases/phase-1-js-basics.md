# ระยะ 1: พื้นฐาน JavaScript (สัปดาห์ 1–4, ครั้งที่ 1–8)

**เป้าหมาย:** เขียน function ง่ายๆ ได้เองโดยไม่ดูโน้ต และแปลงขั้นตอนภาษาไทยเป็นโค้ดได้ทีละบรรทัด

**ภาษา:** ไทย 90% ศัพท์เทคนิคเป็นภาษาอังกฤษ และมีศัพท์ใหม่ 3 คำต่อครั้ง

**คำสั่งรัน:** `node YYYY-MM-DD/ชื่อไฟล์.js`

---

## ครั้งที่ 1 (สัปดาห์ 1 วันจันทร์): ตัวแปรและชนิดข้อมูล

**แนวคิด**
- `const` ใช้กับค่าที่ไม่เปลี่ยน ใช้เป็นค่าเริ่มต้นเสมอ
- `let` ใช้กับค่าที่ต้องเปลี่ยน เช่น ตัวนับ
- ห้ามใช้ `var` (เหตุผลเรียนในครั้งที่ 8)
- ชนิดข้อมูลหลัก: `string` `number` `boolean` `null` `undefined` `object`

**คำสั่งที่ต้องใช้**
```js
const name = "Dew";
let count = 0;
count = count + 1;
console.log(name, count);
console.log(typeof name);      // "string"
console.log(`สวัสดี ${name}`);  // template string ใช้ backtick
```

**โจทย์** ไฟล์ `variables.js`
1. สร้างตัวแปรเก็บชื่อ อายุ และว่าเป็นนักศึกษาหรือไม่
2. พิมพ์ประโยค "ฉันชื่อ ... อายุ ... ปี" ด้วย template string
3. พิมพ์ `typeof` ของตัวแปรทั้ง 3 ตัว
4. ลองเปลี่ยนค่า `const` แล้วอ่าน error ที่ได้ เขียน comment ว่า error บอกอะไร

**ตรวจผล:** รันแล้วได้ 4 บรรทัด และมี comment อธิบาย error

**ศัพท์ใหม่:** declare (ดิแคลร์) = ประกาศ · value (แวลิว) = ค่า · assign (อะไซน์) = กำหนดค่า

---

## ครั้งที่ 2 (สัปดาห์ 1 วันพุธ): function 3 แบบ

**แนวคิด**
- function คือชุดคำสั่งที่รับค่าเข้า (parameter) แล้วคืนค่าออก (`return`)
- 3 แบบทำงานเหมือนกัน แบบที่ 3 (arrow function) นิยมที่สุดในงานจริง

**คำสั่งที่ต้องใช้**
```js
function add(a, b) { return a + b; }          // 1. function declaration
const add2 = function (a, b) { return a + b; }; // 2. function expression
const add3 = (a, b) => a + b;                  // 3. arrow function
```
- อ่าน `=>` ว่า "รับ ... แล้วคืนค่า ..."
- arrow function บรรทัดเดียวไม่ต้องเขียน `return`

**โจทย์** ไฟล์ `functions.js` เขียนแต่ละข้อทั้ง 3 แบบ
1. `double(n)` คืนค่า n คูณ 2
2. `isEven(n)` คืนค่า `true` ถ้าเป็นเลขคู่ (ใช้ `%` และ `===`)
3. `greet(name)` คืนค่า "Hello, <name>!"
4. เรียกทุก function แล้ว `console.log` ผล

**ตรวจผล:** `double(4)` ได้ 8 · `isEven(7)` ได้ `false` · `greet("Dew")` ได้ `Hello, Dew!`

**ศัพท์ใหม่:** parameter (พารามิเตอร์) = ค่าที่ function รับ · argument (อาร์กิวเมนต์) = ค่าที่ส่งเข้าไปจริง · expression (เอ็กซ์เพรสชัน) = ส่วนของโค้ดที่ให้ค่าออกมา

---

## ครั้งที่ 3 (สัปดาห์ 2 วันจันทร์): if/else และ comparison

**แนวคิด**
- ใช้ `===` และ `!==` เสมอ ห้ามใช้ `==` เพราะ `"5" == 5` ได้ `true`
- `&&` คือ "และ" · `||` คือ "หรือ" · `!` คือ "ไม่"
- return ก่อน (early return) ทำให้โค้ดอ่านง่าย ไม่ต้องซ้อน if หลายชั้น

**คำสั่งที่ต้องใช้**
```js
if (score >= 80) {
  return "A";
} else if (score >= 70) {
  return "B";
}
return "F";
```

**โจทย์** ไฟล์ `conditions.js`
1. `grade(score)` คืนค่า A (80+), B (70–79), C (60–69), F (ต่ำกว่า 60)
2. ถ้า score ไม่ใช่ number หรือน้อยกว่า 0 หรือมากกว่า 100 ให้คืนค่า `"invalid"`
3. `canEnter(age, hasTicket)` คืนค่า `true` เมื่ออายุ 18 ขึ้นไปและมีตั๋ว
4. เขียนขั้นตอนเป็นภาษาไทยใน comment ก่อนเขียนโค้ดทุกข้อ

**ตรวจผล:** ทดสอบ `grade(80)`, `grade(79)`, `grade(-1)`, `grade("abc")`

**ศัพท์ใหม่:** condition (คอนดิชัน) = เงื่อนไข · compare (คอมแพร์) = เปรียบเทียบ · valid (แวลิด) = ถูกต้องตามกฎ

---

## ครั้งที่ 4 (สัปดาห์ 2 วันพุธ): array และ loop

**แนวคิด**
- array เก็บค่าหลายค่าเรียงกัน ตำแหน่งเริ่มที่ 0
- `for...of` ใช้วนอ่านทุกตัว ใช้บ่อยที่สุด
- `for (let i = 0; ...)` ใช้เมื่อต้องรู้ตำแหน่ง

**คำสั่งที่ต้องใช้**
```js
const nums = [3, 8, 1];
nums.length;        // 3
nums[0];            // 3
nums.push(5);       // เพิ่มท้าย
for (const n of nums) { console.log(n); }
for (let i = 0; i < nums.length; i++) { console.log(i, nums[i]); }
```

**โจทย์** ไฟล์ `arrays.js` (ห้ามใช้ `Math.max`, `sort`, `reduce`)
1. `sum(nums)` คืนผลรวม
2. `findMax(nums)` คืนค่ามากที่สุด
3. `countEven(nums)` คืนจำนวนเลขคู่
4. ถ้า array ว่าง: `sum` คืน 0 และ `findMax` คืน `null`

**คำใบ้:** ข้อ 2 เก็บ "ค่าที่มากที่สุดที่เจอจนถึงตอนนี้" ไว้ในตัวแปรเดียว แล้วเทียบกับทุกตัว

**ตรวจผล:** `findMax([3, 8, 1])` ได้ 8 · `findMax([])` ได้ `null` · `countEven([1,2,4])` ได้ 2

**ศัพท์ใหม่:** index (อินเด็กซ์) = ตำแหน่ง · iterate (อิเทอเรท) = วนทีละตัว · empty (เอมทิ) = ว่าง

---

## ครั้งที่ 5 (สัปดาห์ 3 วันจันทร์): object

**แนวคิด**
- object เก็บข้อมูลเป็นคู่ `key: value` เหมือนบัตรประจำตัว
- เข้าถึงด้วย `.` หรือ `[ ]`
- array ของ object คือรูปแบบข้อมูลที่เจอบ่อยที่สุดในงาน frontend (ข้อมูลจาก API)

**คำสั่งที่ต้องใช้**
```js
const user = { name: "Dew", age: 22 };
user.name;                 // "Dew"
user["age"];               // 22
user.email = "a@b.com";    // เพิ่ม key
Object.keys(user);         // ["name", "age", "email"]
const { name, age } = user; // destructuring
```

**โจทย์** ไฟล์ `objects.js` ใช้ข้อมูลนี้
```js
const products = [
  { name: "Mouse", price: 350, stock: 10 },
  { name: "Keyboard", price: 1200, stock: 0 },
  { name: "Monitor", price: 4500, stock: 3 },
];
```
1. `inStock(products)` คืน array ของสินค้าที่ stock มากกว่า 0
2. `totalValue(products)` คืนผลรวมของ price × stock
3. `findByName(products, name)` คืน object ที่ชื่อตรง หรือ `null`
4. ใช้ `for...of` ห้ามใช้ `filter` หรือ `find`

**ตรวจผล:** `totalValue` ได้ 17000 · `findByName(products, "Pen")` ได้ `null`

**ศัพท์ใหม่:** property (พร็อพเพอร์ตี้) = key ของ object · destructure (ดีสตรัคเจอร์) = แยกค่าออกมา · nested (เนสเต็ด) = ซ้อนกัน

---

## ครั้งที่ 6 (สัปดาห์ 3 วันพุธ): `map` และ `filter`

**แนวคิด**
- `map` แปลงทุกตัว ได้ array ยาวเท่าเดิม
- `filter` เลือกบางตัว ได้ array สั้นลงหรือเท่าเดิม
- ทั้งคู่ไม่แก้ array เดิม (สำคัญมากใน React)
- นี่คือการส่ง function เข้า function (callback)

**คำสั่งที่ต้องใช้**
```js
[1, 2, 3].map(n => n * 2);              // [2, 4, 6]
[1, 2, 3, 4].filter(n => n % 2 === 0);  // [2, 4]
products.map(p => p.name);              // ["Mouse", ...]
```

**โจทย์** ไฟล์ `map-filter.js` ทำโจทย์ครั้งที่ 5 ข้อ 1 ใหม่ด้วย `filter` แล้วเพิ่ม
1. `names(products)` คืน array ของชื่อสินค้า
2. `withVat(products)` คืน array ของ object ใหม่ที่มี `priceWithVat` (price × 1.07) โดยไม่แก้ object เดิม
3. `cheapNames(products, max)` คืนชื่อของสินค้าที่ราคาไม่เกิน max (ใช้ `filter` แล้ว `map` ต่อกัน)

**คำใบ้:** ข้อ 2 สร้าง object ใหม่ด้วย `{ ...p, priceWithVat: ... }`

**ตรวจผล:** หลังเรียก `withVat` ให้ `console.log(products[0])` ต้องไม่มี `priceWithVat`

**ศัพท์ใหม่:** callback (คอลแบ็ก) = function ที่ส่งให้ function อื่นเรียก · transform (ทรานส์ฟอร์ม) = แปลง · mutate (มิวเทต) = แก้ของเดิม

---

## ครั้งที่ 7 (สัปดาห์ 4 วันจันทร์): `reduce`, `find`, `some`, `every`

**แนวคิด**
- `reduce` รวมทุกตัวให้เหลือค่าเดียว (ผลรวม, นับ, จัดกลุ่ม)
- `find` คืนตัวแรกที่ตรงเงื่อนไข หรือ `undefined`
- `some` = มีอย่างน้อย 1 ตัวไหม · `every` = ทุกตัวไหม

**คำสั่งที่ต้องใช้**
```js
[1, 2, 3].reduce((total, n) => total + n, 0);  // 6
products.find(p => p.name === "Mouse");
products.some(p => p.stock === 0);   // true
products.every(p => p.price > 0);    // true
```
- อ่าน `reduce` ว่า "เริ่มจาก 0 แล้วแต่ละรอบเอา total เดิมมาบวก n"

**โจทย์** ไฟล์ `reduce.js`
1. ทำ `totalValue` ครั้งที่ 5 ใหม่ด้วย `reduce`
2. `countByStock(products)` คืน `{ inStock: 2, outOfStock: 1 }` ด้วย `reduce`
3. `hasExpensive(products)` คืน `true` ถ้ามีสินค้าราคาเกิน 4000
4. เขียน comment เทียบว่าแบบ `for...of` กับ `reduce` แบบไหนอ่านง่ายกว่า และเพราะอะไร

**ตรวจผล:** ผลข้อ 1 ต้องเท่ากับครั้งที่ 5 (17000)

**ศัพท์ใหม่:** accumulator (อะคิวมิวเลเตอร์) = ตัวสะสมค่า · initial (อินิเชียล) = ค่าเริ่มต้น · predicate (เพรดิเคต) = function ที่คืน true/false

---

## ครั้งที่ 8 (สัปดาห์ 4 วันพุธ): scope, `var` และแบบทดสอบระยะ 1

**แนวคิด (15 นาที)**
- scope คือ "ตัวแปรนี้มองเห็นได้ถึงตรงไหน"
- `let` และ `const` อยู่แค่ใน `{ }` ที่ประกาศ
- `var` ไม่สนใจ `{ }` จึงทำให้เกิด bug ลองรันโค้ดนี้แล้วเขียน comment อธิบายผล

```js
for (var i = 0; i < 3; i++) { setTimeout(() => console.log(i), 0); }
for (let j = 0; j < 3; j++) { setTimeout(() => console.log(j), 0); }
```

**แบบทดสอบระยะ 1 (45 นาที, ห้ามดูโน้ตและไฟล์เก่า)** ไฟล์ `phase-1-test.js`
1. `average(nums)` คืนค่าเฉลี่ย array ว่างคืน 0
2. `capitalize(word)` คืนคำที่ตัวแรกเป็นตัวพิมพ์ใหญ่ (`"dew"` เป็น `"Dew"`)
3. `filterAdults(users)` คืนชื่อของคนที่อายุ 18 ขึ้นไป (`users` เป็น array ของ `{ name, age }`)
4. `countWords(text)` คืนจำนวนคำในประโยค (คำใบ้: `split(" ")`)
5. `sumPrices(cart)` คืนผลรวม price × qty ของ array `{ price, qty }`

**ผ่านเมื่อ:** ทำถูก 4 ใน 5 ข้อ และทุกข้อรองรับ array ว่างหรือ string ว่าง

commit แล้วเขียนใน Discord ว่า `/? ส่งแบบทดสอบระยะ 1 แล้ว`

**ศัพท์ใหม่:** scope (สโคป) = ขอบเขตที่มองเห็น · block (บล็อก) = ส่วนในวงเล็บปีกกา · hoisting (ฮอยสติง) = การยกการประกาศขึ้นด้านบน

---

## สรุปคำสั่งของระยะ 1

| คำสั่ง | ใช้ทำอะไร |
| --- | --- |
| `const` / `let` | ประกาศตัวแปร |
| `===` / `!==` | เปรียบเทียบ |
| `` `${x}` `` | template string |
| `for...of` | วนทุกตัว |
| `.push()` `.length` | เพิ่มและนับ array |
| `Object.keys()` | ดึง key ของ object |
| `{ ...obj }` | copy object |
| `.map()` `.filter()` `.reduce()` | แปลง เลือก รวม |
| `.find()` `.some()` `.every()` | ค้นหาและตรวจ |
