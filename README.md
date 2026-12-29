# Smiljan Space

Website company profile satu halaman. Next.js, styled-components, GSAP ScrollTrigger, Lenis.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Mengubah isi

Teks cerita, menu, harga, jam buka, alamat, dan kontak ada di `lib/content.ts`.
Harga tampil otomatis setelah `price` diisi.

## Mengganti foto

Timpa file di `public/images/` dengan nama yang sama (format `.webp`).

| File | Dipakai di | Ukuran minimal | Isi sekarang |
|---|---|---|---|
| `hero-1` s.d. `hero-8` | Deretan foto pembuka | 486 x 681 (tegak) | 1, 3, 6, 8 ilustrasi; 2, 4, 5, 7 foto Instagram |
| `story` | Latar hero | 2400 x 1600 | Foto Instagram |
| `gallery-main` | Latar cerita dan foto utama galeri | 2400 x 1600 | Foto Instagram |
| `events` | Latar acara | 2400 x 1600 | Foto Instagram |
| `gallery-1` s.d. `gallery-6` | Galeri | 1200 x 900 | 1 dan 4 ilustrasi; sisanya foto Instagram |

Foto Instagram berasal dari postingan @smiljan.space tanggal 12 November 2023.
`logo.svg` dan `mark.svg` adalah hasil trace dari logo di Linktree; ganti dengan SVG asli dari klien.

## Perlu dikonfirmasi klien

- Teks cerita (draf)
- Menu dan harga; nama menu diambil dari artikel Manual Jakarta tahun 2022 dan 2026
- Jam buka Progo, Bandung, dan jam Rejalma, Semarang (Linktree mencantumkan dua jam berbeda)
- Izin tampil orang yang ada di foto
# smiljanspace
