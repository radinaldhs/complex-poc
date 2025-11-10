# River Valley Residence - Admin Backoffice POC

Proof of Concept (POC) untuk sistem Web Admin Backoffice River Valley Residence menggunakan SvelteKit dan shadcn-svelte.

## 📋 Tentang Proyek

Sistem ini dikembangkan berdasarkan BRD (Business Requirements Document) untuk mengelola administrasi kompleks perumahan River Valley Residence, mencakup:

- Manajemen data penghuni
- Tagihan IPL & Air
- Pengajuan renovasi dan perbaikan
- Manajemen aset
- Cashflow dan pelaporan keuangan
- Data karyawan dan absensi
- Data satpam & pengurus
- Jual & sewa properti

## 🚀 Teknologi

- **Framework**: SvelteKit 2.x dengan Svelte 5
- **UI Components**: shadcn-svelte (berbasis bits-ui dan Tailwind CSS)
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide Svelte
- **TypeScript**: Untuk type safety
- **Package Manager**: pnpm

## 📦 Instalasi

1. Install dependencies:
```bash
pnpm install
```

2. Jalankan development server:
```bash
pnpm dev
```

3. Buka browser dan akses:
```
http://localhost:5173
```

## 🔐 Login Credentials

POC ini menggunakan mock authentication. Gunakan salah satu akun berikut:

### Admin
- Email: `admin@rivervalley.com`
- Password: any password
- Akses: Semua modul

### Finance
- Email: `finance@rivervalley.com`
- Password: any password
- Akses: Dashboard, Tagihan, Cashflow

### Estate Manager
- Email: `estate@rivervalley.com`
- Password: any password
- Akses: Dashboard, Penghuni, Pengajuan, Aset, Karyawan

## 📁 Struktur Proyek

```
src/
├── lib/
│   ├── components/ui/       # shadcn-svelte components
│   ├── data/mock-data.ts    # Mock data untuk POC
│   ├── stores/auth.svelte.ts # Auth store
│   ├── types/index.ts       # TypeScript types
│   └── utils.ts             # Utilities
├── routes/
│   ├── login/               # Login page
│   ├── dashboard/           # Protected routes
│   │   ├── +layout.svelte   # Dashboard layout
│   │   ├── +page.svelte     # Dashboard KPI
│   │   ├── residents/       # Data penghuni
│   │   ├── billing/         # Tagihan
│   │   ├── requests/        # Pengajuan
│   │   └── cashflow/        # Cashflow
│   └── +page.svelte         # Landing page
└── app.css                  # Global styles
```

## 🎨 Fitur yang Diimplementasikan

### ✅ Semua Modul Lengkap

1. **Authentication & Authorization**
   - Login dengan RBAC (4 roles)
   - Protected routes

2. **Dashboard**
   - KPI cards dengan data real-time
   - Summary modules

3. **Data Penghuni**
   - List penghuni dengan detail lengkap
   - Data pekerja (ART/Supir)

4. **Tagihan IPL & Air**
   - Status pembayaran
   - Riwayat pembayaran
   - Upload bukti bayar

5. **Data Satpam & Pengurus**
   - Manajemen satpam dengan jadwal shift
   - Pengurus paguyuban dengan jabatan

6. **Data Karyawan & Absensi**
   - Manajemen data karyawan
   - Input absensi manual
   - Tracking gaji

7. **Jual & Sewa Rumah**
   - Listing properti dijual/disewa
   - Halaman publik untuk pencarian
   - Upload foto properti

8. **Manajemen Aset**
   - Inventaris aset kompleks
   - Tracking kondisi & stok
   - Alert stok rendah
   - Barcode management

9. **Pengajuan**
   - Renovasi & Perbaikan
   - Status tracking
   - Upload dokumen

10. **Cashflow & Laporan**
    - Dashboard keuangan
    - Budget tracking
    - Transaksi

## 🎯 Role-Based Access

| Modul | Admin | Finance | Estate Manager |
|-------|-------|---------|----------------|
| Dashboard | ✅ | ✅ | ✅ |
| Penghuni | ✅ | ❌ | ✅ |
| Tagihan | ✅ | ✅ | ❌ |
| Pengajuan | ✅ | ❌ | ✅ |
| Cashflow | ✅ | ✅ | ❌ |

## 🚀 Deployment

### Build Production
```bash
pnpm build
```

### Preview
```bash
pnpm preview
```

### Deploy
Sudah dikonfigurasi untuk Vercel (`adapter-vercel`)

## 📝 Notes

- POC menggunakan mock data (lihat `src/lib/data/mock-data.ts`)
- Mock authentication (password apapun akan berhasil)
- State management menggunakan Svelte 5 runes
- Responsive design (mobile, tablet, desktop)

---

**Status**: Proof of Concept - Ready for demo and validation
