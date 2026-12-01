// Membaca folder data/ (input.js, opsi.js, prompt.js per tools) dan data/_site.md.
// Format file data TIDAK berubah dari versi Next.js sebelumnya.
// Folder atau file di data/ yang namanya diawali "_" diabaikan.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA = path.join(ROOT, "data");

const unwrap = (mod) => (mod && mod.default !== undefined ? mod.default : mod);
const slugify = (t) =>
  String(t).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "tools";

function splitFrontmatter(raw) {
  const text = raw.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  const meta = {};
  if (match) {
    for (const line of match[1].split("\n")) {
      if (line.trim().startsWith("#")) continue;
      const i = line.indexOf(":");
      if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
    }
  }
  return meta;
}

// ---------- Site (_site.md) ----------

const MIME = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", svg: "image/svg+xml", gif: "image/gif" };

// Logo ditanam langsung ke widget (data URI) supaya tidak butuh izin domain di ChatGPT.
// Cari di folder data/ dulu, lalu public/. Alamat https:// dipakai apa adanya.
function resolveLogo(value) {
  if (!value) return { src: "", origin: "" };
  if (/^https?:\/\//.test(value)) return { src: value, origin: new URL(value).origin };
  const name = value.replace(/^\/+/, "");
  for (const dir of [DATA, path.join(ROOT, "public")]) {
    const file = path.join(dir, name);
    if (fs.existsSync(file)) {
      const ext = path.extname(file).slice(1).toLowerCase();
      const b64 = fs.readFileSync(file).toString("base64");
      return { src: `data:${MIME[ext] || "image/png"};base64,${b64}`, origin: "" };
    }
  }
  return { src: "", origin: "" };
}

function loadSite() {
  const file = ["_site.md", "_site.txt"].map((f) => path.join(DATA, f)).find((f) => fs.existsSync(f));
  const meta = file ? splitFrontmatter(fs.readFileSync(file, "utf8")) : {};
  const logo = resolveLogo(meta.logo);
  return {
    brand: meta.brand || "Egrow",
    tagline: meta.tagline || "",
    title: meta.title || "Pilih Tools",
    backLabel: meta.back_label || "Kembali",
    startLabel: meta.start_label || "Mulai",
    logo: logo.src,
    logoOrigin: logo.origin,
  };
}

// ---------- Tools ----------

function toGroups(list) {
  if (Array.isArray(list)) return list.length ? [{ label: "", items: list.map(String) }] : [];
  if (list && typeof list === "object") {
    return Object.entries(list)
      .map(([label, items]) => ({ label, items: (items || []).map(String) }))
      .filter((g) => g.items.length);
  }
  return [];
}

const TYPE_ALIAS = {
  teks: "text", text: "text",
  "teks-panjang": "textarea", textarea: "textarea",
  pilihan: "choice", choice: "choice",
  "pilihan-banyak": "multi", multi: "multi",
};

function resolveInputs(inputs, opsi, where) {
  return (inputs || []).map((it) => {
    const label = it.label || it.name || "Kolom";
    const type = TYPE_ALIAS[it.type || "teks-panjang"];
    if (!type) throw new Error(`${where}: tipe "${it.type}" tidak dikenal. Pakai: teks, teks-panjang, pilihan, atau pilihan-banyak.`);
    const listKey = it.opsi || it.options;
    if ((type === "choice" || type === "multi") && listKey && !(listKey in opsi)) {
      throw new Error(`${where}: daftar opsi "${listKey}" tidak ada di opsi.js.`);
    }
    // Dropdown bertingkat: opsi.js berisi { "nilai induk": [pilihan...] }.
    let deps = null;
    if (it.bergantung) {
      const map = opsi[listKey];
      if (!map || typeof map !== "object" || Array.isArray(map)) {
        throw new Error(`${where}: kolom "${label}" memakai bergantung, jadi daftar "${listKey}" harus berbentuk { "nilai induk": [pilihan] }.`);
      }
      deps = Object.fromEntries(Object.entries(map).map(([k, v]) => [k, (v || []).map(String)]));
    }
    return {
      name: it.name || slugify(label),
      label,
      type,
      required: Boolean(it.wajib || it.required),
      optional: Boolean(it.opsional),
      placeholder: it.placeholder || "",
      initial: type === "choice" ? String(it.bawaan ?? "") : String(it.isi ?? ""),
      rows: it.baris || it.rows || 0,
      groups: (type === "choice" || type === "multi") && !deps ? toGroups(opsi[listKey]) : [],
      section: it.kelompok || "",
      dependsOn: it.bergantung || "",
      deps,
      waitText: it.placeholderInduk || "",
      chip: it.tampil === "chip",
      defaultChoice: it.bawaan ? String(it.bawaan) : "",
      defaultPicks: Array.isArray(it.terpilih) ? it.terpilih.map(String) : [],
      other: Boolean(it.lainnya),
      hint: it.catatan || "",
      prefix: it.penomoran || "",
      allowCustom: it.isiSendiri !== false,
      customPlaceholder: it.placeholderIsiSendiri || `Tulis ${label.toLowerCase()} sendiri`,
    };
  });
}

// File .md / .txt di folder tools = skill tambahan. Dibaca urut sesuai nama file (angka dihitung sebagai angka).
// Nama file yang diawali "_" dan README.md diabaikan. Frontmatter (--- ... ---) di awal file dibuang,
// dan "name:" di dalamnya dipakai sebagai judul kalau ada.
function readSkillFiles(dir) {
  return fs
    .readdirSync(dir)
    .filter((f) => /\.(md|txt)$/i.test(f) && !f.startsWith("_") && !/^readme\.(md|txt)$/i.test(f))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((f) => {
      let text = fs.readFileSync(path.join(dir, f), "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").trim();
      let title = f.replace(/\.(md|txt)$/i, "");
      const fm = text.match(/^---\n([\s\S]*?)\n---\n?/);
      if (fm) {
        const name = fm[1].match(/^name:\s*(.+)$/m);
        if (name) title = name[1].trim().replace(/^["']|["']$/g, "");
        text = text.slice(fm[0].length).trim();
      }
      return { name: title, file: f, text };
    })
    .filter((x) => x.text);
}

async function importData(dir, file) {
  const full = path.join(dir, file);
  return fs.existsSync(full) ? unwrap(await import(pathToFileURL(full).href)) || {} : {};
}

async function loadTool(dir, folder) {
  const where = `data/${folder}`;
  try {
    const input = await importData(dir, "input.js");
    const opsi = await importData(dir, "opsi.js");
    const prompt = await importData(dir, "prompt.js");

    // Knowledge dari prompt.js tetap dipakai. File md/txt di folder yang sama ditambahkan sebagai skill tambahan.
    let parts = Array.isArray(prompt.knowledge) ? prompt.knowledge : prompt.knowledge ? [prompt.knowledge] : [];
    parts = parts.map((t) => String(t).trim()).filter(Boolean);
    const skills = readSkillFiles(dir);

    return {
      id: slugify(folder),
      folder,
      label: input.label || folder,
      description: input.description || "",
      order: Number(input.order) || 999,
      fields: resolveInputs(input.inputs, opsi, `${where}/input.js`),
      instruction: String(prompt.instruction || "").trim(),
      knowledge: parts.join("\n\n---\n\n"),
      skills,
    };
  } catch (err) {
    throw new Error(`Ada masalah di folder ${where}: ${err.message}`);
  }
}

export async function loadCatalogFromDisk() {
  const tools = [];
  for (const e of fs.readdirSync(DATA, { withFileTypes: true })) {
    if (!e.isDirectory() || e.name.startsWith("_")) continue;
    const dir = path.join(DATA, e.name);
    if (!fs.existsSync(path.join(dir, "input.js"))) {
      console.warn(`[egrow] data/${e.name} dilewati: tidak ada input.js`);
      continue;
    }
    tools.push(await loadTool(dir, e.name));
  }
  tools.sort((a, b) => a.order - b.order || a.label.localeCompare(b.label));
  const seen = new Set();
  for (const t of tools) {
    let id = t.id, n = 2;
    while (seen.has(id)) id = `${t.id}-${n++}`;
    t.id = id;
    seen.add(id);
  }
  return { site: loadSite(), tools };
}
