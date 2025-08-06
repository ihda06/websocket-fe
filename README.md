# Project React dengan Vite dan TypeScript

Ini adalah template untuk project React yang menggunakan Vite sebagai bundler dan TypeScript sebagai bahasa pemrograman.

## Prasyarat

Sebelum menjalankan project ini, pastikan Anda memiliki hal-hal berikut:

- **Node.js** sudah terinstall. Jika belum, Anda bisa mengunduhnya di [Node.js](https://nodejs.org/).
- **npm** atau **yarn** terpasang untuk manajeman dependensi.

## Langkah-langkah untuk Menjalankan Project

1. **Clone Repository** atau **Download Project**

   Jika Anda belum mengunduh project ini, Anda dapat meng-clone repository ini atau mengunduhnya.

   ```bash
   git clone <URL_REPOSITORY>
   cd <nama_folder_project>
   ```

2. **Instalasi Dependensi**

   Setelah berada di dalam folder project, jalankan perintah berikut untuk menginstal semua dependensi yang dibutuhkan oleh project.

   Menggunakan npm:

   ```bash
   npm install
   ```

   Atau jika menggunakan yarn:

   ```bash
   yarn install
   ```

3. **Menjalankan Project di Development Mode**

   Setelah semua dependensi terinstal, jalankan perintah berikut untuk memulai project dalam mode development:

   Menggunakan npm:

   ```bash
   npm run dev
   ```

   Atau menggunakan yarn:

   ```bash
   yarn dev
   ```

   Project Anda sekarang akan berjalan di `http://localhost:5173/` secara default. Anda bisa membuka browser dan melihat aplikasi yang sedang berjalan.

4. **Menjalankan Build untuk Produksi**

   Jika Anda ingin membangun project untuk produksi, jalankan perintah berikut:

   Menggunakan npm:

   ```bash
   npm run build
   ```

   Atau menggunakan yarn:

   ```bash
   yarn build
   ```

   Perintah ini akan menghasilkan folder `dist/` yang berisi file-file statis siap untuk dideploy ke server.

## Struktur Project

Berikut adalah struktur folder dasar dalam project ini:

```
├── public/          # Folder untuk file statis
├── src/             # Folder untuk kode sumber
│   ├── assets/      # Gambar dan file statis lainnya
│   ├── components/  # Komponen React
│   ├── App.tsx      # Komponen utama aplikasi
│   └── main.tsx     # Entry point aplikasi
├── index.html       # Template HTML untuk aplikasi
└── vite.config.ts   # Konfigurasi Vite
```

## Penggunaan TypeScript

- File `.tsx` digunakan untuk komponen React yang mengandung JSX.
- File `.ts` digunakan untuk skrip TypeScript biasa.

## Catatan

- Anda dapat mengonfigurasi Vite lebih lanjut melalui file `vite.config.ts`.
- Jika Anda ingin menambahkan dependensi lain, Anda bisa menggunakan perintah `npm install <package_name>` atau `yarn add <package_name>`.

---

Semoga ini membantu untuk menjalankan project React dengan Vite dan TypeScript Anda! 😊
