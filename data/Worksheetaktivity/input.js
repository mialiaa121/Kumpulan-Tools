// INPUT: kolom yang diisi user untuk membuat Worksheet Activity.

export default {
  // Nama di kartu pilihan
  label: "Worksheet Activity",

  // Penjelasan singkat di halaman brief
  description: "Buat workbook aktivitas anak lengkap dengan cover depan, cover belakang, dan halaman worksheet sesuai tema serta usia anak.",

  // Sampul kartu (opsional)
  // cover: "worksheet-activity.jpg",

  // Warna sampul kartu
  color: "#D3B0E8",

  // Urutan tampil di halaman awal
  order: 6,

  // Daftar kolom, urutannya = urutan di form.
  inputs: [
    {
      name: "theme",
      label: "Tema Workbook",
      type: "teks",
      wajib: true,
      placeholder: "Contoh: Dinosaurus, Hewan Laut, Luar Angkasa",
    },
    {
      name: "visualStyle",
      label: "Gaya Visual",
      type: "pilihan",
      opsi: "gayaVisual",
      wajib: true,
      placeholder: "Pilih gaya visual",
    },
    {
      name: "customStyle",
      label: "Gaya Visual Sendiri (opsional)",
      type: "teks",
      wajib: false,
      placeholder: "Isi jika memilih Gaya Sendiri. Contoh: 3D cartoon pastel dengan tekstur lembut",
    },
    {
      name: "age",
      label: "Usia Anak",
      type: "pilihan",
      opsi: "usiaAnak",
      wajib: true,
      placeholder: "Pilih usia anak",
    },
    {
      name: "customAge",
      label: "Usia Anak Sendiri (opsional)",
      type: "teks",
      wajib: false,
      placeholder: "Isi jika memilih Isi sendiri. Contoh: 3,5 tahun atau 8 tahun",
    },
    {
      name: "pages",
      label: "Jumlah Halaman",
      type: "teks",
      wajib: true,
      isi: "10",
      placeholder: "Minimal 3, maksimal 60 halaman",
    },
  ],
};
