# Chat UI

Frontend chat AI berbasis React, TypeScript, Vite, dan Tailwind CSS. Aplikasi ini menyediakan UI chat dengan pilihan model AI dan mengirim request ke backend Azure melalui endpoint `/api/qwen` dan `/api/gemini`.

## Fitur

- Chat interface untuk mengirim prompt ke model AI.
- Pilihan model:
  - Qwen 3.6 Flash
  - Qwen 3.6 Plus
  - DeepSeek V3.2
  - Gemma 4 31B
- Retry otomatis untuk error yang masih bisa dicoba ulang.
- Tampilan limit harian dari response API.
- Routing SPA menggunakan TanStack Router.
- Proxy API lokal melalui Vite.
- Konfigurasi production untuk Vercel.

## Tech Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- TanStack Router
- Axios
- Lucide React

## Prasyarat

Gunakan Node.js versi 20.x.

```bash
node --version
npm --version
```

## Instalasi

```bash
npm ci
```

Jika belum ada `package-lock.json` yang sesuai, gunakan:

```bash
npm install
```

## Menjalankan Lokal

```bash
npm run dev
```

Vite akan menjalankan development server, biasanya di:

```text
http://localhost:5173
```

Saat development, request berikut akan diproxy oleh `vite.config.ts` ke backend Azure:

```text
/api/qwen/*
/api/gemini/*
```

Target backend saat ini:

```text
*
*```

## Environment Variable

Secara default, aplikasi menggunakan relative URL seperti `/api/qwen/ask`, sehingga untuk development lokal tidak wajib membuat file `.env`.

Variable opsional yang didukung:

```env
VITE_ENV=dev
VITE_API_BASE_URL=
VITE_API_TOKEN=
VITE_CDN_BASE_URL=
VITE_PROJECT_IMAGE_BASE_URL=
```

Catatan:

- Kosongkan `VITE_API_BASE_URL` jika ingin memakai proxy Vite atau rewrite Vercel.
- Isi `VITE_API_BASE_URL` hanya jika ingin request langsung ke backend lain.
- Jangan commit file `.env` atau nilai secret.

## Script

```bash
npm run dev
```

Menjalankan aplikasi untuk development.

```bash
npm run lint
```

Menjalankan ESLint.

```bash
npm run build
```

Membuat production build ke folder `dist`.

```bash
npm run preview
```

Menjalankan preview build production lokal.

## Build Production

```bash
npm run build
```

Output build akan dibuat di:

```text
dist/
```

File `public/_redirects` akan ikut disalin menjadi:

```text
dist/_redirects
```

## Deploy ke Vercel

Repo ini sudah memiliki `vercel.json` untuk production rewrite:

```text
/api/qwen/*   -> *
/api/gemini/* -> *
/*            -> /index.html
```

Untuk deploy manual:

```bash
npx vercel login
npx vercel link
npx vercel pull --yes --environment=production
npx vercel build --prod
npx vercel deploy --prebuilt --prod
```

## Azure Pipelines

File `azure-pipelines.yml` menjalankan:

1. Install Node.js 20.x.
2. Restore cache npm.
3. `npm ci`.
4. `npm run lint`.
5. `npm run build`.
6. Verifikasi `dist/index.html`, `dist/_redirects`, dan `vercel.json`.
7. Publish artifact `frontend-dist-prod`.
8. Deploy ke Vercel hanya saat branch `production`.

Variable group yang digunakan:

```text
RingoTasks Variable
```

Variable Vercel yang perlu disiapkan di Azure DevOps:

```text
VERCEL_TOKEN_PROD
VERCEL_ORG_ID_PROD
VERCEL_PROJECT_ID_PROD
```

Atau bisa memakai nama non-prod:

```text
VERCEL_TOKEN
VERCEL_ORG_ID
VERCEL_PROJECT_ID
```

## Mendapatkan ID Vercel

Token dibuat dari halaman Vercel Account Tokens.

Untuk `orgId` dan `projectId`, jalankan:

```bash
npx vercel login
npx vercel link
```

Lalu lihat file:

```powershell
Get-Content .vercel/project.json
```

Isinya akan mirip:

```json
{
  "orgId": "team_xxxxx",
  "projectId": "prj_xxxxx"
}
```

Masukkan nilai tersebut ke variable group Azure DevOps.

## Struktur Project

```text
src/
  components/chat/       Komponen UI chat
  helpers/               API config dan HTTP helper
  pages/                 Halaman aplikasi
  routes/                Konfigurasi TanStack Router
  services/              Service request API dan model response
  styles/                Global stylesheet
public/
  _redirects             Rewrite/fallback untuk static hosting
vercel.json              Rewrite/fallback untuk Vercel
azure-pipelines.yml      CI/CD production
```

## Catatan Backend

Endpoint yang digunakan frontend:

```text
POST /api/qwen/ask
POST /api/gemini/ask
```

Payload request:

```json
{
  "message": "Halo",
  "model_ai": "qwen3.6-flash"
}
```

Frontend mengharapkan response berisi field seperti:

```json
{
  "status": "success",
  "res_ai": "Jawaban AI",
  "rate_limit": {
    "used": 1,
    "limit": 20,
    "reset_at_wib": "..."
  }
}
```
