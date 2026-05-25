# 🌌 KOSMOS — Ensiklopedia Luar Angkasa Interaktif

## Deskripsi

KOSMOS adalah web interaktif bertema luar angkasa dengan tampilan gelap yang memukau. Fitur lengkap:

- **📚 Ensiklopedia** — 20+ entri tentang bulan purnama, bintang, komet, dan galaksi
- **🎴 Gacha Card** — Buka paket kartu kosmik dengan sistem rarity
- **💾 Koleksi** — Lihat dan kelola semua kartu yang sudah dikumpulkan

---

## 📂 Struktur File

```
kosmos-explorer/
│
├── index.html     ← Halaman utama (struktur HTML)
├── style.css      ← Semua styling & animasi
├── data.js        ← Database konten luar angkasa
├── app.js         ← Logika aplikasi (navigasi, gacha, koleksi)
└── README.md      ← Panduan ini
```

---

## 🚀 Cara Menjalankan (Super Mudah!)

### Metode 1 — Buka Langsung (Paling Cepat)

1. Download/extract semua file ke satu folder
2. **Double-click** file `index.html`
3. Browser akan membuka aplikasi secara otomatis ✅

> ⚠️ **Catatan**: Beberapa browser (Chrome) membatasi LocalStorage saat membuka file langsung. Jika koleksi tidak tersimpan, gunakan Metode 2.

---

### Metode 2 — Pakai VS Code + Live Server (Direkomendasikan)

**Langkah 1: Install VS Code**
- Download di https://code.visualstudio.com/
- Install seperti biasa

**Langkah 2: Install Extension Live Server**
- Buka VS Code
- Klik ikon Extensions di sidebar kiri (atau tekan `Ctrl+Shift+X`)
- Search "Live Server" (by Ritwick Dey)
- Klik Install

**Langkah 3: Buka Proyek**
- Di VS Code: File → Open Folder → Pilih folder `kosmos-explorer`

**Langkah 4: Jalankan**
- Klik kanan `index.html` di Explorer VS Code
- Pilih **"Open with Live Server"**
- Browser otomatis terbuka di `http://127.0.0.1:5500` ✅

---

### Metode 3 — Pakai Python (Jika sudah install Python)

Buka terminal/command prompt di folder `kosmos-explorer`:

**Python 3:**
```bash
python -m http.server 8080
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8080
```

Kemudian buka browser ke: `http://localhost:8080` ✅

---

### Metode 4 — Pakai Node.js (Jika sudah install Node)

```bash
# Install serve secara global (sekali saja)
npm install -g serve

# Masuk ke folder proyek
cd kosmos-explorer

# Jalankan server
serve .
```

Buka browser ke URL yang tampil (biasanya `http://localhost:3000`) ✅

---

## 🎮 Cara Pakai Aplikasi

### 🌌 Ensiklopedia
- Klik tab **"Ensiklopedia"** di navbar atas
- Gunakan filter kategori: Semua / Bulan Purnama / Bintang / Komet / Galaksi
- Gunakan kotak pencarian untuk cari nama benda langit
- Klik **"Baca Selengkapnya"** untuk membuka modal detail lengkap

### ✨ Buka Paket (Gacha)
- Klik tab **"Buka Paket"** di navbar
- Klik **"Buka 1 Kartu"** atau **"Buka 5 Kartu"**
- Tunggu animasi flip kartu selesai
- Klik **"Simpan ke Koleksi"** untuk menyimpan kartu yang didapat

### 📚 Koleksi
- Klik tab **"Koleksi"** di navbar
- Lihat statistik dan progres koleksimu
- Filter kartu berdasarkan rarity (Common/Rare/Epic/Legendary)
- Klik kartu untuk melihat detail lengkap

---

## 🃏 Sistem Rarity

| Rarity     | Warna  | Peluang | Bintang |
|------------|--------|---------|---------|
| Common     | Abu-abu | 50%     | ★       |
| Rare       | Biru   | 30%     | ★★      |
| Epic       | Ungu   | 15%     | ★★★     |
| Legendary  | Emas   | 5%      | ★★★★    |

---

## 📋 Daftar Konten

### 🌕 Bulan Purnama (12 + spesial)
- Wolf Moon (Januari) — Common
- Snow Moon (Februari) — Common
- Worm Moon (Maret) — Common
- **Pink Moon (April)** — Rare ← Yang populer!
- Flower Moon (Mei) — Rare
- Strawberry Moon (Juni) — Rare
- Buck Moon (Juli) — Common
- Sturgeon Moon (Agustus) — Common
- **Harvest Moon (September/Oktober)** — Epic
- Hunter's Moon (Oktober) — Rare
- Beaver Moon (November) — Common
- Cold Moon (Desember) — Rare
- **Blue Moon** — Epic
- **Blood Moon** — Legendary
- **Super Moon** — Epic

### ⭐ Bintang
- **Sirius** — Legendary
- **Betelgeuse** — Legendary
- Polaris — Epic
- Vega — Epic
- Antares — Rare
- Proxima Centauri — Epic
- **Matahari** — Legendary
- Rigel — Rare

### ☄️ Komet & Asteroid
- **Komet Halley** — Legendary
- Komet NEOWISE — Epic
- Apophis — Epic

### 🌀 Galaksi
- **Bima Sakti** — Legendary
- Andromeda — Epic
- **Lubang Hitam M87*** — Legendary

---

## 💾 Penyimpanan Data

Koleksi kartu disimpan di **LocalStorage** browser. Ini berarti:
- ✅ Data tetap ada meskipun browser ditutup
- ✅ Data tersimpan per browser/perangkat
- ❌ Data akan hilang jika browser history/data dihapus
- ❌ Data tidak sync antar perangkat

---

## 🛠️ Kustomisasi

Ingin menambah konten? Edit file `data.js`:

```javascript
{
  id: "nama_unik",          // ID unik tanpa spasi
  name: "Nama Tampil",      // Nama yang ditampilkan
  subtitle: "Subjudul",     // Keterangan singkat
  category: "bulan",        // bulan / bintang / komet / galaksi
  emoji: "🌕",              // Emoji utama
  color: "#ffcc80",         // Warna latar kartu (hex)
  rarity: "rare",           // common / rare / epic / legendary
  description: "...",       // Deskripsi panjang
  facts: ["Fakta 1", "..."],// Array fakta menarik
  visual: "🌕✨🌟"          // Dekorasi visual emoji
}
```

---

## 🌐 Kompatibilitas Browser

| Browser | Status |
|---------|--------|
| Chrome 90+ | ✅ Penuh |
| Firefox 88+ | ✅ Penuh |
| Edge 90+ | ✅ Penuh |
| Safari 14+ | ✅ Penuh |
| Mobile Chrome | ✅ Responsif |
| Mobile Safari | ✅ Responsif |

---

## ❓ Troubleshooting

**Koleksi hilang setelah ditutup browser?**
→ Gunakan server lokal (Metode 2/3/4), bukan buka file langsung

**Font tidak muncul?**
→ Pastikan ada koneksi internet (font diload dari Google Fonts)

**Animasi bintang tidak muncul?**
→ Pastikan JavaScript aktif di browser

**Tampilan berantakan?**
→ Gunakan browser versi terbaru

---

Selamat menjelajah semesta! 🚀🌌
