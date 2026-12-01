// Widget yang tampil di dalam ChatGPT. Dibuat dari 3 bagian: CSS, kode klien (teks `CLIENT`), dan HTML.
// Kode klien ditulis sebagai fungsi biasa lalu disisipkan lewat toString(), jadi tidak ada file tambahan
// yang harus ikut ter-deploy.

export const WIDGET_URI = "ui://widget/egrow-tools-v1.html";

const CSS = `
:root{
  color-scheme:light;
  --bg:#fff0f6; --surface:#ffffff; --surface-2:#fff7fb; --line:#f6c4d8;
  --text:#6b1c3f; --soft:#8a3a5f; --muted:#b0648a; --brand:#ec5d93; --brand-2:#e8558c;
  --grad:linear-gradient(135deg,#f47fab,#e8558c); --err:#d93a5e; --ok:#1f9d63;
  --serif:'Fraunces',Georgia,'Times New Roman',serif;
}
*{box-sizing:border-box}
html{background:transparent}
body{
  margin:0; font-family:'Inter',ui-rounded,'Segoe UI',system-ui,sans-serif;
  font-size:15px; line-height:1.5; color:var(--text);
  background:linear-gradient(180deg,#ffd6e6 0,#ffe8f1 220px,#fff0f6 100%);
  border:1px solid var(--line); border-radius:22px; overflow-x:hidden; overflow-y:auto;
}
html{overflow-y:auto}
button,input,textarea,select{font:inherit}
button{color:inherit}

.topbar{display:flex;align-items:center;gap:11px;padding:14px 20px;border-bottom:1px solid var(--line);background:rgba(255,255,255,.55)}
.logo{width:38px;height:38px;border-radius:11px;flex:none;display:grid;place-items:center;overflow:hidden;
  background:linear-gradient(145deg,#ffe3ee,#fbb4cf);color:#8a1f4d;font-weight:700;font-size:1.1rem;
  box-shadow:0 4px 14px rgba(236,93,147,.3)}
.logo img{width:100%;height:100%;object-fit:cover}
.brand-name{font-family:var(--serif);font-style:italic;font-weight:700;font-size:1.1rem;color:var(--text);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}

.wrap{max-width:720px;margin:0 auto;padding:24px 20px 28px;animation:rise .35s ease both}
.eyebrow{margin:0 0 6px;font-size:.78rem;font-weight:600;letter-spacing:.1em;color:var(--brand)}
.page-title{margin:0;font-family:var(--serif);font-style:italic;font-size:clamp(1.55rem,5.8vw,2rem);font-weight:700;letter-spacing:-.01em;line-height:1.2;color:var(--text)}
.bar{display:block;width:72px;height:4px;border-radius:4px;margin:14px 0 22px;background:linear-gradient(90deg,#f47fab,#e8558c)}
.page-sub{margin:-8px 0 20px;font-size:.95rem;color:var(--muted)}

.list{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.list li{animation:rise .4s ease both}
.card{width:100%;display:flex;align-items:center;gap:13px;min-height:58px;padding:12px 14px;text-align:left;cursor:pointer;
  background:var(--surface);
  border:1.5px solid var(--line);border-radius:22px;transition:border-color .15s,transform .15s,box-shadow .15s}
.card:hover{border-color:var(--brand);transform:translateY(-1px);box-shadow:0 8px 22px rgba(236,93,147,.18)}
.card:active{transform:translateY(0)}
.num{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:var(--grad);
  color:#fff;font-weight:600;font-size:.9rem;box-shadow:0 3px 10px rgba(236,93,147,.35)}
.card-title{flex:1;min-width:0;color:var(--text);font-weight:600;font-size:1rem;line-height:1.25}
.go{flex:none;width:28px;height:28px;border-radius:50%;display:grid;place-items:center;color:var(--brand);background:#fde0ec}

.back{display:inline-flex;align-items:center;gap:6px;background:none;border:0;padding:0;margin-bottom:16px;color:var(--brand);font-weight:600;font-size:.95rem;cursor:pointer}
.back:hover{text-decoration:underline}

.panel{background:rgba(255,255,255,.72);border:1.5px solid var(--line);border-radius:22px;padding:20px 16px}
.form{display:grid;gap:18px;margin-bottom:22px}
.field{display:grid;gap:7px}
.field label{font-weight:600;font-size:.92rem;color:var(--text)}
.field em{font-style:normal;font-weight:400;color:var(--muted)}
input,textarea,select{width:100%;padding:11px 14px;font-size:.93rem;font-weight:400;color:var(--text);background:var(--surface);
  border:1.5px solid var(--line);border-radius:14px;transition:border-color .15s,box-shadow .15s}
select option,select optgroup{background:#fff;color:var(--text)}
input::placeholder,textarea::placeholder{color:#c79ab0}
textarea{resize:vertical}
input:focus,textarea:focus,select:focus{outline:none;border-color:var(--brand);box-shadow:0 0 0 3px rgba(236,93,147,.22)}
.field.invalid input,.field.invalid textarea,.field.invalid select{border-color:var(--err);background:rgba(217,58,94,.06)}
.checks{display:grid;gap:2px;padding:8px 10px;background:var(--surface);border:1.5px solid var(--line);border-radius:14px}
.check{display:flex;gap:10px;align-items:flex-start;padding:7px 2px;font-size:.9rem;color:var(--soft);cursor:pointer;line-height:1.35}
.check input{flex:none;width:18px;height:18px;margin:1px 0 0;padding:0;accent-color:#ec5d93;cursor:pointer}
.check-group{margin:8px 0 2px;font-size:.76rem;color:var(--muted);letter-spacing:.06em}
.hint{color:var(--muted);font-size:.8rem}
.error{display:none;color:var(--err);font-size:.85rem;font-weight:500}
.field.invalid .error{display:block}

.generate{width:100%;padding:14px;cursor:pointer;font-weight:700;font-size:1rem;color:#fff;background:var(--grad);border:0;border-radius:999px;
  box-shadow:0 8px 22px rgba(232,85,140,.38);transition:transform .15s,filter .15s}
.generate:hover{filter:brightness(1.05)}
.generate:active{transform:scale(.99)}
.generate:disabled{opacity:.5;cursor:not-allowed;box-shadow:none}
fieldset.panel{margin:0 0 20px;min-width:0}
fieldset.panel legend{padding:0 10px;font-family:var(--serif);font-style:italic;font-weight:700;font-size:1.1rem;color:var(--text)}
.sections{display:grid;gap:4px}
.actions{margin-top:2px}
.chips{display:flex;flex-wrap:wrap;gap:10px}
.chip{padding:9px 16px;border-radius:999px;cursor:pointer;background:var(--surface);border:1.5px solid var(--line);color:var(--soft);
  font-size:.92rem;font-weight:500;line-height:1.25;text-align:left;transition:border-color .15s,background .15s,color .15s}
.chip:hover{border-color:var(--brand)}
.chip[aria-pressed="true"]{background:var(--grad);border-color:transparent;color:#fff;box-shadow:0 4px 12px rgba(232,85,140,.28)}
select:disabled{opacity:.55;cursor:not-allowed;background:var(--surface-2)}
.other{margin-top:2px}
.other[hidden]{display:none}
.field.invalid .chips{outline:1.5px solid var(--err);outline-offset:4px;border-radius:14px}
.status{margin:14px 0 0;padding:11px 13px;border-radius:12px;font-size:.9rem;background:rgba(236,93,147,.1);border-left:4px solid var(--brand)}
.status.ok{background:rgba(31,157,99,.1);border-left-color:var(--ok)}
.status.err{background:rgba(217,58,94,.1);border-left-color:var(--err)}
.status:empty{display:none}
.empty{padding:36px 8px;text-align:center;color:var(--muted)}

:focus-visible{outline:3px solid var(--brand);outline-offset:2px}
@keyframes rise{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
`;

// Kode yang dijalankan di browser/ChatGPT, disimpan sebagai teks (bukan fungsi) supaya
// tidak diubah oleh bundler Cloudflare. Jangan pakai backtick atau dollar-kurung di dalamnya.
const CLIENT = String.raw`(function () {
  const app = document.getElementById("app");
  const esc = (s) =>
    String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const host = () => window.openai || {};

  const state = { catalog: null, sig: "", tool: null, values: {} };

  const readCatalog = () => {
    const h = host();
    return (h.toolResponseMetadata && h.toolResponseMetadata.catalog) || null;
  };
  const readOpen = () => {
    const h = host();
    return (h.toolOutput && h.toolOutput.open) || null;
  };

  const arrow =
    '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';

  // Form panjang: batasi tinggi widget sesuai batas ChatGPT supaya isinya bisa di-scroll.
  const fitHeight = () => {
    try {
      const mh = Number(host().maxHeight);
      document.body.style.maxHeight = mh > 0 ? mh + "px" : "";
    } catch (e) {}
  };
  const resize = () => {
    try {
      fitHeight();
      const h = host();
      if (typeof h.notifyIntrinsicHeight === "function") h.notifyIntrinsicHeight();
    } catch (e) {}
  };

  const header = (site) =>
    '<header class="topbar"><span class="logo">' +
    (window.__EGROW_LOGO__ ? '<img src="' + window.__EGROW_LOGO__ + '" alt="">' : esc((site.brand || "E").charAt(0).toUpperCase())) +
    '</span><span class="brand-name">' + esc(site.brand) + "</span></header>";

  function renderLoading() {
    app.innerHTML = '<main class="wrap"><p class="empty">Memuat…</p></main>';
  }

  function renderHome() {
    const { site, tools } = state.catalog;
    state.tool = null;
    app.innerHTML =
      header(site) +
      '<main class="wrap">' +
      (site.tagline ? '<p class="eyebrow">' + esc(site.tagline) + "</p>" : "") +
      '<h1 class="page-title">' + esc(site.title) + "</h1><span class=\"bar\"></span>" +
      '<ul class="list">' +
      tools
        .map(
          (t, i) =>
            '<li style="animation-delay:' + Math.min(i * 40, 400) + 'ms"><button class="card" data-id="' + esc(t.id) + '">' +
            '<span class="num">' + (i + 1) + "</span>" +
            '<span class="card-title">' + esc(t.label) + "</span>" +
            '<span class="go" aria-hidden="true">' + arrow + "</span></button></li>"
        )
        .join("") +
      "</ul></main>";
    app.querySelectorAll(".card").forEach((b) =>
      b.addEventListener("click", () => openTool(tools.find((t) => t.id === b.dataset.id)))
    );
    resize();
  }

  const flat = (f) => (f.groups || []).reduce((acc, g) => acc.concat(g.items), []);
  const OTHER = "__other__";
  // Pilihan bernama "Isi sendiri…" atau "Lainnya…" membuka kotak ketik untuk user.
  const isOtherOpt = (v) => /^(isi sendiri|lainnya)/i.test(String(v).trim());
  // Kotak teks "bisa diedit" hanya untuk kolom pilihan biasa. Dropdown bertingkat, chip, dan "Lainnya" tidak memakainya.
  const hasCustom = (f) => f.allowCustom && !f.chip && !f.deps && !f.other;

  function fieldHtml(f, i) {
    const id = "f-" + i;
    let control = "";
    const rows = f.rows || 4;
    const custom = hasCustom(f);
    if (f.type === "textarea") {
      control = '<textarea id="' + id + '" rows="' + rows + '" placeholder="' + esc(f.placeholder) + '"></textarea>';
    } else if (f.type === "text") {
      control = '<input id="' + id + '" type="text" placeholder="' + esc(f.placeholder) + '">';
    } else if (f.chip) {
      control =
        '<div class="chips" id="c-' + i + '" role="group" aria-label="' + esc(f.label) + '">' +
        flat(f).map((o) => '<button type="button" class="chip" aria-pressed="false" data-v="' + esc(o) + '">' + esc(o) + "</button>").join("") +
        "</div>" + (f.type === "multi" ? '<small class="hint">Boleh pilih lebih dari satu.</small>' : "") +
        (flat(f).some(isOtherOpt)
          ? '<textarea class="other" id="o-' + i + '" rows="2" hidden placeholder="' + esc(f.customPlaceholder) + '" aria-label="' + esc(f.label) + ' (tulis sendiri)"></textarea>'
          : "");
    } else if (f.type === "multi") {
      const boxes = (f.groups || [])
        .map((g) =>
          (g.label ? '<p class="check-group">' + esc(g.label) + "</p>" : "") +
          g.items.map((o) => '<label class="check"><input type="checkbox" value="' + esc(o) + '"><span>' + esc(o) + "</span></label>").join("")
        )
        .join("");
      control =
        '<div class="checks" role="group" aria-label="' + esc(f.label) + '">' + boxes + "</div>" +
        '<small class="hint">Boleh pilih lebih dari satu.</small>' +
        (custom
          ? '<textarea id="' + id + '" rows="' + (f.rows || 5) + '" aria-label="' + esc(f.label) + ' (bisa diedit)" placeholder="' + esc(f.customPlaceholder) + '"></textarea>'
          : "");
    } else {
      const opts = (f.groups || [])
        .map((g) => {
          const items = g.items.map((o) => '<option value="' + esc(o) + '">' + esc(o) + "</option>").join("");
          return g.label ? '<optgroup label="' + esc(g.label) + '">' + items + "</optgroup>" : items;
        })
        .join("");
      control =
        '<select id="s-' + i + '"><option value="">' + esc(f.placeholder || "Pilih " + f.label.toLowerCase()) + "</option>" + opts +
        (f.other ? '<option value="' + OTHER + '">Lainnya (tulis sendiri)</option>' : "") + "</select>" +
        (f.other ? '<input class="other" id="o-' + i + '" type="text" hidden placeholder="' + esc(f.customPlaceholder) + '" aria-label="' + esc(f.label) + ' (tulis sendiri)">' : "") +
        (custom
          ? '<textarea id="' + id + '" rows="' + (f.rows || 2) + '" aria-label="' + esc(f.label) + ' (bisa diedit)" placeholder="' + esc(f.customPlaceholder) + '"></textarea>'
          : "");
    }
    return (
      '<div class="field" data-i="' + i + '"><label for="' + (f.type === "choice" && !custom ? "s-" + i : id) + '">' +
      esc(f.label) + (f.required ? "<em> (wajib)</em>" : f.optional ? "<em> (opsional)</em>" : "") + "</label>" +
      (f.hint ? '<small class="hint">' + esc(f.hint) + "</small>" : "") +
      '<small class="error">Kolom ini wajib diisi</small>' + control + "</div>"
    );
  }

  function formHtml(t) {
    const secs = [];
    t.fields.forEach((f, i) => {
      const last = secs[secs.length - 1];
      if (last && last.title === (f.section || "")) last.items.push(i);
      else secs.push({ title: f.section || "", items: [i] });
    });
    const status = '<p class="status" id="status" role="status" aria-live="polite"></p>';
    const go = '<button class="generate" id="go">' + "__START__" + "</button>" + status;
    // Tanpa kelompok: satu panel seperti biasa.
    if (secs.length === 1 && !secs[0].title) {
      return '<div class="panel"><div class="form">' + t.fields.map(fieldHtml).join("") + "</div>" + go + "</div>";
    }
    return (
      '<div class="sections">' +
      secs
        .map(
          (sc) =>
            '<fieldset class="panel">' + (sc.title ? "<legend>" + esc(sc.title) + "</legend>" : "") +
            '<div class="form" style="margin:0">' + sc.items.map((i) => fieldHtml(t.fields[i], i)).join("") + "</div></fieldset>"
        )
        .join("") +
      "</div>" +
      '<div class="actions">' + go + "</div>"
    );
  }

  function openTool(t) {
    if (!t) return renderHome();
    const { site } = state.catalog;
    state.tool = t;
    state.values = {};
    const watchers = {};
    t.fields.forEach((f) => {
      if (f.initial) state.values[f.name] = f.initial;
    });

    app.innerHTML =
      header(site) +
      '<main class="wrap">' +
      '<button class="back" id="back">← ' + esc(site.backLabel || "Kembali") + "</button>" +
      '<h1 class="page-title">' + esc(t.label) + '</h1><span class="bar"></span>' +
      (t.description ? '<p class="page-sub">' + esc(t.description) + "</p>" : "") +
      formHtml(t).replace("__START__", esc(site.startLabel || "Mulai")) +
      "</main>";

    document.getElementById("back").addEventListener("click", renderHome);
    document.getElementById("go").addEventListener("click", start);

    t.fields.forEach((f, i) => {
      const main = document.getElementById("f-" + i);
      const sel = document.getElementById("s-" + i);
      const other = document.getElementById("o-" + i);
      const field = app.querySelector('.field[data-i="' + i + '"]');
      const set = (v) => {
        state.values[f.name] = v;
        if (v.trim()) field.classList.remove("invalid");
        (watchers[f.name] || []).forEach((fn) => fn());
      };

      if (main) {
        main.value = state.values[f.name] || "";
        main.addEventListener("input", () => {
          set(main.value);
          if (sel) sel.value = flat(f).indexOf(main.value) >= 0 ? main.value : "";
        });
      }

      // Chip (pilih satu atau banyak)
      if (f.chip) {
        const btns = field.querySelectorAll(".chip");
        const box = document.getElementById("o-" + i);
        const paint = (picked) => btns.forEach((b) => b.setAttribute("aria-pressed", picked.indexOf(b.dataset.v) >= 0 ? "true" : "false"));
        // Pilihan "Isi sendiri" diganti dengan teks yang diketik user.
        const textOf = (v) => (isOtherOpt(v) ? (box ? box.value.trim() : "") : v);
        const showBox = (picked) => {
          if (!box) return;
          const on = picked.some(isOtherOpt);
          box.hidden = !on;
          if (on) resize();
        };
        if (f.type === "multi") {
          let picked = (f.defaultPicks || []).filter((p) => flat(f).indexOf(p) >= 0);
          const apply = () => {
            picked = flat(f).filter((o) => picked.indexOf(o) >= 0);
            paint(picked);
            showBox(picked);
            set(picked.map(textOf).filter(Boolean).join(", "));
          };
          btns.forEach((b) =>
            b.addEventListener("click", () => {
              const k = picked.indexOf(b.dataset.v);
              if (k >= 0) picked.splice(k, 1);
              else picked.push(b.dataset.v);
              apply();
              if (box && !box.hidden && k < 0 && isOtherOpt(b.dataset.v)) box.focus();
            })
          );
          if (box) box.addEventListener("input", apply);
          apply();
        } else {
          let cur = "";
          const pick = (v) => {
            cur = v;
            paint([v]);
            showBox([v]);
            set(textOf(v));
          };
          btns.forEach((b) => b.addEventListener("click", () => {
            pick(b.dataset.v);
            if (box && isOtherOpt(b.dataset.v)) box.focus();
          }));
          if (box) box.addEventListener("input", () => set(textOf(cur)));
          if (f.defaultChoice) pick(f.defaultChoice);
        }
        return;
      }

      // Centang (pilihan banyak)
      if (f.type === "multi") {
        const boxes = field.querySelectorAll(".check input");
        const compose = () => {
          const picked = [];
          boxes.forEach((bx) => {
            if (bx.checked) picked.push(bx.value);
          });
          const text = picked
            .map((p, n) => (f.prefix ? f.prefix + " " + (n + 1) + " : " + p + "." : p))
            .join(f.prefix ? " " : ", ");
          set(text);
          if (main) main.value = text;
        };
        boxes.forEach((bx) => bx.addEventListener("change", compose));
        if ((f.defaultPicks || []).length) {
          boxes.forEach((bx) => {
            bx.checked = f.defaultPicks.indexOf(bx.value) >= 0;
          });
          compose();
        }
      }

      // Dropdown
      if (sel) {
        const parentName = f.dependsOn;
        const baseLabel = f.placeholder || "Pilih " + f.label.toLowerCase();
        const fill = () => {
          if (!f.deps) return;
          const parentVal = (state.values[parentName] || "").trim();
          const items = parentVal ? f.deps[parentVal] || [] : [];
          sel.innerHTML =
            '<option value="">' + esc(parentVal ? baseLabel : f.waitText || "Pilih " + parentName + " dulu") + "</option>" +
            items.map((o) => '<option value="' + esc(o) + '">' + esc(o) + "</option>").join("") +
            (f.other && parentVal ? '<option value="' + OTHER + '">Lainnya (tulis sendiri)</option>' : "");
          sel.disabled = !parentVal;
          if (other) {
            other.hidden = true;
            other.value = "";
          }
          set("");
        };
        if (f.deps) {
          (watchers[parentName] = watchers[parentName] || []).push(fill);
          fill();
        }
        sel.addEventListener("change", () => {
          if (sel.value === OTHER) {
            other.hidden = false;
            other.focus();
            set(other.value.trim());
            return;
          }
          if (other) other.hidden = true;
          set(sel.value);
          if (main) main.value = sel.value;
        });
        if (other) other.addEventListener("input", () => set(other.value));
        const first = state.values[f.name];
        if (first && !f.deps && flat(f).indexOf(first) >= 0) sel.value = first;
      }
    });
    window.scrollTo({ top: 0 });
    document.body.scrollTop = 0;
    resize();
  }

  function setStatus(msg, kind) {
    const el = document.getElementById("status");
    if (!el) return;
    el.textContent = msg || "";
    el.className = "status" + (kind ? " " + kind : "");
    resize();
  }

  // Setelah brief terkirim: widget dikosongkan dan dikecilkan, tanpa tulisan apa pun.
  function collapse() {
    app.innerHTML = "";
    document.documentElement.style.background = "transparent";
    document.body.style.cssText = "margin:0;padding:0;border:0;background:transparent;height:1px;min-height:0;max-height:1px;overflow:hidden";
    try {
      const h = host();
      if (h.displayMode === "fullscreen" && typeof h.requestDisplayMode === "function") {
        Promise.resolve(h.requestDisplayMode({ mode: "inline" })).catch(() => {});
      }
      if (typeof h.notifyIntrinsicHeight === "function") h.notifyIntrinsicHeight();
    } catch (e) {}
  }

  function start() {
    const t = state.tool;
    const missing = t.fields.filter((f) => f.required && !(state.values[f.name] || "").trim());
    app.querySelectorAll(".field").forEach((el) => {
      const f = t.fields[Number(el.dataset.i)];
      el.classList.toggle("invalid", missing.indexOf(f) >= 0);
    });
    if (missing.length) {
      setStatus("Isi dulu kolom yang wajib: " + missing.map((f) => f.label).join(", ") + ".", "err");
      const idx = t.fields.indexOf(missing[0]);
      const el = document.getElementById("f-" + idx) || document.getElementById("s-" + idx) || app.querySelector('.field[data-i="' + idx + '"]');
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "center" });
        el.focus({ preventScroll: true });
      }
      return;
    }

    const lines = t.fields
      .filter((f) => (state.values[f.name] || "").trim())
      .map((f) => "- " + f.label + ": " + state.values[f.name].trim());
    const prompt =
      "Buatkan konten dengan tools " + t.label + ".\n\n" +
      (lines.length ? "Brief saya:\n" + lines.join("\n") + "\n\n" : "") +
      'Jalankan tool buat_konten dengan tool_id "' + t.id + '" dan isi brief di atas, lalu kerjakan hasilnya sampai selesai.';

    const h = host();
    if (typeof h.sendFollowUpMessage !== "function") {
      setStatus("Tombol Mulai hanya berfungsi di dalam ChatGPT.", "err");
      return;
    }
    const btn = document.getElementById("go");
    btn.disabled = true;
    Promise.resolve()
      .then(() => h.sendFollowUpMessage({ prompt: prompt }))
      .then(
        () => collapse(),
        () => {
          setStatus("Gagal mengirim ke chat. Coba tekan Mulai sekali lagi.", "err");
          btn.disabled = false;
        }
      );
  }

  function sync() {
    const c = readCatalog();
    if (!c) return renderLoading();
    const open = readOpen();
    const sig = open + "|" + c.tools.map((t) => t.id).join(",");
    if (sig === state.sig && state.catalog) return;
    state.sig = sig;
    state.catalog = c;
    const t = open && c.tools.find((x) => x.id === open);
    if (t) openTool(t);
    else renderHome();
  }

  window.addEventListener("openai:set_globals", sync);
  sync();
  // Cadangan kalau data datang sedikit terlambat.
  let tries = 0;
  const timer = setInterval(() => {
    if (state.catalog || ++tries > 40) return clearInterval(timer);
    sync();
  }, 150);
})();`;

// preamble: skrip tambahan sebelum kode utama (dipakai halaman /preview untuk meniru window.openai).
export function renderWidget({ logo = "", preamble = "" } = {}) {
  return (
    '<!doctype html><html lang="id"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    "<title>Egrow Tools</title>" +
    '<link rel="preconnect" href="https://fonts.googleapis.com">' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>' +
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@1,600;1,700&family=Inter:wght@400;500;600;700&display=swap">' +
    "<style>" + CSS + "</style></head><body>" +
    '<div id="app"></div>' +
    "<script>window.__EGROW_LOGO__=" + JSON.stringify(logo).replace(/</g, "\\u003c") + ";</script>" +
    (preamble ? "<script>" + preamble + "</script>" : "") +
    "<script>" + CLIENT + "</script>" +
    "</body></html>"
  );
}
