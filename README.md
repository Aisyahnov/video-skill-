# Proyek Video

Workspace editing video dengan acuan gaya talking head, subtitle putih tebal, judul pink, serta kartu informasi dan overlay yang muncul mengikuti pembahasan.

## Struktur folder

- raw-footage/: rekaman mentah yang akan diedit.
- references/: video, screenshot, tautan, dan catatan referensi gaya.
- assets/audio/: musik, voiceover, dan efek suara.
- assets/images/: gambar dan elemen grafis.
- assets/fonts/: font untuk proyek.
- editing/: kode dan berkas proyek editing.
- outputs/: hasil render untuk ditinjau atau dipublikasikan.

## Status setup

Remotion, browser render, FFmpeg/FFprobe, dan Whisper.cpp beserta model multilingual sudah siap. Rekaman mentah belum tersedia. Proyek Remotion ada di folder editing; template bawaannya masih kosong.

## Langkah berikutnya

Klik ganda buka-editor.cmd untuk membuka editor. Untuk memeriksa alat, klik cek-tools.cmd. Nanti letakkan rekaman di raw-footage, lalu seret berkas video ke transkrip-video.cmd untuk membuat subtitle bahasa Indonesia. Panduan selengkapnya ada di SETUP.md.

## Skill gaya video

Pakai `$video-style-aisyah` untuk menerapkan koleksi gaya referensi. Instruksi utama ada di [SKILL.md](editing/.agents/skills/video-style-aisyah/SKILL.md), dengan sembilan referensi rinci untuk profil, sumber, visual, motion, subtitle/audio, workflow, prompt, review, dan demo aplikasi. Parameter angka merupakan preset usulan yang dapat disesuaikan.

Berkas skill utama disimpan di drive D. Folder skill Codex mengarah ke lokasi tersebut agar bisa ditemukan pada sesi berikutnya. Arsip portabel tersedia di outputs/skills/video-style-aisyah-v2.zip.

