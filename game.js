/* =========================================================
   DETEKTIF VETERINER — engine
   ========================================================= */
(function () {
  "use strict";

  /* ---------------- mascot ---------------- */
  const MASCOT = `
<svg class="mascot-svg" viewBox="0 0 220 252" role="img" aria-label="Detektif veteriner chibi dengan topi pink, kaca pembesar, dan stetoskop">
  <defs>
    <linearGradient id="coat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffd6e3"/><stop offset="1" stop-color="#f39bbc"/>
    </linearGradient>
    <linearGradient id="hat" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#ffc9db"/><stop offset="1" stop-color="#ef8db0"/>
    </linearGradient>
    <radialGradient id="glass" cx="34%" cy="28%" r="78%">
      <stop offset="0" stop-color="#ffffff" stop-opacity=".95"/>
      <stop offset="55%" stop-color="#d7eefb" stop-opacity=".6"/>
      <stop offset="1" stop-color="#a9d4ea" stop-opacity=".35"/>
    </radialGradient>
  </defs>

  <ellipse cx="110" cy="240" rx="64" ry="9" fill="#efc9d7" opacity=".75"/>

  <g class="bob">
    <!-- left arm (waving) -->
    <path d="M76 176 Q58 180 50 196" fill="none" stroke="#f6a6c2" stroke-width="15" stroke-linecap="round"/>
    <circle cx="48" cy="198" r="8.5" fill="#fbdcc8" stroke="#dfa88a" stroke-width="1.6"/>

    <!-- body / coat -->
    <path d="M68 238 C66 198 75 158 100 150 L120 150 C145 158 154 198 152 238 Z"
          fill="url(#coat)" stroke="#d97fa2" stroke-width="2.6"/>
    <path d="M100 150 L110 170 L120 150" fill="#fffaf5" stroke="#e9b7c9" stroke-width="2"/>
    <path d="M110 170 L110 238" stroke="#e7a6bf" stroke-width="1.6" stroke-dasharray="4 7" opacity=".9"/>

    <!-- stethoscope -->
    <path d="M94 158 C89 182 99 198 110 198 C122 198 130 186 126 174"
          fill="none" stroke="#79b8a7" stroke-width="4.6" stroke-linecap="round"/>
    <circle cx="126" cy="170" r="6.2" fill="#d8efe7" stroke="#5f9d8c" stroke-width="2.4"/>
    <path d="M126 176 L126 186" stroke="#5f9d8c" stroke-width="3.4" stroke-linecap="round"/>

    <!-- badge -->
    <rect x="72" y="188" width="19" height="14" rx="3.5" fill="#fff2c6" stroke="#ddbd79" stroke-width="1.8"/>
    <path d="M81.5 191 l1.6 3.2 3.5.5 -2.5 2.4 .6 3.4 -3.2 -1.7 -3.2 1.7 .6 -3.4 -2.5 -2.4 3.5 -.5 z" fill="#e3a93e"/>

    <!-- right arm -->
    <path d="M146 172 Q162 174 168 184" fill="none" stroke="#f6a6c2" stroke-width="15" stroke-linecap="round"/>
    <circle cx="169" cy="187" r="8.5" fill="#fbdcc8" stroke="#dfa88a" stroke-width="1.6"/>

    <!-- hair back -->
    <path d="M62 96 C58 60 80 42 110 42 C140 42 162 60 158 96 C158 112 154 122 148 128 L146 104 C146 84 132 72 110 72 C88 72 74 84 74 104 L72 128 C66 122 62 112 62 96 Z"
          fill="#5c3949"/>

    <!-- head -->
    <circle cx="110" cy="98" r="50" fill="#fbdcc8" stroke="#dfa88a" stroke-width="2.6"/>

    <!-- ears -->
    <circle cx="61" cy="102" r="8" fill="#fbdcc8" stroke="#dfa88a" stroke-width="2"/>
    <circle cx="159" cy="102" r="8" fill="#fbdcc8" stroke="#dfa88a" stroke-width="2"/>

    <!-- fringe -->
    <path d="M66 78 C78 60 96 54 110 54 C126 54 144 62 154 78 C144 70 130 68 121 78 C114 68 96 68 87 78 C80 70 72 72 66 78 Z"
          fill="#5c3949"/>

    <!-- eyes -->
    <ellipse cx="90" cy="101" rx="8.6" ry="10.4" fill="#3a2230"/>
    <ellipse cx="130" cy="101" rx="8.6" ry="10.4" fill="#3a2230"/>
    <circle cx="87.4" cy="97" r="3.1" fill="#fff"/>
    <circle cx="127.4" cy="97" r="3.1" fill="#fff"/>
    <circle cx="93" cy="105.5" r="1.6" fill="#fff" opacity=".85"/>
    <circle cx="133" cy="105.5" r="1.6" fill="#fff" opacity=".85"/>

    <!-- brows -->
    <path d="M82 87 q8 -5 16 -1" fill="none" stroke="#5c3949" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M122 86 q8 -4 16 1" fill="none" stroke="#5c3949" stroke-width="2.4" stroke-linecap="round"/>

    <!-- blush -->
    <ellipse cx="72" cy="116" rx="8" ry="5" fill="#ffaec6" opacity=".8"/>
    <ellipse cx="148" cy="116" rx="8" ry="5" fill="#ffaec6" opacity=".8"/>

    <!-- nose + smile -->
    <path d="M107.5 109 q2.8 2.6 5.6 0" fill="none" stroke="#d79a7d" stroke-width="2" stroke-linecap="round"/>
    <path d="M100 119 q10 8.5 20 0" fill="none" stroke="#a9536b" stroke-width="2.6" stroke-linecap="round"/>

    <!-- hat -->
    <path d="M57 58 C57 30 81 16 110 16 C139 16 163 30 163 58 Z" fill="url(#hat)" stroke="#cf7294" stroke-width="2.6"/>
    <path d="M57 50 Q110 63 163 50 L163 58 Q110 71 57 58 Z" fill="#b95b7f"/>
    <ellipse cx="110" cy="58" rx="64" ry="13" fill="url(#hat)" stroke="#cf7294" stroke-width="2.6"/>
    <path d="M74 54 q36 8 72 0" fill="none" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/>
    <circle cx="110" cy="30" r="3.4" fill="#fff" opacity=".7"/>
    <!-- hat bow -->
    <g transform="translate(146 46) rotate(12)">
      <path d="M0 0 L-10 -6 L-10 6 Z" fill="#fbe7b5" stroke="#d9b96f" stroke-width="1.4"/>
      <path d="M0 0 L10 -6 L10 6 Z" fill="#fbe7b5" stroke="#d9b96f" stroke-width="1.4"/>
      <circle r="3.4" fill="#f3cf87" stroke="#d9b96f" stroke-width="1.4"/>
    </g>

    <!-- magnifier -->
    <g class="lens">
      <circle cx="176" cy="183" r="24" fill="url(#glass)" stroke="#c9788f" stroke-width="6"/>
      <circle cx="176" cy="183" r="19.5" fill="none" stroke="#fff" stroke-width="1.6" opacity=".55"/>
      <path d="M190 200 L205 216" stroke="#b9824f" stroke-width="9.5" stroke-linecap="round"/>
      <path d="M190 200 L198 209" stroke="#d9a970" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <path d="M166 174 q7 -7 16 -4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".9"/>
      <circle cx="183" cy="176" r="2.6" fill="#fff" opacity=".8"/>
    </g>
  </g>
</svg>`;

  /* ---------------- state ---------------- */
  const LS_KEY = "detektifVet.v1";
  const MAX_TOTAL = STAGES.length * 5 * 20; // 800
  const DEFAULT_SAVED = { unlocked: 1, best: {}, sound: true };
  let saved = { ...DEFAULT_SAVED };
  let run = null;
  let pocketIndex = 0;

  const screenEl = document.getElementById("screen");
  const modalEl = document.getElementById("modal");
  const toastEl = document.getElementById("toast");
  const scoreEl = document.getElementById("scoreTotal");
  const soundBtn = document.getElementById("soundBtn");

  function load() {
    try {
      const raw = localStorage.getItem(LS_KEY);
      if (raw) {
        const data = JSON.parse(raw);
        saved = {
          unlocked: Math.min(Math.max(Number(data.unlocked) || 1, 1), STAGES.length),
          best: data.best && typeof data.best === "object" ? data.best : {},
          sound: data.sound !== false
        };
      }
    } catch (e) { /* localStorage bisa diblokir */ }
  }
  function persist() {
    try { localStorage.setItem(LS_KEY, JSON.stringify(saved)); } catch (e) { /* abaikan */ }
  }
  function totalPoints() {
    return Object.values(saved.best).reduce((sum, b) => sum + (Number(b && b.points) || 0), 0);
  }
  function clearedCount() {
    return Object.keys(saved.best).length;
  }
  function bestOf(si) {
    const b = saved.best[si];
    return b && typeof b === "object" ? b : null;
  }
  function starsFor(correct) {
    if (correct >= 5) return 3;
    if (correct >= 4) return 2;
    if (correct >= 3) return 1;
    return 0;
  }
  function starString(n, total) {
    let out = "";
    for (let i = 0; i < total; i++) out += i < n ? "★" : '<span class="off">★</span>';
    return out;
  }
  function rankFor(points) {
    if (points >= 720) return { name: "Detektif Master", emoji: "🏆", note: "Semua berkas tuntas dengan presisi tinggi. Materi UAS ada di kantongmu." };
    if (points >= 560) return { name: "Detektif Senior", emoji: "🥇", note: "Investigasi solid. Tinggal rapikan beberapa detail angka dan istilah." };
    if (points >= 400) return { name: "Detektif Muda", emoji: "🥈", note: "Dasar sudah kuat. Ulangi kasus yang bintangnya belum penuh." };
    return { name: "Detektif Magang", emoji: "🎓", note: "Awal yang baik. Baca ulang Buku Saku lalu ulangi kasusnya." };
  }

  /* ---------------- audio ---------------- */
  let actx = null;
  function audio() {
    if (!saved.sound) return null;
    try {
      if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      return actx;
    } catch (e) { return null; }
  }
  function tone(freq, dur, delay, gain) {
    const ctx = audio();
    if (!ctx) return;
    const t0 = ctx.currentTime + (delay || 0);
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.05, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t0); osc.stop(t0 + dur + 0.05);
  }
  function sfx(kind) {
    if (!saved.sound) return;
    if (kind === "ok") { tone(660, 0.12, 0); tone(880, 0.16, 0.11); }
    else if (kind === "no") { tone(220, 0.16, 0, 0.045); tone(180, 0.22, 0.13, 0.04); }
    else if (kind === "win") { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.18, i * 0.1, 0.05)); }
    else if (kind === "click") { tone(520, 0.05, 0, 0.025); }
  }

  /* ---------------- toast ---------------- */
  let toastTimer = null;
  function toast(msg, kind) {
    toastEl.textContent = msg;
    toastEl.className = "toast" + (kind ? " " + kind : "");
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 2600);
  }

  /* ---------------- helpers ---------------- */
  function projectedTotal() {
    let t = totalPoints();
    if (run && !run.done) {
      const b = bestOf(run.si);
      t -= b ? (Number(b.points) || 0) : 0;
      t += run.points;
    }
    return Math.min(t, MAX_TOTAL);
  }
  function refreshScore() {
    scoreEl.textContent = projectedTotal();
    soundBtn.textContent = saved.sound ? "🔊" : "🔇";
    soundBtn.setAttribute("aria-label", saved.sound ? "Matikan suara" : "Nyala/matikan suara");
  }
  function go() {
    window.scrollTo({ top: 0, behavior: "auto" });
    refreshScore();
    if (screenEl.focus) { try { screenEl.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* ---------------- views ---------------- */
  function viewHome() {
    run = null;
    const done = clearedCount();
    const total = totalPoints();
    const rank = rankFor(total);
    const resumeStage = Math.min(saved.unlocked, STAGES.length);
    const primaryLabel = done > 0 ? "Lanjutkan Investigasi" : "Mulai Investigasi";
    screenEl.innerHTML = `
      <section class="home">
        <div class="home-copy">
          <p class="eyebrow">Laboratorium investigasi · soft pink edition</p>
          <h1>Selamat datang, <em>Detektif</em>.</h1>
          <p class="lead">
            Delapan berkas wabah menunggu di meja. Baca laporan lapangan, periksa bukti,
            pilih uji laboratorium, kunci diagnosis, lalu tentukan langkah pengendalian.
            Semua jawaban punya pembahasan — bukan sekadar benar atau salah.
          </p>
          <div class="home-badges">
            <span class="badge">8 kasus berurutan</span>
            <span class="badge mint">40 langkah investigasi</span>
            <span class="badge blue">Pembahasan tiap jawaban</span>
            <span class="badge yellow">Buku Saku</span>
            <span class="badge lav">Gelar akhir</span>
            <span class="badge mint">Kuis 100 soal</span>
          </div>
          <div class="home-cta">
            <button class="btn primary" data-act="resume">🔎 ${primaryLabel}</button>
            <button class="btn ghost" data-act="map">🗂️ Papan Kasus</button>
            <a class="btn ghost" href="kuis.html">🧠 Kuis Pemahaman</a>
            <button class="btn ghost" data-act="pocket">📖 Buku Saku</button>
          </div>
          <div class="home-stats">
            <div><b>${done}/8</b><span>Kasus selesai</span></div>
            <div><b>${total}</b><span>Skor total</span></div>
            <div><b>${done === 8 ? rank.emoji + " " + rank.name : "—"}</b><span>Gelar</span></div>
          </div>
        </div>
        <div class="mascot-stage">
          <span class="floaty f1" aria-hidden="true">🔍</span>
          <span class="floaty f2" aria-hidden="true">🧪</span>
          <span class="floaty f3" aria-hidden="true">🩺</span>
          <span class="floaty f4" aria-hidden="true">📌</span>
          <div class="mascot-card">
            <span class="tape" aria-hidden="true"></span>
            ${MASCOT}
            <div class="mascot-note">
              <b>Inspektur Pink, siap membantu!</b>
              Aku sudah menyiapkan berkas kasus, kaca pembesar, dan buku saku. Kita mulai dari yang paling dasar: herpesvirus.
            </div>
          </div>
        </div>
      </section>`;
    void resumeStage;
    go();
  }

  function viewMap() {
    run = null;
    const nextIdx = Math.min(saved.unlocked - 1, STAGES.length - 1);
    const cards = STAGES.map((s, i) => {
      const locked = i + 1 > saved.unlocked;
      const best = bestOf(i);
      const stars = best ? starsFor(best.correct) : 0;
      const isNext = !locked && !best && i === nextIdx;
      const cls = ["case-card", locked ? "locked" : "", best ? "cleared" : "", isNext ? "next" : ""].join(" ");
      return `
        <button class="${cls}" data-act="open" data-arg="${i}" ${locked ? 'aria-disabled="true"' : ""}>
          <span class="pin" aria-hidden="true"></span>
          <span class="num">CASE ${String(s.id).padStart(2, "0")}</span>
          ${best ? '<span class="ribbon">selesai</span>' : ""}
          <span class="case-icon" aria-hidden="true">${locked ? "🔒" : s.emoji}</span>
          <span class="topic">${s.topic}</span>
          <h3>${s.title}</h3>
          <span class="diff">
            <span>${locked ? '<span class="lockline">🔒 Terkunci</span>' : s.diff + " · 5 langkah"}</span>
            <span class="stars-mini" aria-label="${stars} dari 3 bintang">${starString(stars, 3)}</span>
          </span>
        </button>`;
    }).join("");

    screenEl.innerHTML = `
      <div class="page-head">
        <div>
          <p class="eyebrow">Meja investigasi</p>
          <h1>Papan Kasus</h1>
          <p>Setiap kasus terbuka setelah kasus sebelumnya selesai. Urutannya sengaja mengikuti alur materi: DNA → RNA → vektor → vesikular → poxvirus → emerging → SFTS → prion.</p>
        </div>
        <button class="btn ghost" data-act="home">← Beranda</button>
      </div>

      <section class="board">
        <div class="board-head">
          <h2>🗂️ ${clearedCount()} dari ${STAGES.length} berkas tuntas</h2>
          <div class="legend">
            <i><span class="dot open"></span> siap</i>
            <i><span class="dot done"></span> selesai</i>
            <i><span class="dot lock"></span> terkunci</i>
          </div>
        </div>
        <div class="cases">${cards}</div>
        <div class="board-foot">
          <p class="hintline">Skor terbaik tiap kasus disimpan otomatis di peramban ini. Bintang penuh = 5 jawaban tepat. Kamu boleh mengulang kasus kapan saja.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn ghost" data-act="pocket">📖 Buku Saku</button>
            <button class="btn ghost" data-act="reset">↺ Reset progres</button>
          </div>
        </div>
      </section>`;
    go();
  }

  function startStage(si) {
    if (si + 1 > saved.unlocked) {
      toast("Kasus ini masih terkunci. Selesaikan kasus sebelumnya dulu.", "warn");
      return;
    }
    run = {
      si,
      qi: 0,
      picked: null,
      revealed: false,
      hintUsed: false,
      points: 0,
      correct: 0,
      results: []
    };
    viewCase();
  }

  function viewCase() {
    if (!run) return viewMap();
    const s = STAGES[run.si];
    const q = s.questions[run.qi];
    const totalQ = s.questions.length;

    const dots = s.questions.map((_, i) => {
      let cls = "step-dot";
      if (i < run.results.length) cls += run.results[i] ? " done" : " bad";
      else if (i === run.qi) cls += " now";
      const label = i < run.results.length ? (run.results[i] ? "✓" : "✕") : String(i + 1);
      return `<span class="${cls}" title="Langkah ${i + 1}">${label}</span>`;
    }).join("");

    const letters = ["A", "B", "C", "D"];
    const opts = q.opts.map((text, i) => {
      let cls = "option";
      let mark = "";
      if (run.revealed) {
        cls += " disabled";
        if (i === q.a) { cls += " correct"; mark = '<span class="mark-x" aria-hidden="true">✓</span>'; }
        else if (i === run.picked) { cls += " wrong"; mark = '<span class="mark-x" aria-hidden="true">✕</span>'; }
        else cls += " dim";
      }
      return `<button class="${cls}" data-act="answer" data-arg="${i}" ${run.revealed ? "disabled" : ""}>
        <span class="letter">${letters[i]}</span>
        <span class="otext">${text}</span>
        ${mark}
      </button>`;
    }).join("");

    const isCorrect = run.revealed && run.picked === q.a;
    const feedback = run.revealed ? `
      <div class="feedback ${isCorrect ? "" : "bad"}" role="status">
        <p class="verdict">
          <span class="ico" aria-hidden="true">${isCorrect ? "✓" : "!"}</span>
          ${isCorrect ? "Tepat sekali, Detektif!" : "Belum tepat — ini pelajaran pentingnya."}
        </p>
        <p>${q.why}</p>
        ${isCorrect ? "" : `<div class="keyline"><b>Kunci jawaban:</b> ${letters[q.a]}. ${q.opts[q.a]}</div>`}
        <div class="row">
          <span class="pts">${isCorrect ? "+" + (run.hintUsed ? 15 : 20) + " poin" : "+0 poin"}</span>
          <button class="btn mint" data-act="next">
            ${run.qi === totalQ - 1 ? "Selesaikan kasus →" : "Langkah berikutnya →"}
          </button>
        </div>
      </div>` : "";

    const hintBox = run.hintUsed && !run.revealed
      ? `<div class="hintbox"><b>Petunjuk:</b> ${q.hint}</div>` : "";

    const bubble = run.revealed
      ? (isCorrect
          ? "<b>Kerja bagus!</b> Catat poin ini — sering muncul di soal esai."
          : "<b>Tidak apa-apa.</b> Baca pembahasannya, lalu lanjut. Detektif bagus belajar dari bukti.")
      : (run.qi === 0
          ? "<b>Mulai dari laporan.</b> Cocokkan gejala, host, dan data lab sebelum memilih."
          : "<b>Periksa lagi bukti.</b> Kalau ragu, pakai petunjuk — konsekuensinya hanya 5 poin.");

    screenEl.innerHTML = `
      <div class="case-topline">
        <div class="crumbs">
          <a href="#" data-act="map">Papan Kasus</a>
          <span aria-hidden="true">›</span>
          <b>Kasus ${String(s.id).padStart(2, "0")}</b>
          <span class="tag mint">${s.diff}</span>
        </div>
        <button class="btn ghost" data-act="map">← Papan Kasus</button>
      </div>

      <div class="case-layout">
        <aside class="dossier">
          <div class="dossier-head">
            <p class="mini">Berkas kasus · rahasia</p>
            <span class="tag pink">${s.emoji} ${s.diff}</span>
          </div>
          <h2>${s.title}</h2>
          <p class="report">${s.intro}</p>
          <ul class="clues">
            ${s.clues.map(c => `<li>${c}</li>`).join("")}
          </ul>
          ${s.photo ? `<figure class="evidence">
            <a href="${s.photo.src}" target="_blank" rel="noopener" title="Buka gambar ukuran penuh">
              <img src="${s.photo.src}" alt="Bukti lapangan kasus ${s.id}" style="object-fit:${s.photo.fit || "cover"}">
            </a>
            <figcaption>${s.photo.cap}</figcaption>
          </figure>` : ""}
          <div class="mascot-mini">
            ${MASCOT}
            <div class="bubble">${bubble}</div>
          </div>
        </aside>

        <section class="quiz">
          <div class="quiz-head">
            <div class="steps" aria-label="Progres langkah">${dots}<span class="step-label">Langkah ${run.qi + 1}/${totalQ}</span></div>
            <span class="qtag">${q.tag}</span>
          </div>
          <h3 class="question">${q.q}</h3>
          <div class="options">${opts}</div>
          ${feedback}
          <div class="quiz-tools">
            ${hintBox}
            ${run.revealed ? "" : `<button class="hintbtn" data-act="hint" ${run.hintUsed ? "disabled" : ""}>
              💡 ${run.hintUsed ? "Petunjuk sudah dibuka" : "Minta petunjuk (−5 poin)"}
            </button>`}
            <span class="small" style="font-size:12px;color:#8a6d7a">${run.revealed ? "Tekan Enter untuk lanjut" : "Pilih satu jawaban · bisa pakai angka 1–4"}</span>
          </div>
        </section>
      </div>`;
    go();
  }

  function answer(i) {
    if (!run || run.revealed) return;
    const s = STAGES[run.si];
    const q = s.questions[run.qi];
    run.picked = i;
    run.revealed = true;
    const ok = i === q.a;
    run.results.push(ok);
    if (ok) {
      run.correct += 1;
      run.points += run.hintUsed ? 15 : 20;
      sfx("ok");
    } else {
      sfx("no");
    }
    viewCase();
    const fb = document.querySelector(".feedback");
    if (fb) fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function useHint() {
    if (!run || run.revealed || run.hintUsed) return;
    run.hintUsed = true;
    sfx("click");
    viewCase();
  }

  function nextStep() {
    if (!run || !run.revealed) return;
    const s = STAGES[run.si];
    if (run.qi < s.questions.length - 1) {
      run.qi += 1;
      run.picked = null;
      run.revealed = false;
      run.hintUsed = false;
      viewCase();
    } else {
      finishStage();
    }
  }

  function finishStage() {
    const si = run.si;
    const prev = bestOf(si);
    const isBest = !prev || run.points > prev.points;
    if (isBest) {
      saved.best[si] = { points: run.points, correct: run.correct };
    }
    saved.unlocked = Math.min(Math.max(saved.unlocked, si + 2), STAGES.length);
    run.done = true;
    persist();
    sfx("win");
    viewDebrief(isBest, prev);
  }

  function viewDebrief(isBest, prev) {
    const s = STAGES[run.si];
    const best = bestOf(run.si);
    const shownPoints = best ? best.points : run.points;
    const shownCorrect = best ? best.correct : run.correct;
    const stars = starsFor(shownCorrect);
    const hasNext = run.si < STAGES.length - 1;
    const firstTime = !prev;

    screenEl.innerHTML = `
      <div class="debrief">
        <div class="debrief-card">
          <p class="eyebrow">Berkas ${String(s.id).padStart(2, "0")} ditutup</p>
          <div class="stars" aria-label="${stars} dari 3 bintang">${starString(stars, 3)}</div>
          <h1>${stars === 3 ? "Kasus terpecahkan!" : "Kasus selesai."}</h1>
          <p class="scoreline">Skor kasus <b>${shownPoints}</b> / 100 · ${shownCorrect} dari 5 jawaban tepat ${isBest && firstTime ? "" : (isBest ? "· rekor baru!" : "· skor terbaik tetap " + (prev ? prev.points : 0))}</p>

          <div class="recap">
            <h3>📌 Yang harus kamu bawa dari kasus ini</h3>
            <ul>${s.recap.map(r => `<li>${r}</li>`).join("")}</ul>
          </div>

          <div class="mnemo">
            <p class="mini">Jembatan keledai</p>
            <p>${s.mnemonic.t}</p>
            <small>${s.mnemonic.s}</small>
          </div>

          <div class="debrief-actions">
            ${hasNext ? `<button class="btn primary" data-act="open" data-arg="${run.si + 1}">Kasus berikutnya →</button>` : `<button class="btn primary" data-act="final">Lihat gelar detektif 🏅</button>`}
            <button class="btn ghost" data-act="map">Papan Kasus</button>
            <button class="btn ghost" data-act="retry">↺ Ulangi kasus</button>
            <button class="btn ghost" data-act="pocket">📖 Buku Saku</button>
          </div>
          <p class="nextup">
            ${hasNext
              ? "Kasus berikutnya: " + STAGES[run.si + 1].emoji + " " + STAGES[run.si + 1].title
              : "Semua materi sudah dijelajahi. Lihat gelarmu, lalu ulangi kasus yang bintangnya belum penuh."}
          </p>
        </div>
      </div>`;
    go();
  }

  function viewFinal() {
    run = null;
    const total = totalPoints();
    const rank = rankFor(total);
    const rows = STAGES.map((s, i) => {
      const b = bestOf(i);
      const st = b ? starsFor(b.correct) : 0;
      return `<div class="final-row">
        <span class="ico" aria-hidden="true">${s.emoji}</span>
        <span class="nm"><b>${s.title}</b><span>${s.topic}</span></span>
        <span class="sc">${b ? b.points + "/100" : "—"}</span>
        <span class="st" aria-label="${st} dari 3 bintang">${starString(st, 3)}</span>
      </div>`;
    }).join("");

    screenEl.innerHTML = `
      <div class="final">
        <div class="medal" aria-hidden="true">${rank.emoji}</div>
        <p class="eyebrow">Rapor akhir investigasi</p>
        <h1>${rank.name}</h1>
        <p class="rank-line">Skor total <b>${total}</b> dari ${MAX_TOTAL} · ${clearedCount()} dari ${STAGES.length} kasus tuntas</p>
        <p class="rank-line" style="max-width:52ch;margin:8px auto 0;">${rank.note}</p>

        <div class="final-badges">
          <span class="badge mint">8 topik UAS</span>
          <span class="badge blue">40 langkah investigasi</span>
          <span class="badge yellow">Buku Saku</span>
          <span class="badge lav">One Health</span>
        </div>

        <div class="final-table" role="table" aria-label="Rekap kasus">
          ${rows}
        </div>

        <p class="quote">“Virus mengubah diri, vektor mengubah peta, manusia mengubah lanskap — One Health mengubah cara kita menjawab.”</p>

        <div class="final-actions">
          <button class="btn primary" data-act="map">Buka Papan Kasus</button>
          <button class="btn ghost" data-act="pocket">📖 Buku Saku</button>
          <button class="btn ghost" data-act="reset">↺ Mulai dari awal</button>
        </div>
        <p class="nextup">Tips: ulangi kasus dengan bintang &lt;3 untuk menaikkan skor total. Skor terbaik tiap kasus dipakai di rapor.</p>
      </div>`;
    go();
  }

  /* ---------------- pocket book ---------------- */
  function renderPocketTabs() {
    document.getElementById("pocketTabs").innerHTML = POCKET.map((p, i) =>
      `<button class="tab ${i === pocketIndex ? "active" : ""}" data-act="ptab" data-arg="${i}">${p.tab}</button>`
    ).join("");
  }

  function renderPocketBody() {
    const p = POCKET[pocketIndex];
    let body = `<h3>${p.title}</h3><p class="p-note">${p.note}</p>`;
    if (p.cols) {
      body += `<div class="table-wrap"><table>
        <thead><tr>${p.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead>
        <tbody>${p.rows.map(r => `<tr>${r.map((c, ci) => `<td data-label="${p.cols[ci]}">${c}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>`;
    } else if (p.list) {
      body += `<div class="pocket-list">${p.list.map(([t, big, small]) =>
        `<div class="mnemo-card"><b>${t}</b><p>${big}</p><small>${small}</small></div>`).join("")}</div>`;
    }
    document.getElementById("pocketBody").innerHTML = body;
  }

  function openPocket(idx) {
    if (typeof idx === "number") pocketIndex = idx;
    renderPocketTabs();
    renderPocketBody();
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    sfx("click");
  }
  function closePocket() {
    modalEl.hidden = true;
    document.body.style.overflow = "";
  }

  /* ---------------- reset ---------------- */
  function resetProgress() {
    const ok = window.confirm("Reset semua progres? Skor, bintang, dan kasus yang terbuka akan dihapus.");
    if (!ok) return;
    saved = { ...DEFAULT_SAVED, sound: saved.sound };
    persist();
    toast("Progres direset. Selamat memulai lagi, Detektif!", "good");
    viewMap();
  }

  /* ---------------- events ---------------- */
  document.addEventListener("click", function (e) {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const act = el.dataset.act;
    const arg = Number(el.dataset.arg);

    if (act === "home") { e.preventDefault(); viewHome(); return; }
    if (act === "map") { e.preventDefault(); viewMap(); return; }
    if (act === "start") { e.preventDefault(); startStage(0); return; }
    if (act === "resume") {
      e.preventDefault();
      const target = Math.min(saved.unlocked - 1, STAGES.length - 1);
      startStage(target);
      return;
    }
    if (act === "open") {
      e.preventDefault();
      if (el.classList.contains("locked")) { toast("Selesaikan kasus sebelumnya dulu, ya.", "warn"); return; }
      startStage(arg);
      return;
    }
    if (act === "answer") { e.preventDefault(); answer(arg); return; }
    if (act === "hint") { e.preventDefault(); useHint(); return; }
    if (act === "next") { e.preventDefault(); nextStep(); return; }
    if (act === "retry") { e.preventDefault(); if (run) startStage(run.si); return; }
    if (act === "final") { e.preventDefault(); viewFinal(); return; }
    if (act === "pocket") { e.preventDefault(); openPocket(); return; }
    if (act === "closePocket") { e.preventDefault(); closePocket(); return; }
    if (act === "ptab") { pocketIndex = arg; renderPocketTabs(); renderPocketBody(); sfx("click"); return; }
    if (act === "reset") { e.preventDefault(); resetProgress(); return; }
    if (act === "sound") {
      e.preventDefault();
      saved.sound = !saved.sound;
      persist();
      refreshScore();
      if (saved.sound) sfx("ok");
      toast(saved.sound ? "Suara dinyalakan." : "Suara dimatikan.", "good");
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modalEl.hidden) { closePocket(); return; }
    if (!modalEl.hidden) return;
    if (!run) return;
    const active = document.activeElement;
    const typing = active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA");
    if (typing) return;
    if (!run.revealed && /^[1-4]$/.test(e.key)) {
      const idx = Number(e.key) - 1;
      if (idx < STAGES[run.si].questions[run.qi].opts.length) {
        e.preventDefault();
        answer(idx);
      }
    } else if (run.revealed && e.key === "Enter") {
      if (active && active !== document.body && !active.disabled) return;
      e.preventDefault();
      nextStep();
    }
  });

  /* ---------------- boot ---------------- */
  load();
  refreshScore();
  viewHome();

  // debug handle (opsional)
  window.DETEKTIF = { STAGES, POCKET, saved: () => saved, open: startStage, final: viewFinal };
})();
