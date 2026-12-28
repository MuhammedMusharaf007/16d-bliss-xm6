(() => {
  'use strict';

  // =====================================================================
  // 1. REALMS, 16 NATURAL DIMENSIONS, EQ PROFILES & BIOME PRESETS
  // =====================================================================

  const REALMS = {
    water: { id: 'water', name: 'Water & Sky', cssVar: '--realm-water', rgb: [143, 195, 199], lightRgb: [79, 136, 141] },
    air:   { id: 'air',   name: 'Air & Earth', cssVar: '--realm-air',   rgb: [154, 185, 154], lightRgb: [88, 123, 89] },
    life:  { id: 'life',  name: 'Woodland',    cssVar: '--realm-life',  rgb: [212, 176, 126], lightRgb: [166, 127, 76] },
    harm:  { id: 'harm',  name: 'Harmonics',   cssVar: '--realm-harm',  rgb: [232, 207, 163], lightRgb: [156, 126, 71] },
  };

  // Irrational/golden-ratio spaced orbital speeds prevent layers from clumping.
  const DIMENSIONS = [
    // Water & Sky
    { id: 'rain',     realm: 'water', name: 'Canopy Silk Rain',        desc: 'Overhead velvet droplets',    azSpeed:  0.145, elCenter:  56, elSpan: 17, elSpeed: 0.083, rBase: 2.3, rSpan: 0.55, rSpeed: 0.061, reverbSend: 0.52, phase: 0.10 },
    { id: 'brook',    realm: 'water', name: 'Forest Brook',            desc: 'Mossy stream and pebbles',    azSpeed: -0.172, elCenter:  -6, elSpan: 10, elSpeed: 0.131, rBase: 2.6, rSpan: 0.85, rSpeed: 0.097, reverbSend: 0.44, phase: 1.25 },
    { id: 'dewdrops', realm: 'water', name: 'Dewdrop Plinks',          desc: 'Soft leaf resonances',        azSpeed:  0.098, elCenter:  12, elSpan: 24, elSpeed: 0.157, rBase: 1.9, rSpan: 0.70, rSpeed: 0.113, reverbSend: 0.68, phase: 2.40 },
    { id: 'ocean',    realm: 'water', name: 'Ocean Horizon Swell',     desc: 'Slow breathing tide',         azSpeed:  0.056, elCenter:  -4, elSpan:  8, elSpeed: 0.043, rBase: 5.8, rSpan: 1.50, rSpeed: 0.051, reverbSend: 0.62, phase: 3.55 },
    // Air & Earth
    { id: 'wind',     realm: 'air',   name: 'Alpine Pine Breeze',      desc: 'Warm drifting canopy gusts',  azSpeed: -0.118, elCenter:  27, elSpan: 17, elSpeed: 0.071, rBase: 3.6, rSpan: 1.10, rSpeed: 0.067, reverbSend: 0.58, phase: 0.72 },
    { id: 'leaves',   realm: 'air',   name: 'Velvet Leaf Rustle',      desc: 'Bilateral breeze flutter',    azSpeed:  0.205, elCenter:  18, elSpan: 18, elSpeed: 0.109, rBase: 2.2, rSpan: 0.75, rSpeed: 0.089, reverbSend: 0.40, phase: 1.91 },
    { id: 'thunder',  realm: 'air',   name: 'Distant Valley Thunder',  desc: 'Deep cavern cloud swells',    azSpeed: -0.041, elCenter:  12, elSpan: 10, elSpeed: 0.029, rBase: 8.8, rSpan: 1.90, rSpeed: 0.037, reverbSend: 0.78, phase: 4.10 },
    { id: 'earth',    realm: 'air',   name: 'Deep Earth Warmth',       desc: 'Grounded low harmonics',      azSpeed:  0.033, elCenter: -33, elSpan: 11, elSpeed: 0.031, rBase: 2.8, rSpan: 0.45, rSpeed: 0.041, reverbSend: 0.34, phase: 5.05 },
    // Living Woodland
    { id: 'birds',    realm: 'life',  name: 'Dawn Songbirds',          desc: 'Distant treetop melodies',    azSpeed:  0.087, elCenter:  48, elSpan: 18, elSpeed: 0.064, rBase: 4.8, rSpan: 1.40, rSpeed: 0.053, reverbSend: 0.72, phase: 2.95 },
    { id: 'crickets', realm: 'life',  name: 'Twilight Crickets',       desc: 'Delicate meadow shimmer',     azSpeed: -0.074, elCenter: -15, elSpan:  9, elSpeed: 0.059, rBase: 3.9, rSpan: 0.90, rSpeed: 0.047, reverbSend: 0.56, phase: 0.44 },
    { id: 'dove',     realm: 'life',  name: 'Woodland Owl & Dove',     desc: 'Hollow dusk breath calls',    azSpeed:  0.052, elCenter:  16, elSpan: 12, elSpeed: 0.038, rBase: 6.4, rSpan: 1.60, rSpeed: 0.034, reverbSend: 0.80, phase: 3.88 },
    { id: 'wings',    realm: 'life',  name: 'Fluttering Wings',        desc: 'Soft close-field fly-bys',    azSpeed:  0.295, elCenter:  10, elSpan: 22, elSpeed: 0.193, rBase: 2.3, rSpan: 1.05, rSpeed: 0.149, reverbSend: 0.42, phase: 1.54 },
    // Harmonic Bliss
    { id: 'bowls',    realm: 'harm',  name: 'Tibetan Singing Bowls',   desc: 'Warm beating bronze tones',   azSpeed: -0.092, elCenter:  37, elSpan: 17, elSpeed: 0.055, rBase: 3.2, rSpan: 0.85, rSpeed: 0.049, reverbSend: 0.76, phase: 4.65 },
    { id: 'chimes',   realm: 'harm',  name: 'Bamboo & Cedar Chimes',   desc: 'Woody breeze clusters',       azSpeed:  0.132, elCenter:  27, elSpan: 12, elSpeed: 0.079, rBase: 2.9, rSpan: 0.75, rSpeed: 0.073, reverbSend: 0.66, phase: 5.58 },
    { id: 'halo',     realm: 'harm',  name: 'Harmonic Halo',           desc: 'Slow zenith Lydian choir',    azSpeed: -0.061, elCenter:  64, elSpan: 15, elSpeed: 0.044, rBase: 4.2, rSpan: 0.80, rSpeed: 0.039, reverbSend: 0.82, phase: 2.15 },
    { id: 'binaural', realm: 'harm',  name: 'Binaural Bliss Drift',    desc: 'Quiet stereo stillness core', azSpeed:  0.000, elCenter:   0, elSpan:  0, elSpeed: 0.000, rBase: 0.0, rSpan: 0.00, rSpeed: 0.000, reverbSend: 0.00, phase: 0.00, directStereo: true },
  ];

  const EQ_PROFILES = {
    'xm6-open': {
      id: 'xm6-open',
      label: 'XM6 Open-Air',
      short: 'XM6 Open-Air',
      desc: "Opens the closed-back warmth of the WH-1000XM6 with subtle 46 Hz sub-bass, a gentle 165 Hz mid-bass trim, and airy pinna presence for effortless out-of-head space.",
      bands: [
        { type: 'lowshelf',  freq: 46,   q: 0.707, gain:  1.4 },
        { type: 'peaking',   freq: 165,  q: 0.720, gain: -3.4 },
        { type: 'peaking',   freq: 2800, q: 1.000, gain:  1.6 },
        { type: 'highshelf', freq: 8200, q: 0.707, gain:  2.4 },
      ],
    },
    'xm6-warm': {
      id: 'xm6-warm',
      label: 'Velvet Warmth',
      short: 'Velvet Warmth',
      desc: 'Soft late-night voicing tailored for rain and deep sleep: cradles the low end at 52 Hz with a gentle mid-bass ease and silk top-end air.',
      bands: [
        { type: 'lowshelf',  freq: 52,   q: 0.707, gain:  2.2 },
        { type: 'peaking',   freq: 180,  q: 0.750, gain: -1.2 },
        { type: 'peaking',   freq: 2600, q: 1.000, gain:  0.4 },
        { type: 'highshelf', freq: 8500, q: 0.707, gain:  0.8 },
      ],
    },
    'flat': {
      id: 'flat',
      label: 'Reference Flat',
      short: 'Flat',
      desc: 'Pure uncolored output for listeners keeping a custom curve inside the Sony | Sound Connect app or a dedicated DAC.',
      bands: [
        { type: 'lowshelf',  freq: 46,   q: 0.707, gain: 0.0 },
        { type: 'peaking',   freq: 165,  q: 0.720, gain: 0.0 },
        { type: 'peaking',   freq: 2800, q: 1.000, gain: 0.0 },
        { type: 'highshelf', freq: 8200, q: 0.707, gain: 0.0 },
      ],
    },
  };

  // Painterly natural biome palettes (twilight dark + daylight mist variants)
  const PRESETS = [
    {
      id: 'rainforest',
      pill: 'Rainforest',
      name: 'Emerald Rainforest',
      subtitle: 'Warm canopy rain, mossy brook, and golden-hour stillness',
      orbitSpeed: 1.0, spread: 1.0, reverb: 0.52, binauralHz: 6.0,
      visual: {
        top: [11, 24, 21], mid: [20, 44, 37], bot: [9, 17, 15], glow: [206, 179, 122], mist: [118, 162, 132],
        dayTop: [223, 232, 224], dayMid: [237, 236, 226], dayBot: [211, 223, 212], dayGlow: [176, 156, 112], dayMist: [130, 158, 134],
      },
      levels: {
        rain: 0.62, brook: 0.52, dewdrops: 0.45, ocean: 0.00,
        wind: 0.36, leaves: 0.42, thunder: 0.00, earth: 0.24,
        birds: 0.44, crickets: 0.14, dove: 0.20, wings: 0.18,
        bowls: 0.32, chimes: 0.30, halo: 0.26, binaural: 0.22,
      },
    },
    {
      id: 'monsoon',
      pill: 'Monsoon',
      name: 'Midnight Monsoon',
      subtitle: 'Silken rain threads, distant thunder, and sheltered quiet',
      orbitSpeed: 0.65, spread: 1.15, reverb: 0.68, binauralHz: 4.5,
      visual: {
        top: [10, 16, 25], mid: [22, 34, 48], bot: [8, 12, 19], glow: [148, 178, 196], mist: [88, 118, 138],
        dayTop: [214, 224, 232], dayMid: [228, 233, 236], dayBot: [201, 212, 222], dayGlow: [120, 146, 166], dayMist: [118, 138, 154],
      },
      levels: {
        rain: 0.86, brook: 0.30, dewdrops: 0.52, ocean: 0.18,
        wind: 0.48, leaves: 0.35, thunder: 0.62, earth: 0.44,
        birds: 0.00, crickets: 0.36, dove: 0.42, wings: 0.00,
        bowls: 0.20, chimes: 0.00, halo: 0.18, binaural: 0.28,
      },
    },
    {
      id: 'himalayan',
      pill: 'Himalayan',
      name: 'Himalayan Dawn Mist',
      subtitle: 'Thin amber light, singing bronze bowls, and cedar wind',
      orbitSpeed: 0.80, spread: 1.45, reverb: 0.72, binauralHz: 8.0,
      visual: {
        top: [29, 22, 30], mid: [66, 44, 46], bot: [22, 19, 24], glow: [228, 176, 132], mist: [188, 142, 126],
        dayTop: [238, 226, 222], dayMid: [244, 236, 225], dayBot: [226, 215, 208], dayGlow: [198, 142, 102], dayMist: [182, 150, 134],
      },
      levels: {
        rain: 0.00, brook: 0.58, dewdrops: 0.28, ocean: 0.00,
        wind: 0.56, leaves: 0.26, thunder: 0.00, earth: 0.30,
        birds: 0.48, crickets: 0.00, dove: 0.26, wings: 0.20,
        bowls: 0.72, chimes: 0.52, halo: 0.56, binaural: 0.20,
      },
    },
    {
      id: 'cove',
      pill: 'Cove',
      name: 'Bioluminescent Cove',
      subtitle: 'Luminous night tides, coastal breeze, and twilight crickets',
      orbitSpeed: 0.75, spread: 1.50, reverb: 0.60, binauralHz: 6.5,
      visual: {
        top: [6, 15, 20], mid: [12, 37, 42], bot: [5, 19, 24], glow: [130, 202, 196], mist: [64, 138, 142],
        dayTop: [212, 232, 232], dayMid: [229, 239, 237], dayBot: [198, 221, 222], dayGlow: [76, 146, 146], dayMist: [98, 154, 156],
      },
      levels: {
        rain: 0.12, brook: 0.00, dewdrops: 0.42, ocean: 0.82,
        wind: 0.46, leaves: 0.18, thunder: 0.16, earth: 0.40,
        birds: 0.00, crickets: 0.46, dove: 0.18, wings: 0.14,
        bowls: 0.24, chimes: 0.26, halo: 0.48, binaural: 0.26,
      },
    },
    {
      id: 'theta',
      pill: 'Deep Theta',
      name: 'Deep Theta Bliss',
      subtitle: 'Candlelit cedar warmth, slow ocean breath, and inner quiet',
      orbitSpeed: 0.35, spread: 1.25, reverb: 0.78, binauralHz: 4.0,
      visual: {
        top: [20, 14, 11], mid: [44, 30, 21], bot: [14, 10, 8], glow: [228, 182, 118], mist: [146, 108, 72],
        dayTop: [239, 231, 219], dayMid: [245, 238, 226], dayBot: [228, 217, 201], dayGlow: [184, 138, 82], dayMist: [168, 140, 106],
      },
      levels: {
        rain: 0.46, brook: 0.16, dewdrops: 0.20, ocean: 0.48,
        wind: 0.20, leaves: 0.00, thunder: 0.00, earth: 0.58,
        birds: 0.00, crickets: 0.00, dove: 0.00, wings: 0.00,
        bowls: 0.54, chimes: 0.00, halo: 0.64, binaural: 0.36,
      },
    },
  ];

  // =====================================================================
  // 2. APPLICATION STATE
  // =====================================================================

  const state = {
    playing: false,
    daylight: false,
    stillness: false,
    openDrawer: null, // 'layers' | 'tuning' | null
    activePresetId: 'rainforest',
    activeRealmFilter: 'all',
    eqProfileId: 'xm6-open',
    tuningHz: 432,
    masterVol: 0.72,
    orbitSpeed: 1.0,
    spatialSpread: 1.0,
    reverbAmt: 0.52,
    binauralHz: 6.0,
    // Head orientation with spring-damped inertia
    headYaw: 0,
    headPitch: 0,
    targetYaw: 0,
    targetPitch: 0,
    selectedDimId: null,
    hoveredDimId: null,
    orbitTime: 0,
    sleepMinutes: 0,
    sleepRemainingSec: 0,
    sleepFading: false,
    exporting: false,
    thunderFlash: 0,
    levels: {},
    mutes: {},
    solos: {},
    pulses: {},
    positions: {},
    trails: {},
  };

  DIMENSIONS.forEach((d) => {
    state.levels[d.id] = PRESETS[0].levels[d.id] ?? 0;
    state.mutes[d.id] = false;
    state.solos[d.id] = false;
    state.pulses[d.id] = 0;
    state.positions[d.id] = { x: 0, y: 0, z: -2, azDeg: 0, elDeg: d.elCenter, dist: d.rBase };
    state.trails[d.id] = [];
  });

  // Live visual palette smoothly morphed between biomes
  const p0Vis = PRESETS[0].visual;
  const currentPal = {
    top:  [...p0Vis.top],
    mid:  [...p0Vis.mid],
    bot:  [...p0Vis.bot],
    glow: [...p0Vis.glow],
    mist: [...p0Vis.mist],
  };

  const visualRipples = [];

  // =====================================================================
  // 3. MATH, PRNG & WEB AUDIO COMPATIBILITY HELPERS
  // =====================================================================

  function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpRgb(curr, target, t) {
    curr[0] += (target[0] - curr[0]) * t;
    curr[1] += (target[1] - curr[1]) * t;
    curr[2] += (target[2] - curr[2]) * t;
  }

  function rgbCss(rgb, alpha = 1) {
    return `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${alpha})`;
  }

  function clampFreq(ctx, f) {
    const nyq = (ctx && ctx.sampleRate ? ctx.sampleRate : 48000) * 0.45;
    return clamp(Number.isFinite(f) ? f : 440, 20, Math.min(20000, nyq));
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function setSliderFill(input) {
    if (!input) return;
    const min = Number(input.min || 0);
    const max = Number(input.max || 100);
    const val = Number(input.value || 0);
    const pct = max > min ? clamp(((val - min) / (max - min)) * 100, 0, 100) : 0;
    input.style.setProperty('--val', `${pct.toFixed(1)}%`);
  }

  function setPannerPosition(panner, x, y, z, t) {
    if (!panner) return;
    if ('positionX' in panner && panner.positionX) {
      if (typeof t === 'number') {
        panner.positionX.setTargetAtTime(x, t, 0.045);
        panner.positionY.setTargetAtTime(y, t, 0.045);
        panner.positionZ.setTargetAtTime(z, t, 0.045);
      } else {
        panner.positionX.value = x;
        panner.positionY.value = y;
        panner.positionZ.value = z;
      }
    } else if (typeof panner.setPosition === 'function') {
      panner.setPosition(x, y, z);
    }
  }

  function setPannerPositionAtTime(panner, x, y, z, t) {
    if (!panner) return;
    if ('positionX' in panner && panner.positionX) {
      panner.positionX.setValueAtTime(x, t);
      panner.positionY.setValueAtTime(y, t);
      panner.positionZ.setValueAtTime(z, t);
    } else if (typeof panner.setPosition === 'function') {
      panner.setPosition(x, y, z);
    }
  }

  function setPannerLinearAtTime(panner, x, y, z, t) {
    if (!panner) return;
    if ('positionX' in panner && panner.positionX) {
      panner.positionX.linearRampToValueAtTime(x, t);
      panner.positionY.linearRampToValueAtTime(y, t);
      panner.positionZ.linearRampToValueAtTime(z, t);
    } else if (typeof panner.setPosition === 'function') {
      panner.setPosition(x, y, z);
    }
  }

  function setListenerAngles(listener, yaw, pitch, t) {
    if (!listener) return;
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    const sy = Math.sin(yaw);
    const cy = Math.cos(yaw);
    const fx = sy * cp, fy = sp, fz = -cy * cp;
    const ux = -sy * sp, uy = cp, uz = cy * sp;

    if ('forwardX' in listener && listener.forwardX) {
      if (typeof t === 'number') {
        listener.forwardX.setTargetAtTime(fx, t, 0.04);
        listener.forwardY.setTargetAtTime(fy, t, 0.04);
        listener.forwardZ.setTargetAtTime(fz, t, 0.04);
        listener.upX.setTargetAtTime(ux, t, 0.04);
        listener.upY.setTargetAtTime(uy, t, 0.04);
        listener.upZ.setTargetAtTime(uz, t, 0.04);
      } else {
        listener.forwardX.value = fx;
        listener.forwardY.value = fy;
        listener.forwardZ.value = fz;
        listener.upX.value = ux;
        listener.upY.value = uy;
        listener.upZ.value = uz;
      }
    } else if (typeof listener.setOrientation === 'function') {
      listener.setOrientation(fx, fy, fz, ux, uy, uz);
    }
  }

  function computeOrbitPoint(dim, t, spread) {
    if (dim.directStereo) {
      return { x: 0, y: 0, z: 0, azDeg: 0, elDeg: 0, dist: 0 };
    }
    const az = dim.phase + t * dim.azSpeed * 2.0 * Math.PI * 0.25;
    let elDeg = dim.elCenter + Math.sin(t * dim.elSpeed * 2.0 + dim.phase * 1.37) * dim.elSpan;
    if (dim.id === 'brook') {
      elDeg = dim.elCenter + Math.sin(az * 2.0) * dim.elSpan;
    }
    elDeg = clamp(elDeg, -72, 82);
    const r = clamp((dim.rBase + Math.sin(t * dim.rSpeed * 2.0 + dim.phase * 0.83) * dim.rSpan) * spread, 0.9, 16.0);
    const elRad = (elDeg * Math.PI) / 180;
    const ce = Math.cos(elRad);
    const x = r * Math.sin(az) * ce;
    const y = r * Math.sin(elRad);
    const z = -r * Math.cos(az) * ce;
    let azDeg = Math.round(((az * 180) / Math.PI) % 360);
    if (azDeg > 180) azDeg -= 360;
    if (azDeg <= -180) azDeg += 360;
    return { x, y, z, azDeg, elDeg: Math.round(elDeg), dist: r };
  }

  function effectiveDimGain(dimId) {
    const anySolo = DIMENSIONS.some((d) => state.solos[d.id]);
    if (state.mutes[dimId]) return 0;
    if (anySolo && !state.solos[dimId]) return 0;
    return clamp(state.levels[dimId] ?? 0, 0, 1);
  }

  function airAbsorptionFreq(ctx, dist) {
    const f = 15500 - clamp(dist, 0.8, 15) * 760;
    return clampFreq(ctx, Math.max(2600, f));
  }

  function binauralWaveLabel(hz) {
    if (hz <= 0.1) return 'Unison';
    if (hz < 4) return 'Delta Sleep';
    if (hz < 8) return 'Theta Bliss';
    return 'Alpha Calm';
  }

  function tuningRatio() {
    return state.tuningHz / 440;
  }

  // =====================================================================
  // 4. PROCEDURAL NOISE BUFFERS & STEREO CONVOLUTION REVERB IR
  // =====================================================================

  function applyEqualPowerLoopCrossfade(samples, fadeLen) {
    const n = samples.length;
    const f = Math.min(fadeLen, Math.floor(n * 0.2));
    for (let i = 0; i < f; i++) {
      const p = i / f;
      samples[i] = samples[i] * Math.sin(p * Math.PI * 0.5) + samples[n - f + i] * Math.cos(p * Math.PI * 0.5);
    }
    return samples.subarray(0, n - f);
  }

  function makePinkNoiseBuffer(ctx, durationSec, rng) {
    const sr = ctx.sampleRate;
    const fadeSamples = Math.floor(sr * 1.0);
    const total = Math.floor(sr * durationSec) + fadeSamples;
    const raw = new Float32Array(total);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0, peak = 0;
    for (let i = 0; i < total; i++) {
      const white = rng() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.96900 * b2 + white * 0.1538520;
      b3 = 0.86650 * b3 + white * 0.3104856;
      b4 = 0.55000 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.0168980;
      const v = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
      b6 = white * 0.115926;
      raw[i] = v;
      const av = Math.abs(v);
      if (av > peak) peak = av;
    }
    const norm = peak > 1e-6 ? 0.75 / peak : 1;
    for (let i = 0; i < total; i++) raw[i] *= norm;
    const seamless = applyEqualPowerLoopCrossfade(raw, fadeSamples);
    const buf = ctx.createBuffer(1, seamless.length, sr);
    buf.getChannelData(0).set(seamless);
    return buf;
  }

  function makeBrownNoiseBuffer(ctx, durationSec, rng) {
    const sr = ctx.sampleRate;
    const fadeSamples = Math.floor(sr * 1.0);
    const total = Math.floor(sr * durationSec) + fadeSamples;
    const raw = new Float32Array(total);
    let last = 0, prevX = 0, prevY = 0, peak = 0;
    const rc = 1 / (2 * Math.PI * 24);
    const dt = 1 / sr;
    const hpAlpha = rc / (rc + dt);
    for (let i = 0; i < total; i++) {
      const white = rng() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      const hp = hpAlpha * (prevY + last - prevX);
      prevX = last;
      prevY = hp;
      raw[i] = hp;
      const av = Math.abs(hp);
      if (av > peak) peak = av;
    }
    const norm = peak > 1e-6 ? 0.75 / peak : 1;
    for (let i = 0; i < total; i++) raw[i] *= norm;
    const seamless = applyEqualPowerLoopCrossfade(raw, fadeSamples);
    const buf = ctx.createBuffer(1, seamless.length, sr);
    buf.getChannelData(0).set(seamless);
    return buf;
  }

  function makeSanctuaryIR(ctx, durationSec, rng) {
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * durationSec);
    const ir = ctx.createBuffer(2, len, sr);
    const L = ir.getChannelData(0);
    const R = ir.getChannelData(1);

    const preDelay = Math.floor(sr * 0.022);
    const taps = [
      [22, 0.34, 0.14], [27, 0.12, 0.32], [31, 0.28, 0.16], [36, 0.15, 0.26],
      [41, 0.22, 0.20], [45, 0.10, 0.24], [50, 0.21, 0.12], [55, 0.13, 0.20],
      [60, 0.17, 0.11], [66, 0.09, 0.18], [71, 0.14, 0.09], [75, 0.08, 0.15],
      [80, 0.11, 0.08], [85, 0.06, 0.11],
    ];
    for (const [ms, gl, gr] of taps) {
      const idx = Math.floor(sr * (ms / 1000));
      if (idx < len - 1) {
        L[idx] += gl; R[idx] += gr;
        L[idx + 1] += gl * 0.35; R[idx + 1] += gr * 0.35;
      }
    }

    let lpL = 0, lpR = 0;
    const tailLen = len - preDelay;
    const density = 12;
    for (let i = preDelay; i < len; i++) {
      const p = (i - preDelay) / tailLen;
      const env = Math.pow(1 - p, 2.55) * Math.exp(-p * 3.1);
      let nL = 0, nR = 0;
      if ((i - preDelay) % density === 0) {
        nL = (rng() < 0.5 ? -1 : 1) * (0.6 + 0.4 * rng());
        nR = (rng() < 0.5 ? -1 : 1) * (0.6 + 0.4 * rng());
      } else {
        nL = (rng() * 2 - 1) * 0.18;
        nR = (rng() * 2 - 1) * 0.18;
      }
      const coeff = 0.22 + 0.68 * p;
      lpL = lpL * coeff + nL * (1 - coeff);
      lpR = lpR * coeff + nR * (1 - coeff);
      L[i] += lpL * env * 0.62;
      R[i] += lpR * env * 0.62;
    }

    let peak = 0;
    for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
    const norm = peak > 1e-6 ? 0.85 / peak : 1;
    for (let i = 0; i < len; i++) { L[i] *= norm; R[i] *= norm; }
    return ir;
  }

  // =====================================================================
  // 5. 16D SPATIAL AUDIO ENGINE (SHARED LIVE + OFFLINE WAV EXPORT)
  // =====================================================================

  function spawnRipple(dimId, strength = 1.0) {
    const dim = DIMENSIONS.find((d) => d.id === dimId);
    if (!dim || dim.directStereo) return;
    const p = state.positions[dimId];
    if (!p) return;
    if (dimId === 'thunder') {
      state.thunderFlash = Math.min(1.0, state.thunderFlash + 0.85 * strength);
    }
    visualRipples.push({
      dimId,
      realm: dim.realm,
      x: p.x,
      y: p.y,
      z: p.z,
      age: 0,
      maxAge: dimId === 'bowls' ? 3.8 : dimId === 'thunder' ? 4.2 : 2.5,
      maxRadius: dimId === 'thunder' ? 140 : dimId === 'bowls' ? 115 : 72,
      strength,
    });
    if (visualRipples.length > 24) visualRipples.shift();
  }

  function buildSanctuaryEngine(ctx, opts = {}) {
    const isOffline = Boolean(opts.offline);
    const rng = opts.rng || Math.random;
    const irDuration = isOffline ? 2.0 : 3.2;

    const pinkBuffers = [
      makePinkNoiseBuffer(ctx, isOffline ? 7.1 : 9.1, rng),
      makePinkNoiseBuffer(ctx, isOffline ? 8.3 : 11.3, rng),
      makePinkNoiseBuffer(ctx, isOffline ? 9.7 : 13.7, rng),
    ];
    const brownBuffers = [
      makeBrownNoiseBuffer(ctx, isOffline ? 7.9 : 10.7, rng),
      makeBrownNoiseBuffer(ctx, isOffline ? 10.3 : 14.9, rng),
    ];
    const irBuffer = makeSanctuaryIR(ctx, irDuration, rng);

    const dryBus = ctx.createGain();
    dryBus.gain.value = 0.86;
    const wetBus = ctx.createGain();
    wetBus.gain.value = state.reverbAmt * 0.68;
    const binauralBus = ctx.createGain();
    binauralBus.gain.value = 1.0;

    const convolver = ctx.createConvolver();
    convolver.normalize = true;
    convolver.buffer = irBuffer;
    convolver.connect(wetBus);

    const preHeadroom = ctx.createGain();
    preHeadroom.gain.value = 0.75;

    const profile = EQ_PROFILES[opts.eqProfileId || state.eqProfileId] || EQ_PROFILES['xm6-open'];
    const eqFilters = profile.bands.map((b) => {
      const f = ctx.createBiquadFilter();
      f.type = b.type;
      f.frequency.value = clampFreq(ctx, b.freq);
      f.Q.value = b.q;
      f.gain.value = b.gain;
      return f;
    });

    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -6;
    limiter.knee.value = 18;
    limiter.ratio.value = 4;
    limiter.attack.value = 0.015;
    limiter.release.value = 0.18;

    const masterGain = ctx.createGain();
    masterGain.gain.value = isOffline ? 1.0 : 0.0;

    dryBus.connect(preHeadroom);
    wetBus.connect(preHeadroom);
    binauralBus.connect(preHeadroom);

    preHeadroom.connect(eqFilters[0]);
    eqFilters[0].connect(eqFilters[1]);
    eqFilters[1].connect(eqFilters[2]);
    eqFilters[2].connect(eqFilters[3]);
    eqFilters[3].connect(limiter);
    limiter.connect(masterGain);

    let analyser = null;
    if (!isOffline) {
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.85;
      masterGain.connect(analyser);
    }
    masterGain.connect(ctx.destination);

    const dims = {};
    const allContinuousNodes = [];
    const t0 = ctx.currentTime;

    const trackSource = (node) => {
      allContinuousNodes.push(node);
      return node;
    };

    const makeLoopedNoise = (buf, rate = 1.0, offset = 0) => {
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.playbackRate.value = rate;
      src.start(t0, offset % buf.duration);
      return trackSource(src);
    };

    const isActive = (id) => !isOffline || !opts.levels || (opts.levels[id] ?? 0) > 0.001;

    DIMENSIONS.forEach((dim) => {
      if (!isActive(dim.id)) {
        dims[dim.id] = null;
        return;
      }
      if (dim.directStereo) {
        const outGain = ctx.createGain();
        outGain.gain.value = (opts.levels ? opts.levels[dim.id] : effectiveDimGain(dim.id)) * 0.24;
        outGain.connect(binauralBus);
        dims[dim.id] = { meta: dim, outGain, directStereo: true };
        return;
      }
      const preGain = ctx.createGain();
      preGain.gain.value = 1.0;

      const airLpf = ctx.createBiquadFilter();
      airLpf.type = 'lowpass';
      airLpf.frequency.value = airAbsorptionFreq(ctx, dim.rBase * state.spatialSpread);
      airLpf.Q.value = 0.55;

      const panner = ctx.createPanner();
      panner.panningModel = 'HRTF';
      panner.distanceModel = 'inverse';
      panner.refDistance = 1.2;
      panner.maxDistance = 24;
      panner.rolloffFactor = 0.85;
      const pInit = computeOrbitPoint(dim, 0, opts.spread ?? state.spatialSpread);
      setPannerPosition(panner, pInit.x, pInit.y, pInit.z);

      const outGain = ctx.createGain();
      outGain.gain.value = opts.levels ? opts.levels[dim.id] : effectiveDimGain(dim.id);

      const reverbSend = ctx.createGain();
      reverbSend.gain.value = dim.reverbSend;

      preGain.connect(airLpf);
      airLpf.connect(panner);
      panner.connect(outGain);
      outGain.connect(dryBus);
      outGain.connect(reverbSend);
      reverbSend.connect(convolver);

      dims[dim.id] = { meta: dim, preGain, airLpf, panner, outGain, reverbSend };
    });

    // ---- Continuous Layers ----

    if (dims.rain) {
      const target = dims.rain.preGain;
      const foliageSrc = makeLoopedNoise(pinkBuffers[0], 1.0, 0.3);
      const foliageBP = ctx.createBiquadFilter();
      foliageBP.type = 'bandpass'; foliageBP.frequency.value = 1350; foliageBP.Q.value = 0.6;
      const foliageG = ctx.createGain(); foliageG.gain.value = 0.42;

      const mistSrc = makeLoopedNoise(pinkBuffers[1], 1.06, 2.7);
      const mistHP = ctx.createBiquadFilter(); mistHP.type = 'highpass'; mistHP.frequency.value = 320;
      const mistLP = ctx.createBiquadFilter(); mistLP.type = 'lowpass'; mistLP.frequency.value = 7800;
      const mistG = ctx.createGain(); mistG.gain.value = 0.30;

      const lfo1 = trackSource(ctx.createOscillator()); lfo1.frequency.value = 0.07;
      const lfo1G = ctx.createGain(); lfo1G.gain.value = 0.09;
      lfo1.connect(lfo1G); lfo1G.connect(foliageG.gain); lfo1.start(t0);

      const lfo2 = trackSource(ctx.createOscillator()); lfo2.frequency.value = 0.11;
      const lfo2G = ctx.createGain(); lfo2G.gain.value = 1400;
      lfo2.connect(lfo2G); lfo2G.connect(mistLP.frequency); lfo2.start(t0);

      foliageSrc.connect(foliageBP); foliageBP.connect(foliageG); foliageG.connect(target);
      mistSrc.connect(mistHP); mistHP.connect(mistLP); mistLP.connect(mistG); mistG.connect(target);
    }

    if (dims.brook) {
      const target = dims.brook.preGain;
      const brSrc = makeLoopedNoise(brownBuffers[0], 1.0, 1.1);
      const brBP = ctx.createBiquadFilter(); brBP.type = 'bandpass'; brBP.frequency.value = 520; brBP.Q.value = 0.8;
      const brLP = ctx.createBiquadFilter(); brLP.type = 'lowpass'; brLP.frequency.value = 2400;
      const brG = ctx.createGain(); brG.gain.value = 0.38;

      const pkSrc = makeLoopedNoise(pinkBuffers[2], 0.96, 3.8);
      const pkBP = ctx.createBiquadFilter(); pkBP.type = 'bandpass'; pkBP.frequency.value = 980; pkBP.Q.value = 1.1;
      const pkG = ctx.createGain(); pkG.gain.value = 0.22;

      const lfo = trackSource(ctx.createOscillator()); lfo.frequency.value = 0.19;
      const lfoG = ctx.createGain(); lfoG.gain.value = 160;
      lfo.connect(lfoG); lfoG.connect(brBP.frequency); lfo.start(t0);

      brSrc.connect(brBP); brBP.connect(brLP); brLP.connect(brG); brG.connect(target);
      pkSrc.connect(pkBP); pkBP.connect(pkG); pkG.connect(target);
    }

    if (dims.ocean) {
      const target = dims.ocean.preGain;
      const oBrown = makeLoopedNoise(brownBuffers[1], 0.94, 0.8);
      const oPink = makeLoopedNoise(pinkBuffers[0], 0.92, 5.1);
      const mix = ctx.createGain(); mix.gain.value = 0.52;
      const oLP = ctx.createBiquadFilter(); oLP.type = 'lowpass'; oLP.frequency.value = 680; oLP.Q.value = 0.55;
      const surfGain = ctx.createGain(); surfGain.gain.value = 0.42;

      const lfoMain = trackSource(ctx.createOscillator()); lfoMain.frequency.value = 0.083;
      const lfoSub = trackSource(ctx.createOscillator()); lfoSub.frequency.value = 0.166;
      const gCutoff1 = ctx.createGain(); gCutoff1.gain.value = 540;
      const gCutoff2 = ctx.createGain(); gCutoff2.gain.value = 180;
      lfoMain.connect(gCutoff1); gCutoff1.connect(oLP.frequency);
      lfoSub.connect(gCutoff2); gCutoff2.connect(oLP.frequency);
      const gAmp1 = ctx.createGain(); gAmp1.gain.value = 0.22;
      const gAmp2 = ctx.createGain(); gAmp2.gain.value = 0.08;
      lfoMain.connect(gAmp1); gAmp1.connect(surfGain.gain);
      lfoSub.connect(gAmp2); gAmp2.connect(surfGain.gain);
      lfoMain.start(t0); lfoSub.start(t0);

      const bG = ctx.createGain(); bG.gain.value = 0.68;
      const pG = ctx.createGain(); pG.gain.value = 0.34;
      oBrown.connect(bG); bG.connect(mix);
      oPink.connect(pG); pG.connect(mix);
      mix.connect(oLP); oLP.connect(surfGain); surfGain.connect(target);
    }

    if (dims.wind) {
      const target = dims.wind.preGain;
      const wSrc = makeLoopedNoise(pinkBuffers[1], 0.95, 1.9);
      const bp1 = ctx.createBiquadFilter(); bp1.type = 'bandpass'; bp1.frequency.value = 310; bp1.Q.value = 2.2;
      const g1 = ctx.createGain(); g1.gain.value = 0.42;
      const bp2 = ctx.createBiquadFilter(); bp2.type = 'bandpass'; bp2.frequency.value = 740; bp2.Q.value = 2.2;
      const g2 = ctx.createGain(); g2.gain.value = 0.22;

      const lfo1 = trackSource(ctx.createOscillator()); lfo1.frequency.value = 0.055;
      const l1f = ctx.createGain(); l1f.gain.value = 115;
      const l1g = ctx.createGain(); l1g.gain.value = 0.16;
      lfo1.connect(l1f); l1f.connect(bp1.frequency);
      lfo1.connect(l1g); l1g.connect(g1.gain);
      lfo1.start(t0);

      const lfo2 = trackSource(ctx.createOscillator()); lfo2.frequency.value = 0.089;
      const l2f = ctx.createGain(); l2f.gain.value = 260;
      const l2g = ctx.createGain(); l2g.gain.value = 0.11;
      lfo2.connect(l2f); l2f.connect(bp2.frequency);
      lfo2.connect(l2g); l2g.connect(g2.gain);
      lfo2.start(t0);

      wSrc.connect(bp1); bp1.connect(g1); g1.connect(target);
      wSrc.connect(bp2); bp2.connect(g2); g2.connect(target);
    }

    if (dims.leaves) {
      const target = dims.leaves.preGain;
      const lSrc = makeLoopedNoise(pinkBuffers[2], 1.12, 0.7);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2800; bp.Q.value = 0.75;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 6500;
      const gustGain = ctx.createGain(); gustGain.gain.value = 0.22;

      const s1 = trackSource(ctx.createOscillator()); s1.frequency.value = 0.13;
      const s2 = trackSource(ctx.createOscillator()); s2.frequency.value = 0.23;
      const s3 = trackSource(ctx.createOscillator()); s3.frequency.value = 0.37;
      const gs1 = ctx.createGain(); gs1.gain.value = 0.09;
      const gs2 = ctx.createGain(); gs2.gain.value = 0.06;
      const gs3 = ctx.createGain(); gs3.gain.value = 0.04;
      s1.connect(gs1); gs1.connect(gustGain.gain);
      s2.connect(gs2); gs2.connect(gustGain.gain);
      s3.connect(gs3); gs3.connect(gustGain.gain);
      s1.start(t0); s2.start(t0); s3.start(t0);

      lSrc.connect(bp); bp.connect(lp); lp.connect(gustGain); gustGain.connect(target);
    }

    const earthOscs = [];
    if (dims.earth) {
      const target = dims.earth.preGain;
      const r = (opts.tuningHz || state.tuningHz) / 440;
      const eLP = ctx.createBiquadFilter(); eLP.type = 'lowpass'; eLP.frequency.value = 220; eLP.Q.value = 0.7;
      const eGain = ctx.createGain(); eGain.gain.value = 0.22;
      for (const [bf, amp] of [[54, 0.55], [108, 0.28], [162, 0.12]]) {
        const osc = trackSource(ctx.createOscillator());
        osc.type = 'sine';
        osc.frequency.value = clampFreq(ctx, bf * r);
        const g = ctx.createGain(); g.gain.value = amp;
        osc.connect(g); g.connect(eLP); osc.start(t0);
        earthOscs.push({ osc, base: bf });
      }
      const breath = trackSource(ctx.createOscillator()); breath.frequency.value = 1 / 16.0;
      const breathG = ctx.createGain(); breathG.gain.value = 0.07;
      breath.connect(breathG); breathG.connect(eGain.gain); breath.start(t0);
      eLP.connect(eGain); eGain.connect(target);
    }

    const haloChords = [
      [349.23, 440.00, 523.25, 659.25],
      [261.63, 392.00, 493.88, 587.33],
      [293.66, 392.00, 493.88, 659.25],
      [220.00, 329.63, 392.00, 587.33],
    ];
    const haloVoices = [];
    let haloChordIndex = 0;
    if (dims.halo) {
      const target = dims.halo.preGain;
      const r = (opts.tuningHz || state.tuningHz) / 440;
      const hLP = ctx.createBiquadFilter(); hLP.type = 'lowpass'; hLP.frequency.value = 2600; hLP.Q.value = 0.5;
      const hGain = ctx.createGain(); hGain.gain.value = 0.16;
      const trem = trackSource(ctx.createOscillator()); trem.frequency.value = 0.095;
      const tremG = ctx.createGain(); tremG.gain.value = 0.04;
      trem.connect(tremG); tremG.connect(hGain.gain); trem.start(t0);

      haloChords[0].forEach((freq, idx) => {
        const osc = trackSource(ctx.createOscillator());
        osc.type = 'sine';
        osc.frequency.value = clampFreq(ctx, freq * r);
        const osc2 = trackSource(ctx.createOscillator());
        osc2.type = 'sine';
        osc2.frequency.value = clampFreq(ctx, freq * r * (1 + (idx % 2 === 0 ? 0.0018 : -0.0018)));
        const g = ctx.createGain(); g.gain.value = 0.22;
        osc.connect(g); osc2.connect(g); g.connect(hLP);
        osc.start(t0); osc2.start(t0);
        haloVoices.push({ osc, osc2 });
      });
      hLP.connect(hGain); hGain.connect(target);
    }

    let binL = null, binR = null;
    if (dims.binaural) {
      const r = (opts.tuningHz || state.tuningHz) / 440;
      const carrier = 136.1 * r;
      const beat = clamp(opts.binauralHz ?? state.binauralHz, 0, 12);
      const merger = ctx.createChannelMerger(2);
      const lpL = ctx.createBiquadFilter(); lpL.type = 'lowpass'; lpL.frequency.value = 340;
      const lpR = ctx.createBiquadFilter(); lpR.type = 'lowpass'; lpR.frequency.value = 340;
      binL = trackSource(ctx.createOscillator()); binL.type = 'sine'; binL.frequency.value = clampFreq(ctx, carrier);
      binR = trackSource(ctx.createOscillator()); binR.type = 'sine'; binR.frequency.value = clampFreq(ctx, carrier + beat);
      binL.connect(lpL); lpL.connect(merger, 0, 0);
      binR.connect(lpR); lpR.connect(merger, 0, 1);
      merger.connect(dims.binaural.outGain);
      binL.start(t0); binR.start(t0);
    }

    // ---- Stochastic Event Generators ----

    const pulseEvent = (dimId, strength = 1.0) => {
      if (!isOffline) {
        state.pulses[dimId] = Math.min(1.0, Math.max(state.pulses[dimId] || 0, strength));
        spawnRipple(dimId, strength);
      }
    };

    const autoClean = (nodes) => {
      if (isOffline) return;
      const last = nodes[0];
      if (last && typeof last.onended !== 'undefined') {
        last.onended = () => {
          nodes.forEach((n) => {
            try { n.disconnect(); } catch (_) {}
          });
        };
      }
    };

    const triggerBrookBubble = (when) => {
      if (!dims.brook) return;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      const f0 = clampFreq(ctx, 650 + rng() * 1450);
      const dur = 0.022 + rng() * 0.028;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f0, when);
      osc.frequency.linearRampToValueAtTime(clampFreq(ctx, f0 * 1.22), when + dur);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(0.065 + rng() * 0.04, when + dur * 0.35);
      g.gain.linearRampToValueAtTime(0.0001, when + dur);
      osc.connect(g); g.connect(dims.brook.preGain);
      osc.start(when); osc.stop(when + dur + 0.01);
      autoClean([osc, g]);
      pulseEvent('brook', 0.52);
    };

    const triggerDewdrop = (when) => {
      if (!dims.dewdrops) return;
      const osc = ctx.createOscillator();
      const lp = ctx.createBiquadFilter();
      const g = ctx.createGain();
      const f0 = clampFreq(ctx, 780 + rng() * 1620);
      const dur = 0.028 + rng() * 0.020;
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f0, when);
      osc.frequency.linearRampToValueAtTime(clampFreq(ctx, f0 * 1.48), when + dur);
      lp.type = 'lowpass'; lp.frequency.value = clampFreq(ctx, f0 * 2.2);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(0.26 + rng() * 0.14, when + dur * 0.25);
      g.gain.linearRampToValueAtTime(0.0001, when + dur);
      osc.connect(lp); lp.connect(g); g.connect(dims.dewdrops.preGain);
      osc.start(when); osc.stop(when + dur + 0.02);
      autoClean([osc, lp, g]);
      pulseEvent('dewdrops', 0.92);
    };

    const triggerThunder = (when) => {
      if (!dims.thunder) return;
      const src = ctx.createBufferSource();
      src.buffer = brownBuffers[Math.floor(rng() * brownBuffers.length)];
      src.loop = true;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.setValueAtTime(42, when); lp.Q.value = 1.2;
      const g = ctx.createGain();
      const atk = 2.0 + rng() * 1.2;
      const dec = 6.0 + rng() * 3.0;
      const total = atk + dec;
      lp.frequency.linearRampToValueAtTime(95 + rng() * 23, when + atk * 0.75);
      lp.frequency.linearRampToValueAtTime(48, when + total * 0.85);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.linearRampToValueAtTime(0.85, when + atk);
      g.gain.linearRampToValueAtTime(0.32, when + atk + dec * 0.35);
      g.gain.linearRampToValueAtTime(0.50, when + atk + dec * 0.52);
      g.gain.linearRampToValueAtTime(0.0001, when + total);
      src.connect(lp); lp.connect(g); g.connect(dims.thunder.preGain);
      src.start(when, rng() * src.buffer.duration);
      src.stop(when + total + 0.05);
      autoClean([src, lp, g]);
      pulseEvent('thunder', 1.0);
    };

    const triggerBirdPhrase = (when) => {
      if (!dims.birds) return;
      const syllables = 2 + Math.floor(rng() * 3);
      let cursor = when;
      const baseFreq = 2250 + rng() * 1750;
      for (let i = 0; i < syllables; i++) {
        const dur = 0.11 + rng() * 0.14;
        const osc = ctx.createOscillator();
        const vib = ctx.createOscillator();
        const vibG = ctx.createGain();
        const g = ctx.createGain();
        const fStart = clampFreq(ctx, baseFreq * (0.9 + rng() * 0.25));
        const fPeak = clampFreq(ctx, fStart * (1.08 + rng() * 0.28));
        const fEnd = clampFreq(ctx, fStart * (0.88 + rng() * 0.2));
        osc.type = 'sine';
        osc.frequency.setValueAtTime(fStart, cursor);
        osc.frequency.linearRampToValueAtTime(fPeak, cursor + dur * 0.45);
        osc.frequency.linearRampToValueAtTime(fEnd, cursor + dur);
        vib.type = 'sine'; vib.frequency.value = 28 + rng() * 14;
        vibG.gain.value = 38 + rng() * 28;
        vib.connect(vibG); vibG.connect(osc.frequency);
        g.gain.setValueAtTime(0.0001, cursor);
        g.gain.linearRampToValueAtTime(0.11 + rng() * 0.05, cursor + dur * 0.30);
        g.gain.linearRampToValueAtTime(0.0001, cursor + dur);
        osc.connect(g); g.connect(dims.birds.preGain);
        osc.start(cursor); vib.start(cursor);
        osc.stop(cursor + dur + 0.02); vib.stop(cursor + dur + 0.02);
        autoClean([osc, vib, vibG, g]);
        cursor += dur + 0.07 + rng() * 0.08;
      }
      pulseEvent('birds', 0.9);
    };

    const triggerCricketBurst = (when) => {
      if (!dims.crickets) return;
      const pulses = 3 + Math.floor(rng() * 2);
      let cursor = when;
      const fBase = clampFreq(ctx, 4080 + rng() * 160);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 4200; bp.Q.value = 5.0;
      bp.connect(dims.crickets.preGain);
      for (let i = 0; i < pulses; i++) {
        const dur = 0.038;
        const o1 = ctx.createOscillator();
        const o2 = ctx.createOscillator();
        const g1 = ctx.createGain();
        const g2 = ctx.createGain();
        const env = ctx.createGain();
        o1.type = 'sine'; o1.frequency.value = fBase;
        o2.type = 'sine'; o2.frequency.value = clampFreq(ctx, fBase * 2);
        g1.gain.value = 0.85; g2.gain.value = 0.12;
        env.gain.setValueAtTime(0.0001, cursor);
        env.gain.linearRampToValueAtTime(0.075, cursor + dur * 0.38);
        env.gain.linearRampToValueAtTime(0.0001, cursor + dur);
        o1.connect(g1); g1.connect(env);
        o2.connect(g2); g2.connect(env);
        env.connect(bp);
        o1.start(cursor); o2.start(cursor);
        o1.stop(cursor + dur + 0.01); o2.stop(cursor + dur + 0.01);
        autoClean(i === pulses - 1 ? [o1, o2, g1, g2, env, bp] : [o1, o2, g1, g2, env]);
        cursor += 0.068;
      }
      pulseEvent('crickets', 0.65);
    };

    const triggerDoveCoo = (when) => {
      if (!dims.dove) return;
      const fRoot = 390 + rng() * 115;
      [0, 0.72].forEach((offset, idx) => {
        const tStart = when + offset;
        const dur = idx === 0 ? 0.56 : 0.95;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        const f = clampFreq(ctx, idx === 0 ? fRoot * 1.08 : fRoot * 0.94);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(f * 1.02, tStart);
        osc.frequency.linearRampToValueAtTime(f * 0.96, tStart + dur);
        g.gain.setValueAtTime(0.0001, tStart);
        g.gain.linearRampToValueAtTime(idx === 0 ? 0.15 : 0.19, tStart + dur * 0.32);
        g.gain.linearRampToValueAtTime(0.0001, tStart + dur);

        const nSrc = ctx.createBufferSource(); nSrc.buffer = pinkBuffers[0];
        const nBP = ctx.createBiquadFilter(); nBP.type = 'bandpass'; nBP.frequency.value = f; nBP.Q.value = 3.5;
        const nG = ctx.createGain();
        nG.gain.setValueAtTime(0.0001, tStart);
        nG.gain.linearRampToValueAtTime(0.045, tStart + dur * 0.3);
        nG.gain.linearRampToValueAtTime(0.0001, tStart + dur);

        osc.connect(g); g.connect(dims.dove.preGain);
        nSrc.connect(nBP); nBP.connect(nG); nG.connect(dims.dove.preGain);
        osc.start(tStart); osc.stop(tStart + dur + 0.04);
        nSrc.start(tStart, rng() * nSrc.buffer.duration); nSrc.stop(tStart + dur + 0.04);
        autoClean([osc, g, nSrc, nBP, nG]);
      });
      pulseEvent('dove', 0.9);
    };

    const triggerWings = (when) => {
      if (!dims.wings) return;
      const dur = 1.6 + rng() * 0.9;
      const src = ctx.createBufferSource(); src.buffer = pinkBuffers[1]; src.loop = true;
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 260; bp.Q.value = 1.6;
      const amGain = ctx.createGain(); amGain.gain.value = 0.5;
      const amOsc = ctx.createOscillator(); amOsc.frequency.value = 13 + rng() * 4;
      const amDepth = ctx.createGain(); amDepth.gain.value = 0.45;
      amOsc.connect(amDepth); amDepth.connect(amGain.gain);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, when);
      env.gain.linearRampToValueAtTime(0.42, when + dur * 0.42);
      env.gain.linearRampToValueAtTime(0.0001, when + dur);
      src.connect(bp); bp.connect(amGain); amGain.connect(env); env.connect(dims.wings.preGain);
      src.start(when, rng() * src.buffer.duration); amOsc.start(when);
      src.stop(when + dur + 0.05); amOsc.stop(when + dur + 0.05);
      autoClean([src, bp, amGain, amOsc, amDepth, env]);
      pulseEvent('wings', 0.85);
    };

    const bowlNotes = [130.81, 196.00, 220.00, 293.66, 329.63];
    const triggerBowl = (when) => {
      if (!dims.bowls) return;
      const r = (opts.tuningHz || state.tuningHz) / 440;
      const f0 = bowlNotes[Math.floor(rng() * bowlNotes.length)] * r;
      const dur = 9.0 + rng() * 4.0;
      [[1.000, 0.24, 0.00], [1.000, 0.20, 0.65], [2.756, 0.09, -0.45], [5.404, 0.03, 0.80]].forEach(([ratio, amp, beatHz]) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = clampFreq(ctx, f0 * ratio + beatHz);
        g.gain.setValueAtTime(0.0001, when);
        g.gain.linearRampToValueAtTime(amp, when + 0.18);
        const pDur = ratio > 3 ? dur * 0.45 : ratio > 1.5 ? dur * 0.68 : dur;
        g.gain.linearRampToValueAtTime(0.0001, when + pDur);
        osc.connect(g); g.connect(dims.bowls.preGain);
        osc.start(when); osc.stop(when + pDur + 0.05);
        autoClean([osc, g]);
      });
      pulseEvent('bowls', 1.0);
    };

    const chimeNotes = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
    const triggerChimeCluster = (when) => {
      if (!dims.chimes) return;
      const r = (opts.tuningHz || state.tuningHz) / 440;
      const count = 1 + Math.floor(rng() * 3);
      let cursor = when;
      for (let i = 0; i < count; i++) {
        const f0 = chimeNotes[Math.floor(rng() * chimeNotes.length)] * r;
        const dur = 1.4;
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = clampFreq(ctx, f0 * 1.4); bp.Q.value = 1.4;
        bp.connect(dims.chimes.preGain);
        const o1 = ctx.createOscillator(); o1.type = 'sine'; o1.frequency.value = clampFreq(ctx, f0);
        const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = clampFreq(ctx, f0 * 2.95);
        const g1 = ctx.createGain();
        const g2 = ctx.createGain();
        g1.gain.setValueAtTime(0.0001, cursor);
        g1.gain.linearRampToValueAtTime(0.22, cursor + 0.008);
        g1.gain.linearRampToValueAtTime(0.0001, cursor + dur);
        g2.gain.setValueAtTime(0.0001, cursor);
        g2.gain.linearRampToValueAtTime(0.08, cursor + 0.006);
        g2.gain.linearRampToValueAtTime(0.0001, cursor + dur * 0.42);
        o1.connect(g1); g1.connect(bp);
        o2.connect(g2); g2.connect(bp);
        o1.start(cursor); o2.start(cursor);
        o1.stop(cursor + dur + 0.03); o2.stop(cursor + dur + 0.03);
        autoClean([o1, o2, g1, g2, bp]);
        cursor += 0.24 + rng() * 0.42;
      }
      pulseEvent('chimes', 0.85);
    };

    const stepHaloChord = (when, glideSec = 4.5) => {
      if (!haloVoices.length) return;
      haloChordIndex = (haloChordIndex + 1) % haloChords.length;
      const r = (opts.tuningHz || state.tuningHz) / 440;
      const chord = haloChords[haloChordIndex];
      haloVoices.forEach((v, idx) => {
        const f = clampFreq(ctx, chord[idx] * r);
        v.osc.frequency.setTargetAtTime(f, when, glideSec / 3);
        v.osc2.frequency.setTargetAtTime(clampFreq(ctx, f * (1 + (idx % 2 === 0 ? 0.0018 : -0.0018))), when, glideSec / 3);
      });
    };

    const updateTuning = (hz) => {
      const r = hz / 440;
      const now = ctx.currentTime;
      earthOscs.forEach(({ osc, base }) => {
        osc.frequency.setTargetAtTime(clampFreq(ctx, base * r), now, 0.25);
      });
      const chord = haloChords[haloChordIndex];
      haloVoices.forEach((v, idx) => {
        const f = clampFreq(ctx, chord[idx] * r);
        v.osc.frequency.setTargetAtTime(f, now, 0.25);
        v.osc2.frequency.setTargetAtTime(clampFreq(ctx, f * (1 + (idx % 2 === 0 ? 0.0018 : -0.0018))), now, 0.25);
      });
      const carrier = 136.1 * r;
      if (binL && binR) {
        binL.frequency.setTargetAtTime(clampFreq(ctx, carrier), now, 0.15);
        binR.frequency.setTargetAtTime(clampFreq(ctx, carrier + state.binauralHz), now, 0.15);
      }
    };

    const updateBinaural = (beatHz) => {
      const carrier = 136.1 * tuningRatio();
      const now = ctx.currentTime;
      if (binL && binR) {
        binL.frequency.setTargetAtTime(clampFreq(ctx, carrier), now, 0.08);
        binR.frequency.setTargetAtTime(clampFreq(ctx, carrier + clamp(beatHz, 0, 12)), now, 0.08);
      }
    };

    const applyEQProfile = (profileId) => {
      const p = EQ_PROFILES[profileId] || EQ_PROFILES['xm6-open'];
      const now = ctx.currentTime;
      eqFilters.forEach((f, idx) => {
        const b = p.bands[idx];
        f.type = b.type;
        f.frequency.setTargetAtTime(clampFreq(ctx, b.freq), now, 0.06);
        f.Q.setTargetAtTime(b.q, now, 0.06);
        f.gain.setTargetAtTime(b.gain, now, 0.08);
      });
    };

    const stopAll = () => {
      allContinuousNodes.forEach((n) => {
        try { if (typeof n.stop === 'function') n.stop(); } catch (_) {}
        try { n.disconnect(); } catch (_) {}
      });
    };

    return {
      ctx, dims, dryBus, wetBus, convolver, eqFilters, limiter, masterGain, analyser,
      triggers: {
        brook: triggerBrookBubble,
        dewdrops: triggerDewdrop,
        thunder: triggerThunder,
        birds: triggerBirdPhrase,
        crickets: triggerCricketBurst,
        dove: triggerDoveCoo,
        wings: triggerWings,
        bowls: triggerBowl,
        chimes: triggerChimeCluster,
      },
      stepHaloChord, updateTuning, updateBinaural, applyEQProfile, stopAll,
    };
  }

  // =====================================================================
  // 6. LIVE AUDIO CONTROLLER & LOOKAHEAD SCHEDULER
  // =====================================================================

  let audioCtx = null;
  let engine = null;
  let schedulerTimer = null;
  let sleepTimerId = null;
  let nextEventTimes = {};

  const EVENT_RANGES = {
    brook:    [0.24, 0.85],
    dewdrops: [0.85, 2.35],
    thunder:  [14.0, 26.0],
    birds:    [3.50, 8.50],
    crickets: [2.20, 4.80],
    dove:     [14.0, 28.0],
    wings:    [9.00, 18.0],
    bowls:    [6.00, 13.0],
    chimes:   [4.00, 10.0],
  };

  function randRange([lo, hi], rng = Math.random) {
    return lo + rng() * (hi - lo);
  }

  function ensureLiveEngine() {
    if (!audioCtx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      audioCtx = new AudioCtor();
    }
    if (!engine) {
      engine = buildSanctuaryEngine(audioCtx, { offline: false });
      setListenerAngles(audioCtx.listener, state.headYaw, state.headPitch);
      const now = audioCtx.currentTime;
      Object.keys(EVENT_RANGES).forEach((k) => {
        const [lo] = EVENT_RANGES[k];
        nextEventTimes[k] = now + Math.min(lo, 1.8) + Math.random() * 2.2;
      });
      nextEventTimes.halo = now + 14.0;
    }
    return engine;
  }

  function syncLiveGains(tau = 0.08) {
    if (!engine || !audioCtx) return;
    const now = audioCtx.currentTime;
    DIMENSIONS.forEach((d) => {
      const node = engine.dims[d.id];
      if (!node) return;
      const g = effectiveDimGain(d.id);
      node.outGain.gain.setTargetAtTime(d.directStereo ? g * 0.24 : g, now, tau);
    });
    engine.wetBus.gain.setTargetAtTime(state.reverbAmt * 0.68, now, tau);
    if (state.playing && !state.sleepFading) {
      engine.masterGain.gain.setTargetAtTime(state.masterVol, now, tau);
    }
  }

  function startScheduler() {
    stopScheduler();
    schedulerTimer = setInterval(() => {
      if (!engine || !audioCtx || !state.playing) return;
      const now = audioCtx.currentTime;
      const lookahead = now + 0.14;
      Object.keys(EVENT_RANGES).forEach((k) => {
        if (nextEventTimes[k] <= lookahead) {
          const when = Math.max(now + 0.01, nextEventTimes[k]);
          if (effectiveDimGain(k) > 0.01) engine.triggers[k](when);
          nextEventTimes[k] = when + randRange(EVENT_RANGES[k]);
        }
      });
      if (nextEventTimes.halo <= lookahead) {
        engine.stepHaloChord(Math.max(now + 0.02, nextEventTimes.halo), 4.5);
        nextEventTimes.halo = now + 14.0;
      }
    }, 90);
  }

  function stopScheduler() {
    if (schedulerTimer !== null) {
      clearInterval(schedulerTimer);
      schedulerTimer = null;
    }
  }

  async function togglePlayback() {
    if (!state.playing) {
      try {
        ensureLiveEngine();
        if (audioCtx.state === 'suspended') await audioCtx.resume();
        state.playing = true;
        state.sleepFading = false;
        const now = audioCtx.currentTime;
        engine.masterGain.gain.cancelScheduledValues(now);
        engine.masterGain.gain.setValueAtTime(Math.max(0.0001, engine.masterGain.gain.value), now);
        engine.masterGain.gain.linearRampToValueAtTime(state.masterVol, now + 2.2);
        syncLiveGains(0.12);
        setListenerAngles(audioCtx.listener, state.headYaw, state.headPitch, now);
        Object.keys(EVENT_RANGES).forEach((k) => {
          if (!nextEventTimes[k] || nextEventTimes[k] < now) {
            nextEventTimes[k] = now + 0.4 + Math.random() * 2.0;
          }
        });
        nextEventTimes.halo = now + 14.0;
        startScheduler();
        updateTransportUI();
      } catch (err) {
        console.error('Audio start failed:', err);
        document.getElementById('stageCue').textContent = 'Audio unavailable in this browser';
      }
    } else {
      state.playing = false;
      state.sleepFading = false;
      stopScheduler();
      if (engine && audioCtx) {
        const now = audioCtx.currentTime;
        engine.masterGain.gain.cancelScheduledValues(now);
        engine.masterGain.gain.setValueAtTime(engine.masterGain.gain.value, now);
        engine.masterGain.gain.linearRampToValueAtTime(0.0001, now + 0.8);
      }
      updateTransportUI();
    }
  }

  function setSleepTimer(minutes) {
    state.sleepMinutes = minutes;
    state.sleepRemainingSec = minutes * 60;
    state.sleepFading = false;
    if (sleepTimerId !== null) {
      clearInterval(sleepTimerId);
      sleepTimerId = null;
    }
    if (minutes > 0) {
      sleepTimerId = setInterval(() => {
        if (!state.playing) return;
        state.sleepRemainingSec = Math.max(0, state.sleepRemainingSec - 1);
        if (state.sleepRemainingSec <= 10 && !state.sleepFading && engine && audioCtx) {
          state.sleepFading = true;
          const now = audioCtx.currentTime;
          engine.masterGain.gain.cancelScheduledValues(now);
          engine.masterGain.gain.setValueAtTime(engine.masterGain.gain.value, now);
          engine.masterGain.gain.linearRampToValueAtTime(0.0001, now + Math.max(0.5, state.sleepRemainingSec));
        }
        if (state.sleepRemainingSec <= 0) {
          clearInterval(sleepTimerId);
          sleepTimerId = null;
          state.sleepMinutes = 0;
          state.playing = false;
          state.sleepFading = false;
          stopScheduler();
          updateTransportUI();
        }
        updateTimerUI();
      }, 1000);
    }
    updateTimerUI();
  }

  // =====================================================================
  // 7. 20s LOSSLESS 48 kHz STEREO HRTF WAV EXPORT
  // =====================================================================

  function encodeWav16(audioBuffer) {
    const numChannels = audioBuffer.numberOfChannels;
    const sampleRate = audioBuffer.sampleRate;
    const numFrames = audioBuffer.length;
    const blockAlign = numChannels * 2;
    const dataSize = numFrames * blockAlign;
    const buf = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buf);
    const writeStr = (o, s) => { for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i)); };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + dataSize, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, dataSize, true);

    const channels = [];
    for (let c = 0; c < numChannels; c++) channels.push(audioBuffer.getChannelData(c));
    let offset = 44;
    for (let i = 0; i < numFrames; i++) {
      for (let c = 0; c < numChannels; c++) {
        const s = clamp(channels[c][i], -1, 1);
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        offset += 2;
      }
    }
    return new Blob([buf], { type: 'audio/wav' });
  }

  async function exportLosslessWav() {
    if (state.exporting) return;
    state.exporting = true;
    const btn = document.getElementById('exportBtn');
    const label = document.getElementById('exportBtnLabel');
    const statusBox = document.getElementById('exportStatus');
    btn.disabled = true;
    label.textContent = 'Capturing 48 kHz…';
    statusBox.classList.remove('hidden');
    statusBox.textContent = 'Weaving a 20-second lossless stereo HRTF recording with your WH-1000XM6 voicing…';

    try {
      const sr = 48000;
      const duration = 20.0;
      const OfflineCtor = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      const offCtx = new OfflineCtor(2, sr * duration, sr);
      const rng = mulberry32(20261228);

      const levelSnapshot = {};
      DIMENSIONS.forEach((d) => { levelSnapshot[d.id] = effectiveDimGain(d.id); });

      const offEngine = buildSanctuaryEngine(offCtx, {
        offline: true,
        rng,
        levels: levelSnapshot,
        spread: state.spatialSpread,
        eqProfileId: state.eqProfileId,
        tuningHz: state.tuningHz,
        binauralHz: state.binauralHz,
      });

      setListenerAngles(offCtx.listener, state.headYaw, state.headPitch);

      offEngine.masterGain.gain.setValueAtTime(0.0001, 0);
      offEngine.masterGain.gain.linearRampToValueAtTime(state.masterVol, 1.5);
      offEngine.masterGain.gain.setValueAtTime(state.masterVol, duration - 2.2);
      offEngine.masterGain.gain.linearRampToValueAtTime(0.0001, duration);

      const step = 0.25;
      DIMENSIONS.forEach((d) => {
        if (d.directStereo) return;
        const node = offEngine.dims[d.id];
        if (!node) return;
        const p0 = computeOrbitPoint(d, state.orbitTime, state.spatialSpread);
        setPannerPositionAtTime(node.panner, p0.x, p0.y, p0.z, 0);
        node.airLpf.frequency.setValueAtTime(airAbsorptionFreq(offCtx, p0.dist), 0);
        for (let sec = step; sec <= duration; sec += step) {
          const p = computeOrbitPoint(d, state.orbitTime + sec * state.orbitSpeed, state.spatialSpread);
          setPannerLinearAtTime(node.panner, p.x, p.y, p.z, sec);
          node.airLpf.frequency.linearRampToValueAtTime(airAbsorptionFreq(offCtx, p.dist), sec);
        }
      });

      Object.keys(EVENT_RANGES).forEach((k) => {
        if (levelSnapshot[k] <= 0.01) return;
        let t = 0.4 + rng() * Math.min(EVENT_RANGES[k][0], 2.5);
        while (t < duration - 2.0) {
          offEngine.triggers[k](t);
          t += randRange(EVENT_RANGES[k], rng);
        }
      });
      offEngine.stepHaloChord(10.0, 4.5);

      const rendered = await offCtx.startRendering();
      const blob = encodeWav16(rendered);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `sanctuary-xm6-${state.activePresetId}.wav`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 4000);

      const mb = (blob.size / (1024 * 1024)).toFixed(1);
      statusBox.textContent = `Saved ${a.download} (${mb} MB · 48 kHz lossless stereo).`;
    } catch (err) {
      console.error('WAV export failed:', err);
      statusBox.textContent = `Could not export audio: ${err.message || 'Unsupported browser'}`;
    } finally {
      state.exporting = false;
      btn.disabled = false;
      label.textContent = 'Save 20s Lossless WAV';
    }
  }

  // =====================================================================
  // 8. PAINTERLY ATMOSPHERIC CANVAS & BIOME SCENE ENGINE
  // =====================================================================

  const canvas = document.getElementById('sanctuaryCanvas');
  const ctx2d = canvas.getContext('2d');
  let viewW = window.innerWidth;
  let viewH = window.innerHeight;
  let projectedOrbs = [];
  const fftData = new Uint8Array(128);

  // Ambient seeded particles (rain threads, golden pollen/fireflies, stars)
  const sceneRng = mulberry32(4219);
  const motes = Array.from({ length: 48 }, () => ({
    x: sceneRng(), y: sceneRng(),
    vx: (sceneRng() - 0.5) * 0.012,
    vy: -0.004 - sceneRng() * 0.010,
    size: 1.6 + sceneRng() * 4.4,
    phase: sceneRng() * Math.PI * 2,
    speed: 0.4 + sceneRng() * 0.9,
    alpha: 0.14 + sceneRng() * 0.34,
  }));

  const rainDrops = Array.from({ length: 78 }, () => ({
    x: sceneRng(), y: sceneRng(),
    len: 28 + sceneRng() * 68,
    speed: 0.42 + sceneRng() * 0.58,
    depth: 0.35 + sceneRng() * 0.65,
  }));

  const stars = Array.from({ length: 54 }, () => ({
    x: sceneRng(), y: sceneRng() * 0.62,
    r: 0.7 + sceneRng() * 1.4,
    phase: sceneRng() * Math.PI * 2,
  }));

  function resizeMainCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    viewW = window.innerWidth;
    viewH = window.innerHeight;
    if (canvas.width !== Math.round(viewW * dpr) || canvas.height !== Math.round(viewH * dpr)) {
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
    }
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function rotateForCamera(wx, wy, wz) {
    const cy = Math.cos(-state.headYaw);
    const sy = Math.sin(-state.headYaw);
    const rx = wx * cy - wz * sy;
    const rz1 = wx * sy + wz * cy;
    const cp = Math.cos(-state.headPitch);
    const sp = Math.sin(-state.headPitch);
    const ry = wy * cp - rz1 * sp;
    const rz = wy * sp + rz1 * cp;
    return { x: rx, y: ry, z: rz };
  }

  function project3D(wx, wy, wz, cx, cy, scale) {
    const r = rotateForCamera(wx, wy, wz);
    const camZ = 10.5;
    const persp = camZ / Math.max(2.6, camZ + r.z * 0.42);
    return {
      x: cx + r.x * scale * persp,
      y: cy - r.y * scale * persp + r.z * scale * 0.14 * persp,
      depth: r.z,
      persp,
    };
  }

  function realmRgb(realmId) {
    const r = REALMS[realmId] || REALMS.harm;
    return state.daylight ? r.lightRgb : r.rgb;
  }

  function drawBiomeAtmosphere(c, w, h, t, dt, audioEnergy) {
    const p = PRESETS.find((x) => x.id === state.activePresetId) || PRESETS[0];
    const vis = p.visual;
    const tRate = clamp(dt * 1.9, 0.01, 0.12);
    lerpRgb(currentPal.top,  state.daylight ? vis.dayTop  : vis.top,  tRate);
    lerpRgb(currentPal.mid,  state.daylight ? vis.dayMid  : vis.mid,  tRate);
    lerpRgb(currentPal.bot,  state.daylight ? vis.dayBot  : vis.bot,  tRate);
    lerpRgb(currentPal.glow, state.daylight ? vis.dayGlow : vis.glow, tRate);
    lerpRgb(currentPal.mist, state.daylight ? vis.dayMist : vis.mist, tRate);

    // Rich diagonal velvet sky backdrop
    const bg = c.createLinearGradient(0, 0, w * 0.25, h);
    bg.addColorStop(0, rgbCss(currentPal.top));
    bg.addColorStop(0.52, rgbCss(currentPal.mid));
    bg.addColorStop(1, rgbCss(currentPal.bot));
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // Subtle parallax shift responding to head orientation
    const pxShift = Math.sin(state.headYaw) * 65;
    const pyShift = Math.sin(state.headPitch) * 38;

    // Distant warm atmospheric horizon bloom
    const cx = w * 0.5 - pxShift * 0.35;
    const cy = h * 0.46 - pyShift * 0.3;
    const bloomR = Math.max(w, h) * (0.58 + audioEnergy * 0.10);
    const bloom = c.createRadialGradient(cx, cy, bloomR * 0.02, cx, cy, bloomR);
    bloom.addColorStop(0, rgbCss(currentPal.glow, (state.daylight ? 0.22 : 0.20) + audioEnergy * 0.10));
    bloom.addColorStop(0.45, rgbCss(currentPal.mist, state.daylight ? 0.14 : 0.10));
    bloom.addColorStop(1, rgbCss(currentPal.bot, 0));
    c.fillStyle = bloom;
    c.fillRect(0, 0, w, h);

    // Distant thunder flash bloom (Monsoon / any storm)
    if (state.thunderFlash > 0.004) {
      const thG = c.createRadialGradient(w * 0.52, h * 0.18, 10, w * 0.52, h * 0.24, Math.max(w, h) * 0.72);
      thG.addColorStop(0, rgbCss([236, 232, 224], state.thunderFlash * (state.daylight ? 0.14 : 0.20)));
      thG.addColorStop(1, rgbCss([236, 232, 224], 0));
      c.fillStyle = thG;
      c.fillRect(0, 0, w, h);
      state.thunderFlash = Math.max(0, state.thunderFlash - dt * 0.42);
    }

    // ---- Biome-Specific Painterly Elements ----

    const rainAmt = effectiveDimGain('rain');
    const windAmt = effectiveDimGain('wind');
    const oceanAmt = effectiveDimGain('ocean');

    if (state.activePresetId === 'rainforest') {
      // Soft diagonal canopy sunlight shafts filtering through mist
      c.save();
      for (let i = 0; i < 4; i++) {
        const drift = Math.sin(t * 0.09 + i * 1.7) * 38;
        const bx = w * (0.16 + i * 0.23) + drift - pxShift * 0.4;
        const shaftW = 90 + i * 26;
        const grad = c.createLinearGradient(bx - 110, 0, bx + 180, h * 0.92);
        grad.addColorStop(0, rgbCss(currentPal.glow, state.daylight ? 0.14 : 0.075));
        grad.addColorStop(0.65, rgbCss(currentPal.mist, state.daylight ? 0.06 : 0.025));
        grad.addColorStop(1, rgbCss(currentPal.bot, 0));
        c.fillStyle = grad;
        c.beginPath();
        c.moveTo(bx - 140, 0);
        c.lineTo(bx - 140 + shaftW, 0);
        c.lineTo(bx + 210 + shaftW, h);
        c.lineTo(bx + 110, h);
        c.closePath();
        c.fill();
      }
      c.restore();
    }

    if (state.activePresetId === 'himalayan') {
      // Soft undulating layered mountain-mist silhouettes drifting in parallax
      const layers = [
        { yBase: 0.62, amp: 46, freq: 0.0022, speed: 0.045, alpha: state.daylight ? 0.16 : 0.24, col: currentPal.mist, p: 0.22 },
        { yBase: 0.72, amp: 34, freq: 0.0031, speed: -0.035, alpha: state.daylight ? 0.20 : 0.30, col: currentPal.mid, p: 0.45 },
        { yBase: 0.83, amp: 24, freq: 0.0038, speed: 0.028, alpha: state.daylight ? 0.28 : 0.45, col: currentPal.bot, p: 0.70 },
      ];
      layers.forEach((L, idx) => {
        c.beginPath();
        c.moveTo(0, h);
        for (let x = 0; x <= w + 24; x += 24) {
          const sx = x + pxShift * L.p;
          const y = h * L.yBase
            + Math.sin(sx * L.freq + t * L.speed + idx * 1.4) * L.amp
            + Math.sin(sx * L.freq * 2.1 - t * 0.02 + idx) * (L.amp * 0.42);
          c.lineTo(x, y);
        }
        c.lineTo(w, h);
        c.closePath();
        c.fillStyle = rgbCss(L.col, L.alpha);
        c.fill();
      });
    }

    if (state.activePresetId === 'cove') {
      // Subtle twilight stars above the lagoon
      if (!state.daylight) {
        stars.forEach((st) => {
          const twinkle = 0.22 + 0.35 * (0.5 + 0.5 * Math.sin(t * 0.9 + st.phase));
          c.beginPath();
          c.arc(((st.x * w - pxShift * 0.18 + w) % w), st.y * h, st.r, 0, Math.PI * 2);
          c.fillStyle = rgbCss([236, 240, 232], twinkle);
          c.fill();
        });
      }
      // Three translucent bioluminescent tide-ribbon waves breathing across the lower third
      const waveMult = 0.65 + oceanAmt * 0.65;
      for (let i = 0; i < 3; i++) {
        const baseY = h * (0.72 + i * 0.075);
        const amp = (14 + i * 8) * waveMult;
        c.beginPath();
        c.moveTo(0, h);
        for (let x = 0; x <= w + 20; x += 20) {
          const y = baseY
            + Math.sin(x * 0.0042 + t * (0.36 - i * 0.07) + i * 1.9) * amp
            + Math.cos(x * 0.009 - t * 0.24 + i) * (amp * 0.35);
          c.lineTo(x, y);
        }
        c.lineTo(w, h);
        c.closePath();
        const wg = c.createLinearGradient(0, baseY - amp, 0, h);
        wg.addColorStop(0, rgbCss(currentPal.glow, (state.daylight ? 0.14 : 0.16) - i * 0.03));
        wg.addColorStop(1, rgbCss(currentPal.bot, state.daylight ? 0.22 : 0.36));
        c.fillStyle = wg;
        c.fill();

        // Whisper-thin luminous crest
        c.beginPath();
        for (let x = 0; x <= w + 20; x += 20) {
          const y = baseY
            + Math.sin(x * 0.0042 + t * (0.36 - i * 0.07) + i * 1.9) * amp
            + Math.cos(x * 0.009 - t * 0.24 + i) * (amp * 0.35);
          if (x === 0) c.moveTo(x, y);
          else c.lineTo(x, y);
        }
        c.strokeStyle = rgbCss(currentPal.glow, state.daylight ? 0.22 : 0.26 - i * 0.05);
        c.lineWidth = 1.2;
        c.stroke();
      }
    }

    if (state.activePresetId === 'theta') {
      // Slow concentric warm candle-amber breathing aura blooms
      const breath = 0.5 + 0.5 * Math.sin(t * 0.42);
      for (let i = 0; i < 3; i++) {
        const phase = (t * 0.08 + i * 0.33) % 1;
        const r = Math.min(w, h) * (0.14 + phase * 0.52);
        const alpha = (1 - phase) * (state.daylight ? 0.09 : 0.12) * (0.8 + 0.2 * breath);
        const rg = c.createRadialGradient(w * 0.5, h * 0.5, r * 0.4, w * 0.5, h * 0.5, r);
        rg.addColorStop(0, rgbCss(currentPal.glow, 0));
        rg.addColorStop(0.75, rgbCss(currentPal.glow, alpha));
        rg.addColorStop(1, rgbCss(currentPal.glow, 0));
        c.fillStyle = rg;
        c.beginPath();
        c.arc(w * 0.5, h * 0.5, r, 0, Math.PI * 2);
        c.fill();
      }
    }

    // Silky angled rain threads (strongest in Monsoon, gentle whisper whenever rain > 0.25)
    if (state.activePresetId === 'monsoon' || rainAmt > 0.32) {
      const rainOpacity = state.activePresetId === 'monsoon'
        ? 0.18 + rainAmt * 0.20
        : (rainAmt - 0.30) * 0.14;
      const windSlant = 0.12 + windAmt * 0.22;
      c.lineWidth = 1;
      c.strokeStyle = state.daylight
        ? rgbCss([86, 108, 120], rainOpacity)
        : rgbCss([220, 232, 238], rainOpacity);
      c.beginPath();
      rainDrops.forEach((rd) => {
        rd.y += dt * rd.speed * (state.playing ? 1.0 : 0.45);
        rd.x += dt * rd.speed * windSlant;
        if (rd.y > 1.15) { rd.y = -0.15; rd.x = Math.random(); }
        if (rd.x > 1.15) rd.x -= 1.25;
        const x = rd.x * w;
        const y = rd.y * h;
        const len = rd.len * rd.depth;
        c.moveTo(x, y);
        c.lineTo(x + len * windSlant, y + len);
      });
      c.stroke();
    }

    // Warm floating bokeh pollen / firefly motes
    const moteScale = state.activePresetId === 'monsoon' ? 0.35 : 1.0;
    motes.forEach((m) => {
      m.x = (m.x + m.vx * dt + 1) % 1;
      m.y = (m.y + m.vy * dt + 1) % 1;
      const pulse = 0.45 + 0.55 * Math.sin(t * m.speed + m.phase);
      const a = m.alpha * pulse * moteScale * (state.daylight ? 0.55 : 0.85);
      const mx = m.x * w - pxShift * (0.2 + m.size * 0.04);
      const my = m.y * h - pyShift * (0.15 + m.size * 0.03);
      const mg = c.createRadialGradient(mx, my, 0, mx, my, m.size * 2.6);
      mg.addColorStop(0, rgbCss(currentPal.glow, a));
      mg.addColorStop(1, rgbCss(currentPal.glow, 0));
      c.fillStyle = mg;
      c.beginPath();
      c.arc(mx, my, m.size * 2.6, 0, Math.PI * 2);
      c.fill();
    });

    // Soft vignette framing the centerpiece calmly
    const vig = c.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.25, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, state.daylight ? 'rgba(182, 184, 174, 0.26)' : 'rgba(5, 8, 7, 0.46)');
    c.fillStyle = vig;
    c.fillRect(0, 0, w, h);
  }

  function renderSanctuary(t, dt, audioEnergy) {
    resizeMainCanvas();
    const c = ctx2d;
    const w = viewW, h = viewH;
    const cx = w * 0.5;
    const cy = h * 0.5;
    const orbitScale = Math.min(w * 0.40, h * 0.40) / 4.2;

    drawBiomeAtmosphere(c, w, h, t, dt, audioEnergy);

    // Anchor breathing halo rings directly to the play medallion center
    const playEl = document.getElementById('playBtn');
    let haloCx = cx;
    let haloCy = cy;
    if (playEl && !state.stillness) {
      const pr = playEl.getBoundingClientRect();
      if (pr.width > 0) {
        haloCx = pr.left + pr.width * 0.5;
        haloCy = pr.top + pr.height * 0.5;
      }
    }

    // Subtle concentric breathing halo around the centerpiece play medallion
    const idleBreath = 0.5 + 0.5 * Math.sin(t * 1.05); // serene ~6s cycle
    const haloEnergy = state.playing ? audioEnergy : idleBreath * 0.35;
    for (let i = 0; i < 3; i++) {
      const r = 64 + i * 24 + haloEnergy * (18 + i * 11) + Math.sin(t * 0.85 - i * 0.9) * 4;
      c.beginPath();
      c.arc(haloCx, haloCy, r, 0, Math.PI * 2);
      c.strokeStyle = state.daylight
        ? rgbCss([61, 82, 71], (0.14 - i * 0.036) + haloEnergy * 0.06)
        : rgbCss([245, 232, 206], (0.18 - i * 0.045) + haloEnergy * 0.12);
      c.lineWidth = i === 0 ? 1.2 : 0.9;
      c.stroke();
    }

    // Expanding 3D-projected audio ripples spawned by stochastic events
    for (let i = visualRipples.length - 1; i >= 0; i--) {
      const rp = visualRipples[i];
      rp.age += dt;
      if (rp.age >= rp.maxAge) {
        visualRipples.splice(i, 1);
        continue;
      }
      const prog = rp.age / rp.maxAge;
      const eased = 1 - Math.pow(1 - prog, 2.4);
      const rn = Math.hypot(rp.x, rp.y, rp.z);
      const vr = rn > 0.01 ? clamp(1.7 + (rn / 9.5) * 3.0, 1.7, 4.6) / rn : 1;
      const proj = project3D(rp.x * vr, rp.y * vr, rp.z * vr, cx, cy, orbitScale);
      const rad = (8 + eased * rp.maxRadius) * proj.persp;
      const col = realmRgb(rp.realm);
      c.beginPath();
      c.arc(proj.x, proj.y, rad, 0, Math.PI * 2);
      c.strokeStyle = rgbCss(col, (1 - prog) * (state.daylight ? 0.30 : 0.38) * rp.strength);
      c.lineWidth = 1.4 - prog * 0.8;
      c.stroke();
    }

    // Depth-sorted luminous 3D sound presences (NO wireframe radar, NO clutter labels)
    const items = DIMENSIONS.filter((d) => !d.directStereo).map((dim) => {
      const p = state.positions[dim.id];
      const eff = effectiveDimGain(dim.id);
      const pulse = state.pulses[dim.id] || 0;
      const rn = Math.hypot(p.x, p.y, p.z);
      const vr = rn > 0.01 ? clamp(1.7 + (rn / 9.5) * 3.0, 1.7, 4.6) / rn : 1;
      const proj = project3D(p.x * vr, p.y * vr, p.z * vr, cx, cy, orbitScale);
      return { dim, eff, pulse, proj };
    });
    items.sort((a, b) => b.proj.depth - a.proj.depth);

    projectedOrbs = [];

    items.forEach(({ dim, eff, pulse, proj }) => {
      if (eff <= 0.01 && state.selectedDimId !== dim.id) return;
      const col = realmRgb(dim.realm);
      const isSelected = state.selectedDimId === dim.id;
      const isHovered = state.hoveredDimId === dim.id;

      // Delicate fading silk orbital trail
      const trail = state.trails[dim.id];
      if (eff > 0.03 && trail.length > 2) {
        c.beginPath();
        trail.forEach((tp, idx) => {
          const rn = Math.hypot(tp.x, tp.y, tp.z);
          const vr = rn > 0.01 ? clamp(1.7 + (rn / 9.5) * 3.0, 1.7, 4.6) / rn : 1;
          const tProj = project3D(tp.x * vr, tp.y * vr, tp.z * vr, cx, cy, orbitScale);
          if (idx === 0) c.moveTo(tProj.x, tProj.y);
          else c.lineTo(tProj.x, tProj.y);
        });
        c.strokeStyle = rgbCss(col, (state.daylight ? 0.14 : 0.17) * eff);
        c.lineWidth = isSelected || isHovered ? 1.8 : 1.1;
        c.stroke();
      }

      // Soft painter-blurred luminous bokeh glow
      const baseR = (5 + eff * 9 + pulse * 6.5) * proj.persp;
      const haloR = baseR * (isSelected || isHovered ? 4.4 : 3.4 + pulse * 0.9);
      const gg = c.createRadialGradient(proj.x, proj.y, 0, proj.x, proj.y, haloR);
      const peakA = Math.min(0.62, (0.14 + eff * 0.24 + pulse * 0.26) * (state.daylight ? 0.85 : 1.0));
      gg.addColorStop(0, rgbCss(col, peakA));
      gg.addColorStop(0.35, rgbCss(col, peakA * 0.42));
      gg.addColorStop(1, rgbCss(col, 0));
      c.fillStyle = gg;
      c.beginPath();
      c.arc(proj.x, proj.y, haloR, 0, Math.PI * 2);
      c.fill();

      // Soft luminous pearl inner ember
      c.beginPath();
      c.arc(proj.x, proj.y, Math.max(2.6, baseR * 0.46), 0, Math.PI * 2);
      c.fillStyle = state.daylight
        ? rgbCss(col, 0.55 + eff * 0.35)
        : rgbCss([252, 245, 232], 0.35 + eff * 0.52);
      c.fill();

      if (isSelected || isHovered) {
        c.beginPath();
        c.arc(proj.x, proj.y, Math.max(10, baseR * 1.1), 0, Math.PI * 2);
        c.strokeStyle = state.daylight ? 'rgba(34, 40, 35, 0.42)' : 'rgba(247, 241, 230, 0.55)';
        c.lineWidth = 1.1;
        c.stroke();
      }

      projectedOrbs.push({ id: dim.id, x: proj.x, y: proj.y, r: Math.max(20, baseR * 1.5) });
    });
  }

  // ---- Minimalist Luxury EQ Curve Canvas (Exact RBJ Biquad Math) ----
  const eqCanvas = document.getElementById('eqCanvas');
  const eqCtx = eqCanvas.getContext('2d');

  function rbjBiquadMagDb(band, freq, sr = 48000) {
    if (Math.abs(band.gain) < 0.001) return 0;
    const A = Math.pow(10, band.gain / 40);
    const w0 = (2 * Math.PI * band.freq) / sr;
    const cw = Math.cos(w0);
    const sw = Math.sin(w0);
    const alpha = band.type === 'peaking' ? sw / (2 * band.q) : sw / Math.SQRT2;
    let b0 = 1, b1 = 0, b2 = 0, a0 = 1, a1 = 0, a2 = 0;

    if (band.type === 'peaking') {
      b0 = 1 + alpha * A; b1 = -2 * cw; b2 = 1 - alpha * A;
      a0 = 1 + alpha / A; a1 = -2 * cw; a2 = 1 - alpha / A;
    } else if (band.type === 'lowshelf') {
      const sA = 2 * Math.sqrt(A) * alpha;
      b0 = A * ((A + 1) - (A - 1) * cw + sA);
      b1 = 2 * A * ((A - 1) - (A + 1) * cw);
      b2 = A * ((A + 1) - (A - 1) * cw - sA);
      a0 = (A + 1) + (A - 1) * cw + sA;
      a1 = -2 * ((A - 1) + (A + 1) * cw);
      a2 = (A + 1) + (A - 1) * cw - sA;
    } else if (band.type === 'highshelf') {
      const sA = 2 * Math.sqrt(A) * alpha;
      b0 = A * ((A + 1) + (A - 1) * cw + sA);
      b1 = -2 * A * ((A - 1) + (A + 1) * cw);
      b2 = A * ((A + 1) + (A - 1) * cw - sA);
      a0 = (A + 1) - (A - 1) * cw + sA;
      a1 = 2 * ((A - 1) - (A + 1) * cw);
      a2 = (A + 1) - (A - 1) * cw - sA;
    }

    const w = (2 * Math.PI * freq) / sr;
    const cos1 = Math.cos(w), sin1 = Math.sin(w);
    const cos2 = Math.cos(2 * w), sin2 = Math.sin(2 * w);
    const numRe = b0 + b1 * cos1 + b2 * cos2;
    const numIm = -(b1 * sin1 + b2 * sin2);
    const denRe = a0 + a1 * cos1 + a2 * cos2;
    const denIm = -(a1 * sin1 + a2 * sin2);
    const magSq = (numRe * numRe + numIm * numIm) / Math.max(1e-12, denRe * denRe + denIm * denIm);
    return 10 * Math.log10(Math.max(1e-12, magSq));
  }

  function drawEQCurve() {
    const rect = eqCanvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(rect.width);
    const h = Math.round(rect.height);
    if (eqCanvas.width !== Math.round(w * dpr) || eqCanvas.height !== Math.round(h * dpr)) {
      eqCanvas.width = Math.round(w * dpr);
      eqCanvas.height = Math.round(h * dpr);
    }
    const c = eqCtx;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    c.clearRect(0, 0, w, h);

    const cs = getComputedStyle(document.body);
    const strokeCol = cs.getPropertyValue('--eq-stroke').trim() || '#ebd8b4';
    const fillCol = cs.getPropertyValue('--eq-fill').trim() || 'rgba(235,216,180,0.16)';
    const gridCol = cs.getPropertyValue('--eq-grid').trim() || 'rgba(255,255,255,0.12)';
    const labelCol = cs.getPropertyValue('--ink-muted').trim() || 'rgba(247,241,230,0.48)';

    const padL = 24, padR = 10, padT = 10, padB = 20;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const minLog = Math.log10(20), maxLog = Math.log10(20000);
    const minDb = -5.5, maxDb = 5.5;
    const xFor = (f) => padL + ((Math.log10(f) - minLog) / (maxLog - minLog)) * plotW;
    const yFor = (db) => padT + ((maxDb - clamp(db, minDb, maxDb)) / (maxDb - minDb)) * plotH;

    // Quiet reference zero line & subtle frequency markers
    c.strokeStyle = gridCol;
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(padL, yFor(0));
    c.lineTo(w - padR, yFor(0));
    c.stroke();

    c.font = '400 10.5px "Plus Jakarta Sans", -apple-system, sans-serif';
    c.fillStyle = labelCol;
    c.textAlign = 'right';
    c.textBaseline = 'middle';
    c.fillText('0', padL - 6, yFor(0));
    c.fillText('+4', padL - 6, yFor(4));
    c.fillText('-4', padL - 6, yFor(-4));

    c.textAlign = 'center';
    c.textBaseline = 'top';
    [50, 200, 1000, 5000, 16000].forEach((freq) => {
      const x = xFor(freq);
      c.fillText(freq >= 1000 ? `${freq / 1000}k` : `${freq}`, x, h - padB + 5);
    });

    const profile = EQ_PROFILES[state.eqProfileId] || EQ_PROFILES['xm6-open'];
    const sr = audioCtx ? audioCtx.sampleRate : 48000;
    const numPts = 128;
    const pts = [];
    for (let i = 0; i < numPts; i++) {
      const f = Math.pow(10, minLog + (i / (numPts - 1)) * (maxLog - minLog));
      let db = 0;
      profile.bands.forEach((b) => { db += rbjBiquadMagDb(b, f, sr); });
      pts.push([xFor(f), yFor(db)]);
    }

    // Soft translucent warm fill
    c.beginPath();
    c.moveTo(pts[0][0], yFor(0));
    pts.forEach(([x, y]) => c.lineTo(x, y));
    c.lineTo(pts[pts.length - 1][0], yFor(0));
    c.closePath();
    c.fillStyle = fillCol;
    c.fill();

    // Silky smooth voicing curve
    c.beginPath();
    pts.forEach(([x, y], i) => { if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); });
    c.strokeStyle = strokeCol;
    c.lineWidth = 2.0;
    c.lineJoin = 'round';
    c.lineCap = 'round';
    c.stroke();

    // Subtle pearl node dots at the 4 voicing anchors
    profile.bands.forEach((b) => {
      c.beginPath();
      c.arc(xFor(b.freq), yFor(b.gain), 3.0, 0, Math.PI * 2);
      c.fillStyle = strokeCol;
      c.fill();
    });
  }

  // =====================================================================
  // 9. ANIMATION LOOP
  // =====================================================================

  const layerDotEls = {};
  let animFrameId = null;
  let lastTs = 0;
  let frameCount = 0;

  function tick(ts) {
    if (!lastTs) lastTs = ts;
    const dt = Math.min(0.08, (ts - lastTs) / 1000);
    lastTs = ts;
    frameCount++;

    state.orbitTime += dt * state.orbitSpeed;

    // Smooth inertial spring damping on head rotation
    const prevYaw = state.headYaw, prevPitch = state.headPitch;
    state.headYaw += (state.targetYaw - state.headYaw) * Math.min(1, dt * 8.5);
    state.headPitch += (state.targetPitch - state.headPitch) * Math.min(1, dt * 8.5);
    if (audioCtx && (Math.abs(state.headYaw - prevYaw) > 0.0005 || Math.abs(state.headPitch - prevPitch) > 0.0005)) {
      setListenerAngles(audioCtx.listener, state.headYaw, state.headPitch, audioCtx.currentTime);
    }

    let audioEnergy = 0;
    if (state.playing && engine && engine.analyser) {
      engine.analyser.getByteFrequencyData(fftData);
      let sum = 0;
      for (let i = 0; i < 40; i++) sum += fftData[i];
      audioEnergy = clamp(sum / (40 * 165), 0, 1);
    }

    const now = audioCtx ? audioCtx.currentTime : 0;
    DIMENSIONS.forEach((d) => {
      const pt = computeOrbitPoint(d, state.orbitTime, state.spatialSpread);
      state.positions[d.id] = pt;
      state.pulses[d.id] = Math.max(0, (state.pulses[d.id] || 0) - dt * 0.9);
      if (!d.directStereo && frameCount % 3 === 0) {
        const tr = state.trails[d.id];
        tr.push({ x: pt.x, y: pt.y, z: pt.z });
        if (tr.length > 26) tr.shift();
      }
      if (state.playing && engine && !d.directStereo) {
        const node = engine.dims[d.id];
        if (node) {
          setPannerPosition(node.panner, pt.x, pt.y, pt.z, now);
          node.airLpf.frequency.setTargetAtTime(airAbsorptionFreq(audioCtx, pt.dist), now, 0.08);
        }
      }
    });

    if (frameCount % 5 === 0) {
      DIMENSIONS.forEach((d) => {
        const dot = layerDotEls[d.id];
        if (!dot) return;
        const active = state.playing && effectiveDimGain(d.id) > 0.01;
        const pulse = state.pulses[d.id] || 0;
        dot.style.opacity = active ? String(clamp(0.45 + pulse * 0.55, 0.45, 1)) : '0.32';
        dot.style.transform = active ? `scale(${1 + pulse * 0.45})` : 'scale(1)';
      });
    }

    renderSanctuary(ts / 1000, dt, audioEnergy);
    animFrameId = requestAnimationFrame(tick);
  }

  // =====================================================================
  // 10. UI RENDERING, DRAWERS, STILLNESS & INTERACTIONS
  // =====================================================================

  function updateTransportUI() {
    const playBtn = document.getElementById('playBtn');
    const playIcon = document.getElementById('playIcon');
    const pauseIcon = document.getElementById('pauseIcon');
    const cue = document.getElementById('stageCue');

    playBtn.classList.toggle('is-playing', state.playing);
    playBtn.setAttribute('aria-pressed', String(state.playing));
    playBtn.setAttribute('aria-label', state.playing ? 'Pause immersion' : 'Begin 16D immersion');
    playIcon.classList.toggle('hidden', state.playing);
    pauseIcon.classList.toggle('hidden', !state.playing);
    cue.textContent = state.playing
      ? 'Immersing · Drag the sky to turn'
      : 'Put on your WH-1000XM6 · Press to enter';
  }

  function updateTimerUI() {
    const status = document.getElementById('timerStatus');
    const whisper = document.getElementById('sleepWhisper');
    if (state.sleepMinutes > 0) {
      const m = Math.floor(state.sleepRemainingSec / 60);
      const s = state.sleepRemainingSec % 60;
      const txt = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      status.textContent = state.sleepFading ? `Fading · ${txt}` : txt;
      whisper.textContent = state.sleepFading ? `Fading ${txt}` : `Sleep ${txt}`;
      whisper.classList.remove('hidden');
    } else {
      status.textContent = 'Off';
      whisper.classList.add('hidden');
    }
    document.querySelectorAll('.timer-btn').forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.min) === state.sleepMinutes);
    });
  }

  function updateTuningUI() {
    document.getElementById('tune432Btn').classList.toggle('is-active', state.tuningHz === 432);
    document.getElementById('tune440Btn').classList.toggle('is-active', state.tuningHz === 440);
  }

  function updateAtmosphereThemeUI() {
    document.body.classList.toggle('daylight', state.daylight);
    document.getElementById('twilightBtn').classList.toggle('is-active', !state.daylight);
    document.getElementById('daylightBtn').classList.toggle('is-active', state.daylight);
    drawEQCurve();
  }

  function updateEqUI() {
    const p = EQ_PROFILES[state.eqProfileId] || EQ_PROFILES['xm6-open'];
    document.getElementById('eqDesc').textContent = p.desc;
    document.getElementById('dockEqPill').textContent = p.short;
    document.querySelectorAll('.eq-btn').forEach((btn) => {
      btn.classList.toggle('is-active', btn.dataset.profile === state.eqProfileId);
    });
    drawEQCurve();
  }

  function renderPresets() {
    const bar = document.getElementById('presetsBar');
    bar.innerHTML = '';
    PRESETS.forEach((p) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = p.pill;
      btn.className = `biome-pill${state.activePresetId === p.id ? ' is-active' : ''}`;
      btn.addEventListener('click', () => applyPreset(p.id));
      bar.appendChild(btn);
    });
  }

  function applyPreset(presetId) {
    const p = PRESETS.find((x) => x.id === presetId);
    if (!p) return;
    state.activePresetId = p.id;
    state.orbitSpeed = p.orbitSpeed;
    state.spatialSpread = p.spread;
    state.reverbAmt = p.reverb;
    state.binauralHz = p.binauralHz;

    DIMENSIONS.forEach((d) => {
      state.levels[d.id] = p.levels[d.id] ?? 0;
      state.mutes[d.id] = false;
      state.solos[d.id] = false;
    });

    // Crossfade biome title & poetic subtitle gracefully
    const titleEl = document.getElementById('biomeTitle');
    const subEl = document.getElementById('biomeSubtitle');
    titleEl.classList.add('is-fading');
    subEl.classList.add('is-fading');
    setTimeout(() => {
      titleEl.textContent = p.name;
      subEl.textContent = p.subtitle;
      titleEl.classList.remove('is-fading');
      subEl.classList.remove('is-fading');
    }, 180);

    syncAtmosphereUI();
    updateDimensionRows();
    renderPresets();
    syncLiveGains(0.5);
    if (engine) engine.updateBinaural(state.binauralHz);
  }

  function syncAtmosphereUI() {
    const dockVol = document.getElementById('dockVol');
    dockVol.value = Math.round(state.masterVol * 100);
    setSliderFill(dockVol);

    const orbitEl = document.getElementById('orbitSpeed');
    orbitEl.value = state.orbitSpeed;
    setSliderFill(orbitEl);
    document.getElementById('orbitSpeedVal').textContent =
      state.orbitSpeed === 0 ? 'Still' : state.orbitSpeed < 0.6 ? 'Slow Drift' : state.orbitSpeed <= 1.25 ? 'Natural Flow' : 'Expansive';

    const spreadEl = document.getElementById('spatialSpread');
    spreadEl.value = state.spatialSpread;
    setSliderFill(spreadEl);
    document.getElementById('spatialSpreadVal').textContent =
      state.spatialSpread < 0.78 ? 'Intimate' : state.spatialSpread <= 1.25 ? 'Horizon' : 'Open Valley';

    const revEl = document.getElementById('reverbAmt');
    revEl.value = Math.round(state.reverbAmt * 100);
    setSliderFill(revEl);
    document.getElementById('reverbAmtVal').textContent = `${Math.round(state.reverbAmt * 100)}%`;

    const binEl = document.getElementById('binauralHz');
    binEl.value = state.binauralHz;
    setSliderFill(binEl);
    document.getElementById('binauralHzVal').textContent = `${state.binauralHz.toFixed(1)} Hz · ${binauralWaveLabel(state.binauralHz)}`;
  }

  function renderRealmFilters() {
    const bar = document.getElementById('realmFilterBar');
    bar.innerHTML = '';
    [['all', 'All'], ['water', 'Water'], ['air', 'Air & Earth'], ['life', 'Woodland'], ['harm', 'Harmonics']].forEach(([id, label]) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.role = 'tab';
      btn.setAttribute('aria-selected', String(state.activeRealmFilter === id));
      btn.textContent = label;
      btn.className = `realm-tab${state.activeRealmFilter === id ? ' is-active' : ''}`;
      btn.addEventListener('click', () => {
        state.activeRealmFilter = id;
        renderRealmFilters();
        updateLayerVisibility();
      });
      bar.appendChild(btn);
    });
  }

  function buildDimensionsList() {
    const list = document.getElementById('dimensionsList');
    list.innerHTML = '';
    DIMENSIONS.forEach((d) => {
      const row = document.createElement('div');
      row.id = `layer-row-${d.id}`;
      row.className = 'layer-row';
      row.dataset.realm = d.realm;

      const pct = Math.round((state.levels[d.id] ?? 0) * 100);
      row.innerHTML = `
        <div class="layer-row-top">
          <div class="layer-meta">
            <span id="dot-${d.id}" class="presence-dot" style="background: var(${REALMS[d.realm].cssVar});"></span>
            <div style="min-width:0;">
              <h3 class="layer-name">${d.name}</h3>
              <p class="layer-desc">${d.desc}</p>
            </div>
          </div>
          <div class="layer-actions">
            <button id="solo-${d.id}" type="button" class="mini-pill" title="Focus ${d.name}">Focus</button>
            <button id="mute-${d.id}" type="button" class="mini-pill" title="Mute ${d.name}">Mute</button>
          </div>
        </div>
        <div class="layer-slider-line">
          <input id="slider-${d.id}" type="range" min="0" max="100" step="1" value="${pct}" class="hairline-slider" aria-label="${d.name} volume" />
          <span id="val-${d.id}" class="layer-pct">${pct}%</span>
        </div>
      `;
      list.appendChild(row);
      layerDotEls[d.id] = document.getElementById(`dot-${d.id}`);

      const slider = document.getElementById(`slider-${d.id}`);
      setSliderFill(slider);
      slider.addEventListener('input', (e) => {
        const val = Number(e.target.value) / 100;
        state.levels[d.id] = val;
        setSliderFill(e.target);
        document.getElementById(`val-${d.id}`).textContent = `${Math.round(val * 100)}%`;
        syncLiveGains(0.06);
      });

      document.getElementById(`solo-${d.id}`).addEventListener('click', () => {
        state.solos[d.id] = !state.solos[d.id];
        updateDimensionRows();
        syncLiveGains(0.06);
      });

      document.getElementById(`mute-${d.id}`).addEventListener('click', () => {
        state.mutes[d.id] = !state.mutes[d.id];
        updateDimensionRows();
        syncLiveGains(0.06);
      });
    });
    updateDimensionRows();
    updateLayerVisibility();
  }

  function updateLayerVisibility() {
    DIMENSIONS.forEach((d) => {
      const row = document.getElementById(`layer-row-${d.id}`);
      if (!row) return;
      row.classList.toggle('hidden', state.activeRealmFilter !== 'all' && state.activeRealmFilter !== d.realm);
    });
  }

  function updateDimensionRows() {
    const anySolo = DIMENSIONS.some((d) => state.solos[d.id]);
    document.getElementById('clearSolosBtn').classList.toggle('hidden', !anySolo);

    DIMENSIONS.forEach((d) => {
      const slider = document.getElementById(`slider-${d.id}`);
      const row = document.getElementById(`layer-row-${d.id}`);
      if (!slider || !row) return;
      const pct = Math.round((state.levels[d.id] ?? 0) * 100);
      slider.value = pct;
      setSliderFill(slider);
      document.getElementById(`val-${d.id}`).textContent = `${pct}%`;

      const isSolo = state.solos[d.id];
      const isMute = state.mutes[d.id];
      const soloBtn = document.getElementById(`solo-${d.id}`);
      const muteBtn = document.getElementById(`mute-${d.id}`);
      soloBtn.classList.toggle('is-solo', isSolo);
      soloBtn.textContent = isSolo ? 'Focused' : 'Focus';
      muteBtn.classList.toggle('is-muted', isMute);
      muteBtn.textContent = isMute ? 'Muted' : 'Mute';
      row.classList.toggle('is-dimmed', isMute || (anySolo && !isSolo));
    });

    if (state.selectedDimId) updateOrbWhisper();
  }

  function updateOrbWhisper() {
    const box = document.getElementById('orbWhisper');
    if (!state.selectedDimId || state.stillness) {
      box.classList.add('hidden');
      return;
    }
    const d = DIMENSIONS.find((x) => x.id === state.selectedDimId);
    if (!d) return;
    box.classList.remove('hidden');
    document.getElementById('whisperDot').style.background = `var(${REALMS[d.realm].cssVar})`;
    document.getElementById('whisperName').textContent = d.name;
    document.getElementById('whisperRealm').textContent = `${REALMS[d.realm].name} · ${d.desc}`;
    const sBtn = document.getElementById('whisperSoloBtn');
    const mBtn = document.getElementById('whisperMuteBtn');
    sBtn.classList.toggle('is-solo', state.solos[d.id]);
    sBtn.textContent = state.solos[d.id] ? 'Focused' : 'Focus';
    mBtn.classList.toggle('is-muted', state.mutes[d.id]);
    mBtn.textContent = state.mutes[d.id] ? 'Muted' : 'Mute';
  }

  function setOpenDrawer(name) {
    state.openDrawer = name;
    const layers = document.getElementById('layersDrawer');
    const tuning = document.getElementById('tuningDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const layersBtn = document.getElementById('layersBtn');
    const tuningBtn = document.getElementById('tuningBtn');

    const isLayers = name === 'layers';
    const isTuning = name === 'tuning';

    layers.classList.toggle('is-open', isLayers);
    layers.setAttribute('aria-hidden', String(!isLayers));
    layersBtn.classList.toggle('is-active', isLayers);
    layersBtn.setAttribute('aria-expanded', String(isLayers));

    tuning.classList.toggle('is-open', isTuning);
    tuning.setAttribute('aria-hidden', String(!isTuning));
    tuningBtn.classList.toggle('is-active', isTuning);
    tuningBtn.setAttribute('aria-expanded', String(isTuning));

    backdrop.classList.toggle('hidden', !name);
    if (isTuning) {
      // Draw curve after drawer transition begins so dimensions are resolved
      requestAnimationFrame(drawEQCurve);
    }
  }

  let exitRevealTimer = null;
  function revealExitPill() {
    if (!state.stillness) return;
    document.body.classList.add('show-exit');
    if (exitRevealTimer) clearTimeout(exitRevealTimer);
    exitRevealTimer = setTimeout(() => {
      document.body.classList.remove('show-exit');
    }, 3000);
  }

  function toggleStillness(force) {
    state.stillness = typeof force === 'boolean' ? force : !state.stillness;
    if (state.stillness) setOpenDrawer(null);
    document.body.classList.toggle('stillness', state.stillness);
    document.body.classList.toggle('show-exit', state.stillness);
    document.getElementById('stillnessBtn').setAttribute('aria-pressed', String(state.stillness));
    updateOrbWhisper();
    if (state.stillness) {
      revealExitPill();
    } else if (exitRevealTimer) {
      clearTimeout(exitRevealTimer);
    }
  }

  function resetHeadView() {
    state.targetYaw = 0;
    state.targetPitch = 0;
  }

  // ---- Canvas Inertial Head Drag & Presence Hit-Testing ----
  let dragging = false;
  let dragMoved = false;
  let lastPtrX = 0, lastPtrY = 0;

  canvas.addEventListener('pointerdown', (e) => {
    dragging = true;
    dragMoved = false;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
    revealExitPill();
  });

  canvas.addEventListener('pointermove', (e) => {
    revealExitPill();
    if (dragging) {
      const dx = e.clientX - lastPtrX;
      const dy = e.clientY - lastPtrY;
      if (Math.hypot(dx, dy) > 2.5) dragMoved = true;
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      state.targetYaw += dx * 0.0068;
      state.targetPitch = clamp(state.targetPitch - dy * 0.0056, -0.92, 0.92);
      return;
    }
    let found = null;
    for (let i = projectedOrbs.length - 1; i >= 0; i--) {
      const n = projectedOrbs[i];
      if (Math.hypot(e.clientX - n.x, e.clientY - n.y) <= n.r) {
        found = n.id;
        break;
      }
    }
    state.hoveredDimId = found;
    canvas.style.cursor = found ? 'pointer' : 'grab';
  });

  canvas.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch (_) {}
    if (!dragMoved && !state.stillness) {
      let found = null;
      for (let i = projectedOrbs.length - 1; i >= 0; i--) {
        const n = projectedOrbs[i];
        if (Math.hypot(e.clientX - n.x, e.clientY - n.y) <= n.r) {
          found = n.id;
          break;
        }
      }
      state.selectedDimId = found;
      updateOrbWhisper();
    }
  });

  canvas.addEventListener('pointercancel', () => { dragging = false; });
  canvas.addEventListener('dblclick', resetHeadView);

  // ---- Control Wiring ----
  document.getElementById('playBtn').addEventListener('click', togglePlayback);
  document.getElementById('layersBtn').addEventListener('click', () => setOpenDrawer(state.openDrawer === 'layers' ? null : 'layers'));
  document.getElementById('tuningBtn').addEventListener('click', () => setOpenDrawer(state.openDrawer === 'tuning' ? null : 'tuning'));
  document.getElementById('dockEqPill').addEventListener('click', () => setOpenDrawer('tuning'));
  document.getElementById('closeLayersBtn').addEventListener('click', () => setOpenDrawer(null));
  document.getElementById('closeTuningBtn').addEventListener('click', () => setOpenDrawer(null));
  document.getElementById('drawerBackdrop').addEventListener('click', () => setOpenDrawer(null));
  document.getElementById('stillnessBtn').addEventListener('click', () => toggleStillness(true));
  document.getElementById('exitStillnessBtn').addEventListener('click', () => toggleStillness(false));
  document.getElementById('exportBtn').addEventListener('click', exportLosslessWav);

  document.getElementById('whisperCloseBtn').addEventListener('click', () => {
    state.selectedDimId = null;
    updateOrbWhisper();
  });
  document.getElementById('whisperSoloBtn').addEventListener('click', () => {
    if (!state.selectedDimId) return;
    state.solos[state.selectedDimId] = !state.solos[state.selectedDimId];
    updateDimensionRows();
    syncLiveGains(0.06);
  });
  document.getElementById('whisperMuteBtn').addEventListener('click', () => {
    if (!state.selectedDimId) return;
    state.mutes[state.selectedDimId] = !state.mutes[state.selectedDimId];
    updateDimensionRows();
    syncLiveGains(0.06);
  });
  document.getElementById('clearSolosBtn').addEventListener('click', () => {
    DIMENSIONS.forEach((d) => { state.solos[d.id] = false; });
    updateDimensionRows();
    syncLiveGains(0.06);
  });

  document.getElementById('dockVol').addEventListener('input', (e) => {
    state.masterVol = Number(e.target.value) / 100;
    setSliderFill(e.target);
    if (engine && audioCtx && state.playing && !state.sleepFading) {
      engine.masterGain.gain.setTargetAtTime(state.masterVol, audioCtx.currentTime, 0.05);
    }
  });

  document.getElementById('orbitSpeed').addEventListener('input', (e) => {
    state.orbitSpeed = Number(e.target.value);
    syncAtmosphereUI();
  });
  document.getElementById('spatialSpread').addEventListener('input', (e) => {
    state.spatialSpread = Number(e.target.value);
    syncAtmosphereUI();
  });
  document.getElementById('reverbAmt').addEventListener('input', (e) => {
    state.reverbAmt = Number(e.target.value) / 100;
    syncAtmosphereUI();
    if (engine && audioCtx) {
      engine.wetBus.gain.setTargetAtTime(state.reverbAmt * 0.68, audioCtx.currentTime, 0.08);
    }
  });
  document.getElementById('binauralHz').addEventListener('input', (e) => {
    state.binauralHz = Number(e.target.value);
    syncAtmosphereUI();
    if (engine) engine.updateBinaural(state.binauralHz);
  });

  document.getElementById('tune432Btn').addEventListener('click', () => {
    state.tuningHz = 432;
    updateTuningUI();
    if (engine) engine.updateTuning(432);
  });
  document.getElementById('tune440Btn').addEventListener('click', () => {
    state.tuningHz = 440;
    updateTuningUI();
    if (engine) engine.updateTuning(440);
  });

  document.querySelectorAll('.timer-btn').forEach((btn) => {
    btn.addEventListener('click', () => setSleepTimer(Number(btn.dataset.min)));
  });

  document.querySelectorAll('.eq-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.eqProfileId = btn.dataset.profile;
      updateEqUI();
      if (engine) engine.applyEQProfile(state.eqProfileId);
    });
  });

  document.getElementById('twilightBtn').addEventListener('click', () => {
    state.daylight = false;
    try { localStorage.setItem('sanctuary-theme', 'twilight'); } catch (_) {}
    updateAtmosphereThemeUI();
  });
  document.getElementById('daylightBtn').addEventListener('click', () => {
    state.daylight = true;
    try { localStorage.setItem('sanctuary-theme', 'daylight'); } catch (_) {}
    updateAtmosphereThemeUI();
  });

  window.addEventListener('keydown', (e) => {
    const tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.code === 'Space') {
      e.preventDefault();
      togglePlayback();
    } else if (e.key === 'z' || e.key === 'Z') {
      toggleStillness();
    } else if (e.key === 'r' || e.key === 'R') {
      resetHeadView();
    } else if (e.key === 'Escape') {
      if (state.openDrawer) setOpenDrawer(null);
      else if (state.stillness) toggleStillness(false);
      else if (state.selectedDimId) { state.selectedDimId = null; updateOrbWhisper(); }
    }
  });

  window.addEventListener('resize', () => {
    resizeMainCanvas();
    drawEQCurve();
  });

  // Restore saved visual atmosphere
  try {
    if (localStorage.getItem('sanctuary-theme') === 'daylight') state.daylight = true;
  } catch (_) {}

  renderPresets();
  renderRealmFilters();
  buildDimensionsList();
  syncAtmosphereUI();
  updateTuningUI();
  updateTimerUI();
  updateEqUI();
  updateAtmosphereThemeUI();
  updateTransportUI();

  animFrameId = requestAnimationFrame(tick);
  window.addEventListener('beforeunload', () => {
    if (animFrameId !== null) cancelAnimationFrame(animFrameId);
    stopScheduler();
    if (sleepTimerId !== null) clearInterval(sleepTimerId);
    if (engine) engine.stopAll();
    if (audioCtx && audioCtx.state !== 'closed') audioCtx.close();
  });
})();
