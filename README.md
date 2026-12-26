# Smart Absensi SD Negeri 57 OKU

## 1. Backend (Google Apps Script)
1. Buat **proyek Apps Script baru** di script.google.com (jangan pakai proyek SDN 56 agar datanya tidak tercampur).
2. Tempel isi `apps-script/Code.gs`, lalu Simpan.
3. Deploy > New deployment > Web app. Execute as: **Me**, Who has access: **Anyone**. Berikan izin.
4. Salin URL yang berakhiran `/exec`, tempel ke `config.js`.

## 2. GitHub
1. github.com > New repository `absensi-sdn57oku` (pilih Private).
2. "uploading an existing file", seret semua isi folder ini (hasil ekstrak ZIP), lalu Commit.

## 3. Vercel
1. vercel.com > login dengan GitHub > Add New > Project > Import repository tadi.
2. Framework Preset: **Other**, tanpa build command > Deploy.

## Setelah online
- Buka Mode Admin (ketuk judul 4x), login PIN `123456`, lalu **segera ganti PIN**.
- Atur titik GPS sekolah, nama kepala sekolah, dan jam kerja di Pengaturan.
- Izinkan akses kamera dan lokasi di HP.

## Mode Face Recognition
1. Login Admin > Data GTK > tombol ikon wajah > Rekam 3 Sampel (hijau = sudah terdaftar).
2. Setelah semua terdaftar: Pengaturan > Mode Face Recognition > Aktif.
3. Terlalu sering ditolak? Naikkan `FACE_THRESHOLD` di Code.gs (mis. 0.55). Ingin lebih ketat, turunkan.

**Update dari versi sebelumnya:** ganti isi Code.gs, lalu Deploy > Manage deployments > Edit > New version > Deploy (URL tetap).
Ganti `index.html` di GitHub (Vercel otomatis deploy ulang). Jangan timpa `config.js` yang sudah berisi URL.

## Versi 3: update
1. Apps Script: ganti Code.gs, lalu Deploy > Manage deployments > Edit > New version.
2. GitHub: unggah semua file KECUALI config.js (punya Anda sudah berisi URL). Vercel deploy otomatis.

## Pasang di HP
- Android (Chrome): buka alamat Vercel > "Pasang Aplikasi", atau menu titik tiga > Instal aplikasi.
- iPhone (Safari): tombol Bagikan > Tambahkan ke Layar Utama.
- Butuh internet untuk absen.
