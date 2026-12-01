export default {
  label: "Worksheet Activity",
  description: "Generator workbook aktivitas anak berdasarkan tema, usia, gaya visual, dan jumlah halaman.",
  cover: "",
  order: 1,
  inputs: [
    {
      name: "theme",
      label: "Tema Workbook",
      kelompok: "Informasi Workbook",
      type: "teks",
      wajib: true,
      placeholder: "Contoh: Dinosaurus, Hewan Laut, Luar Angkasa",
      catatan: "Tema utama yang menjadi dasar seluruh ilustrasi dan aktivitas workbook."
    },
    {
      name: "visualStyle",
      label: "Gaya Visual",
      kelompok: "Desain",
      type: "pilihan",
      opsi: "gayaVisual",
      wajib: true,
      bawaan: "3D Cartoon Cute",
      catatan: "Gunakan satu gaya visual secara konsisten pada cover depan, cover belakang, dan semua halaman aktivitas."
    },
    {
      name: "customStyle",
      label: "Gaya Visual Sendiri",
      kelompok: "Desain",
      type: "teks",
      wajib: false,
      opsional: true,
      isiSendiri: true,
      tampil: "Jika Gaya Visual = Gaya Sendiri",
      bergantung: {
        input: "visualStyle",
        nilai: "Gaya Sendiri"
      },
      placeholder: "Contoh: 3D cartoon pastel dengan tekstur lembut",
      catatan: "Isi hanya jika memilih opsi Gaya Sendiri."
    },
    {
      name: "age",
      label: "Usia Anak",
      kelompok: "Target Pengguna",
      type: "pilihan",
      opsi: "usiaAnak",
      wajib: true,
      bawaan: "3–4 tahun",
      catatan: "Tingkat kesulitan aktivitas harus sesuai dengan rentang usia yang dipilih."
    },
    {
      name: "customAge",
      label: "Usia Anak Sendiri",
      kelompok: "Target Pengguna",
      type: "teks",
      wajib: false,
      opsional: true,
      isiSendiri: true,
      tampil: "Jika Usia Anak = Isi sendiri",
      bergantung: {
        input: "age",
        nilai: "Isi sendiri"
      },
      placeholder: "Contoh: 3,5 tahun atau 8 tahun",
      catatan: "Tuliskan usia anak secara spesifik."
    },
    {
      name: "pages",
      label: "Jumlah Halaman",
      kelompok: "Struktur Workbook",
      type: "angka",
      wajib: true,
      bawaan: 10,
      minimal: 3,
      maksimal: 60,
      placeholder: "Minimal 3 halaman",
      catatan: "Halaman 1 wajib Cover Depan, halaman 2 wajib Cover Belakang. Halaman 3 sampai seterusnya berisi aktivitas."
    }
  ]
};
