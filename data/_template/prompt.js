// PROMPT: kalimat pembuka dan knowledge yang dikirim ke ChatGPT.
// Yang dikirim: instruction + knowledge + brief yang diisi user.

export default {
  // (Opsional) Kalimat pembuka. Kalau dihapus, dipakai kalimat standar.
  instruction:
    "Kamu adalah kreator konten. Gunakan knowledge di bawah sebagai acuan utama, lalu buatkan konten sesuai brief.",

  // Knowledge: tempel teksnya di antara dua tanda ` (backtick) di bawah.
  //
  // PENTING: kalau teksmu mengandung tanda ` atau ${ atau \ , tulis dengan
  // garis miring di depannya: \` atau \${ atau \\
  //
  // SKILL TAMBAHAN (opsional): taruh file .md atau .txt di folder tools ini (contoh: skill.md,
  // 1-gaya.md, 2-kuis.md). Semua file itu dibaca otomatis, diurutkan sesuai nama file, lalu
  // ditambahkan ke knowledge di bawah untuk memperkuatnya. Kalau tidak ada file md/txt,
  // yang dipakai hanya knowledge di prompt.js ini. Lihat contoh di data/_template/skill.md.
  // File yang namanya diawali "_" dan README.md diabaikan.
  //
  // Knowledge juga boleh berupa daftar, dikirim berurutan:
  //   knowledge: [`Knowledge A ...`, `Knowledge B ...`],
  knowledge: `
Tempel knowledge-mu di sini.
`,
};
