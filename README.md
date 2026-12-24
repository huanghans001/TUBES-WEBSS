# Website Resmi PT Diamond Bhatara Walet

Website multi-halaman statis yang dioptimalkan untuk SEO, aksesibilitas WCAG AA, dan kecepatan muat di Vercel. Seluruh informasi produk, dosis, jadwal penyemprotan, dan kontak mengacu pada data terverifikasi dari `seo-content-blueprint.md` serta kemasan asli PT Diamond Bhatara Walet.

## Struktur Halaman (Clean URLs)

- `/` : Beranda, profil ringkas, produk unggulan Diamond Plus, dan kalkulator takaran cepat
- `/produk` : Katalog Diamond Plus & Diamond Reguler, tabel perbandingan, kalkulator takaran, daftar periksa keaslian kemasan, serta lightbox foto kemasan
- `/panduan-walet` : Artikel edukasi pembasmian hama (Content Marketing), filter & pencarian 8 jenis hama sasaran, aturan pakai, serta jadwal gedung baru vs gedung produksi
- `/tentang-kami` : Sejarah perusahaan sejak 1986 di Pagaden, Subang, distribusi resmi, dan edukasi YouTube
- `/kontak` : Alamat lengkap, tautan Google Maps, Shopee resmi, dan formulir penyusun pesan konsultasi WhatsApp terstruktur

## Cara Push ke GitHub dan Deploy ke Vercel

### 1. Push Folder `website/` ke Repository GitHub

Jika menggunakan Git CLI di komputer Anda (pastikan Git sudah terpasang):

```bash
cd website
git init
git add .
git commit -m "Initial launch: PT Diamond Bhatara Walet website"
git branch -M main
git remote add origin https://github.com/USERNAME_KAMU/NAMA_REPO.git
git push -u origin main
```

Alternatif tanpa Git CLI: buka repository baru di GitHub melalui browser, klik **Add file -> Upload files**, lalu unggah seluruh isi di dalam folder `website/` (termasuk `index.html`, `vercel.json`, `robots.txt`, `sitemap.xml`, dan subfolder `produk`, `panduan-walet`, `tentang-kami`, `kontak`, `assets`).

### 2. Deploy ke Vercel

1. Masuk ke [vercel.com](https://vercel.com), pilih **Add New -> Project**, lalu import repository GitHub Anda.
2. Pada pengaturan proyek:
   - **Framework Preset:** `Other`
   - **Root Directory:** biarkan `./` (jika isi folder `website/` ditaruh langsung di root repo) atau isi `website` (jika seluruh folder proyek utama yang di-push)
   - **Build Command:** kosongkan (static HTML)
   - **Output Directory:** kosongkan (atau `.`)
3. Klik **Deploy**.
4. Setelah mendapat domain live (misal `https://nama-domain-kamu.vercel.app`), perbarui URL domain pada `sitemap.xml` dan tag `<link rel="canonical">` di tiap file HTML agar sesuai domain produksi Anda, lalu daftarkan ke Google Search Console.
