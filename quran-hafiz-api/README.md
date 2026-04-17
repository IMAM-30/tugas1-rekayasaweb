# Quran Hafiz API

REST API Sistem Manajemen Hafalan Quran & Tracking Murajaah — dibangun dengan Express.js, dilengkapi Middleware Authentication (JWT), Validation (express-validator), dan Sanitization.

> Project UTS Rekayasa Web — Imam Hudzaifah

## Tech Stack

- **Express.js 5** — web framework
- **express-validator** — validation & sanitization
- **bcryptjs** — hash password
- **jsonwebtoken** — JWT authentication
- **dotenv** — environment variables
- **uuid** — ID generator
- **Penyimpanan:** JSON file (`src/data/db.json`) — tidak pakai database eksternal

## Cara Menjalankan

```bash
npm install
npm run dev        # development (dengan nodemon)
# atau
npm start          # production
```

Server default berjalan di `http://localhost:3000`.

## Struktur Folder

```
src/
├── models/         # Akses data ke db.json
├── controllers/    # Logic endpoint
├── routes/         # Definisi route
├── middlewares/    # authMiddleware, validationMiddleware
├── validators/     # Aturan express-validator
└── data/
    ├── db.json     # "Database" file
    └── surat.js    # Referensi 114 surat Quran
```

## Daftar Endpoint

### Auth

| Method | Endpoint              | Akses     | Fungsi                        |
|--------|-----------------------|-----------|-------------------------------|
| POST   | `/api/auth/register`  | Public    | Registrasi user baru          |
| POST   | `/api/auth/login`     | Public    | Login → return JWT token      |
| GET    | `/api/auth/me`        | Protected | Info user yang sedang login   |

### Hafalan (semua protected — butuh `Authorization: Bearer <token>`)

| Method | Endpoint              | Fungsi                           |
|--------|-----------------------|----------------------------------|
| GET    | `/api/hafalan`        | List semua hafalan user ini      |
| GET    | `/api/hafalan/:id`    | Detail satu entry hafalan        |
| POST   | `/api/hafalan`        | Tambah hafalan baru              |
| PUT    | `/api/hafalan/:id`    | Update status/catatan hafalan    |
| DELETE | `/api/hafalan/:id`    | Hapus hafalan                    |

## Contoh Request

### Register
```json
POST /api/auth/register
{
  "nama": "Imam",
  "email": "imam@mail.com",
  "password": "rahasia123"
}
```

### Login
```json
POST /api/auth/login
{
  "email": "imam@mail.com",
  "password": "rahasia123"
}
```

### Tambah Hafalan
```json
POST /api/hafalan
Authorization: Bearer <token>

{
  "surat": 112,
  "ayatMulai": 1,
  "ayatSelesai": 4,
  "status": "mutqin",
  "catatan": "Sudah lancar sejak kecil"
}
```

## Validation Rules

| Field          | Aturan                                          |
|----------------|-------------------------------------------------|
| nama           | required, 3-50 karakter                         |
| email          | required, format email valid                    |
| password       | required, min 6 karakter                        |
| surat          | integer 1-114                                   |
| ayatMulai      | integer min 1                                   |
| ayatSelesai    | integer >= ayatMulai, <= jumlah ayat surat      |
| status         | enum: `proses` / `lancar` / `mutqin`            |
| catatan        | optional, max 500 karakter                      |

## Sanitization

- `trim()` — hapus spasi di awal/akhir semua string
- `normalizeEmail()` — normalisasi email
- `escape()` — escape HTML entities di nama & catatan (anti XSS)
- `toInt()` — konversi string angka ke integer

## Environment Variables (`.env`)

```
PORT=3000
JWT_SECRET=rahasia-quran-hafiz-uts-2026
JWT_EXPIRES_IN=1d
```
