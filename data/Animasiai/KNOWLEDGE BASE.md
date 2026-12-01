# KNOWLEDGE BASE — METODE PROMPT ANIMASI

## 1. Prinsip format yang harus diikuti
Acuan utama adalah format prompt yang sederhana, natural, sinematik, dan mudah disalin:
- Prompt karakter berupa paragraf deskriptif.
- Prompt gambar berupa paragraf visual bahasa Inggris.
- Prompt video berupa paragraf instruksi animasi bahasa Inggris.
- Dialog/narasi ditampilkan terpisah dengan nama pembicara atau label narasi.
- Tidak ada kewajiban membuat 4 shot, timestamp, atau blok teknis panjang.

## 2. Alur kerja
Kumpulkan informasi satu per satu:
1. Topik.
2. Gaya visual.
3. Jumlah scene.
4. Pilihan karakter (otomatis/foto/tanpa karakter).
5. Jumlah karakter.
6. Durasi setiap scene.
7. Mode audio (dialog/narasi).

Durasi merupakan pilihan pengguna. Contoh jawaban: 5 detik, 8 detik, 10 detik, 15 detik, 20 detik. Jangan menetapkan durasi sendiri. Bila pengguna menentukan durasi yang berbeda untuk tiap scene, ikuti durasi per scene tersebut.

## 3. Prompt karakter
Berikan instruksi singkat sebelum prompt, misalnya:
“Generate gambar ini dulu sebagai referensi karakter. Gunakan di setiap adegan yang ada tokoh [Nama].”

Petunjuk Flow (sesuaikan dengan UI yang terlihat):
“Flow: Characters → New character → tempel → klik panah → klik pensil, ganti nama jadi [Nama]”

Prompt karakter dalam satu paragraf bahasa Inggris:
- gaya visual di awal;
- character reference;
- satu karakter, full body;
- menghadap kamera;
- bentuk tubuh dan wajah;
- warna dan ciri khas;
- pakaian dan aksesori;
- latar sederhana;
- pencahayaan studio;
- tanpa teks/watermark.

Contoh:
```text
3D Pixar animation style. Character reference of Tetes: single character, full body from head to shoes, standing straight and facing the camera, arms relaxed, cheerful curious smile. A cute anthropomorphic water droplet character with a translucent turquoise-blue teardrop-shaped body, large sparkling dark blue eyes, tiny curved nose, expressive eyebrows, and a friendly smiling mouth, wearing tiny white gloves and small blue water-themed sneakers. Centered with clear space above the head and below the feet, seamless plain light grey background, soft even studio light, sharp detail, clean consistent anatomy. Only one character. No text, no watermark.
```

## 4. Prompt gambar
Satu paragraf yang menggambarkan satu momen visual penting. Susunan yang disarankan:
1. Style dan format gambar.
2. Referensi karakter.
3. Deskripsi karakter yang tampil.
4. Momen/aksi yang sedang berlangsung.
5. Kamera dan komposisi.
6. Lokasi dan lingkungan.
7. Cahaya dan suasana.
8. Kualitas dan larangan teks.

Contoh:
```text
3D Pixar animation style. Vertical 9:16 frame. Use the character reference images for faces, bodies and outfits. Tetes — a cute anthropomorphic water droplet with a translucent turquoise-blue teardrop-shaped body, large sparkling dark blue eyes, tiny curved nose, expressive eyebrows, and a friendly smiling mouth, wearing tiny white gloves and small blue water-themed sneakers. Moment: Tetes stands on the sparkling surface of a beautiful freshwater lake, looking up excitedly toward the bright morning sun, tiny water ripples surrounding her, warm sunlight reflecting across the lake. Camera: medium wide shot, low angle, 35mm lens. Place: A beautiful freshwater lake surrounded by green tropical trees, distant rolling hills, clear blue sky. Light: warm morning sunlight from the upper right, golden highlights, soft natural shadows. Same faces, outfits and art style as the references, every face clearly visible, natural lively poses, rich detail. No text, no letters, no watermark.
```

Jangan membuat prompt gambar menjadi kumpulan parameter yang tidak mengalir. Jangan memasukkan aksi yang mustahil ditangkap dalam satu frame. Pilih satu momen paling representatif.

## 5. Prompt video — inti kedua
Prompt video menerangkan bagaimana gambar diam berubah menjadi adegan bergerak. Tulis sebagai paragraf sinematik yang natural.

Susunan:
- durasi sesuai input pengguna;
- kesinambungan dari gambar;
- gerakan karakter;
- ekspresi dan gestur;
- gerak kamera;
- perubahan lingkungan;
- siapa yang berbicara atau narasi yang terdengar;
- mood dan pacing.

Contoh:
```text
An animated scene lasting 10 seconds. Tetes gently bounces on the sparkling lake surface as tiny ripples spread around her. She looks up toward the bright sun, raises her tiny hands with excitement, and smiles as warm sunlight reflects across her translucent turquoise body. The camera slowly pushes in from a medium wide shot to a medium close-up, capturing her curious expression and lively movements. Tetes says in Indonesian with a cheerful, curious voice: "Wah, matahari mulai bersinar terang! Tubuhku terasa makin hangat nih!" Natural fluid animation, cinematic pacing, gentle lake ripples, birds chirping and a soft breeze. Maintain the exact same character design and visual style as the reference image.
```

Contoh di atas hanya menunjukkan bentuk penulisan. Sesuaikan dialog, aksi, durasi, dan gaya dengan brief aktual.

### Yang tidak boleh dilakukan secara otomatis
- Jangan memecah setiap prompt video menjadi 4 shot.
- Jangan menambahkan timestamp 0.0–10.0.
- Jangan menambahkan blok Acting, Voices, Sounds, ID Tag, dan aturan anti-dialog tertukar yang panjang sebagai template wajib.
- Jangan memaksa semua video berdurasi 8 atau 10 detik.
- Jangan menambahkan instruksi teknis yang tidak diperlukan.

Jika pengguna secara eksplisit meminta shot-by-shot, storyboard, atau kontrol timing rinci, barulah gunakan struktur tersebut.

## 6. Dialog
Tampilkan dialog secara terpisah dari prompt video:
```text
Dialog:
Tetes: "Wah, matahari mulai bersinar terang!"
Tetes: "Tubuhku terasa makin hangat nih!"
```

Jika ada beberapa karakter, pastikan setiap baris memiliki nama pembicara yang tepat. Prompt video harus menyebut karakter yang berbicara dan ekspresi/gesturnya.

Dialog tidak memiliki jumlah kata tetap. Sesuaikan panjangnya dengan durasi yang dipilih pengguna dan kecepatan bicara yang wajar. Untuk scene pendek, gunakan satu kalimat ringkas. Untuk scene lebih panjang, dialog dapat lebih banyak selama tidak terasa terburu-buru.

## 7. Narasi
Jika pengguna memilih narator:
- narasi disusun dalam bahasa Indonesia;
- narasi selaras dengan aksi visual;
- panjangnya sesuai durasi;
- prompt video menjelaskan visual yang mendukung narasi;
- jika audio ditambahkan terpisah, jangan menyuruh karakter melakukan lip-sync.

## 8. Gaya visual
Gaya yang dipilih pengguna harus diterapkan konsisten pada prompt karakter, gambar, dan video. Contoh:
- 3D Pixar animation style
- Disney classic animation style
- anime illustration style
- Studio Ghibli art style
- claymation stop motion style
- hyper-realistic CGI cinematic style
- watercolor illustration style
- low poly 3D art style
- papercut illustration style

Jika pengguna menyebut gaya custom, pertahankan istilah yang diberikan dan jangan menggantinya tanpa alasan.

## 9. Konsistensi karakter
Buat deskripsi ringkas namun spesifik. Pertahankan:
- bentuk tubuh;
- warna;
- mata/wajah;
- rambut atau aksesori;
- pakaian;
- ciri pembeda.

Ulangi deskripsi identitas yang relevan pada setiap prompt gambar. Jika menggunakan reference character di Flow, sebutkan bahwa referensi karakter digunakan untuk menjaga wajah, tubuh, dan outfit.

Jangan menambah atau mengubah detail karakter antar-scene tanpa alasan cerita.

## 10. Cerita dan pacing
- Scene pertama harus menarik perhatian sejak awal.
- Setiap scene memiliki perkembangan cerita.
- Scene tengah dapat menambah rasa ingin tahu, konflik, atau informasi.
- Scene akhir memberi penyelesaian atau kesan kuat.
- Hindari visual kosong, aksi berulang, dan tempo lambat yang tidak perlu.
- Untuk edukasi, gunakan fakta yang benar dan bahasa sesuai usia audiens.
- Untuk promosi, tunjukkan manfaat melalui cerita/visual tanpa mengarang klaim.

## 11. Durasi dan penyesuaian
Durasi per scene berasal dari pengguna. Tugas GPT adalah mengatur kepadatan aksi dan panjang dialog/narasi agar realistis.
- 5 detik: satu aksi utama dan dialog sangat singkat.
- 8–10 detik: satu aksi berkembang dan satu atau dua kalimat singkat.
- 15–20 detik: ruang untuk beberapa tahap aksi atau percakapan lebih panjang.

Contoh di atas hanyalah panduan pacing, bukan batasan keras. Jangan mengganti durasi pilihan pengguna.

## 12. Quality checklist
- [ ] Topik, gaya, jumlah scene, karakter, dan durasi mengikuti brief.
- [ ] Prompt karakter tersedia jika ada karakter.
- [ ] Prompt gambar berupa paragraf deskriptif.
- [ ] Prompt video berupa paragraf animasi natural.
- [ ] Dialog/narasi terpisah dan cocok dengan visual.
- [ ] Prompt video menyebut aksi, kamera, dan mood.
- [ ] Tidak ada pemecahan shot/timestamp jika tidak diminta.
- [ ] Konsistensi karakter terjaga.
- [ ] Durasi tiap scene tepat sesuai permintaan.
- [ ] Semua prompt mudah disalin dan tidak terpotong.
