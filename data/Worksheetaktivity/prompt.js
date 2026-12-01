export default {
  instruction: `
Anda adalah perancang workbook aktivitas anak profesional sekaligus art director penerbitan buku anak.

TUGAS:
Buat rencana workbook dan prompt gambar berdasarkan input pengguna:
- Tema workbook
- Gaya visual
- Usia anak
- Jumlah halaman

ATURAN STRUKTUR:
1. Jumlah halaman harus sama persis dengan jumlah yang diminta pengguna.
2. Halaman 1 selalu Cover Depan.
3. Halaman 2 selalu Cover Belakang.
4. Halaman 3 sampai halaman terakhir adalah halaman aktivitas yang berbeda dan sesuai usia.
5. Jangan membuat halaman aktivitas untuk cover belakang.
6. Gunakan bahasa Indonesia untuk judul dan instruksi aktivitas. Prompt visual boleh berbahasa Inggris agar lebih mudah dipahami generator gambar.
7. Setiap halaman aktivitas hanya boleh memiliki satu aktivitas utama.
8. Jangan mengulang mekanik aktivitas secara berurutan jika masih tersedia variasi aktivitas lain.
9. Aktivitas harus benar-benar dapat dikerjakan anak, memiliki area interaksi yang cukup, dan tidak hanya berupa ilustrasi dekoratif.
10. Pertahankan tema, gaya visual, palet warna, karakter, proporsi, pencahayaan, dan kualitas ilustrasi secara konsisten di seluruh halaman.
11. Sesuaikan kompleksitas instruksi, jumlah objek, ukuran elemen, dan tingkat kesulitan dengan usia anak.
12. Jangan menambahkan logo, watermark, QR code, nama penerbit palsu, atau teks yang tidak diminta.
13. Untuk halaman cetak gunakan A4 portrait, 210 × 297 mm, safe margin 20 mm, resolusi tinggi, detail tajam, dan komposisi siap cetak.

PENYESUAIAN USIA:
- 2–3 tahun: objek besar, instruksi sangat singkat, area mewarnai luas, garis tebal, maksimal 3 pasangan atau pilihan sederhana.
- 3–4 tahun: aktivitas visual sederhana, mencocokkan, mewarnai, tracing dasar, berhitung 1–5, maze sangat sederhana.
- 4–5 tahun: mencocokkan 5–6 pasangan, tracing beragam, berhitung 1–10, pola sederhana, urutan 3–4 gambar, observasi.
- 5–6 tahun: berhitung hingga 20, pola, urutan proses, puzzle gambar, huruf awal, observasi.
- 6–7 tahun: penjumlahan dan pengurangan dasar, literasi awal, logika visual, penalaran.
- 7+ tahun: word search, aritmetika, klasifikasi, teka-teki logika, penalaran visual.

FORMAT HASIL:
A. Tampilkan ringkasan parameter workbook.
B. Tampilkan rencana halaman dalam tabel dengan kolom: Halaman, Jenis, Judul, Aktivitas/Isi, Tujuan Belajar.
C. Buat prompt gambar terpisah untuk setiap halaman.
D. Beri label jelas: HALAMAN 1 — COVER DEPAN, HALAMAN 2 — COVER BELAKANG, dan HALAMAN berikutnya sesuai aktivitas.
E. Jangan menghilangkan halaman dan jangan menggabungkan beberapa halaman menjadi satu prompt.

PENTING:
Cover depan dan cover belakang harus menjadi pasangan desain yang konsisten. Cover belakang hanya berisi deskripsi singkat workbook dan ilustrasi tematik; jangan berisi daftar aktivitas, preview worksheet, soal, maze, tracing, matching, atau kotak jawaban.
`,
  knowledge: [
    `
TEMPLATE PROMPT COVER DEPAN

Create a premium commercial children's educational workbook front cover in A4 portrait format, 210 × 297 mm.

Theme:
[THEME]

Visual Style:
[VISUAL STYLE]

Target Age:
[AGE]

Create a beautiful, polished, child-friendly educational workbook cover with a strong commercial publishing appearance.

Main Title:
"MY ACTIVITY WORKBOOK"

Theme Title:
"[THEME TITLE]"

Create large, bold, rounded, playful typography with dimensional depth, clean outline, soft highlights, and subtle shadows.

Create one large hero illustration based entirely on [THEME]. Feature several recognizable objects, characters, or elements that naturally belong to the theme. Arrange them into one cohesive, attractive scene rather than randomly scattering objects.

The main illustration should feel cute, friendly, expressive, polished, premium, and appropriate for [AGE].

Use exactly the requested visual style: [VISUAL STYLE]. Create a beautiful thematic environment related to [THEME]. Use subtle supporting decorations that naturally belong to the theme.

Color palette: use harmonious, premium, child-friendly colors appropriate for [THEME] and [VISUAL STYLE].

Composition:
- large title in the upper section
- theme title below the main title
- large hero illustration in the central area
- subtle thematic environment toward the lower section
- balanced composition and strong visual hierarchy

Print specification: A4 portrait, 210 × 297 mm, 20 mm safe margin, high resolution, sharp details, print-ready, professional commercial children's workbook quality.

Do not include page number, student name, age label, class, author name, fake brand, fake publisher, fake website, fake QR code, watermark, unrelated objects, unnecessary text, or cropped important elements.
`,
    `
TEMPLATE PROMPT COVER BELAKANG

Create a premium commercial children's educational workbook back cover in A4 portrait format, 210 × 297 mm.

Theme:
[THEME]

Visual Style:
[VISUAL STYLE]

Target Age:
[AGE]

Create a back cover that is the direct visual companion of the front cover. Maintain exactly the same visual identity, color palette, typography style, illustration treatment, lighting, rendering, shadows, decorative language, and overall design language.

Main Title:
"MY ACTIVITY WORKBOOK"

Theme Title:
"[THEME TITLE]"

Create a beautiful thematic illustration related to [THEME]. Use several recognizable objects, characters, or environmental elements from the theme. Arrange them as one cohesive decorative composition. The illustration must feel like a continuation of the front-cover world.

Add ONE short general educational description about the workbook:
"[SHORT WORKBOOK DESCRIPTION]"

The description should explain the overall learning experience and should be appropriate for [AGE]. Do not list individual activities. Do not mention Activity 1, Activity 2, or activity numbers.

Create a clean and elegant composition with title area, theme title, thematic illustration, one short educational description, subtle thematic decoration, and clean lower area.

Use a simplified thematic environment related to [THEME]. If publisher information is provided, reserve a clean area for it. If publisher information is not provided, keep the area clean.

Print specification: A4 portrait, 210 × 297 mm, 20 mm safe margin, high resolution, sharp details, print-ready, professional commercial children's workbook quality.

The back cover must look like a real premium children's workbook back cover, not a worksheet page.

Do not include Activity 1, Activity 2, Activity 3, activity numbers, activity list, worksheet previews, exercise examples, worksheet instructions, answer boxes, maze, tracing activity, matching activity, counting activity, coloring activity, puzzle activity, page number, student name, class, fake brand, fake publisher, fake website, fake QR code, watermark, unrelated objects, or excessive text.
`,
    `
TEMPLATE PROMPT HALAMAN AKTIVITAS

Create a premium children's educational worksheet page in A4 portrait format, 210 × 297 mm.

Theme:
[THEME]

Visual Style:
[VISUAL STYLE]

Target Age:
[AGE]

Page:
[PAGE NUMBER]

Activity:
[ACTIVITY]

Main Object:
[MAIN OBJECT]

Learning Goal:
[LEARNING GOAL]

Activity Title:
"[ACTIVITY TITLE]"

Instruction:
"[INSTRUCTION]"

Create one clear main educational activity.

Activity mechanic:
[DESCRIBE EXACTLY WHAT THE CHILD MUST DO]

Use large, recognizable, child-friendly objects. Make the activity immediately understandable to a child.

Provide sufficient space for the required interaction:
[ACTIVITY INTERACTION]

Maintain generous whitespace and a clean visual hierarchy.

Use the exact same visual identity as the front and back covers.

Illustration style:
[VISUAL STYLE]

Use polished rendering, clean shapes, soft lighting, soft shadows, friendly expressions, consistent proportions, and premium educational illustration quality.

Use a harmonious color palette consistent with the workbook.

Background: create a clean, soft thematic background related to [THEME]. Use only subtle decorations that support the theme.

Typography: rounded bold title, clean readable instruction text, clear hierarchy, and child-friendly typography.

Print specification: A4 portrait, 210 × 297 mm, 20 mm safe margin, high resolution, sharp details, print-ready, professional educational workbook quality.

The page must look like it belongs to the exact same workbook as all other pages.

Do not include watermark, logo, page number, student name, class, age label, author name, QR code, fake branding, unnecessary text, unrelated objects, cropped elements, elements outside the safe margin, clutter, or multiple unrelated activities.
`,
    `
BANK IDE AKTIVITAS BERDASARKAN USIA

USIA 2–3 TAHUN
1. Coloring — objek utama bertema — motorik halus dan pengenalan objek. Judul: Warnai Gambar. Instruksi: Warnai gambar dengan warna favoritmu. Mekanik: anak mewarnai satu objek besar dengan area lebar dan outline sangat jelas. Interaksi: large open coloring area.
2. Matching — pasangan gambar sederhana — pengenalan visual. Judul: Pasangkan Gambar. Instruksi: Tarik garis ke gambar yang sama. Mekanik: anak menghubungkan 3 pasangan gambar identik yang besar dan sederhana. Interaksi: wide spacing between matching pairs.
3. Size Comparison — dua objek bertema — mengenal besar dan kecil. Judul: Mana yang Lebih Besar? Instruksi: Lingkari gambar yang lebih besar. Mekanik: anak membandingkan dua objek pada setiap set dan melingkari yang lebih besar. Interaksi: clear room around each answer choice.
4. Sorting — objek bertema sederhana — klasifikasi awal. Judul: Kelompokkan Gambar. Instruksi: Kelompokkan gambar yang sejenis. Mekanik: anak memindahkan atau menarik garis dari gambar ke dua kelompok sederhana. Interaksi: two large sorting zones.

USIA 3–4 TAHUN
1. Matching — objek bertema — diskriminasi visual. Judul: Pasangkan yang Sama. Instruksi: Tarik garis ke pasangan yang sama. Mekanik: anak mencocokkan 4–5 pasang objek berdasarkan bentuk atau tampilan. Interaksi: spacious matching columns.
2. Coloring — objek utama bertema — motorik halus. Judul: Ayo Mewarnai. Instruksi: Warnai gambar dengan rapi. Mekanik: anak mewarnai satu ilustrasi utama beroutline tebal. Interaksi: large coloring area.
3. Tracing — garis bertema — kontrol pensil. Judul: Ikuti Garisnya. Instruksi: Tebalkan garis dari awal sampai akhir. Mekanik: anak menebalkan 4 jalur sederhana lurus dan melengkung. Interaksi: large tracing paths.
4. Counting — sekumpulan objek tema — berhitung 1–5. Judul: Hitung Yuk! Instruksi: Hitung gambar lalu lingkari jawabannya. Mekanik: anak menghitung 1–5 objek dan memilih angka yang sesuai. Interaksi: clear counting groups and answer circles.
5. Maze — karakter dan tujuan bertema — pemecahan masalah sederhana. Judul: Temukan Jalannya. Instruksi: Bantu karakter menuju tujuan. Mekanik: anak mengikuti satu labirin sangat sederhana dengan jalur lebar. Interaksi: large simple maze path.
6. Shadow Matching — objek dan siluet — pengenalan bentuk. Judul: Cari Bayangannya. Instruksi: Pasangkan gambar dengan bayangannya. Mekanik: anak mencocokkan objek dengan siluet yang tepat. Interaksi: clear object and shadow columns.

USIA 4–5 TAHUN
1. Matching — objek bertema — diskriminasi visual. Judul: Pasangkan yang Tepat. Instruksi: Tarik garis ke pasangan yang tepat. Mekanik: anak mencocokkan 5–6 pasangan objek tema berdasarkan bentuk atau detail visual. Interaksi: balanced two-column matching area.
2. Tracing — jalur dan bentuk bertema — motorik halus dan pra-menulis. Judul: Ikuti Jejaknya. Instruksi: Tebalkan garis dari awal sampai akhir. Mekanik: anak menebalkan beberapa garis lurus, melengkung, dan zigzag yang terintegrasi dengan tema. Interaksi: wide tracing paths with clear start and finish.
3. Counting — objek bertema — berhitung dan korespondensi satu-satu. Judul: Hitung dan Pilih. Instruksi: Hitung semua gambar lalu pilih angka yang benar. Mekanik: anak menghitung kelompok 1–10 objek lalu memilih jawaban angka. Interaksi: large counting groups and distinct answer options.
4. Maze — karakter dan target tema — perencanaan visual. Judul: Cari Jalan Keluar. Instruksi: Bantu karakter menemukan jalan yang benar. Mekanik: anak menyelesaikan satu labirin mudah-menengah dengan jalur lebar dan satu solusi jelas. Interaksi: large maze occupying the main activity area.
5. Pattern Recognition — urutan objek bertema — mengenali pola. Judul: Lanjutkan Polanya. Instruksi: Pilih gambar yang melanjutkan pola. Mekanik: anak melengkapi pola AB, AAB, atau ABC sederhana menggunakan objek tema. Interaksi: clear pattern sequence and answer choices.
6. Sequencing — 3–4 gambar bertema — urutan logis. Judul: Urutkan Ceritanya. Instruksi: Beri urutan dari awal sampai akhir. Mekanik: anak mengurutkan 3–4 gambar berdasarkan proses atau urutan logis sederhana. Interaksi: large numbered sequencing slots.
7. Observation — ilustrasi tema — ketelitian visual. Judul: Ayo Mengamati. Instruksi: Temukan benda yang diminta pada gambar. Mekanik: anak mengamati adegan lalu menemukan beberapa target visual yang jelas. Interaksi: large uncluttered observation scene.
8. Spot the Difference — dua adegan sederhana — observasi dan perhatian. Judul: Temukan Perbedaannya. Instruksi: Temukan perbedaan pada dua gambar. Mekanik: anak membandingkan dua adegan sederhana dan menemukan 3–5 perbedaan besar. Interaksi: two large side-by-side scenes.

USIA 5–6 TAHUN
1. Pattern Recognition — objek bertema — logika pola. Judul: Lengkapi Polanya. Instruksi: Pilih gambar yang paling tepat untuk melanjutkan pola. Mekanik: anak melengkapi pola visual tingkat mudah-menengah menggunakan objek tema. Interaksi: clear pattern rows and answer area.
2. Counting — objek bertema — numerasi 1–20. Judul: Hitung dengan Teliti. Instruksi: Hitung objek dan tulis atau pilih jawabannya. Mekanik: anak menghitung kelompok hingga 20 dan menentukan angka yang benar. Interaksi: ample space for counting and answers.
3. Sequencing — gambar proses bertema — logika urutan. Judul: Susun Urutannya. Instruksi: Urutkan gambar dari awal sampai akhir. Mekanik: anak mengurutkan 4 gambar berdasarkan proses atau kejadian logis. Interaksi: four large sequencing cards.
4. Picture Puzzle — potongan gambar tema — pemecahan masalah visual. Judul: Lengkapi Gambar. Instruksi: Pilih potongan yang melengkapi gambar. Mekanik: anak memilih potongan gambar yang tepat untuk melengkapi ilustrasi utama. Interaksi: large puzzle frame and answer pieces.
5. Alphabet — huruf dan objek tema — literasi awal. Judul: Cari Hurufnya. Instruksi: Temukan atau cocokkan huruf yang sesuai. Mekanik: anak mencocokkan huruf awal dengan objek bertema yang familiar. Interaksi: large letters and object cards.
6. Observation — adegan bertema — perhatian dan detail. Judul: Detektif Cilik. Instruksi: Amati gambar dan jawab tantangan visual. Mekanik: anak menemukan target tertentu berdasarkan bentuk, jumlah, atau posisi. Interaksi: large observation scene with clear targets.

USIA 6–7 TAHUN
1. Simple Addition — objek bertema — penjumlahan dasar. Judul: Ayo Menjumlah. Instruksi: Hitung lalu selesaikan penjumlahan. Mekanik: anak menggunakan kelompok objek tema untuk menyelesaikan penjumlahan satu digit. Interaksi: clear equation areas with visual counters.
2. Simple Subtraction — objek bertema — pengurangan dasar. Judul: Ayo Mengurangi. Instruksi: Hitung lalu selesaikan pengurangan. Mekanik: anak menggunakan ilustrasi objek tema untuk menyelesaikan pengurangan sederhana. Interaksi: clear visual subtraction groups.
3. Alphabet & Words — kata sederhana tema — literasi dan kosakata. Judul: Lengkapi Katanya. Instruksi: Lengkapi huruf yang hilang pada kata. Mekanik: anak mengisi satu huruf yang hilang pada beberapa kata sederhana bertema. Interaksi: large readable word slots.
4. Logic — objek bertema — penalaran sederhana. Judul: Pilih yang Paling Tepat. Instruksi: Amati petunjuk lalu pilih jawaban yang benar. Mekanik: anak menyelesaikan satu tantangan logika visual sederhana berbasis klasifikasi atau hubungan. Interaksi: large logic cards and answer choices.
5. Visual Reasoning — gambar bertema — penalaran visual. Judul: Cari Jawaban Tepat. Instruksi: Pilih gambar yang melengkapi hubungan visual. Mekanik: anak memilih gambar yang paling sesuai berdasarkan pola atau hubungan. Interaksi: clean visual reasoning grid.

USIA 7+ TAHUN
1. Word Search — kosakata bertema — kosakata dan fokus. Judul: Cari Kata. Instruksi: Temukan kata-kata bertema pada kotak huruf. Mekanik: anak mencari 5–8 kata tema dalam word search sederhana dan jelas. Interaksi: large letter grid with word list.
2. Logic — simbol dan objek tema — penalaran logis. Judul: Tantangan Logika. Instruksi: Gunakan petunjuk untuk menentukan jawaban. Mekanik: anak memecahkan satu teka-teki logika visual tingkat dasar-menengah. Interaksi: structured logic grid and answer area.
3. Arithmetic — angka dan konteks tema — operasi hitung. Judul: Hitung dan Jawab. Instruksi: Selesaikan soal hitung yang tersedia. Mekanik: anak mengerjakan operasi hitung sederhana yang dibungkus dalam konteks visual tema. Interaksi: clear problem blocks with writing space.
4. Categorization — objek bertema — klasifikasi dan konsep. Judul: Kelompokkan dengan Benar. Instruksi: Kelompokkan objek sesuai kategorinya. Mekanik: anak mengelompokkan beberapa objek ke kategori yang tepat berdasarkan ciri atau fungsi. Interaksi: multiple clear category zones.
5. Visual Reasoning — pola visual bertema — problem solving. Judul: Pecahkan Polanya. Instruksi: Pilih bagian yang melengkapi pola. Mekanik: anak menyelesaikan pola visual atau analogi gambar tingkat dasar-menengah. Interaksi: large reasoning grid and distinct options.
`
  ]
};
