/* =========================================================
   KUIS PEMAHAMAN — mesin ujian, navigasi, penilaian
   ========================================================= */
(function () {
  "use strict";

  const SESSION_KEY = "detektifVet.quiz.session.v1";
  const BEST_KEY = "detektifVet.quiz.best.v1";
  const SETTINGS_KEY = "detektifVet.quiz.settings.v1";
  const LETTERS = "ABCDEFGH".split("");
  const TYPE_LABEL = {
    mc: "Pilihan ganda",
    tf: "Benar / salah",
    fill: "Isian singkat",
    multi: "Pilih semua"
  };
  const TYPE_HINT = {
    mc: "Pilih satu jawaban paling tepat.",
    tf: "Tentukan apakah pernyataan ini benar atau salah.",
    fill: "Tulis kata kunci jawaban. Ejaan kecil dan tanda baca diabaikan.",
    multi: "Pilih semua opsi yang benar. Bisa lebih dari satu."
  };

  const el = document.getElementById("quiz");
  const toastEl = document.getElementById("qToast");
  const byId = new Map(QUIZ.map(q => [q.id, q]));

  let mode = "start"; // start | exam | result
  let session = null;
  let best = 0;
  let settings = { scope: "all", shuffleQ: true, shuffleO: true, instant: true };
  let reviewFilter = "all";
  let allOpen = false;
  let timerId = null;
  let lastFocus = null;

  /* ---------------- util ---------------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }
  function fine(s) {
    return String(s == null ? "" : s)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[’']/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }
  function fmtTime(ms) {
    const total = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    const mm = String(m).padStart(2, "0");
    const ss = String(s).padStart(2, "0");
    return h > 0 ? h + ":" + mm + ":" + ss : mm + ":" + ss;
  }
  function scopeList() {
    const counts = {};
    QUIZ.forEach(q => { counts[q.topic] = (counts[q.topic] || 0) + 1; });
    const out = [
      { id: "all", label: "Semua topik", count: QUIZ.length },
      { id: "focus", label: "Fokus VBD + Emerging", count: (counts.vbd || 0) + (counts.emerging || 0) }
    ];
    Object.keys(TOPICS).forEach(k => {
      if (counts[k]) out.push({ id: k, label: TOPICS[k].name, count: counts[k] });
    });
    return out;
  }
  function poolFor(scope) {
    if (scope === "focus") return QUIZ.filter(q => q.topic === "vbd" || q.topic === "emerging");
    if (scope !== "all" && TOPICS[scope]) return QUIZ.filter(q => q.topic === scope);
    return QUIZ.slice();
  }
  function topicChip(topic) {
    const t = TOPICS[topic];
    if (!t) return "";
    return '<span class="chip tone-' + t.tone + '">' + t.emoji + " " + esc(t.short) + "</span>";
  }
  function rankFor(percent) {
    if (percent >= 90) return { name: "Detektif Utama", emoji: "🏆" };
    if (percent >= 75) return { name: "Detektif Senior", emoji: "🎖️" };
    if (percent >= 60) return { name: "Detektif Muda", emoji: "🔎" };
    return { name: "Detektif Magang", emoji: "🌱" };
  }
  function toast(msg, kind) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    toastEl.classList.toggle("warn", kind === "warn");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.hidden = true; }, 2400);
  }

  /* ---------------- storage ---------------- */
  function saveSettings() {
    try { localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings)); } catch (e) {}
  }
  function loadSettings() {
    try {
      const d = JSON.parse(localStorage.getItem(SETTINGS_KEY) || "null");
      if (!d || typeof d !== "object") return;
      if (typeof d.scope === "string") settings.scope = d.scope;
      if (typeof d.shuffleQ === "boolean") settings.shuffleQ = d.shuffleQ;
      if (typeof d.shuffleO === "boolean") settings.shuffleO = d.shuffleO;
      if (typeof d.instant === "boolean") settings.instant = d.instant;
    } catch (e) {}
    if (!scopeList().some(s => s.id === settings.scope)) settings.scope = "all";
  }
  function loadBest() {
    try {
      const v = Number(localStorage.getItem(BEST_KEY));
      best = isFinite(v) ? Math.max(0, Math.min(100, v)) : 0;
    } catch (e) { best = 0; }
  }
  function saveBest(percent) {
    if (percent > best) {
      best = percent;
      try { localStorage.setItem(BEST_KEY, String(best)); } catch (e) {}
      return true;
    }
    return false;
  }

  function elapsed() {
    if (!session) return 0;
    if (session.submitted) return session.elapsedMs || 0;
    return (session.elapsedMs || 0) + (Date.now() - (session.lastResume || Date.now()));
  }
  function saveSession() {
    if (!session) return;
    if (!session.submitted) {
      const now = Date.now();
      session.elapsedMs = (session.elapsedMs || 0) + (now - (session.lastResume || now));
      session.lastResume = now;
    }
    try { localStorage.setItem(SESSION_KEY, JSON.stringify(session)); } catch (e) {}
  }
  function clearSession() {
    session = null;
    try { localStorage.removeItem(SESSION_KEY); } catch (e) {}
  }
  function loadSession() {
    try {
      const d = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
      if (!d || d.v !== 2 || !Array.isArray(d.items) || !d.items.length) return null;
      if (!d.items.every(it => it && byId.has(it.id))) return null;
      if (!d.answers || typeof d.answers !== "object") d.answers = {};
      if (!d.flags || typeof d.flags !== "object") d.flags = {};
      if (!d.revealed || typeof d.revealed !== "object") d.revealed = {};
      d.idx = Math.max(0, Math.min(d.items.length - 1, Number(d.idx) || 0));
      d.lastResume = Date.now();
      if (d.submitted && !d.result) return null;
      return d;
    } catch (e) { return null; }
  }

  /* ---------------- sesi ---------------- */
  function makeSession(cfg) {
    const c = cfg || settings;
    let pool = poolFor(c.scope);
    if (c.shuffleQ) pool = shuffle(pool.slice());
    const items = pool.map(function (q) {
      let map = null;
      if ((q.type === "mc" || q.type === "multi") && q.opts) {
        map = q.opts.map(function (_, i) { return i; });
        if (c.shuffleO) map = shuffle(map);
      }
      return { id: q.id, map: map };
    });
    return {
      v: 2,
      scope: c.scope,
      shuffleQ: !!c.shuffleQ,
      shuffleO: !!c.shuffleO,
      items: items,
      idx: 0,
      answers: {},
      flags: {},
      revealed: {},
      startedAt: Date.now(),
      lastResume: Date.now(),
      elapsedMs: 0,
      submitted: false,
      result: null
    };
  }
  function itemAt(i) { return session ? session.items[i] : null; }
  function qAt(i) { return session ? byId.get(session.items[i].id) : null; }
  function answeredCount() {
    return session ? session.items.reduce(function (n, it) {
      return n + (hasAnswer(it.id) ? 1 : 0);
    }, 0) : 0;
  }
  function hasAnswer(qid) {
    return Object.prototype.hasOwnProperty.call(session.answers, qid);
  }
  function flagCount() {
    return session ? Object.keys(session.flags).filter(k => session.flags[k]).length : 0;
  }
  function optionMap(item, q) {
    return item.map || (q.opts || []).map(function (_, i) { return i; });
  }
  function isCorrect(q, got) {
    if (got == null) return false;
    if (q.type === "mc" || q.type === "tf") return got === q.a;
    if (q.type === "multi") {
      if (!Array.isArray(got)) return false;
      const a = q.a.slice().sort(function (x, y) { return x - y; });
      const b = got.slice().sort(function (x, y) { return x - y; });
      if (a.length !== b.length) return false;
      return a.every(function (v, i) { return v === b[i]; });
    }
    if (q.type === "fill") {
      if (typeof got !== "string") return false;
      const n = fine(got);
      if (!n) return false;
      const squash = n.replace(/ /g, "");
      const list = Array.isArray(q.a) ? q.a : [q.a];
      return list.some(function (x) {
        const nx = fine(x);
        return nx === n || nx.replace(/ /g, "") === squash;
      });
    }
    return false;
  }
  function grade() {
    const per = {};
    let correct = 0;
    session.items.forEach(function (it) {
      const q = byId.get(it.id);
      const ok = isCorrect(q, session.answers[q.id]);
      if (ok) correct++;
      if (!per[q.topic]) per[q.topic] = { correct: 0, total: 0 };
      per[q.topic].total++;
      if (ok) per[q.topic].correct++;
    });
    const total = session.items.length;
    return {
      correct: correct,
      total: total,
      percent: total ? Math.round((correct / total) * 100) : 0,
      per: per,
      timeMs: elapsed()
    };
  }

  /* ---------------- dialog ---------------- */
  let dialogEl = null;
  function ensureDialog() {
    if (dialogEl) return;
    dialogEl = document.createElement("div");
    dialogEl.className = "qmodal";
    dialogEl.id = "qDialog";
    dialogEl.hidden = true;
    dialogEl.innerHTML =
      '<div class="qmodal-backdrop" data-qdialog="close"></div>' +
      '<div class="qmodal-card" role="dialog" aria-modal="true" aria-labelledby="qDialogTitle"></div>';
    document.body.appendChild(dialogEl);
    dialogEl.addEventListener("click", function (e) {
      const hit = e.target.closest("[data-qdialog]");
      if (!hit) return;
      const action = hit.dataset.qdialog;
      if (action === "close") closeDialog();
      else if (action === "yes" && dialogEl._onYes) {
        const fn = dialogEl._onYes;
        closeDialog();
        fn();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (dialogEl.hidden) return;
      if (e.key === "Escape") { e.preventDefault(); closeDialog(); }
      if (e.key === "Tab") {
        const f = dialogEl.querySelectorAll("button");
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }
  function openDialog(opts) {
    ensureDialog();
    lastFocus = document.activeElement;
    const card = dialogEl.querySelector(".qmodal-card");
    card.innerHTML =
      '<h2 id="qDialogTitle">' + esc(opts.title) + "</h2>" +
      (opts.body || "") +
      '<div class="qmodal-actions">' +
        '<button type="button" class="btn ghost" data-qdialog="close">' + esc(opts.cancel || "Batal") + "</button>" +
        '<button type="button" class="btn ' + (opts.tone === "danger" ? "primary" : "submit") + '" data-qdialog="yes">' + esc(opts.confirm || "Lanjut") + "</button>" +
      "</div>";
    dialogEl._onYes = opts.onConfirm || null;
    dialogEl.hidden = false;
    document.body.classList.add("modal-open");
    const yes = card.querySelector('[data-qdialog="yes"]');
    if (yes) yes.focus();
  }
  function closeDialog() {
    if (!dialogEl) return;
    dialogEl.hidden = true;
    dialogEl._onYes = null;
    document.body.classList.remove("modal-open");
    if (lastFocus && document.activeElement !== lastFocus) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  /* ---------------- start view ---------------- */
  function canResume() { return session && !session.submitted; }

  function viewStart() {
    stopTimer();
    if (toastEl) toastEl.hidden = true;
    const scopes = scopeList();
    const bestTxt = best > 0 ? best + "%" : "—";
    const resume = canResume() ? session : null;
    const cur = scopes.find(s => s.id === settings.scope) || scopes[0];
    const topicChips = Object.keys(TOPICS).map(function (k) {
      const n = QUIZ.filter(q => q.topic === k).length;
      if (!n) return "";
      return '<span class="topic-chip">' + TOPICS[k].emoji + " " + esc(TOPICS[k].short) + " <b>" + n + "</b></span>";
    }).join("");

    const resumeHtml = resume ? (function () {
      const done = answeredCount();
      const total = resume.items.length;
      return '<div class="resume-card">' +
        '<p class="mini">Sesi tersimpan</p>' +
        "<b>Lanjutkan kuis yang belum selesai</b>" +
        "<small>" + done + " dari " + total + " soal terjawab · " + flagCount() + " ditandai ragu · waktu " + fmtTime(elapsed()) + "</small>" +
        '<div class="resume-actions">' +
          '<button type="button" class="btn primary" id="resumeBtn">▶ Lanjutkan</button>' +
          '<button type="button" class="btn ghost" id="newBtn">Mulai baru</button>' +
        "</div></div>";
    })() : "";

    el.innerHTML =
      '<div class="quiz-wrap">' +
        '<section class="quiz-hero">' +
          '<div>' +
            '<p class="eyebrow">Uji pemahaman · 100 soal</p>' +
            "<h1>Kuis <em>Pemahaman</em> Detektif</h1>" +
            '<p class="quiz-lead">Bukan sekadar hafalan. Kuis ini menguji apakah kamu benar-benar memahami virologi veteriner — dari arbovirus sampai prion. Setiap soal punya pembahasan, jadi salah pun tetap belajar.</p>' +
            '<div class="quiz-badges">' +
              '<span class="badge">100 soal</span>' +
              '<span class="badge mint">8 topik</span>' +
              '<span class="badge blue">4 tipe soal</span>' +
              '<span class="badge lav">Pembahasan lengkap</span>' +
              '<span class="badge yellow">Navigasi bebas</span>' +
            "</div>" +
          "</div>" +
          '<div class="quiz-art" aria-hidden="true">' +
            '<div class="art-ring">🧠</div>' +
            '<span class="art-tag t1">🧪 VBD</span>' +
            '<span class="art-tag t2">🌍 Emerging</span>' +
            '<span class="art-tag t3">100 soal</span>' +
          "</div>" +
        "</section>" +

        '<div class="start-grid">' +
          '<section class="card">' +
            "<h2>Atur sesi kuis</h2>" +
            '<p class="sub">Pilih cakupan, lalu mulai. Jawaban bisa diubah kapan saja sebelum dikumpulkan.</p>' +
            resumeHtml +
            '<label class="field"><span>Ruang lingkup soal</span>' +
              '<select class="scope-select" id="scopeSel">' +
                scopes.map(function (s) {
                  return '<option value="' + s.id + '"' + (s.id === settings.scope ? " selected" : "") + ">" +
                    esc(s.label) + " · " + s.count + " soal</option>";
                }).join("") +
              "</select>" +
            "</label>" +
            '<div class="toggles">' +
              '<label class="switch"><input type="checkbox" id="shufQ"' + (settings.shuffleQ ? " checked" : "") + ">" +
                '<span class="track" aria-hidden="true"></span>' +
                '<span class="switch-txt"><b>Acak urutan soal</b><small>Soal muncul dengan urutan berbeda setiap sesi.</small></span>' +
              "</label>" +
              '<label class="switch"><input type="checkbox" id="shufO"' + (settings.shuffleO ? " checked" : "") + ">" +
                '<span class="track" aria-hidden="true"></span>' +
                '<span class="switch-txt"><b>Acak urutan pilihan</b><small>Berlaku untuk pilihan ganda dan pilih semua.</small></span>' +
              "</label>" +
              '<label class="switch"><input type="checkbox" id="instantExp"' + (settings.instant ? " checked" : "") + ">" +
                '<span class="track" aria-hidden="true"></span>' +
                '<span class="switch-txt"><b>Pembahasan tiap soal</b><small>Muncul setelah kamu menjawab. Soal pilih semua dan isian dicek lewat tombol.</small></span>' +
              "</label>" +
            "</div>" +
            '<div class="start-actions">' +
              '<button type="button" class="btn primary big" id="startBtn">🔎 Mulai kuis · <span id="startCount">' + cur.count + " soal</span></button>" +
            "</div>" +
            '<p class="setup-note" style="font-size:11.5px;color:var(--muted);margin:10px 0 0;">Tip: kerjakan tanpa membuka catatan dulu. Baru setelah selesai, baca pembahasan dan cek Buku Saku.</p>' +
          "</section>" +

          '<aside class="quiz-side">' +
            '<section class="card">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
                "<h2 style=\"font-size:17px;\">Cakupan materi</h2>" +
                '<span class="best-pill">🏅 Rekor <b>' + bestTxt + "</b></span>" +
              "</div>" +
              '<p class="sub" style="margin-bottom:0;">VBD dan penyakit emerging sengaja diperbanyak karena paling banyak keluar.</p>' +
              '<div class="topic-list">' + topicChips + "</div>" +
            "</section>" +
            '<section class="card">' +
              '<h2 style="font-size:17px;">Cara main</h2>' +
              '<ul style="font-size:13px;color:var(--ink-soft);margin:8px 0 0;padding-left:18px;">' +
                "<li><b>Navigasi bebas.</b> Lompat ke soal mana pun lewat palet nomor.</li>" +
                "<li><b>Tandai ragu-ragu.</b> Soal ditandai 🚩 untuk dicek lagi nanti.</li>" +
                "<li><b>Ubah jawaban.</b> Tidak ada penilaian sampai kamu menekan Kumpulkan.</li>" +
                "<li><b>Pembahasan per soal.</b> Muncul langsung di bawah soal setelah kamu menjawab, dan tetap bisa dibaca lagi di akhir.</li>" +
              "</ul>" +
            "</section>" +
          "</aside>" +
        "</div>" +
      "</div>";

    // bindings
    const scopeSel = el.querySelector("#scopeSel");
    scopeSel.addEventListener("change", function () {
      settings.scope = scopeSel.value;
      saveSettings();
      const c = scopes.find(s => s.id === settings.scope) || scopes[0];
      const span = el.querySelector("#startCount");
      if (span) span.textContent = c.count + " soal";
    });
    const shufQ = el.querySelector("#shufQ");
    const shufO = el.querySelector("#shufO");
    const instantExp = el.querySelector("#instantExp");
    shufQ.addEventListener("change", function () { settings.shuffleQ = shufQ.checked; saveSettings(); });
    shufO.addEventListener("change", function () { settings.shuffleO = shufO.checked; saveSettings(); });
    if (instantExp) instantExp.addEventListener("change", function () { settings.instant = instantExp.checked; saveSettings(); });

    el.querySelector("#startBtn").addEventListener("click", function () {
      if (canResume()) {
        openDialog({
          title: "Mulai sesi baru?",
          body: '<p>Sesi yang tersimpan akan diganti. Jawaban lama tidak bisa dikembalikan.</p>',
          confirm: "Ya, mulai baru",
          tone: "danger",
          onConfirm: beginNew
        });
        return;
      }
      beginNew();
    });
    if (resume) {
      el.querySelector("#resumeBtn").addEventListener("click", function () {
        mode = "exam";
        render();
      });
      el.querySelector("#newBtn").addEventListener("click", function () {
        openDialog({
          title: "Mulai sesi baru?",
          body: '<p>Jawaban pada sesi tersimpan akan hilang.</p>',
          confirm: "Ya, mulai baru",
          tone: "danger",
          onConfirm: beginNew
        });
      });
    }
    window.scrollTo({ top: 0 });
  }

  function beginNew() {
    session = makeSession();
    saveSession();
    reviewFilter = "all";
    allOpen = false;
    mode = "exam";
    render();
  }

  /* ---------------- exam view ---------------- */
  function viewExam() {
    stopTimer();
    if (!session) { mode = "start"; return viewStart(); }
    if (session.idx < 0) session.idx = 0;
    if (session.idx >= session.items.length) session.idx = session.items.length - 1;
    const item = itemAt(session.idx);
    const q = qAt(session.idx);
    if (!q) { mode = "start"; return viewStart(); }
    const total = session.items.length;
    const done = answeredCount();
    const flagged = !!session.flags[q.id];
    const scopeLabel = (scopeList().find(s => s.id === session.scope) || { label: "Semua topik" }).label;

    let answerHtml = "";
    if (q.type === "mc" || q.type === "multi") {
      const map = optionMap(item, q);
      const got = session.answers[q.id];
      answerHtml = map.map(function (orig, disp) {
        let selected = false;
        if (q.type === "mc") selected = got === orig;
        else selected = Array.isArray(got) && got.indexOf(orig) > -1;
        return '<button type="button" class="option ' + (q.type === "multi" ? "multi " : "") + (selected ? "selected" : "") + '"' +
          ' data-pick="' + q.type + '" data-orig="' + orig + '" aria-pressed="' + selected + '">' +
          '<span class="opt-key">' + (q.type === "multi" ? "" : LETTERS[disp]) + "</span>" +
          '<span class="opt-text">' + esc(q.opts[orig]) + "</span>" +
        "</button>";
      }).join("");
    } else if (q.type === "tf") {
      const got = session.answers[q.id];
      answerHtml =
        '<div class="tf-grid">' +
          '<button type="button" class="tf-btn' + (got === true ? " selected" : "") + '" data-pick="tf" data-val="true" aria-pressed="' + (got === true) + '"><span class="tf-emoji" aria-hidden="true">✔</span> Benar</button>' +
          '<button type="button" class="tf-btn' + (got === false ? " selected" : "") + '" data-pick="tf" data-val="false" aria-pressed="' + (got === false) + '"><span class="tf-emoji" aria-hidden="true">✘</span> Salah</button>' +
        "</div>";
    } else {
      const got = typeof session.answers[q.id] === "string" ? session.answers[q.id] : "";
      answerHtml =
        '<div class="fill-wrap">' +
          '<label class="sr-only" for="fillInput">Jawaban isian</label>' +
          '<input type="text" class="fill-input" id="fillInput" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Tulis jawaban singkat…" value="' + esc(got) + '">' +
          '<p class="fill-tip">Cukup kata kunci. Huruf besar/kecil, spasi, dan tanda baca tidak dinilai.</p>' +
        "</div>";
    }

    el.innerHTML =
      '<div class="quiz-wrap">' +
        '<div class="exam-head">' +
          '<div class="scope-tag"><span class="dotline" aria-hidden="true"></span>' + esc(scopeLabel) + " · " + total + " soal</div>" +
          '<div class="exam-tools">' +
            '<span class="time-pill" title="Waktu pengerjaan">⏱ <span id="examTimer">' + fmtTime(elapsed()) + "</span></span>" +
            '<button type="button" class="btn ghost pal-toggle" id="palToggle" aria-expanded="false" aria-controls="palette">🧭 Navigasi</button>' +
            '<button type="button" class="btn submit" id="submitBtn">Kumpulkan · <span id="submitCount">' + done + "/" + total + "</span></button>" +
          "</div>" +
        "</div>" +

        '<div class="exam-layout">' +
          '<section class="q-card" id="qCard">' +
            '<div class="q-progress">' +
              '<span class="count" id="qCount">Soal ' + (session.idx + 1) + " / " + total + "</span>" +
              '<div class="progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + (session.idx + 1) + '" aria-label="Posisi soal"><i id="qBar" style="width:' + (((session.idx + 1) / total) * 100) + '%"></i></div>' +
              '<span class="answered" id="answeredLbl">' + done + " terjawab</span>" +
            "</div>" +
            '<div class="q-meta">' +
              topicChip(q.topic) +
              '<span class="chip type">' + TYPE_LABEL[q.type] + "</span>" +
              '<span class="chip flag-on" id="flagChip"' + (flagged ? "" : " hidden") + ">🚩 ragu-ragu</span>" +
            "</div>" +
            '<h2 class="q-text">' + esc(q.q) + "</h2>" +
            '<div class="q-hint" style="font-size:12px;color:var(--muted);margin:-8px 0 14px;">' + TYPE_HINT[q.type] + "</div>" +
            '<div class="answer-area" id="answerArea">' + answerHtml + "</div>" +
            '<div class="q-explain" id="qExplain" hidden></div>' +
            '<div class="qx-reveal" id="qxReveal"><button type="button" class="btn ghost" id="explainBtn">💡 Buka pembahasan soal ini</button></div>' +
            '<div class="exam-actions">' +
              '<button type="button" class="btn ghost" id="prevBtn"' + (session.idx === 0 ? " disabled" : "") + '>← <span class="lbl-long">Sebelumnya</span></button>' +
              '<button type="button" class="btn ghost flag-btn' + (flagged ? " active" : "") + '" id="flagBtn" aria-pressed="' + flagged + '">🚩 <span class="lbl-long">Ragu-ragu</span></button>' +
              '<button type="button" class="btn primary" id="nextBtn">' + (session.idx === total - 1 ? "Selesai →" : '<span class="lbl-long">Selanjutnya</span> →') + "</button>" +
            "</div>" +
            '<p class="kbd-hint"><kbd>←</kbd> <kbd>→</kbd> pindah soal · <kbd>A</kbd>–<kbd>D</kbd> pilih · <kbd>1</kbd>/<kbd>2</kbd> benar-salah · <kbd>F</kbd> tandai ragu · <kbd>Enter</kbd> lanjut</p>' +
          "</section>" +

          '<aside class="palette" id="palette" aria-label="Navigasi nomor soal">' +
            '<button type="button" class="btn ghost pal-close" id="palClose">✕ Tutup</button>' +
            '<h3>🧭 Peta soal</h3>' +
            '<p class="pal-sub">Klik nomor untuk melompat.</p>' +
            '<div class="pal-grid" id="palGrid">' +
              session.items.map(function (it, i) {
                const qq = byId.get(it.id);
                let cls = "";
                if (hasAnswer(it.id)) cls += " answered";
                if (session.flags[it.id]) cls += " flagged";
                if (i === session.idx) cls += " current";
                return '<button type="button" class="' + cls.trim() + '" data-jump="' + i + '" aria-label="Soal ' + (i + 1) + (session.flags[it.id] ? ", ditandai ragu" : "") + (hasAnswer(it.id) ? ", sudah dijawab" : "") + '"' + (i === session.idx ? ' aria-current="true"' : "") + ">" + (i + 1) + "</button>";
              }).join("") +
            "</div>" +
            '<div class="pal-legend">' +
              '<span><i class="a"></i> sudah dijawab</span>' +
              '<span><i class="f"></i> ragu-ragu</span>' +
              '<span><i class="c"></i> soal sekarang</span>' +
            "</div>" +
          "</aside>" +
        "</div>" +
      "</div>";

    bindExam(q, item, total);
    updateExplain(q);
    startTimer();
    window.scrollTo({ top: 0 });
  }

  function bindExam(q, item, total) {
    const area = el.querySelector("#answerArea");
    area.addEventListener("click", function (e) {
      const btn = e.target.closest("[data-pick]");
      if (!btn) return;
      const type = btn.dataset.pick;
      if (type === "mc") {
        session.answers[q.id] = Number(btn.dataset.orig);
      } else if (type === "tf") {
        session.answers[q.id] = btn.dataset.val === "true";
      } else if (type === "multi") {
        const orig = Number(btn.dataset.orig);
        const cur = Array.isArray(session.answers[q.id]) ? session.answers[q.id].slice() : [];
        const at = cur.indexOf(orig);
        if (at > -1) cur.splice(at, 1);
        else cur.push(orig);
        if (cur.length) session.answers[q.id] = cur;
        else delete session.answers[q.id];
      }
      saveSession();
      // update visual tanpa re-render
      if (q.type === "multi") {
        const on = Array.isArray(session.answers[q.id]) && session.answers[q.id].indexOf(Number(btn.dataset.orig)) > -1;
        btn.classList.toggle("selected", on);
        btn.setAttribute("aria-pressed", on ? "true" : "false");
      } else if (q.type === "mc") {
        area.querySelectorAll('[data-pick="mc"]').forEach(function (b) {
          const on = b === btn;
          b.classList.toggle("selected", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
      } else {
        area.querySelectorAll('[data-pick="tf"]').forEach(function (b) {
          const on = b === btn;
          b.classList.toggle("selected", on);
          b.setAttribute("aria-pressed", on ? "true" : "false");
        });
      }
      updateExamMeta();
      updateExplain(q);
      if (q.type === "multi") toast("Bisa pilih lebih dari satu opsi.");
    });

    if (q.type === "fill") {
      const inp = el.querySelector("#fillInput");
      if (inp) {
        inp.addEventListener("input", function () {
          const v = inp.value;
          if (v.trim()) session.answers[q.id] = v;
          else delete session.answers[q.id];
          saveSession();
          updateExamMeta();
          updateExplain(q);
        });
      }
    }

    const explainBtn = el.querySelector("#explainBtn");
    if (explainBtn) {
      explainBtn.addEventListener("click", function () {
        session.revealed[q.id] = true;
        saveSession();
        updateExplain(q);
      });
    }

    el.querySelector("#prevBtn").addEventListener("click", function () { goto(session.idx - 1); });
    el.querySelector("#nextBtn").addEventListener("click", function () {
      if (session.idx >= total - 1) openSubmit();
      else goto(session.idx + 1);
    });
    el.querySelector("#flagBtn").addEventListener("click", toggleFlag);
    el.querySelector("#submitBtn").addEventListener("click", openSubmit);

    el.querySelector("#palGrid").addEventListener("click", function (e) {
      const b = e.target.closest("[data-jump]");
      if (!b) return;
      goto(Number(b.dataset.jump));
    });
    const palToggle = el.querySelector("#palToggle");
    const palette = el.querySelector("#palette");
    if (palToggle) {
      palToggle.addEventListener("click", function () {
        const open = palette.classList.toggle("open");
        palToggle.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    const palClose = el.querySelector("#palClose");
    if (palClose) {
      palClose.addEventListener("click", function () {
        palette.classList.remove("open");
        if (palToggle) palToggle.setAttribute("aria-expanded", "false");
      });
    }
  }

  function updateExamMeta() {
    if (!session) return;
    const total = session.items.length;
    const done = answeredCount();
    const count = el.querySelector("#qCount");
    const bar = el.querySelector("#qBar");
    const answeredLbl = el.querySelector("#answeredLbl");
    const submitCount = el.querySelector("#submitCount");
    const submitBtn = el.querySelector("#submitBtn");
    if (count) count.textContent = "Soal " + (session.idx + 1) + " / " + total;
    if (bar) {
      bar.style.width = ((session.idx + 1) / total) * 100 + "%";
      const track = bar.parentElement;
      if (track) track.setAttribute("aria-valuenow", String(session.idx + 1));
    }
    if (answeredLbl) answeredLbl.textContent = done + " terjawab";
    if (submitCount) submitCount.textContent = done + "/" + total;
    if (submitBtn) submitBtn.setAttribute("aria-label", "Kumpulkan kuis, " + done + " dari " + total + " soal terjawab");
    const grid = el.querySelector("#palGrid");
    if (grid) {
      grid.querySelectorAll("[data-jump]").forEach(function (b) {
        const i = Number(b.dataset.jump);
        const id = session.items[i].id;
        b.classList.toggle("answered", hasAnswer(id));
        b.classList.toggle("flagged", !!session.flags[id]);
        b.classList.toggle("current", i === session.idx);
      });
    }
  }

  function updateExplain(q) {
    if (!session || !q) return;
    const box = el.querySelector("#qExplain");
    if (!box) return;
    const answered = hasAnswer(q.id);
    const needsCheck = q.type === "multi" || q.type === "fill";
    let reveal, showBtn, btnLabel;
    if (settings.instant) {
      if (needsCheck) {
        reveal = !!session.revealed[q.id];
        showBtn = answered && !reveal;
        btnLabel = "✅ Cek & lihat pembahasan";
      } else {
        reveal = answered;
        showBtn = false;
        btnLabel = "";
      }
    } else {
      reveal = !!session.revealed[q.id];
      showBtn = !reveal;
      btnLabel = "💡 Buka pembahasan soal ini";
    }
    const btn = el.querySelector("#explainBtn");
    if (btn) {
      btn.hidden = !showBtn;
      if (showBtn) btn.textContent = btnLabel;
    }
    const wrap = el.querySelector("#qxReveal");
    if (wrap) wrap.hidden = !showBtn;
    if (!reveal) {
      box.hidden = true;
      box.innerHTML = "";
      return;
    }
    const got = session.answers[q.id];
    const ok = answered && isCorrect(q, got);
    const status = answered
      ? (ok ? '<span class="qx-status ok">✅ Tepat</span>' : '<span class="qx-status bad">❌ Belum tepat</span>')
      : '<span class="qx-status">🔑 Kunci jawaban</span>';
    box.innerHTML =
      '<div class="qx-head"><b>💡 Pembahasan soal ini</b>' + status + "</div>" +
      '<p class="qx-key"><b>Kunci:</b> ' + esc(reviewLabel(q, got)) + "</p>" +
      '<p class="qx-why">' + esc(q.why) + "</p>";
    box.hidden = false;
  }

  function toggleFlag() {
    if (!session) return;
    const id = session.items[session.idx].id;
    if (session.flags[id]) delete session.flags[id];
    else session.flags[id] = true;
    saveSession();
    const on = !!session.flags[id];
    const btn = el.querySelector("#flagBtn");
    if (btn) {
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    }
    const chip = el.querySelector("#flagChip");
    if (chip) chip.hidden = !on;
    updateExamMeta();
    toast(on ? "Soal ditandai ragu-ragu 🚩" : "Tanda ragu dihapus.");
  }

  function goto(i) {
    if (!session) return;
    const total = session.items.length;
    session.idx = Math.max(0, Math.min(total - 1, i));
    saveSession();
    viewExam();
  }

  /* ---------------- timer ---------------- */
  function startTimer() {
    stopTimer();
    timerId = setInterval(function () {
      const t = el.querySelector("#examTimer");
      if (t && session) t.textContent = fmtTime(elapsed());
    }, 1000);
  }
  function stopTimer() {
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  /* ---------------- submit ---------------- */
  function openSubmit() {
    if (!session) return;
    const total = session.items.length;
    const done = answeredCount();
    const empty = total - done;
    const flagged = flagCount();
    openDialog({
      title: "Kumpulkan jawaban?",
      body:
        "<p>Setelah dikumpulkan, jawaban tidak bisa diubah lagi. Nilai dan pembahasan langsung muncul.</p>" +
        '<div class="qmodal-stats">' +
          "<span>📝 " + done + " terjawab</span>" +
          "<span>⚪ " + empty + " kosong</span>" +
          "<span>🚩 " + flagged + " ragu</span>" +
        "</div>" +
        (empty > 0 ? "<p>Masih ada soal kosong. Soal kosong dihitung salah.</p>" : ""),
      confirm: "Ya, kumpulkan",
      cancel: "Periksa lagi",
      onConfirm: submitNow
    });
  }
  function submitNow() {
    if (!session) return;
    const result = grade();
    session.submitted = true;
    session.result = result;
    saveSession();
    const prevBest = best;
    const isRecord = saveBest(result.percent);
    session.newRecord = isRecord;
    session.prevBest = prevBest;
    mode = "result";
    reviewFilter = "all";
    allOpen = false;
    stopTimer();
    if (toastEl) toastEl.hidden = true;
    render();
  }

  /* ---------------- result view ---------------- */
  function resultCounts() {
    if (!session || !session.result) return { all: 0, wrong: 0, flagged: 0, empty: 0 };
    let wrong = 0, empty = 0;
    session.items.forEach(function (it) {
      const q = byId.get(it.id);
      if (!hasAnswer(it.id)) empty++;
      if (!isCorrect(q, session.answers[it.id])) wrong++;
    });
    return { all: session.items.length, wrong: wrong, flagged: flagCount(), empty: empty };
  }

  function viewResult() {
    stopTimer();
    if (toastEl) toastEl.hidden = true;
    if (!session || !session.result) { mode = "start"; return viewStart(); }
    const r = session.result;
    const rank = rankFor(r.percent);
    const counts = resultCounts();
    const topicKeys = Object.keys(TOPICS).filter(function (k) { return r.per[k]; });
    let recordNote = "";
    if (session.newRecord) {
      recordNote = (session.prevBest || 0) > 0 ? "Ini rekor barumu! 🎉 " : "Rekor awalmu tersimpan. ";
    } else if (best > 0) {
      recordNote = "Rekor terbaikmu: " + best + "%. ";
    }

    const breakdown = topicKeys.map(function (k) {
      const t = TOPICS[k];
      const d = r.per[k];
      const pct = d.total ? Math.round((d.correct / d.total) * 100) : 0;
      return '<div class="tb-row">' +
        '<span class="tb-name" title="' + esc(t.name) + '">' + t.emoji + " " + esc(t.short) + "</span>" +
        '<div class="tb-bar"><i class="' + (pct < 60 ? "warn" : "") + '" style="width:' + Math.max(3, pct) + '%"></i></div>' +
        '<span class="tb-val">' + d.correct + "/" + d.total + "</span>" +
      "</div>";
    }).join("");

    const review = reviewListHtml();
    el.innerHTML =
      '<div class="quiz-wrap">' +
        '<section class="result-hero">' +
          '<div class="score-ring" style="--p:' + r.percent + '">' +
            '<div class="score-inner"><b>' + r.percent + '<small>%</small></b><span>Nilai</span></div>' +
          "</div>" +
          '<div class="result-copy">' +
            '<p class="eyebrow" style="margin-bottom:4px;">Kuis selesai</p>' +
            "<h1>" + (r.percent >= 75 ? "Kerja bagus, Detektif!" : "Sudah selesai — sekarang saatnya belajar dari pembahasan.") + "</h1>" +
            '<span class="rank-line">' + rank.emoji + " " + rank.name + "</span>" +
            "<p>Kamu menjawab benar <b>" + r.correct + "</b> dari <b>" + r.total + "</b> soal. " +
              recordNote +
              "Baca pembahasan di bawah, terutama soal yang salah atau yang kamu tandai ragu.</p>" +
            '<div class="result-stats">' +
              '<div class="result-stat"><b>' + r.correct + "/" + r.total + "</b><span>Benar</span></div>" +
              '<div class="result-stat"><b>' + fmtTime(r.timeMs) + "</b><span>Waktu</span></div>" +
              '<div class="result-stat"><b>' + counts.flagged + "</b><span>Ragu</span></div>" +
              '<div class="result-stat"><b>' + best + "%</b><span>Rekor</span></div>" +
            "</div>" +
          "</div>" +
        "</section>" +

        '<div class="result-grid">' +
          '<section class="card">' +
            "<h2>Peta penguasaan topik</h2>" +
            '<p class="sub">Lihat topik mana yang masih perlu dibaca ulang di Buku Saku.</p>' +
            '<div class="topic-breakdown">' + breakdown + "</div>" +
          "</section>" +
          '<section class="card">' +
            "<h2>Langkah berikutnya</h2>" +
            '<p class="sub">Pilih salah satu. Pembahasan tetap bisa dibaca di bawah.</p>' +
            '<div class="result-actions" style="justify-content:flex-start;">' +
              '<button type="button" class="btn primary" id="againBtn">↻ Ulangi kuis</button>' +
              '<button type="button" class="btn ghost" id="setupBtn">⚙ Ganti pengaturan</button>' +
              '<a class="btn ghost" href="index.html">🗂️ Meja Kasus</a>' +
            "</div>" +
            '<p style="font-size:12px;color:var(--muted);margin:14px 0 0;">Tips: ulangi hanya topik yang nilainya di bawah 60% lewat menu <b>Ganti pengaturan</b>.</p>' +
          "</section>" +
        "</div>" +

        '<section class="card" id="reviewSection">' +
          '<div class="review-head">' +
            "<h2>Review &amp; pembahasan</h2>" +
            '<div class="review-filters">' +
              filterChip("all", "Semua", counts.all) +
              filterChip("wrong", "Salah", counts.wrong) +
              filterChip("flagged", "Ragu", counts.flagged) +
              filterChip("empty", "Kosong", counts.empty) +
            "</div>" +
          "</div>" +
          '<div class="review-tools"><button type="button" class="btn ghost" id="openAllBtn">' + (allOpen ? "Tutup semua" : "Buka semua pembahasan") + "</button></div>" +
          '<div class="review-list" id="reviewList">' + review + "</div>" +
        "</section>" +
      "</div>";

    // bindings
    el.querySelector("#againBtn").addEventListener("click", function () {
      session = makeSession({
        scope: session.scope,
        shuffleQ: session.shuffleQ,
        shuffleO: session.shuffleO
      });
      saveSession();
      allOpen = false;
      reviewFilter = "all";
      mode = "exam";
      render();
    });
    el.querySelector("#setupBtn").addEventListener("click", function () {
      clearSession();
      mode = "start";
      render();
    });
    el.querySelectorAll("[data-filter]").forEach(function (b) {
      b.addEventListener("click", function () {
        reviewFilter = b.dataset.filter;
        viewResult();
        const sec = el.querySelector("#reviewSection");
        if (sec) sec.scrollIntoView({ block: "start", behavior: "smooth" });
      });
    });
    el.querySelector("#openAllBtn").addEventListener("click", function () {
      allOpen = !allOpen;
      el.querySelectorAll("#reviewList details").forEach(function (d) { d.open = allOpen; });
      this.textContent = allOpen ? "Tutup semua" : "Buka semua pembahasan";
    });
    window.scrollTo({ top: 0 });
  }

  function filterChip(id, label, n) {
    return '<button type="button" class="filter-chip' + (reviewFilter === id ? " active" : "") + '" data-filter="' + id + '" aria-pressed="' + (reviewFilter === id) + '">' +
      label + " (" + n + ")</button>";
  }

  function reviewLabel(q, got) {
    if (q.type === "mc") return q.opts[q.a];
    if (q.type === "tf") return q.a ? "Benar" : "Salah";
    if (q.type === "multi") return q.a.map(function (i) { return q.opts[i]; }).join("; ");
    return Array.isArray(q.a) ? q.a[0] : String(q.a);
  }

  function reviewListHtml() {
    if (!session || !session.result) return "";
    const rows = [];
    session.items.forEach(function (it, i) {
      const q = byId.get(it.id);
      const got = session.answers[q.id];
      const ok = isCorrect(q, got);
      const flagged = !!session.flags[q.id];
      const empty = !hasAnswer(q.id);
      if (reviewFilter === "wrong" && ok) return;
      if (reviewFilter === "flagged" && !flagged) return;
      if (reviewFilter === "empty" && !empty) return;

      let body = "";
      if (q.type === "mc" || q.type === "multi") {
        const map = optionMap(it, q);
        body = '<ul class="rv-opts">' + map.map(function (orig) {
          const key = q.type === "mc" ? q.a === orig : (q.a || []).indexOf(orig) > -1;
          let chosen = false;
          if (q.type === "mc") chosen = got === orig;
          else chosen = Array.isArray(got) && got.indexOf(orig) > -1;
          return '<li class="rv-opt ' + (key ? "is-key " : "") + (chosen && !key ? "is-wrong" : "") + '">' +
            '<span class="rv-mark">' + (key ? "✓" : (chosen ? "✕" : "")) + "</span>" +
            "<span>" + esc(q.opts[orig]) + (chosen ? " <em>(jawabanmu)</em>" : "") + "</span></li>";
        }).join("") + "</ul>";
      } else if (q.type === "tf") {
        const yours = empty ? "—" : (got ? "Benar" : "Salah");
        body = '<div class="rv-answer"><span>Jawabanmu: <b class="' + (ok ? "ok" : "bad") + '">' + yours + "</b></span>" +
          '<span>Kunci: <b class="ok">' + (q.a ? "Benar" : "Salah") + "</b></span></div>";
      } else {
        const yours = empty ? "—" : got;
        body = '<div class="rv-answer"><span>Jawabanmu: <b class="' + (ok ? "ok" : "bad") + '">' + esc(yours) + "</b></span>" +
          '<span>Kunci: <b class="ok">' + esc(reviewLabel(q, got)) + "</b></span></div>";
      }

      rows.push(
        '<details class="rv-item ' + (ok ? "ok" : "bad") + '"' + (allOpen ? " open" : "") + ">" +
          "<summary>" +
            '<span class="rv-num">' + (i + 1) + "</span>" +
            '<span class="rv-status" aria-hidden="true">' + (ok ? "✅" : "❌") + "</span>" +
            '<span class="rv-qtext">' + esc(q.q) + "</span>" +
            (flagged ? '<span class="rv-flag" title="Ditandai ragu-ragu">🚩</span>' : "") +
            '<span class="rv-topic">' + esc(TOPICS[q.topic] ? TOPICS[q.topic].short : q.topic) + "</span>" +
          "</summary>" +
          '<div class="rv-body">' +
            '<p class="rv-full">' + esc(q.q) + "</p>" +
            body +
            '<div class="rv-why"><b>Pembahasan</b>' + esc(q.why) + "</div>" +
          "</div>" +
        "</details>"
      );
    });
    if (!rows.length) {
      return '<p class="review-empty">Tidak ada soal pada filter ini. Coba pilih “Semua”.</p>';
    }
    return rows.join("");
  }

  /* ---------------- keyboard ---------------- */
  document.addEventListener("keydown", function (e) {
    if (dialogEl && !dialogEl.hidden) return;
    if (mode !== "exam" || !session) return;
    const t = e.target;
    if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT")) {
      if (e.key === "Enter" && t.classList.contains("fill-input")) {
        e.preventDefault();
        if (session.idx >= session.items.length - 1) openSubmit();
        else goto(session.idx + 1);
      }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const q = qAt(session.idx);
    if (!q) return;
    const key = e.key;

    if (key === "ArrowRight") { e.preventDefault(); goto(session.idx + 1); return; }
    if (key === "ArrowLeft") { e.preventDefault(); goto(session.idx - 1); return; }
    if (key === "f" || key === "F") { e.preventDefault(); toggleFlag(); return; }
    if (key === "Enter") {
      if (t && t.tagName === "BUTTON") return;
      e.preventDefault();
      if (session.idx >= session.items.length - 1) openSubmit();
      else goto(session.idx + 1);
      return;
    }
    if (q.type === "mc" || q.type === "multi") {
      let pos = -1;
      if (/^[1-9]$/.test(key)) pos = Number(key) - 1;
      else if (/^[a-hA-H]$/.test(key)) pos = LETTERS.indexOf(key.toUpperCase());
      if (pos > -1) {
        const item = itemAt(session.idx);
        const map = optionMap(item, q);
        if (pos < map.length) {
          e.preventDefault();
          const orig = map[pos];
          if (q.type === "mc") {
            session.answers[q.id] = orig;
            saveSession();
            const area = el.querySelector("#answerArea");
            if (area) area.querySelectorAll('[data-pick="mc"]').forEach(function (b) {
              const on = Number(b.dataset.orig) === orig;
              b.classList.toggle("selected", on);
              b.setAttribute("aria-pressed", on ? "true" : "false");
            });
            updateExamMeta();
            updateExplain(q);
          } else {
            const cur = Array.isArray(session.answers[q.id]) ? session.answers[q.id].slice() : [];
            const at = cur.indexOf(orig);
            if (at > -1) cur.splice(at, 1); else cur.push(orig);
            if (cur.length) session.answers[q.id] = cur; else delete session.answers[q.id];
            saveSession();
            const area = el.querySelector("#answerArea");
            if (area) area.querySelectorAll('[data-pick="multi"]').forEach(function (b) {
              const on = Array.isArray(session.answers[q.id]) && session.answers[q.id].indexOf(Number(b.dataset.orig)) > -1;
              b.classList.toggle("selected", on);
              b.setAttribute("aria-pressed", on ? "true" : "false");
            });
            updateExamMeta();
            updateExplain(q);
          }
        }
      }
      return;
    }
    if (q.type === "tf") {
      if (key === "1" || key === "b" || key === "B" || key === "y" || key === "Y") {
        e.preventDefault();
        session.answers[q.id] = true;
      } else if (key === "2" || key === "s" || key === "S" || key === "t" || key === "T") {
        e.preventDefault();
        session.answers[q.id] = false;
      } else return;
      saveSession();
      const area = el.querySelector("#answerArea");
      if (area) area.querySelectorAll('[data-pick="tf"]').forEach(function (b) {
        const on = (b.dataset.val === "true") === session.answers[q.id];
        b.classList.toggle("selected", on);
        b.setAttribute("aria-pressed", on ? "true" : "false");
      });
      updateExamMeta();
      updateExplain(q);
    }
  });

  /* ---------------- render ---------------- */
  function render() {
    if (mode === "exam" && session && !session.submitted) viewExam();
    else if (mode === "result" && session && session.submitted) viewResult();
    else { mode = "start"; viewStart(); }
  }

  /* ---------------- boot ---------------- */
  loadSettings();
  loadBest();
  session = loadSession();
  if (session && session.submitted) mode = "result";
  else if (session) mode = "start";
  else mode = "start";
  render();
})();
