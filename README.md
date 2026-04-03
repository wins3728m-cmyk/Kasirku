# Kasirku — Modern Inventory & Sales System

Aplikasi manajemen bisnis berbasis **Next.js + PostgreSQL + Prisma** dengan fokus modern, scalable, dan production-ready.

## 1) Tech Stack
- **Frontend**: Next.js (React + App Router)
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL + Prisma ORM
- **Styling**: Tailwind CSS
- **Auth**: JWT (HTTP-only cookie)
- **Realtime**: Server-Sent Events (bisa diganti WebSocket)

## 2) Fitur yang sudah diimplementasikan (scaffold)
- Dashboard ringkasan penjualan, profit, stok menipis, top selling.
- Inventory management (list + API CRUD).
- Purchasing API untuk barang masuk + auto update stok + stock history.
- Sales API multi item + hitung otomatis total/profit + diskon.
- Reports API (filter tanggal).
- JWT auth login + middleware proteksi route.
- Role model: Admin, Cashier, Owner.
- Audit log model + logging login/create product.
- AI insights (heuristic) + rekomendasi restock.
- Endpoint realtime streaming (SSE).
- Placeholder payment gateway.
- Backup database script.

## 3) Struktur Folder Project
```bash
.
├── app
│   ├── (dashboard)
│   │   ├── dashboard/page.tsx
│   │   ├── inventory/page.tsx
│   │   ├── sales/page.tsx
│   │   └── layout.tsx
│   ├── api
│   │   ├── auth/login/route.ts
│   │   ├── products/route.ts
│   │   ├── products/[id]/route.ts
│   │   ├── purchases/route.ts
│   │   ├── sales/route.ts
│   │   ├── reports/sales/route.ts
│   │   ├── ai/insights/route.ts
│   │   ├── recommendations/restock/route.ts
│   │   ├── realtime/stream/route.ts
│   │   └── payment/create/route.ts
│   ├── login/page.tsx
│   ├── globals.css
│   └── layout.tsx
├── components
├── lib
├── prisma
│   ├── schema.prisma
│   └── seed.ts
├── scripts/backup-db.sh
└── README.md
```

## 4) Prisma Schema
Lihat lengkap di `prisma/schema.prisma`.

Entity utama:
- User, Role (ADMIN/CASHIER/OWNER)
- Product, Category, StockHistory
- Purchase, PurchaseItem, Supplier
- Sale, SaleItem
- AuditLog

Profit dihitung saat transaksi dari:
```ts
(sellPrice - buyPrice) * quantity - discount
```

## 5) Contoh API Endpoints
### Auth
- `POST /api/auth/login`

### Inventory
- `GET /api/products`
- `POST /api/products`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

### Purchasing
- `POST /api/purchases`

### Sales
- `GET /api/sales`
- `POST /api/sales`

### Reports
- `GET /api/reports/sales?from=2026-04-01&to=2026-04-30`

### AI + Realtime
- `GET /api/ai/insights`
- `GET /api/recommendations/restock`
- `GET /api/realtime/stream`

### Payment (Opsional)
- `POST /api/payment/create`

## 6) Contoh Halaman Utama
- Dashboard: `/dashboard`
- Inventory: `/inventory`
- Sales: `/sales`
- Login: `/login`

## 7) Instalasi & Running
1. Install dependency:
```bash
npm install
```
2. Salin env:
```bash
cp .env.example .env
```
3. Generate Prisma client:
```bash
npm run prisma:generate
```
4. Jalankan migrasi:
```bash
npm run prisma:migrate
```
5. Seed admin:
```bash
npm run db:seed
```
6. Jalankan development server:
```bash
npm run dev
```

Default login seed:
- Email: `admin@kasirku.local`
- Password: `Admin123!`

## 8) Deploy Production
### Vercel
- Push ke Git repo
- Import project ke Vercel
- Set ENV (`DATABASE_URL`, `JWT_SECRET`)
- Gunakan managed PostgreSQL (Neon/Supabase/RDS)

### AWS/GCP
- Containerize (Docker) + deploy ke ECS/Cloud Run
- DB di RDS/Cloud SQL
- Simpan image produk di S3/GCS
- Tambahkan Redis untuk queue/cache realtime

## 9) Next Step untuk benar-benar production-ready
- Implement upload image ke cloud storage.
- Add pagination/search/filter di tabel API-level.
- Implement PDF invoice (mis. `pdfkit`) & export Excel/PDF reports.
- Replace AI heuristic dengan model forecasting (Prophet/XGBoost/LLM tools).
- Integrasi payment gateway riil (Midtrans/Xendit/Stripe).
- Tambahkan observability (Sentry + OpenTelemetry).
- Tambahkan CI/CD + test otomatis + security scanning.
