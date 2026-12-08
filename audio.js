/* =========================================================
   SUASANA — ambient audio generator (tanpa file, tanpa internet)
   Dipakai di index.html (game) dan kuis.html
   ========================================================= */
(function () {
  "use strict";

  const KEY = "detektifVet.audio.v1";
  const TRACKS = [
    {
      id: "rain",
      name: "Hujan di Jendela",
      emoji: "🌧️",
      desc: "Hembusan hujan lembut — enak untuk membaca materi panjang."
    },
    {
      id: "waves",
      name: "Ombak Senja",
      emoji: "🌊",
      desc: "Debur ombak lambat dengan ritme napas panjang."
    },
    {
      id: "forest",
      name: "Hutan Pagi",
      emoji: "🌿",
      desc: "Angin dedaunan, jangkrik jauh, dan sesekali burung."
    },
    {
      id: "lofi",
      name: "Lofi Laboratorium",
      emoji: "🎹",
      desc: "Akord hangat dan melodi pelan untuk menemani hafalan."
    },
    {
      id: "off",
      name: "Hening",
      emoji: "🤫",
      desc: "Matikan suara latar. Efek suara game tetap terpisah."
    }
  ];

  const DEFAULTS = { track: "off", volume: 0.55, muted: false };
  let settings = { ...DEFAULTS };
  let ctx = null;
  let master = null;
  let noiseBuf = null;
  let current = null;
  let currentId = "off";
  let modalEl = null;
  let btnEl = null;

  /* ---------------- storage ---------------- */
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return;
      const d = JSON.parse(raw);
      if (d && typeof d === "object") {
        settings.track = TRACKS.some(t => t.id === d.track) ? d.track : "off";
        const v = Number(d.volume);
        settings.volume = isFinite(v) ? Math.min(1, Math.max(0, v)) : DEFAULTS.volume;
        settings.muted = !!d.muted;
      }
    } catch (e) { /* localStorage bisa diblokir */ }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) {}
  }

  /* ---------------- audio graph ---------------- */
  function ensure() {
    if (ctx) {
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { ctx = new AC(); } catch (e) { return null; }
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    applyVolume(0.05);
    return ctx;
  }

  function applyVolume(ramp) {
    if (!ctx || !master) return;
    const v = settings.muted ? 0 : settings.volume;
    try {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(v, ctx.currentTime, ramp == null ? 0.12 : ramp);
    } catch (e) {
      master.gain.value = v;
    }
  }

  function getNoise() {
    if (noiseBuf) return noiseBuf;
    const len = Math.floor(ctx.sampleRate * 2);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + white * 0.099046;
      b1 = 0.963 * b1 + white * 0.2965164;
      b2 = 0.57 * b2 + white * 1.0526913;
      const v = (b0 + b1 + b2 + white * 0.1848) * 0.11;
      data[i] = Math.max(-1, Math.min(1, v));
    }
    return noiseBuf;
  }

  function noiseVoice(c, out, filterType, freq, gain, q) {
    const src = c.createBufferSource();
    src.buffer = getNoise();
    src.loop = true;
    const f = c.createBiquadFilter();
    f.type = filterType;
    f.frequency.value = freq;
    if (q) f.Q.value = q;
    const g = c.createGain();
    g.gain.value = gain;
    src.connect(f).connect(g).connect(out);
    src.start();
    return { src, f, g };
  }

  function lfoTo(c, param, freq, depth, phase) {
    const o = c.createOscillator();
    o.type = "sine";
    o.frequency.value = freq;
    const g = c.createGain();
    g.gain.value = depth;
    o.connect(g).connect(param);
    o.start();
    return o;
  }

  const BUILDERS = {
    rain(c, out) {
      const main = noiseVoice(c, out, "lowpass", 6500, 0.5, 0.4);
      main.src.disconnect();
      const hp = c.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.value = 380;
      main.src.connect(hp).connect(main.f).connect(main.g);
      const gust = lfoTo(c, main.g.gain, 0.055, 0.13);

      const rumble = noiseVoice(c, out, "lowpass", 210, 0.3, 0.6);
      const swell = lfoTo(c, rumble.g.gain, 0.033, 0.07);
      const sources = [main.src, rumble.src], oscs = [gust, swell];
      return {
        out,
        stop() {
          sources.forEach(s => { try { s.stop(); } catch (e) {} });
          oscs.forEach(o => { try { o.stop(); } catch (e) {} });
        }
      };
    },

    waves(c, out) {
      const water = noiseVoice(c, out, "lowpass", 560, 0.3, 0.7);
      const surf = lfoTo(c, water.g.gain, 0.068, 0.24);
      const deep = noiseVoice(c, out, "lowpass", 150, 0.2, 0.6);
      const deepLfo = lfoTo(c, deep.g.gain, 0.045, 0.11);
      const sources = [water.src, deep.src], oscs = [surf, deepLfo];
      return {
        out,
        stop() {
          sources.forEach(s => { try { s.stop(); } catch (e) {} });
          oscs.forEach(o => { try { o.stop(); } catch (e) {} });
        }
      };
    },

    forest(c, out) {
      const breeze = noiseVoice(c, out, "bandpass", 780, 0.12, 0.7);
      const breezeLfo = lfoTo(c, breeze.g.gain, 0.04, 0.06);
      let cricketTimer = null;
      let birdTimer = null;

      function chirp() {
        if (!ctx) return;
        const t0 = ctx.currentTime;
        for (let k = 0; k < 3; k++) {
          const o = ctx.createOscillator();
          const g = ctx.createGain();
          o.type = "sine";
          o.frequency.value = 4300 + Math.random() * 240;
          const t = t0 + k * 0.085;
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(0.022, t + 0.008);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
          o.connect(g).connect(out);
          o.start(t);
          o.stop(t + 0.07);
        }
      }
      function bird() {
        if (!ctx) return;
        const t0 = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(2300, t0);
        o.frequency.linearRampToValueAtTime(3150, t0 + 0.12);
        o.frequency.linearRampToValueAtTime(2500, t0 + 0.3);
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.02, t0 + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34);
        o.connect(g).connect(out);
        o.start(t0);
        o.stop(t0 + 0.36);
      }
      function scheduleCricket() {
        cricketTimer = setTimeout(function () {
          chirp();
          scheduleCricket();
        }, 850 + Math.random() * 1500);
      }
      function scheduleBird() {
        birdTimer = setTimeout(function () {
          bird();
          scheduleBird();
        }, 6000 + Math.random() * 9000);
      }
      scheduleCricket();
      scheduleBird();

      return {
        out,
        stop() {
          clearTimeout(cricketTimer);
          clearTimeout(birdTimer);
          try { breeze.src.stop(); } catch (e) {}
          try { breezeLfo.stop(); } catch (e) {}
        }
      };
    },

    lofi(c, out) {
      const mix = c.createGain();
      mix.gain.value = 0.85;
      mix.connect(out);

      const delay = c.createDelay(1.2);
      delay.delayTime.value = 0.34;
      const fb = c.createGain();
      fb.gain.value = 0.3;
      const wet = c.createGain();
      wet.gain.value = 0.3;
      mix.connect(delay);
      delay.connect(fb).connect(delay);
      delay.connect(wet).connect(out);

      const chords = [
        { pad: [174.61, 220.0, 261.63, 329.63], bass: 87.31 },
        { pad: [220.0, 261.63, 329.63, 392.0], bass: 110.0 },
        { pad: [146.83, 174.61, 220.0, 261.63], bass: 73.42 },
        { pad: [196.0, 246.94, 293.66, 349.23], bass: 98.0 }
      ];
      const melody = [523.25, 587.33, 659.25, 783.99, 880.0];
      let step = 0;
      let chordTimer = null;
      let melodyTimer = null;
      const live = [];

      function playChord() {
        if (!ctx) return;
        const ch = chords[step % chords.length];
        step++;
        const t0 = ctx.currentTime;
        const lp = ctx.createBiquadFilter();
        lp.type = "lowpass";
        lp.frequency.value = 1350;
        const env = ctx.createGain();
        env.gain.setValueAtTime(0.0001, t0);
        env.gain.linearRampToValueAtTime(0.16, t0 + 0.9);
        env.gain.setValueAtTime(0.16, t0 + 2.6);
        env.gain.linearRampToValueAtTime(0.0001, t0 + 4.4);
        lp.connect(env).connect(mix);
        const oscs = [];
        ch.pad.forEach((f, i) => {
          const o = ctx.createOscillator();
          o.type = i === 0 ? "triangle" : "sine";
          o.frequency.value = f;
          o.detune.value = (i - 1.5) * 4;
          const og = ctx.createGain();
          og.gain.value = i === 0 ? 0.5 : 0.36;
          o.connect(og).connect(lp);
          o.start(t0);
          o.stop(t0 + 4.6);
          oscs.push(o);
        });
        // bass
        const b = ctx.createOscillator();
        const bg = ctx.createGain();
        b.type = "sine";
        b.frequency.value = ch.bass;
        bg.gain.setValueAtTime(0.0001, t0);
        bg.gain.linearRampToValueAtTime(0.13, t0 + 1.1);
        bg.gain.linearRampToValueAtTime(0.0001, t0 + 4.2);
        b.connect(bg).connect(mix);
        b.start(t0);
        b.stop(t0 + 4.4);
        oscs.push(b);
        live.push(...oscs);
        if (live.length > 40) live.splice(0, live.length - 40);
      }

      function pluck() {
        if (!ctx) return;
        const f = melody[Math.floor(Math.random() * melody.length)];
        const t0 = ctx.currentTime;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "triangle";
        o.frequency.value = Math.random() < 0.25 ? f / 2 : f;
        g.gain.setValueAtTime(0.0001, t0);
        g.gain.exponentialRampToValueAtTime(0.045, t0 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.9);
        o.connect(g);
        g.connect(mix);
        g.connect(delay);
        o.start(t0);
        o.stop(t0 + 1.0);
        live.push(o);
      }

      playChord();
      chordTimer = setInterval(playChord, 4400);
      melodyTimer = setInterval(function () {
        if (Math.random() < 0.62) pluck();
      }, 1150);

      return {
        out,
        stop() {
          clearInterval(chordTimer);
          clearInterval(melodyTimer);
          live.forEach(o => { try { o.stop(); } catch (e) {} });
          try { delay.disconnect(); fb.disconnect(); wet.disconnect(); mix.disconnect(); } catch (e) {}
        }
      };
    }
  };

  /* ---------------- transport ---------------- */
  function stopTrack() {
    if (!current) return;
    const old = current;
    current = null;
    currentId = "off";
    if (ctx) {
      try {
        old.out.gain.cancelScheduledValues(ctx.currentTime);
        old.out.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      } catch (e) {}
    }
    setTimeout(function () {
      try { old.stop(); } catch (e) {}
      try { old.out.disconnect(); } catch (e) {}
    }, 1200);
  }

  function play(id) {
    if (id === "off" || !id) {
      settings.track = "off";
      stopTrack();
      save();
      updateUI();
      return;
    }
    const c = ensure();
    if (!c) return;
    if (currentId === id && current) {
      settings.track = id;
      settings.muted = false;
      applyVolume();
      save();
      updateUI();
      return;
    }
    stopTrack();
    const builder = BUILDERS[id];
    if (!builder) return;
    const out = c.createGain();
    out.gain.value = 0;
    out.connect(master);
    const node = builder(c, out);
    node.out = out;
    current = node;
    currentId = id;
    settings.track = id;
    settings.muted = false;
    out.gain.setTargetAtTime(1, c.currentTime, 0.7);
    applyVolume();
    save();
    updateUI();
  }

  function toggle(id) {
    if (id === currentId && current) {
      settings.track = "off";
      stopTrack();
      save();
      updateUI();
      return;
    }
    play(id);
  }

  /* ---------------- UI ---------------- */
  function buildButton() {
    const actions = document.querySelector(".top-actions");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn ghost icon amb-btn";
    btn.id = "ambBtn";
    btn.title = "Suasana & audio";
    btn.setAttribute("aria-label", "Buka pengaturan audio suasana");
    btn.setAttribute("aria-haspopup", "dialog");
    btn.innerHTML = '<span aria-hidden="true">🎧</span><span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>';
    btn.addEventListener("click", openModal);
    if (actions) actions.appendChild(btn);
    else {
      btn.style.position = "fixed";
      btn.style.right = "16px";
      btn.style.bottom = "16px";
      btn.style.zIndex = "60";
      document.body.appendChild(btn);
    }
    btnEl = btn;
  }

  function buildModal() {
    const modal = document.createElement("div");
    modal.className = "modal amb-modal";
    modal.id = "ambModal";
    modal.hidden = true;
    modal.innerHTML =
      '<div class="modal-backdrop" data-amb="close"></div>' +
      '<div class="modal-card amb-card" role="dialog" aria-modal="true" aria-labelledby="ambTitle">' +
        '<header class="modal-head">' +
          '<div><p class="mini">Ruang istirahat detektif</p><h2 id="ambTitle">Suasana &amp; Audio</h2></div>' +
          '<button type="button" class="btn ghost icon" data-amb="close" aria-label="Tutup pengaturan audio">✕</button>' +
        '</header>' +
        '<div class="amb-body">' +
          '<p class="amb-lead">Pilih satu suasana. Semua suara dibuat langsung di perangkatmu, jadi tetap jalan tanpa internet.</p>' +
          '<div class="amb-list" role="radiogroup" aria-label="Pilihan suasana">' +
            TRACKS.map(function (t) {
              return '<button type="button" class="amb-track" role="radio" aria-checked="false" data-amb-track="' + t.id + '">' +
                '<span class="amb-emoji" aria-hidden="true">' + t.emoji + '</span>' +
                '<span class="amb-meta"><b>' + t.name + '</b><small>' + t.desc + '</small></span>' +
                '<span class="amb-state" aria-hidden="true"></span>' +
              '</button>';
            }).join("") +
          '</div>' +
          '<div class="amb-vol">' +
            '<div class="amb-vol-head"><label for="ambVol">Volume suasana</label><span id="ambVolVal">55%</span></div>' +
            '<input type="range" id="ambVol" min="0" max="100" step="1" value="55" aria-label="Volume suasana">' +
          '</div>' +
          '<div class="amb-note">' +
            '<p><b>Tips:</b> volume rendah (±30%) paling nyaman untuk belajar lama. Efek suara benar/salah di game diatur terpisah lewat tombol 🔊.</p>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);
    modalEl = modal;

    modal.addEventListener("click", function (e) {
      const target = e.target.closest("[data-amb]");
      if (target) {
        if (target.dataset.amb === "close") closeModal();
        return;
      }
      const track = e.target.closest("[data-amb-track]");
      if (track) {
        var id = track.dataset.ambTrack;
        if (id === "off") { settings.track = "off"; stopTrack(); save(); updateUI(); }
        else toggle(id);
      }
    });

    const vol = modal.querySelector("#ambVol");
    vol.addEventListener("input", function () {
      settings.volume = Math.max(0, Math.min(1, Number(vol.value) / 100));
      if (settings.volume > 0) settings.muted = false;
      applyVolume(0.06);
      save();
      updateUI();
    });
  }

  function openModal() {
    if (!modalEl) return;
    modalEl.hidden = false;
    document.body.classList.add("modal-open");
    updateUI();
  }
  function closeModal() {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.classList.remove("modal-open");
  }

  function updateUI() {
    if (btnEl) {
      btnEl.classList.toggle("playing", currentId !== "off");
      btnEl.title = currentId === "off" ? "Suasana & audio" : "Suasana: " + trackName(currentId);
    }
    if (!modalEl) return;
    modalEl.querySelectorAll("[data-amb-track]").forEach(function (el) {
      const id = el.dataset.ambTrack;
      const active = id === "off" ? currentId === "off" : id === currentId;
      el.classList.toggle("active", active);
      el.setAttribute("aria-checked", active ? "true" : "false");
      const state = el.querySelector(".amb-state");
      if (state) {
        if (active && id !== "off") state.innerHTML = '<span class="eq on"><i></i><i></i><i></i></span>';
        else state.textContent = id === "off" ? (currentId === "off" ? "✓" : "") : (active ? "✓" : "");
      }
    });
    const vol = modalEl.querySelector("#ambVol");
    const val = modalEl.querySelector("#ambVolVal");
    if (vol) vol.value = String(Math.round(settings.volume * 100));
    if (val) val.textContent = Math.round(settings.volume * 100) + "%";
  }

  function trackName(id) {
    for (let i = 0; i < TRACKS.length; i++) if (TRACKS[i].id === id) return TRACKS[i].name;
    return "Hening";
  }

  /* ---------------- boot ---------------- */
  load();
  buildButton();
  buildModal();
  updateUI();

  // Audio tidak boleh autoplay tanpa interaksi: mulai setelah sentuhan pertama.
  function armAutostart() {
    function start() {
      document.removeEventListener("pointerdown", start);
      document.removeEventListener("keydown", start);
      if (settings.track !== "off" && !settings.muted) play(settings.track);
      else updateUI();
    }
    document.addEventListener("pointerdown", start);
    document.addEventListener("keydown", start);
  }
  armAutostart();

  document.addEventListener("visibilitychange", function () {
    if (!ctx) return;
    if (document.hidden) { try { ctx.suspend(); } catch (e) {} }
    else { try { ctx.resume(); } catch (e) {} }
  });

  window.AMBIENT = {
    play: play,
    toggle: toggle,
    stop: function () { settings.track = "off"; stopTrack(); save(); updateUI(); },
    get: function () { return Object.assign({}, settings); },
    tracks: TRACKS
  };
})();
