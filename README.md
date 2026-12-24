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
