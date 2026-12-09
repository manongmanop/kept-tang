# Kept Project — Frontend & Backend API Specification

แอปพลิเคชันบันทึกรายรับ-รายจ่าย จัดการบัญชี งบประมาณ และรายงานการเงิน (Mobile-First UI)

---

## 1. Tech Stack (Frontend)

- **Framework**: Vue 3 (`<script setup>`)
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@theme` Design System)
- **Routing**: Vue Router 4
- **Font**: Noto Sans Thai

### Design Tokens (`src/style.css`)
- `--color-primary`: `#0D47A1`
- `--color-secondary`: `#2196F3`
- `--color-surface`: `#E3F2FD`
- `--color-border`: `#90CAF9`

---

## 2. Getting Started

```bash
# ติดตั้ง dependencies
npm install

# รัน development server
npm run dev

# Build สำหรับ production
npm run build
```

---

## 3. Routes & Pages

| Route | View | คำอธิบาย |
|---|---|---|
| `/` | `LoginView.vue` | เข้าสู่ระบบ |
| `/register` | `RegisterView.vue` | สมัครสมาชิก |
| `/forgot-password` | `ForgotPasswordView.vue` | ลืมรหัสผ่าน |
| `/home` | `HomeView.vue` | หน้าหลัก (สรุปยอด, สลับบัญชี, รายการล่าสุด) |
| `/dashboard` | `DashboardView.vue` | แดชบอร์ดภาพรวม |
| `/transactions` | `TransactionView.vue` | รายการธุรกรรม (ค้นหา, กรอง, เลือกหลายรายการ, ดู/แก้ไข/ลบ) |
| `/transactions/add` | `AddTransactionView.vue` | เพิ่มรายการ (รายจ่าย, รายรับ, โอนย้าย — โหมดเร็ว/ละเอียด) |
| `/categories` | `CategoriesView.vue` | จัดการหมวดหมู่ (รายจ่าย/รายรับ, สร้าง/แก้ไข/ลบ) |
| `/budget` | `BudgetView.vue` | ภาพรวมงบประมาณรายเดือนและรายหมวด |
| `/budget/edit` | `BudgetEditView.vue` | ตั้งงบประมาณและจัดสรรงบตามหมวด |
| `/accounts` | `AccountsManageView.vue` | จัดการบัญชี (ใช้งานอยู่ / ซ่อนอยู่) |
| `/accounts/add` | `AccountCreateView.vue` | เพิ่มบัญชีใหม่ |
| `/accounts/:id/edit` | `AccountEditView.vue` | แก้ไขบัญชี และลบบัญชี (ย้ายรายการ / Soft Delete / ลบถาวร) |
| `/reports` | `ReportsView.vue` | รายงานสรุป (รายวัน / รายสัปดาห์ / รายเดือน) |

---

## 4. ข้อมูลที่เตรียมไว้สำหรับ Backend (API Contract)

> ปัจจุบัน Frontend ใช้ข้อมูล Mock ในฝั่ง Client เพื่อให้พร้อมเชื่อมต่อกับ REST API ของ Backend ได้ทันทีตามโครงสร้างด้านล่าง

### 4.1 Authentication
- `POST /api/auth/login` — `{ email, password }` → `{ token, user }`
- `POST /api/auth/register` — `{ name, email, password }`
- `POST /api/auth/forgot-password` — `{ email }`

### 4.2 Accounts (`/api/accounts`)
```json
{
  "id": "scb",
  "accountType": "bank",
  "bank": "ธนาคารไทยพาณิชย์",
  "name": "บัญชีเก็บเงิน",
  "last4": "7730",
  "balance": 21950.00,
  "color": "#90CAF9",
  "includeInTotal": true,
  "isDefault": false,
  "isHidden": false
}
```
- `GET /api/accounts` — ดึงบัญชีทั้งหมด (แยก active / hidden)
- `POST /api/accounts` — สร้างบัญชีใหม่
- `PATCH /api/accounts/:id` — แก้ไขข้อมูลบัญชี, ซ่อนบัญชี (`isHidden: true`), ตั้งเป็นค่าเริ่มต้น (`isDefault: true`)
- `DELETE /api/accounts/:id` — รองรับ 3 โหมด:
  - `mode: "transfer"` + `targetAccountId`: ย้ายรายการทั้งหมดไปบัญชีปลายทางแล้วลบบัญชี
  - `mode: "soft_delete"`: ตั้ง `isHidden = true` (เก็บประวัติไว้แต่ไม่นับในยอดรวม)
  - `mode: "permanent"`: ลบบัญชีและรายการทั้งหมดถาวร

### 4.3 Categories (`/api/categories`)
```json
{
  "id": 1,
  "name": "อาหารและเครื่องดื่ม",
  "type": "expense",
  "icon": "utensils",
  "color": "#0D47A1",
  "isDefault": true,
  "itemCount": 18
}
```
- `GET /api/categories?type=expense|income`
- `POST /api/categories` — `{ name, type, icon, color }`
- `PATCH /api/categories/:id` — `{ name, type, icon, color }`
- `DELETE /api/categories/:id?action=reassign|delete_items`

### 4.4 Transactions (`/api/transactions`)
```json
{
  "id": 1,
  "title": "ข้าวมันไก่ ร้านป้าแดง",
  "amount": 65.00,
  "type": "expense",
  "category": "อาหาร",
  "method": "เงินสด",
  "accountId": "cash",
  "date": "2026-12-03",
  "time": "12:14",
  "note": "มื้อกลางวันที่ออฟฟิศ",
  "attachmentUrl": null,
  "source": "กรอกเอง"
}
```
- `GET /api/transactions` — รองรับ query params: `type` (`all|expense|income|transfer`), `startDate`, `endDate`, `categories[]`, `methods[]`, `accountId`, `search`
- `POST /api/transactions` — เพิ่มรายการรายจ่าย/รายรับ หรือโอนย้าย (`fromAccountId`, `toAccountId`, `amount`, `date`, `time`)
- `PATCH /api/transactions/:id` — แก้ไขรายการ
- `DELETE /api/transactions/:id` — ลบ 1 รายการ
- `POST /api/transactions/bulk-delete` — ลบหลายรายการ `{ ids: number[] }`

### 4.5 Budgets (`/api/budgets`)
```json
{
  "month": "2026-12",
  "totalBudget": 40000,
  "alertThreshold": 80,
  "categories": [
    { "categoryId": 1, "name": "อาหารและเครื่องดื่ม", "limit": 12000, "spent": 10880 }
  ]
}
```
- `GET /api/budgets?month=2026-12`
- `PUT /api/budgets` — บันทึกงบรวมและงบรายหมวด

### 4.6 Reports (`/api/reports`)
- `GET /api/reports/daily?date=2026-12-03` — ยอดใช้จ่ายวันนี้, เฉลี่ยรายวัน, กราฟ 7 วันล่าสุด, รายการวันนี้
- `GET /api/reports/weekly?month=2026-12&week=4` — ยอดใช้จ่ายสัปดาห์นี้, เทียบสัปดาห์ก่อน, กราฟ 4 สัปดาห์, หมวดสูงสุด
- `GET /api/reports/monthly?month=2026-12` — อัตราการออม, เงินออมสุทธิ, รายรับ, รายจ่าย, กราฟรายสัปดาห์, หมวดสูงสุด
