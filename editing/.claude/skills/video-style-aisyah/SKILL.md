---
name: video-style-aisyah
description: "Merencanakan, membuat, mengedit, dan meninjau video dengan koleksi gaya referensi Aisyah: talking head, clean UI motion, morphing produk, editorial b-roll, showcase, dan demo aplikasi dengan kursor, zoom, serta narasi. Gunakan ketika diminta memakai gaya video referensi pengguna atau skill video-style-aisyah, termasuk pekerjaan Remotion di proyek-video."
---

# Gaya Video Aisyah

Buat video yang menyampaikan gagasan lewat tipografi, footage, dan gerakan yang saling mendukung. Referensi pengguna mencakup beberapa gaya, bukan satu template seragam. Bahasa percakapan dan penjelasan default adalah Indonesia; bahasa video mengikuti brief.

## Mulai dari kebutuhan yang sudah diketahui

Gunakan konsep, durasi, format, footage, dan koreksi yang sudah diberikan pengguna. Tanyakan hanya informasi yang benar-benar menghalangi pekerjaan. Jangan meminta brief ulang, persetujuan per adegan, atau referensi tambahan ketika bahan yang ada cukup.

- Permintaan analisis/skill: hasilkan analisis atau instruksi; jangan membuat video yang tidak diminta.
- Belum ada footage: masih bisa membuat naskah, storyboard, atau motion graphic dari aset yang tersedia sesuai permintaan. Jangan mengarang footage pribadi, data bukti, atau suara pengguna.
- Permintaan membuat/mengedit: kerjakan sampai kode dan preview dapat ditinjau. Storyboard merupakan alat kerja, bukan gerbang persetujuan tambahan.
- Ekspor MP4 mengikuti permintaan pengguna dan instruksi Remotion yang berlaku. Pembuatan skill tidak berarti meminta render video.

## Pilih satu profil utama

Baca [profiles.md](references/profiles.md), lalu pilih profil berdasarkan isi dan bahan. Sebutkan pilihan dalam satu kalimat; lanjutkan pekerjaan yang sudah diizinkan.

| Profil | Kebutuhan utama |
| --- | --- |
| `talking-head` | Orang berbicara; overlay memperjelas ucapan. |
| `clean-ui-story` | Cerita atau tutorial lewat jendela aplikasi, diagram, kartu, dan tipografi editorial. |
| `product-morph` | Menjelaskan proses dengan transformasi bentuk atau state produk. |
| `editorial-broll` | Wawancara/narasi, judul editorial, dan ilustrasi b-roll yang relevan. |
| `showcase-wrapper` | Mendemonstrasikan hasil editing di layar/perangkat; hanya jika diminta. |

Gabungkan teknik pendukung jika membantu cerita; pertahankan satu bahasa visual utama. Bentuk konten, rasio, warna, font, dan durasi tidak harus identik dengan referensi. Preferensi baru pengguna mengalahkan preset.

## Baca detail pada saat diperlukan

- Layout, warna, tipografi, safe area: [visual-system.md](references/visual-system.md) dan [style-tokens.json](assets/style-tokens.json).
- Animasi, perpindahan adegan, transformasi bentuk: [motion-recipes.md](references/motion-recipes.md).
- Subtitle, voiceover, sound design: [captions-audio.md](references/captions-audio.md).
- Pekerjaan di Remotion/Windows: [remotion-workflow.md](references/remotion-workflow.md).
- Demo web/aplikasi, koreografi kursor, zoom, serta hubungan aksi dan narasi: [web-app-demos.md](references/web-app-demos.md). Teknik perekaman ini dapat dipadukan dengan profil utama; tidak menambah kewajiban memasang engine lain.
- Menulis prompt/brief atau memberi instruksi revisi: [prompt-patterns.md](references/prompt-patterns.md).
- Meninjau hasil: [quality-review.md](references/quality-review.md).
- Menambah referensi atau menjelaskan asal keputusan: [source-analysis.md](references/source-analysis.md).

## Invarian gaya

1. Ada satu fokus utama pada setiap beat. Satu headline, satu bukti utama, dan caption yang tidak bersaing.
2. Gerakan memperjelas hubungan: pilihan berubah menjadi hasil, kartu mengarah ke detail, atau penekanan muncul pada frasa yang relevan. Jangan menambahkan gerakan hanya untuk mengisi layar.
3. Untuk footage orang, wajah dan gestur penting tetap terbaca. Untuk UI, bagian yang sedang dijelaskan harus cukup besar untuk dilihat di telepon.
4. Pertahankan isi ucapan, negasi, angka, dan konteks. Subtitle dan b-roll tidak boleh mengubah maksud pembicara.
5. Kontras, whitespace, ukuran huruf, dan waktu baca lebih penting daripada jumlah efek. Tinggalkan gerakan sejenak ketika penonton perlu memahami informasi.
6. Mockup perangkat, UI TikTok, watermark, timeline editor dalam rekaman, avatar Luna, dan logo kreator merupakan konteks sumber. Jangan otomatis memasukkannya ke video pengguna.
7. Gunakan aset pengguna atau aset yang hak pakainya jelas. Referensi gaya bukan persediaan rekaman, musik, suara, maskot, atau identitas untuk disalin.

## Bedakan bukti dan pilihan desain

Video referensi ditinjau melalui frame, subtitle, dan caption halaman. Audio sumber belum dianalisis langsung, dan interval sampling tidak membuktikan durasi setiap gerakan. Repo tambahan ditinjau melalui dokumentasi dan kode, tanpa menjalankan engine-nya. Jangan mengklaim BPM, easing, font asli, volume, sinkronisasi suara, atau kompatibilitas runtime yang belum diuji.

Seluruh angka di token dan resep merupakan **preset implementasi usulan**, bukan hasil pengukuran persis video sumber. Labeli keputusan sebagai observasi sumber, inferensi, atau usulan ketika pembedaan itu memengaruhi kesimpulan.

## Artefak yang membantu implementasi

Gunakan [shot-plan.example.json](assets/shot-plan.example.json) sebagai struktur opsional jika proyek memerlukan beberapa adegan, klip, atau cue. Isinya contoh latihan, bukan naskah pengguna. Validasi dengan:

```powershell
node <folder-skill>/scripts/validate-shot-plan.cjs <path-shot-plan.json>
```

Validator memeriksa rentang waktu, event, bounds, dan pemetaan klip. Hasil valid tidak membuktikan kualitas visual atau audio. Lakukan pemeriksaan preview yang dijelaskan di [quality-review.md](references/quality-review.md).

Simpan keputusan proyek dan timestamp media bersama proyek yang sedang dikerjakan, bukan di skill global. Perbarui skill hanya ketika pengguna meminta perubahan gaya atau penambahan referensi.
