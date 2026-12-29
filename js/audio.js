// LAMMA (لمة) — Soft Kalimba-Ceramic Web Audio Engine + Multi-Instrument Guess-the-Song Synth (100% Offline, Zero hover SFX)
window.VoltAudio = (function () {
  let ctx = null;
  let masterGain = null;
  let masterFilter = null;
  let clueBus = null;
  let enabled = true;
  let activeClueTimer = null;

  function ensureCtx() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();

      // Warm low-pass bus for calm UI clicks & chimes
      masterFilter = ctx.createBiquadFilter();
      masterFilter.type = 'lowpass';
      masterFilter.frequency.value = 1950;
      masterFilter.Q.value = 0.5;

      masterGain = ctx.createGain();
      masterGain.gain.value = 0.34;

      masterFilter.connect(masterGain);
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function getBus(bypassMute = false) {
    if (!enabled && !bypassMute) return null;
    if (!ensureCtx()) return null;
    return masterFilter;
  }

  // Dedicated brighter music bus for playable audio clues & Guess the Song snippets (supports instant stopClue!)
  function resetClueBus() {
    if (!ensureCtx()) return null;
    if (clueBus) {
      try {
        clueBus.gain.cancelScheduledValues(ctx.currentTime);
        clueBus.gain.setValueAtTime(0.0001, ctx.currentTime);
        clueBus.disconnect();
      } catch (_) {}
    }
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 4800;
    filter.Q.value = 0.7;

    const gain = ctx.createGain();
    gain.gain.value = 0.44;
    gain.connect(filter);
    filter.connect(ctx.destination);
    clueBus = gain;
    return clueBus;
  }

  function tone(freq, duration, type = 'sine', vol = 0.16, delay = 0, slideTo = null, attack = 0.012, bypassMute = false) {
    const bus = getBus(bypassMute);
    if (!bus || !ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(45, freq), now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(45, slideTo), now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(vol, now + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(bus);
    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  // Musical synth helpers routed into clueBus (so stopClue silences them cleanly!)
  function mNote(bus, freq, dur, delay = 0, opts = {}) {
    if (!bus || !ctx) return;
    const {
      type = 'triangle',
      vol = 0.24,
      attack = 0.008,
      cutoff = 3800,
      detune = 0,
      slideTo = null
    } = opts;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const flt = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(35, freq), now);
    if (detune) osc.detune.setValueAtTime(detune, now);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(35, slideTo), now + dur);

    flt.type = 'lowpass';
    flt.frequency.setValueAtTime(cutoff, now);

    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(vol, now + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    osc.connect(flt);
    flt.connect(g);
    g.connect(bus);
    osc.start(now);
    osc.stop(now + dur + 0.04);
  }

  function mChord(bus, freqs, dur, delay = 0, opts = {}) {
    const perVol = (opts.vol || 0.22) / Math.sqrt(freqs.length);
    freqs.forEach((f) => mNote(bus, f, dur, delay, { ...opts, vol: perVol }));
  }

  function mKick(bus, delay = 0, vol = 0.42) {
    if (!bus || !ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(145, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.12);
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(g);
    g.connect(bus);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  function mNoise(bus, dur = 0.09, delay = 0, vol = 0.22, hpFreq = 900) {
    if (!bus || !ctx) return;
    const sr = ctx.sampleRate;
    const len = Math.max(1, Math.floor(sr * dur));
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.32));
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'highpass';
    flt.frequency.value = hpFreq;
    const g = ctx.createGain();
    const now = ctx.currentTime + delay;
    g.gain.setValueAtTime(vol, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    src.connect(flt);
    flt.connect(g);
    g.connect(bus);
    src.start(now);
  }

  function mSnare(bus, delay = 0, vol = 0.26) {
    mNoise(bus, 0.12, delay, vol, 1100);
    mNote(bus, 185, 0.08, delay, { type: 'triangle', vol: vol * 0.6, slideTo: 110, attack: 0.003 });
  }

  function mHat(bus, delay = 0, vol = 0.10) {
    mNoise(bus, 0.045, delay, vol, 5500);
  }

  function softPop(pitch = 420, vol = 0.12, delay = 0) {
    tone(pitch, 0.048, 'sine', vol, delay, pitch * 1.15, 0.005);
  }

  // Note frequency helper (MIDI -> Hz, A4=69=440Hz)
  function hz(midi) {
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // ==================== PLAYABLE AUDIO CLUES & GUESS-THE-SONG SNIPPETS ====================
  const CLUES = {
    // --- GUESS THE SONG MULTI-INSTRUMENT SNIPPETS ---
    song_seven_nation(bus) {
      // Seven Nation Army — The White Stripes (124 BPM, E minor fuzz bass + stomp kick)
      const beat = 60 / 124;
      for (let bar = 0; bar < 2; bar++) {
        const b = bar * 4 * beat;
        for (let k = 0; k < 4; k++) mKick(bus, b + k * beat, 0.36);
        const riff = [
          [40, 0, 1.4], [40, 1.5, 0.45], [43, 2.0, 0.6],
          [40, 2.66, 0.6], [38, 3.33, 0.6]
        ];
        // Second bar resolves down to C -> B
        const fullRiff = bar === 0
          ? [[40, 0, 1.4], [40, 1.5, 0.45], [43, 2.0, 0.62], [40, 2.66, 0.62], [38, 3.33, 0.62]]
          : [[36, 0, 1.8], [35, 2.0, 1.8]];
        fullRiff.forEach(([m, t, d]) => {
          mNote(bus, hz(m), d * beat, b + t * beat, { type: 'sawtooth', vol: 0.28, cutoff: 820 });
          mNote(bus, hz(m + 12), d * beat, b + t * beat, { type: 'triangle', vol: 0.18, cutoff: 1600 });
        });
      }
      return Math.round(8 * beat * 1000) + 250;
    },

    song_we_will_rock_you(bus) {
      // We Will Rock You — Queen (82 BPM, iconic STOMP-STOMP-CLAP arena groove)
      const beat = 60 / 82;
      for (let bar = 0; bar < 3; bar++) {
        const b = bar * 2 * beat;
        mKick(bus, b, 0.55);
        mNote(bus, 72, 0.14, b, { type: 'sine', vol: 0.30, slideTo: 42 });
        mKick(bus, b + beat * 0.5, 0.55);
        mNote(bus, 72, 0.14, b + beat * 0.5, { type: 'sine', vol: 0.30, slideTo: 42 });
        // Layered stadium clap
        mNoise(bus, 0.13, b + beat, 0.36, 950);
        mNoise(bus, 0.11, b + beat + 0.014, 0.24, 1800);
        if (bar === 2) {
          mChord(bus, [hz(52), hz(59), hz(64)], 0.9, b + beat, { type: 'sawtooth', vol: 0.18, cutoff: 1400 });
        }
      }
      return Math.round(6 * beat * 1000) + 300;
    },

    song_blinding_lights(bus) {
      // Blinding Lights — The Weeknd (171 BPM, iconic 80s synth lead + driving kick/snare/bass)
      const b = 60 / 171;
      for (let i = 0; i < 12; i++) {
        if (i % 2 === 0) mKick(bus, i * b, 0.36);
        else mSnare(bus, i * b, 0.22);
        mHat(bus, i * b + b * 0.5, 0.08);
        const bassMidi = i < 4 ? 41 : i < 8 ? 36 : 39;
        mNote(bus, hz(bassMidi), b * 0.45, i * b, { type: 'sawtooth', vol: 0.18, cutoff: 700 });
        mNote(bus, hz(bassMidi), b * 0.45, i * b + b * 0.5, { type: 'sawtooth', vol: 0.15, cutoff: 700 });
      }
      // Iconic synth riff: F5 (hold) | F5 Eb5 F5 G5 C5 Eb5 (hold) | F5 (hold) | F5 Eb5 F5 G5 C5 Eb5
      const lead = [
        [77, 0, 1.8], [77, 2.0, 0.45], [75, 2.5, 0.45], [77, 3.0, 0.45], [79, 3.5, 0.45],
        [72, 4.0, 0.9], [75, 5.0, 1.3],
        [77, 6.5, 1.3], [77, 8.0, 0.45], [75, 8.5, 0.45], [77, 9.0, 0.45], [79, 9.5, 0.45],
        [72, 10.0, 0.9], [75, 11.0, 1.1]
      ];
      lead.forEach(([m, t, d]) => {
        mNote(bus, hz(m), d * b, t * b, { type: 'sawtooth', vol: 0.20, cutoff: 2900, detune: -5 });
        mNote(bus, hz(m), d * b, t * b, { type: 'square', vol: 0.12, cutoff: 2400, detune: 5 });
      });
      return Math.round(12 * b * 1000) + 150;
    },

    song_take_on_me(bus) {
      // Take On Me — a-ha (169 BPM, bright staccato DX7-style synth hook!)
      const e = (60 / 169) / 2; // eighth note
      const hook = [
        [78, 0], [78, 1], [74, 2], [71, 3], [71, 5], [76, 7],
        [76, 9], [76, 11], [80, 12], [80, 13], [81, 14], [83, 15],
        [81, 16], [81, 17], [81, 18], [76, 19], [74, 21], [78, 23]
      ];
      hook.forEach(([m, step]) => {
        mNote(bus, hz(m), e * 0.85, step * e, { type: 'square', vol: 0.16, cutoff: 3400, attack: 0.004 });
        mNote(bus, hz(m), e * 0.85, step * e, { type: 'triangle', vol: 0.14, cutoff: 4000, attack: 0.004 });
      });
      for (let i = 0; i < 12; i++) {
        const t = i * e * 2;
        if (i % 2 === 0) mKick(bus, t, 0.30);
        else mSnare(bus, t, 0.20);
        const bass = i < 4 ? 47 : i < 8 ? 40 : 45;
        mNote(bus, hz(bass), e * 1.4, t, { type: 'sawtooth', vol: 0.16, cutoff: 850 });
      }
      return Math.round(24 * e * 1000) + 150;
    },

    song_billie_jean(bus) {
      // Billie Jean — Michael Jackson (117 BPM, crisp disco beat + iconic F#m walking bass + string stabs)
      const e = (60 / 117) / 2; // eighth note
      const bassPattern = [42, 37, 40, 42, 40, 37, 35, 37];
      for (let bar = 0; bar < 2; bar++) {
        bassPattern.forEach((m, idx) => {
          const step = bar * 8 + idx;
          const t = step * e;
          mNote(bus, hz(m), e * 0.88, t, { type: 'sawtooth', vol: 0.26, cutoff: 950, attack: 0.006 });
          mNote(bus, hz(m + 12), e * 0.5, t, { type: 'triangle', vol: 0.08, cutoff: 1400 });
          mHat(bus, t, 0.09);
          if (idx === 0 || idx === 4) mKick(bus, t, 0.44);
          if (idx === 2 || idx === 6) mSnare(bus, t, 0.30);
        });
      }
      // Iconic synth-string stabs on bar 2
      mChord(bus, [hz(66), hz(69), hz(73)], e * 2.4, 8 * e, { type: 'sawtooth', vol: 0.18, cutoff: 2400 });
      mChord(bus, [hz(68), hz(71), hz(74)], e * 1.6, 11 * e, { type: 'sawtooth', vol: 0.18, cutoff: 2400 });
      return Math.round(16 * e * 1000) + 120;
    },

    song_still_dre(bus) {
      // Still D.R.E. — Dr. Dre ft. Snoop Dogg (93 BPM, unmistakable West Coast staccato piano chord riff!)
      const s = (60 / 93) / 4; // 16th-note pulse? Actually 8th notes at 93 BPM!
      const e = (60 / 93) / 2;
      const chords = [
        // 8 hits of C-E-A (Am/C), 3 hits of B-E-A, 5 hits of B-E-G (Em/B)
        ...Array(8).fill([72, 76, 81]),
        ...Array(3).fill([71, 76, 81]),
        ...Array(5).fill([71, 76, 79])
      ];
      chords.forEach((notes, i) => {
        const t = i * e * 0.72;
        mChord(bus, notes.map(hz), e * 0.42, t, { type: 'triangle', vol: 0.28, cutoff: 3600, attack: 0.003 });
        mChord(bus, notes.map((n) => hz(n - 12)), e * 0.38, t, { type: 'sine', vol: 0.14, attack: 0.004 });
        if (i % 4 === 0) mKick(bus, t, 0.40);
        if (i % 4 === 2) mSnare(bus, t, 0.26);
        if (i % 2 === 1) mHat(bus, t, 0.07);
        // Deep G-funk bass note
        if (i === 0) mNote(bus, hz(45), e * 5.2, t, { type: 'sine', vol: 0.26 });
        if (i === 11) mNote(bus, hz(40), e * 3.4, t, { type: 'sine', vol: 0.26 });
      });
      return Math.round(16 * e * 0.72 * 1000) + 180;
    },

    song_less_i_know(bus) {
      // The Less I Know the Better — Tame Impala (117 BPM, groovy funky psychedelic bassline!)
      const e = (60 / 117) / 2;
      const groove = [
        [49, 0, 1.3], [52, 1.5, 0.8], [56, 2.5, 1.0], [54, 3.5, 0.8],
        [52, 4.5, 1.1], [49, 6.0, 1.0], [52, 7.2, 0.8],
        [57, 8.2, 1.6], [56, 10.0, 0.9], [54, 11.0, 0.9], [52, 12.0, 1.4], [49, 13.8, 1.8]
      ];
      groove.forEach(([m, step, dur]) => {
        mNote(bus, hz(m), dur * e, step * e, { type: 'sawtooth', vol: 0.26, cutoff: 1200, attack: 0.008 });
        mNote(bus, hz(m + 12), dur * e * 0.7, step * e, { type: 'triangle', vol: 0.12, cutoff: 2000 });
      });
      for (let i = 0; i < 8; i++) {
        const t = i * e * 2;
        mKick(bus, t, 0.34);
        if (i % 2 === 1) mSnare(bus, t, 0.22);
        mHat(bus, t + e, 0.08);
      }
      return Math.round(16 * e * 1000) + 180;
    },

    song_apocalypse(bus) {
      // Apocalypse — Cigarettes After Sex (94 BPM, dreamy slow reverb-drenched ambient guitar arpeggio)
      const e = (60 / 94) / 2;
      const arp = [
        [53, 0], [60, 1], [65, 2], [69, 3], [65, 4], [60, 5],
        [50, 6], [57, 7], [62, 8], [65, 9], [62, 10], [57, 11],
        [48, 12], [55, 13], [60, 14]
      ];
      arp.forEach(([m, step]) => {
        mNote(bus, hz(m), e * 2.8, step * e, { type: 'sine', vol: 0.20, attack: 0.035, cutoff: 2200 });
        mNote(bus, hz(m + 12), e * 2.2, step * e + 0.04, { type: 'triangle', vol: 0.07, attack: 0.05, cutoff: 1800 });
      });
      [0, 6, 12].forEach((step) => {
        mKick(bus, step * e, 0.24);
      });
      return Math.round(15 * e * 1000) + 450;
    },

    song_lovers_rock(bus) {
      // Lovers Rock — TV Girl (105 BPM, nostalgic warm indie-pop chord & catchy vocal-synth motif)
      const e = (60 / 105) / 2;
      for (let i = 0; i < 14; i++) {
        if (i % 4 === 0) mKick(bus, i * e, 0.30);
        if (i % 4 === 2) mSnare(bus, i * e, 0.18);
        mHat(bus, i * e, 0.06);
      }
      mChord(bus, [hz(57), hz(61), hz(64)], e * 5.5, 0, { type: 'triangle', vol: 0.18, cutoff: 1900 });
      mChord(bus, [hz(54), hz(57), hz(61)], e * 5.5, 6 * e, { type: 'triangle', vol: 0.18, cutoff: 1900 });
      const melody = [
        [73, 0, 1.4], [76, 1.5, 1.2], [73, 3.0, 1.0], [71, 4.2, 1.4],
        [69, 6.0, 1.5], [73, 7.8, 1.2], [71, 9.2, 1.4], [69, 11.0, 2.4]
      ];
      melody.forEach(([m, step, d]) => {
        mNote(bus, hz(m), d * e, step * e, { type: 'sine', vol: 0.22, attack: 0.015 });
        mNote(bus, hz(m), d * e, step * e, { type: 'triangle', vol: 0.10, detune: 8 });
      });
      return Math.round(14 * e * 1000) + 250;
    },

    song_sweet_dreams(bus) {
      // Sweet Dreams (Are Made of This) — Eurythmics (126 BPM, hypnotic dark synth-bass ostinato)
      const e = (60 / 126) / 2;
      const pattern = [
        48, 48, 60, 48, 51, 51, 63, 51,
        44, 44, 56, 44, 43, 43, 55, 43
      ];
      pattern.forEach((m, i) => {
        const t = i * e;
        mNote(bus, hz(m), e * 0.78, t, { type: 'sawtooth', vol: 0.25, cutoff: 1550, attack: 0.005 });
        mNote(bus, hz(m), e * 0.78, t, { type: 'square', vol: 0.10, cutoff: 1200, detune: -6 });
        if (i % 4 === 0) mKick(bus, t, 0.36);
        if (i % 4 === 2) mSnare(bus, t, 0.24);
        mHat(bus, t, 0.07);
      });
      return Math.round(16 * e * 1000) + 180;
    },

    song_smells_like(bus) {
      // Smells Like Teen Spirit — Nirvana (117 BPM, iconic 4-chord grunge riff F5 -> Bb5 -> Ab5 -> Db5!)
      const e = (60 / 117) / 2;
      const strum = (root, startStep) => {
        const chord = [hz(root), hz(root + 7), hz(root + 12)];
        mChord(bus, chord, e * 1.1, startStep * e, { type: 'sawtooth', vol: 0.28, cutoff: 1650 });
        mChord(bus, chord, e * 0.5, (startStep + 1.2) * e, { type: 'sawtooth', vol: 0.22, cutoff: 1500 });
        mChord(bus, chord, e * 0.9, (startStep + 2.0) * e, { type: 'sawtooth', vol: 0.28, cutoff: 1750 });
        // Muted chuka-chuka scratch
        mNoise(bus, 0.05, (startStep + 3.0) * e, 0.18, 1800);
        mNoise(bus, 0.05, (startStep + 3.5) * e, 0.18, 2100);
      };
      strum(41, 0);  // F5
      strum(46, 4);  // Bb5
      strum(44, 8);  // Ab5
      strum(49, 12); // Db5
      for (let i = 0; i < 16; i += 2) {
        if (i % 4 === 0) mKick(bus, i * e, 0.38);
        else mSnare(bus, i * e, 0.26);
      }
      return Math.round(16 * e * 1000) + 180;
    },

    // --- CLASSIC SFX & MOTIF CLUES (upgraded to use clueBus cleanly) ---
    mario_coin(bus) {
      mNote(bus, 987.77, 0.09, 0, { type: 'square', vol: 0.20, cutoff: 3400 });
      mNote(bus, 1318.51, 0.44, 0.09, { type: 'square', vol: 0.22, cutoff: 3400 });
      return 620;
    },
    zelda_secret(bus) {
      const notes = [783.99, 739.99, 622.25, 440, 415.3, 659.25, 830.61, 1046.5];
      notes.forEach((f, i) => {
        mNote(bus, f, i === 7 ? 0.46 : 0.13, i * 0.13, { type: 'triangle', vol: 0.26 });
      });
      return 1550;
    },
    tetris_theme(bus) {
      const seq = [
        [659.25, 0, 0.24], [493.88, 0.25, 0.13], [523.25, 0.39, 0.13], [587.33, 0.53, 0.24],
        [523.25, 0.78, 0.13], [493.88, 0.92, 0.13], [440, 1.06, 0.25], [440, 1.33, 0.13],
        [523.25, 1.47, 0.13], [659.25, 1.61, 0.26]
      ];
      seq.forEach(([f, d, dur]) => mNote(bus, f, dur, d, { type: 'square', vol: 0.18, cutoff: 2600 }));
      return 2000;
    },
    megalovania(bus) {
      const seq = [
        [293.66, 0, 0.11], [293.66, 0.13, 0.11], [587.33, 0.26, 0.22], [440, 0.52, 0.30],
        [415.3, 0.88, 0.20], [392, 1.12, 0.20], [349.23, 1.36, 0.22], [293.66, 1.60, 0.11],
        [349.23, 1.72, 0.11], [392, 1.84, 0.18]
      ];
      seq.forEach(([f, d, dur]) => mNote(bus, f, dur, d, { type: 'square', vol: 0.20, cutoff: 2800 }));
      return 2150;
    },
    minecraft_calm(bus) {
      const seq = [
        [369.99, 0, 0.75], [440, 0.45, 0.75], [554.37, 0.95, 0.85], [493.88, 1.55, 0.95]
      ];
      seq.forEach(([f, d, dur]) => {
        mNote(bus, f, dur, d, { type: 'sine', vol: 0.24, attack: 0.025 });
        mNote(bus, f * 0.5, dur, d, { type: 'sine', vol: 0.11, attack: 0.03 });
      });
      return 2550;
    },
    jaws_theme(bus) {
      const beats = [
        [0, 0.32], [0.42, 0.32], [1.05, 0.24], [1.34, 0.24],
        [1.75, 0.16], [1.94, 0.16], [2.15, 0.15], [2.33, 0.15]
      ];
      beats.forEach(([d, dur], i) => {
        const f = i % 2 === 0 ? 82.41 : 87.31;
        mNote(bus, f, dur, d, { type: 'sawtooth', vol: 0.28, cutoff: 650, attack: 0.015 });
        mNote(bus, f * 2, dur * 0.8, d, { type: 'triangle', vol: 0.14, attack: 0.015 });
      });
      return 2600;
    },
    close_encounters(bus) {
      const seq = [
        [587.33, 0, 0.36], [659.25, 0.42, 0.36], [523.25, 0.84, 0.36],
        [261.63, 1.26, 0.42], [392.0, 1.74, 0.72]
      ];
      seq.forEach(([f, d, dur]) => mNote(bus, f, dur, d, { type: 'sine', vol: 0.26, attack: 0.015 }));
      return 2550;
    },
    we_will_rock_you(bus) {
      return CLUES.song_we_will_rock_you(bus);
    },
    seven_nation(bus) {
      return CLUES.song_seven_nation(bus);
    },
    tame_bass(bus) {
      return CLUES.song_less_i_know(bus);
    },
    cas_dream(bus) {
      return CLUES.song_apocalypse(bus);
    },
    morse_sos(bus) {
      let t = 0;
      const dot = 0.09, dash = 0.26, gap = 0.09, letterGap = 0.22;
      [dot, dot, dot].forEach((d) => { mNote(bus, 720, d, t, { type: 'sine', vol: 0.22 }); t += d + gap; });
      t += letterGap;
      [dash, dash, dash].forEach((d) => { mNote(bus, 720, d, t, { type: 'sine', vol: 0.22 }); t += d + gap; });
      t += letterGap;
      [dot, dot, dot].forEach((d) => { mNote(bus, 720, d, t, { type: 'sine', vol: 0.22 }); t += d + gap; });
      return Math.round(t * 1000) + 120;
    },
    f1_lights(bus) {
      [0, 0.34, 0.68, 1.02, 1.36].forEach((d) => {
        mNote(bus, 520, 0.15, d, { type: 'triangle', vol: 0.26 });
      });
      mNote(bus, 220, 0.55, 1.82, { type: 'sawtooth', vol: 0.24, cutoff: 1400, slideTo: 680, attack: 0.02 });
      return 2480;
    },
    nokia_chime(bus) {
      const seq = [
        [659.25, 0, 0.14], [587.33, 0.15, 0.14], [369.99, 0.30, 0.28], [415.30, 0.59, 0.28],
        [554.37, 0.88, 0.14], [493.88, 1.03, 0.14], [293.66, 1.18, 0.28], [329.63, 1.47, 0.34]
      ];
      seq.forEach(([f, d, dur]) => mNote(bus, f, dur, d, { type: 'triangle', vol: 0.24 }));
      return 1920;
    }
  };

  return {
    setEnabled(val) {
      enabled = !!val;
    },
    isEnabled() {
      return enabled;
    },
    hover() {},
    click() {
      softPop(440, 0.12, 0);
    },
    toggle(high = true) {
      softPop(high ? 460 : 380, 0.10, 0);
      softPop(high ? 580 : 320, 0.08, 0.035);
    },
    themeSwitch() {
      [392, 493.88, 587.33].forEach((f, i) => {
        tone(f, 0.22, 'sine', 0.11, i * 0.055, null, 0.015);
      });
    },
    screenTransition() {
      tone(349.23, 0.14, 'sine', 0.09, 0, 440, 0.016);
    },
    modalOpen() {
      tone(392, 0.12, 'sine', 0.09, 0, 493.88, 0.014);
    },
    modalClose() {
      tone(440, 0.11, 'sine', 0.08, 0, 349.23, 0.012);
    },
    draftPick(isTeam2) {
      const base = isTeam2 ? 392 : 440;
      tone(base, 0.12, 'sine', 0.13, 0, null, 0.008);
      tone(base * 1.25, 0.15, 'triangle', 0.09, 0.055, null, 0.01);
    },
    draftRemove() {
      tone(440, 0.09, 'sine', 0.10, 0, 349.23, 0.008);
    },
    openNode() {
      tone(329.63, 0.14, 'sine', 0.11, 0, null, 0.01);
      tone(440, 0.16, 'sine', 0.11, 0.055, null, 0.01);
      tone(587.33, 0.22, 'triangle', 0.09, 0.11, null, 0.012);
    },
    tick(urgent = false) {
      softPop(urgent ? 640 : 480, urgent ? 0.10 : 0.06, 0);
    },
    timeUp() {
      tone(220, 0.36, 'sine', 0.15, 0, 174.61, 0.015);
      tone(164.81, 0.42, 'triangle', 0.10, 0.09, 130.81, 0.018);
    },
    reveal() {
      [349.23, 440, 523.25].forEach((f, i) => {
        tone(f, 0.22, 'sine', 0.11, i * 0.05, null, 0.012);
      });
    },
    correct() {
      [392, 493.88, 587.33, 783.99].forEach((f, i) => {
        tone(f, 0.26, 'sine', 0.13, i * 0.06, null, 0.01);
      });
    },
    wrong() {
      tone(196, 0.18, 'sine', 0.14, 0, 155, 0.012);
      tone(155, 0.24, 'triangle', 0.10, 0.09, 123, 0.014);
    },
    doubleDown() {
      [329.63, 440, 659.25].forEach((f, i) => {
        tone(f, 0.20, 'triangle', 0.11, i * 0.07, null, 0.012);
      });
    },
    secondShot() {
      tone(493.88, 0.12, 'sine', 0.11, 0, null, 0.01);
      tone(659.25, 0.20, 'sine', 0.11, 0.07, null, 0.012);
    },
    callRing() {
      [0, 0.18, 0.52, 0.70].forEach((d) => {
        tone(587.33, 0.12, 'sine', 0.10, d, null, 0.01);
        tone(783.99, 0.12, 'sine', 0.07, d, null, 0.01);
      });
    },
    bonusFanfare() {
      [392, 493.88, 587.33, 783.99, 987.77].forEach((n, i) => {
        tone(n, 0.28, 'sine', 0.12, i * 0.065, null, 0.01);
      });
    },
    feudFlip() {
      tone(523.25, 0.14, 'sine', 0.13, 0, null, 0.008);
      tone(783.99, 0.24, 'triangle', 0.11, 0.065, null, 0.01);
    },
    feudStrike() {
      tone(165, 0.24, 'triangle', 0.16, 0, 130, 0.01);
      tone(130, 0.28, 'sine', 0.14, 0.04, 105, 0.012);
    },
    undo() {
      tone(493.88, 0.09, 'sine', 0.10, 0, 392, 0.01);
      tone(392, 0.12, 'sine', 0.09, 0.06, 329.63, 0.01);
    },
    nudge(positive = true) {
      softPop(positive ? 520 : 360, 0.09, 0);
    },
    victory() {
      const melody = [
        [392, 0, 0.18],
        [493.88, 0.14, 0.18],
        [587.33, 0.28, 0.20],
        [783.99, 0.44, 0.42],
        [659.25, 0.68, 0.16],
        [783.99, 0.84, 0.68]
      ];
      melody.forEach(([f, d, dur]) => {
        tone(f, dur, 'sine', 0.13, d, null, 0.012);
        tone(f * 0.5, dur, 'triangle', 0.07, d, null, 0.015);
      });
    },
    stopClue() {
      clearTimeout(activeClueTimer);
      activeClueTimer = null;
      if (clueBus && ctx) {
        try {
          clueBus.gain.cancelScheduledValues(ctx.currentTime);
          clueBus.gain.setValueAtTime(0.0001, ctx.currentTime);
          clueBus.disconnect();
        } catch (_) {}
        clueBus = null;
      }
    },
    playClue(clueId, onEnd, maxMs = null) {
      const fn = CLUES[clueId];
      if (!fn) {
        if (onEnd) onEnd();
        return 0;
      }
      clearTimeout(activeClueTimer);
      const bus = resetClueBus();
      const fullMs = fn(bus) || 1600;
      const playMs = maxMs ? Math.min(fullMs, maxMs) : fullMs;

      // If limited clip cutoff is shorter than fullMs, fade out cleanly right at playMs!
      if (maxMs && bus && ctx) {
        const stopAt = ctx.currentTime + playMs / 1000;
        bus.gain.setValueAtTime(0.44, Math.max(ctx.currentTime, stopAt - 0.12));
        bus.gain.linearRampToValueAtTime(0.0001, stopAt);
      }

      activeClueTimer = setTimeout(() => {
        this.stopClue();
        if (onEnd) onEnd();
      }, playMs);
      return playMs;
    }
  };
})();
