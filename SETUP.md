# ติดตั้งเครื่องมือ (ทำครั้งเดียว)

ใช้เวลาประมาณ 30 นาที บน Windows

## 1. ติดตั้งโปรแกรม

| โปรแกรม | ใช้ทำอะไร | ดาวน์โหลด |
| --- | --- | --- |
| Node.js (LTS) | รันโค้ด JS บนเครื่อง | https://nodejs.org |
| Git | บันทึกและส่งโค้ดขึ้น GitHub | https://git-scm.com/download/win |
| VS Code | เขียนโค้ด | https://code.visualstudio.com |

ตรวจว่าติดตั้งสำเร็จ เปิด Terminal (ใน VS Code กด `` Ctrl+` ``) แล้วพิมพ์

```bash
node -v      # ต้องแสดงเลขเวอร์ชัน เช่น v24.x.x
npm -v
git --version
```

## 2. ตั้งค่า Git (ครั้งแรกเท่านั้น)

```bash
git config --global user.name "ชื่อของคุณ"
git config --global user.email "อีเมลที่ใช้กับ GitHub"
```

## 3. ดึง repo ลงเครื่อง

```bash
cd Documents
git clone https://github.com/IWantToEatPizza/daily-coding-practice.git
cd daily-coding-practice
code .        # เปิดโฟลเดอร์นี้ใน VS Code
```

ครั้งแรกที่ `git push` Windows จะเปิดหน้าต่างให้ login GitHub ให้ login ด้วยบัญชี IWantToEatPizza

## 4. ติดตั้ง package ของ repo (ทำเมื่อถึงระยะ 3)

```bash
npm init -y
npm install -D typescript tsx @types/node
npx tsc --init
```

- `typescript` ตรวจ type
- `tsx` รันไฟล์ `.ts` ได้ทันที: `npx tsx ไฟล์.ts`
- `npx tsc --noEmit` ตรวจ error ของ type ทั้ง repo โดยไม่สร้างไฟล์

## 5. ติดตั้งเครื่องมือทดสอบ (ทำเมื่อถึงระยะ 5)

```bash
npm install -D vitest
```

เพิ่มใน `package.json` ส่วน `"scripts"`:

```json
"test": "vitest"
```

รันทดสอบ: `npm test`

## 6. Extension ของ VS Code ที่แนะนำ

- **ESLint** เตือนโค้ดที่เขียนผิดแบบ
- **Prettier** จัดรูปแบบโค้ดให้อัตโนมัติ
- **Error Lens** แสดง error ในบรรทัดนั้นเลย

ห้ามติดตั้ง extension ที่ให้ AI เขียนโค้ด (เช่น Copilot) ใน workspace นี้ หรือปิดไว้ระหว่างฝึก

## ปัญหาที่เจอบ่อย

| อาการ | วิธีแก้ |
| --- | --- |
| `node is not recognized` | ปิดแล้วเปิด VS Code ใหม่ หลังติดตั้ง Node |
| `rejected ... fetch first` ตอน push | รัน `git pull` ก่อน แล้ว `git push` อีกครั้ง |
| `nothing to commit` | ยังไม่ได้ save ไฟล์ กด `Ctrl+S` |
| `Cannot find module` | ตรวจชื่อโฟลเดอร์และชื่อไฟล์ให้ตรง |
