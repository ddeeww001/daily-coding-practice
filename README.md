# daily-coding-practice

แผนฝึก JavaScript และ TypeScript ตั้งแต่พื้นฐานจนถึงระดับมืออาชีพ 26 สัปดาห์ ฝึกวันจันทร์และวันพุธ ครั้งละ 60 นาที รวม 52 ครั้ง

เป้าหมายสุดท้าย: อ่านโค้ด 60 บรรทัด แล้วหาปัญหาได้ 4 จุดใน 15 นาที และเขียนโค้ดที่ไม่มีปัญหาแบบนั้นตั้งแต่แรก โดยไม่ใช้ AI เขียนให้

## เริ่มที่นี่

1. ติดตั้งเครื่องมือตาม [SETUP.md](SETUP.md) (ทำครั้งเดียว 30 นาที)
2. เปิดไฟล์ของระยะปัจจุบันในโฟลเดอร์ [phases](phases/)
3. ทำโจทย์ของวันนั้น แล้ว commit ก่อน 21:15
4. ดูผลตรวจโค้ดใน Discord #today-note ตอน 21:15

## 5 ระยะ

| ระยะ | สัปดาห์ | ครั้งที่ | หัวข้อ | ไฟล์ |
| --- | --- | --- | --- | --- |
| 1. พื้นฐาน JS | 1–4 | 1–8 | ตัวแปร, function, array, object, loop, map/filter/reduce | [phase-1-js-basics.md](phases/phase-1-js-basics.md) |
| 2. Think in code | 5–8 | 9–16 | 4 รูปแบบโจทย์, recursion, Map/Set, string | [phase-2-problem-solving.md](phases/phase-2-problem-solving.md) |
| 3. TypeScript | 9–12 | 17–24 | type, interface, union, narrowing, generic | [phase-3-typescript.md](phases/phase-3-typescript.md) |
| 4. Real-world code | 13–18 | 25–36 | event loop, Promise, async/await, fetch, error, DOM | [phase-4-real-world.md](phases/phase-4-real-world.md) |
| 5. Professional | 19–26 | 37–52 | code review, testing, React + TS, race condition | [phase-5-professional.md](phases/phase-5-professional.md) |

ทุกระยะจบด้วยแบบทดสอบ ถ้าได้ไม่ถึง 80% ให้ทบทวนอีก 1 สัปดาห์ก่อนขึ้นระยะถัดไป

## ภาษาที่ใช้ในแต่ละระยะ

ไฟล์ของแต่ละระยะใช้ภาษาอังกฤษมากขึ้นเรื่อยๆ เพื่อฝึกภาษาอังกฤษไปพร้อมกัน

| ระยะ | ไทย / อังกฤษ |
| --- | --- |
| 1 | 90 / 10 (ศัพท์เทคนิคเป็นอังกฤษ และศัพท์ใหม่ 3 คำต่อครั้ง) |
| 2 | 70 / 30 (หัวข้อและคำสั่งโจทย์เป็นอังกฤษ) |
| 3 | 50 / 50 (คำอธิบายภาษาอังกฤษสั้นๆ และสรุปภาษาไทย) |
| 4 | 20 / 80 |
| 5 | 0 / 100 |

## วิธีตั้งชื่อไฟล์

```
YYYY-MM-DD/ชื่อสั้น.js      ระยะ 1, 2, 4
YYYY-MM-DD/ชื่อสั้น.ts      ระยะ 3, 5
```

ตัวอย่าง: `2026-12-23/sum-array.js`

- 1 โฟลเดอร์ต่อ 1 วัน
- ชื่อไฟล์ใช้ตัวพิมพ์เล็กและขีดกลาง
- บรรทัดแรกของไฟล์เขียน comment บอกว่าเป็นครั้งที่เท่าไหร่ เช่น `// Day 3: arrays`

## คำสั่ง git ที่ใช้ทุกวัน

```bash
git pull                                   # ดึงงานล่าสุดก่อนเริ่ม
mkdir 2026-12-23                           # สร้างโฟลเดอร์ของวันนี้
node 2026-12-23/sum-array.js               # รันโค้ด JS
npx tsx 2026-12-23/sum-array.ts            # รันโค้ด TS (ระยะ 3 ขึ้นไป)
git add .                                  # เลือกไฟล์ทั้งหมดที่แก้
git commit -m "day 3: sum array"           # บันทึก พร้อมข้อความสั้นๆ
git push                                   # ส่งขึ้น GitHub ก่อน 21:15
```

ข้อความ commit ให้เขียนเป็นภาษาอังกฤษ รูปแบบ `day <ครั้งที่>: <สิ่งที่ทำ>`

## รูปแบบของแต่ละครั้ง (60 นาที)

1. ทบทวนเรื่องครั้งก่อน 1 ข้อ (5 นาที)
2. อ่านแนวคิดใหม่ และลองตัวอย่าง (15 นาที)
3. เขียนขั้นตอนเป็นภาษาไทยเป็น comment ก่อน แล้วแปลงเป็นโค้ดเอง (30 นาที)
4. รันโค้ด ตรวจผล แล้ว commit (10 นาที)

## กฎ

- ห้ามให้ AI เขียนโค้ดให้ ถามได้เมื่อติดเกิน 15 นาที และขอแค่คำใบ้
- ห้าม copy โค้ดจากเว็บ พิมพ์เองทุกบรรทัด
- ถ้าทำไม่เสร็จ ให้ commit ส่วนที่ทำได้ แล้วเขียน comment `// TODO:` บอกว่าติดตรงไหน
- ถามคำถามใน Discord #today-note ด้วย `/? คำถาม` จะได้คำตอบตอน 21:15

## แหล่งอ้างอิง

- [javascript.info](https://javascript.info) อ่านแนวคิด JS
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript) ค้นหา method
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html)
- [Exercism JavaScript](https://exercism.org/tracks/javascript) โจทย์เพิ่มพร้อม mentor ฟรี
- [Codewars](https://www.codewars.com) โจทย์เพิ่ม ระดับ 8–6 kyu
- [type-challenges](https://github.com/type-challenges/type-challenges) โจทย์ TypeScript
- [react.dev](https://react.dev/learn)
- [Vitest](https://vitest.dev/guide/)
