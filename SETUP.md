# Setup Editing Video untuk Windows

## Membuka dan menggunakan proyek

1. Klik ganda buka-editor.cmd. Terminal perlu dibiarkan terbuka selama editor dipakai. Tutup server dengan Ctrl+C di terminal tersebut.
2. Klik cek-tools.cmd untuk memeriksa instalasi.
3. Simpan video mentah di raw-footage. Seret video ke transkrip-video.cmd untuk menghasilkan subtitle bahasa Indonesia di outputs/captions dalam format JSON dan SRT.
4. Periksa ejaan dan timing subtitle sebelum dimasukkan ke hasil edit.

Studio awal menggunakan komposisi kosong bawaan Remotion, MyComp. Tampilan hitam pada preview saat ini memang berasal dari template kosong; belum ada footage atau desain video yang dibuat.

## Alat yang tersedia

| Alat | Versi / konfigurasi | Lokasi |
| --- | --- | --- |
| Node.js | 22.20.0, sudah tersedia sebelumnya | Instalasi Windows yang sudah ada |
| npm | 10.9.3, sudah tersedia sebelumnya | Instalasi Node.js yang sudah ada |
| Git dan Chrome | Sudah tersedia sebelumnya | Instalasi Windows yang sudah ada |
| Remotion dan paket pendukung | 4.0.548 | editing/node_modules |
| React | 19.3.1 | editing/node_modules |
| Remotion Agent Skills | 14 skill resmi | editing/.agents/skills |
| FFmpeg dan FFprobe | n7.1, paket bawaan Remotion | editing/node_modules/@remotion/compositor-win32-x64-msvc |
| Browser render | Chrome Headless Shell 158.0.8127.2-remotion-v3 | editing/node_modules/.remotion |
| Whisper.cpp | 1.6.0, binari Windows x64 | tools/whisper-cpp |
| Model transkripsi | small multilingual, 487601967 byte | tools/whisper-cpp/ggml-small.bin |

FFmpeg dapat dijalankan melalui tools/ffmpeg.cmd dan FFprobe melalui tools/ffprobe.cmd. Paket FFmpeg bawaan Remotion menyediakan subset filter; kebutuhan filter tambahan dapat memerlukan distribusi FFmpeg terpisah.

Whisper.cpp 1.6.0 dipilih karena merupakan binari Windows siap pakai yang didukung installer integrasi Remotion. Ini bukan versi Whisper.cpp terbaru. CMake dan compiler C++ tidak diperlukan untuk menjalankan binari ini. Xcode merupakan alat khusus macOS dan tidak dipasang di Windows.

Node.js dan Chrome yang sudah ada tidak diganti. Paket proyek, cache npm proyek, model subtitle, dan browser render yang baru diunduh berada di drive D. Tidak ada perubahan PATH atau execution policy Windows.

## Perintah dari terminal

Jalankan perintah berikut dari D:\proyek-video\editing:

~~~powershell
npm.cmd run dev
npm.cmd run check:tools
npm.cmd run transcribe -- "D:\proyek-video\raw-footage\video.mp4"
~~~

Bahasa default adalah id. Untuk audio bahasa Inggris, tambahkan en setelah path sumber. Untuk deteksi bahasa, gunakan auto.

~~~powershell
npm.cmd run transcribe -- "D:\proyek-video\raw-footage\video.mp4" en
~~~

Transkripsi diproses lokal di CPU dengan empat thread. Model sudah diunduh saat setup. Proses tidak memakai API key atau mengunggah rekaman ke layanan transkripsi. JSON memakai tipe Caption Remotion agar dapat dipakai pada komposisi nanti. Perintah subtitle akan menolak menimpa hasil dengan nama yang sama; pindahkan hasil lama atau gunakan nama sumber yang berbeda untuk percobaan berikutnya.

Untuk memakai skill resmi bersama agen, buka folder editing sebagai folder proyek atau baca SKILL.md yang sesuai di editing/.agents/skills. Ketersediaan otomatisnya mengikuti konteks folder proyek pada sesi berikutnya.

## Pemeriksaan yang telah dilakukan

- Lint dan TypeScript berhasil.
- Remotion berhasil membundel proyek dan membaca komposisi melalui browser render.
- Seluruh paket Remotion yang terpasang konsisten pada versi 4.0.548.
- FFmpeg dan FFprobe berhasil dijalankan.
- Whisper.cpp berhasil mengenali sampel suara sintetis berbahasa Inggris yang dibuat lokal oleh Windows, lalu menghasilkan JSON dan SRT dengan timestamp valid.
- npm audit setelah perbaikan dependensi melaporkan nol kerentanan pada saat setup.

Kualitas subtitle bahasa Indonesia pada rekaman asli belum diuji karena footage belum tersedia. Sampel dan hasil pemeriksaan disimpan di work/checks, terpisah dari hasil video pengguna.

Dependensi ws dipin ke 8.23.1 melalui npm overrides untuk memperbaiki temuan yang muncul pada paket awal. Jangan menjalankan audit fix --force yang menawarkan penurunan Remotion ke versi mayor lama. Setelah pembaruan paket, jalankan kembali lint, pemeriksaan versi, dan uji editor.

## Sumber setup

- [Instalasi resmi Remotion](https://www.remotion.dev/docs)
- [Remotion Agent Skills](https://github.com/remotion-dev/skills)
- [Installer Whisper.cpp dan dukungan Windows](https://www.remotion.dev/docs/install-whisper-cpp/install-whisper-cpp)
- [Model Whisper.cpp](https://www.remotion.dev/docs/install-whisper-cpp/download-whisper-model)
- [Transkripsi melalui Whisper.cpp](https://www.remotion.dev/docs/install-whisper-cpp/transcribe)
- [Perbaikan dependensi ws](https://github.com/advisories/GHSA-37g9-w4hg-h9qr)
