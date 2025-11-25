# MINGDA Footwear - Company Profile & Recruitment System

Frontend website untuk pabrik sepatu MINGDA Footwear yang mencakup company profile dan sistem recruitment karyawan.

## 🚀 Fitur Utama

### Company Profile

- **Homepage** - Landing page dengan hero section, statistik perusahaan, dan preview produk
- **About Us** - Informasi lengkap tentang perusahaan, visi & misi, nilai-nilai, dan sertifikasi
- **Products** - Katalog lengkap produk sepatu (Sports, Casual, Formal, Safety Boots, dll)
- **Contact** - Form kontak, informasi lokasi, jam operasional, dan FAQ

### Sistem Recruitment

- **Careers Page** - Daftar lowongan pekerjaan yang tersedia
- **Job Application Form** - Form lamaran kerja yang lengkap dengan upload resume
- **Employee Testimonials** - Testimoni dari karyawan
- **Benefits Information** - Informasi tentang benefit bekerja di MINGDA

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom components (Header, Footer, Button, Card)

## 📁 Struktur Project

```
next-fe/
├── app/
│   ├── components/          # Reusable components
│   │   ├── Header.tsx       # Navigation header
│   │   ├── Footer.tsx       # Footer dengan info perusahaan
│   │   ├── Button.tsx       # Button component
│   │   └── Card.tsx         # Card component
│   ├── about/              # Halaman About Us
│   │   └── page.tsx
│   ├── products/           # Halaman Products
│   │   └── page.tsx
│   ├── careers/            # Halaman Careers & Recruitment
│   │   └── page.tsx
│   ├── contact/            # Halaman Contact
│   │   └── page.tsx
│   ├── layout.tsx          # Root layout dengan Header & Footer
│   ├── page.tsx            # Homepage
│   └── globals.css         # Global styles
├── public/                 # Static assets
└── package.json
```

## 🚀 Cara Menjalankan

### Prerequisites

- Node.js 18+
- npm atau yarn

### Installation

1. Clone repository

```bash
git clone <repository-url>
cd next-fe
```

2. Install dependencies

```bash
npm install
# atau
yarn install
```

3. Jalankan development server

```bash
npm run dev
# atau
yarn dev
```

4. Buka browser dan akses `http://localhost:3000`

## 📄 Halaman yang Tersedia

- `/` - Homepage
- `/about` - About Us / Company Profile
- `/products` - Product Catalog
- `/careers` - Careers & Job Openings
- `/contact` - Contact Us

## 🎨 Design Features

- ✅ Fully responsive (Mobile, Tablet, Desktop)
- ✅ Modern gradient designs
- ✅ Interactive forms dengan validasi
- ✅ Smooth animations dan transitions
- ✅ SEO friendly dengan proper metadata
- ✅ Accessible UI components

## 📝 Fitur Recruitment System

### Job Listing

- Daftar posisi yang tersedia
- Filter berdasarkan department
- Detail requirement untuk setiap posisi

### Application Form

- Form aplikasi lengkap dengan:
  - Personal information
  - Experience level
  - Education background
  - Cover letter
  - Resume upload (PDF)
- Client-side validation
- Success notification

### Employee Benefits

- Competitive salary
- Health insurance
- Career development
- Work-life balance

## 🔧 Customization

### Mengubah Informasi Perusahaan

Edit file berikut untuk mengubah informasi:

- `app/components/Footer.tsx` - Informasi kontak di footer
- `app/about/page.tsx` - Data perusahaan, visi misi
- `app/careers/page.tsx` - Daftar lowongan kerja

### Mengubah Warna Brand

Edit `tailwind.config.ts` atau langsung ubah class warna di components (default: blue-600)

## 🚀 Deployment

### Vercel (Recommended)

```bash
npm run build
vercel --prod
```

### Manual Build

```bash
npm run build
npm start
```

## 📞 Support

Untuk pertanyaan atau dukungan, hubungi:

- Email: info@mingdafootwear.com
- Website: [mingdafootwear.com]

## 📄 License

© 2024 MINGDA Footwear. All rights reserved.
