// INPUT: kolom apa saja yang diisi user untuk tools ini.
// Lihat data/_template/input.js untuk penjelasan tiap baris.
//
// Tambahan untuk tools ini:
//   kelompok: "Judul"      -> kolom dikelompokkan dalam satu kotak berjudul
//   bergantung: "jenjang"  -> dropdown bertingkat; daftar di opsi.js berbentuk { "nilai induk": [pilihan] }
//   lainnya: true          -> ada pilihan "Lainnya (tulis sendiri)" di dropdown
//   tampil: "chip"         -> pilihan tampil sebagai tombol chip (pilihan / pilihan-banyak)
//   bawaan: "Teks"         -> pilihan awal (untuk pilihan / chip tunggal)
//   terpilih: ["A", "B"]   -> pilihan awal yang sudah tercentang (untuk pilihan-banyak)
//   opsional: true         -> menampilkan tulisan (opsional) di samping label
//   catatan: "Teks"        -> keterangan kecil di bawah label

export default {
  label: "MPI CANVA AI",
  description: "Media pembelajaran interaktif untuk PAUD sampai mahasiswa. Hasilnya prompt gambar siap salin untuk setiap slide.",
  cover: "",
  order: 5,

  inputs: [
    // ---------------- Kelas dan mata pelajaran ----------------
    {
      name: "jenjang",
      label: "Jenjang",
      kelompok: "Kelas dan mata pelajaran",
      type: "pilihan",
      opsi: "jenjang",
      placeholder: "Pilih jenjang",
      isiSendiri: false,
      wajib: true,
    },
    {
      name: "kelas",
      label: "Kelas",
      kelompok: "Kelas dan mata pelajaran",
      type: "pilihan",
      opsi: "kelas",
      bergantung: "jenjang",
      placeholder: "Pilih kelas",
      placeholderInduk: "Pilih jenjang dulu",
      isiSendiri: false,
      wajib: true,
    },
    {
      name: "mapel",
      label: "Mata pelajaran",
      kelompok: "Kelas dan mata pelajaran",
      type: "pilihan",
      opsi: "mapel",
      bergantung: "jenjang",
      placeholder: "Pilih mata pelajaran",
      placeholderInduk: "Pilih jenjang dulu",
      placeholderIsiSendiri: "Tulis mata pelajaran atau mata kuliah",
      lainnya: true,
      isiSendiri: false,
      wajib: true,
    },

    // ---------------- Materi pembelajaran ----------------
    {
      name: "topik",
      label: "Topik / materi",
      kelompok: "Materi pembelajaran",
      type: "teks",
      placeholder: "Contoh: Sistem ekskresi pada manusia",
      wajib: true,
    },
    {
      name: "tujuan",
      label: "Tujuan pembelajaran",
      kelompok: "Materi pembelajaran",
      type: "teks-panjang",
      baris: 3,
      opsional: true,
      placeholder: "Contoh: Peserta didik dapat menyebutkan organ ekskresi dan menjelaskan fungsinya",
    },
    {
      name: "bahan",
      label: "Bahan ajar",
      kelompok: "Materi pembelajaran",
      type: "teks-panjang",
      baris: 6,
      opsional: true,
      catatan: "Punya file DOCX, PDF, atau TXT? Lampirkan langsung di chat setelah menekan Mulai.",
      placeholder: "…atau tempel teks bahan ajar di sini",
    },

    // ---------------- Struktur slide (tetap seperti sebelumnya) ----------------
    {
      name: "slide",
      label: "Jumlah slide",
      kelompok: "Struktur slide",
      type: "teks",
      opsional: true,
      placeholder: "Kosongkan = mengikuti struktur slide",
    },
    {
      name: "struktur",
      label: "Struktur slide",
      kelompok: "Struktur slide",
      type: "pilihan-banyak",
      opsi: "strukturSlide",
      penomoran: "Slide",
      isiSendiri: false,
      wajib: true,
      terpilih: [
        "halaman cover dengan judul",
        "narasi teks dan ajakan untuk belajar",
        "pilihan menu yang terdiri dari tujuan pembelajaran, materi pembelajaran, video dan kuis",
        "capaian dan tujuan pembelajaran",
        "apersepsi atau pertanyaan pemantik",
        "materi pembelajaran meliputi pengertian",
        "materi pembelajaran (penjelasan rinci dan sub materi)",
        "halaman untuk video pembelajaran",
        "halaman untuk kuis",
        "penutup dan ucapan terima kasih",
      ],
    },

    {
      name: "materislide",
      label: "Materi dan sub materi per slide",
      kelompok: "Struktur slide",
      type: "teks-panjang",
      baris: 6,
      opsional: true,
      catatan: "Tulis isi tiap slide materi sesuai keinginan Anda, satu baris per slide. Kosongkan = ditentukan AI.",
      placeholder: "Contoh sistem ekskresi:\nSlide materi 1: hati\nSlide materi 2: ginjal\nSlide materi 3: kulit\nSlide materi 4: paru-paru",
    },

    // ---------------- Pengaturan media ----------------
    {
      name: "gaya",
      label: "Gaya visual",
      kelompok: "Pengaturan media",
      type: "pilihan",
      opsi: "gayaVisual",
      bawaan: "Otomatis dipilihkan AI",
      placeholder: "Pilih gaya visual",
      placeholderIsiSendiri: "Tulis gaya visual sendiri",
      lainnya: true,
      isiSendiri: false,
    },
    {
      name: "rasio",
      label: "Rasio gambar",
      kelompok: "Pengaturan media",
      type: "pilihan",
      opsi: "rasio",
      tampil: "chip",
      bawaan: "16:9",
      isiSendiri: false,
    },

    // ---------------- Fitur tambahan dan generator gambar ----------------
    {
      name: "fitur",
      label: "Fitur tambahan",
      kelompok: "Fitur tambahan",
      type: "pilihan-banyak",
      opsi: "fiturTambahan",
      tampil: "chip",
      terpilih: ["Tombol navigasi Home"],
      isiSendiri: false,
    },
    {
      name: "tambahan",
      label: "Instruksi tambahan",
      kelompok: "Fitur tambahan",
      type: "teks-panjang",
      baris: 4,
      opsional: true,
      isi: "Tombol Navigasi dengan bentuk membulat yang konsisten. Semua objek memiliki bentuk membulat, tekstur plastik halus mengilap (glossy), warna cerah, pencahayaan lembut, bayangan halus, serta kualitas render tinggi seperti animasi Pixar. Dominasi warna biru langit, putih, hijau toska, dan biru muda. Tambahkan elemen dekorasi berupa tetesan air, molekul, ikon sains, daun, gelembung, dan partikel cahaya. Gaya Visual dengan tampilan modern, bersih, edukatif, dan menarik untuk siswa SMP. Resolusi Ultra HD.",
      placeholder: "Tulis instruksi tambahan di sini",
    },
  ],
};
