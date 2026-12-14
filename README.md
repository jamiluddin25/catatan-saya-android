# Catatan Saya — proyek APK Android

Paket ini menyiapkan aplikasi web Catatan Saya untuk dibangun menjadi APK Android memakai GitHub Actions. Build dilakukan di server GitHub, jadi tidak perlu Android Studio di HP.

## Isi
- `www/` — file aplikasi: index.html, style.css, script.js
- `package.json` — dependensi Capacitor
- `capacitor.config.ts` — nama dan ID aplikasi
- `.github/workflows/build-apk.yml` — otomatis membangun APK saat push ke branch `main` atau dijalankan manual.

## Cara menggunakan dari HP Android
1. Buat repository GitHub baru bernama `catatan-saya-android`.
2. Pilih repository **Public** atau **Private** (keduanya bisa untuk GitHub Actions; batas menit/kuota bergantung akun).
3. Upload seluruh ISI folder proyek ini ke root repository. Pastikan folder `.github/workflows/` ikut terunggah.
4. Buka tab **Actions** pada repository. Jika diminta, aktifkan GitHub Actions.
5. Pilih workflow **Build APK Catatan Saya**, lalu tekan **Run workflow**. Alternatif: upload/commit file ke branch `main` untuk memicu build otomatis.
6. Tunggu sampai workflow selesai dengan tanda centang hijau.
7. Buka hasil run tersebut, gulir ke **Artifacts**, lalu unduh `CatatanSaya-APK`.
8. Ekstrak ZIP artifact, lalu buka `app-debug.apk` di HP untuk memasang. Jika Android meminta izin, izinkan browser/file manager memasang aplikasi dari sumber tersebut.

## Catatan penting
- Ini menghasilkan **APK debug** untuk pemasangan dan pengujian pribadi, bukan APK release siap Play Store.
- ID aplikasi: `com.catatansaya.app`.
- Catatan menggunakan localStorage WebView dengan key `catatan`. Data browser sebelumnya tidak otomatis dipindahkan ke aplikasi APK; ekspor/impor diperlukan jika ingin memindahkan catatan lama.
- Simpan cadangan catatan sebelum menghapus data aplikasi atau mencopot pemasangan.
- Jangan unggah API key, password, atau rahasia ke repository.
