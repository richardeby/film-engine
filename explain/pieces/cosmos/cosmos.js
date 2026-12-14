/* EXPLAIN.cosmos: cinematic space drawings in the measured film look, made for a documentary about the Boötes Void
   (2026-12-13). Uses EXPLAIN.style for ground, light, life, haze.
   space(ctx,t,{stars,deep,seed})      night ground + twinkling stars (+ optional deepening veil).
   galaxy(ctx,x,y,r,{kind,arms,tilt,rot,seed,c1,c2,c3,core,knots,alpha})  a stylised spiral or elliptical galaxy with
                                       dotted arms and a hot core carried by a light source; knots = star-forming spots;
                                       kind 'young' = an early clumpy galaxy ({seed,glow}: hot knots in a warm haze).
   field(ctx,n,seed,{skip})            n galaxies at three sizes across the frame; skip(x,y) leaves a region empty.
   foam(ctx,{cells,seed,samples,wall,merged,mergeNear,glow})  the cosmic web as foam: walls where two void centres meet,
                                       knots where three meet; mergeNear [x,y,r] dims the walls between merged voids.
   web(ctx,{region,view,cells,seed,samples,wall,voids})  foam over any world rectangle with no seams, for a drifting
                                       camera: density per 1280x720 of region, view culls to the screen, voids empty it.
   earth(ctx,x,y,r,{lx,ly,frozen,cities})  Earth with clouds, atmosphere and a soft terminator facing light (lx,ly);
                                       frozen = an icy Earth; cities = night-side lights. deepTime: true = Earth through
                                       deep time: ice 0..1 (poles to equator), green 0..1 (bare to forest), spin.
   title(ctx,text,sub)                 a centred film title.
   draw(ctx,V,{t,card})                the showcase: card 0 the approved card, cards 1-5 the promoted film parts.
   Promoted from the Void documentary on 2026-12-13 (each with a one-line comment where it is defined): filmLabel;
   orbitProj, orbitField, orbitHero, drawOrbitField; spectrumColor, spectrumGradient, lightWave; dotPalette, batchDot,
   flushDots, clearDots; makeSeeds, seedGrid, near3, toWalls, foamPoints, drawFoam, cellPolys; surveyWedge, drawWedge,
   wedgeEmptiest; web3d, draw3d; zelField2d, zelBin, zelEmptiest, drawZel, zelCube3d, drawZelCube; milkyBand;
   flowField, drawFlowLines; armPoint, knotLight, starBirth; surveyMap, drawOldMap, drawNewMap; nightSky,
   horizonSilhouette, observatoryDome, rockyPlanet; lightRoad, voidPatch, oldLightNoise, oldLightRamp, oldLightTexture,
   dinosaur, lattice, deepLayers; milkyWay, drawMilkyWay, cityLights, drawCityLights, street, litWindow.
   Design frame 1280 x 720. Data sets are built lazily, so loading the pack stays cheap. */
(function () {
  'use strict';
  const W = 1280, H = 720, TAU = Math.PI * 2, I = { ox: 0, oy: 0, s: 1 };
  const S = () => window.EXPLAIN.style;
  const P = { ground: '#15144f', groundLight: '#1d1c5e', violet: '#4a3aa8', blue: '#2a8cff', pink: '#d2459c', accent: '#ffe800', cyan: '#5fe3ff', ink: '#0b0a2e' };
  const hash = (i, seed = 1) => { let h = Math.imul(i ^ seed, 0x45d9f3b); h = Math.imul(h ^ (h >>> 16), 0x45d9f3b); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const rgb = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const rgba = (c, a) => 'rgba(' + rgb(c).join(',') + ',' + a + ')';
  const mix = (a, b, k) => { const A = rgb(a), B = rgb(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  const disk = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); };

  function space(ctx, t, o = {}) {
    S().ground(ctx, I, { family: 'night', t });
    if (o.deep) { ctx.fillStyle = rgba('#05041a', o.deep); ctx.fillRect(0, 0, W, H); }
    S().life(ctx, I, t, { kind: 'twinkle', density: o.stars ?? 2.2, seed: o.seed ?? 11, color: '#c9c6ff' });
  }
  // A stylised galaxy: soft halo, dotted spiral arms, a hot core carried by a light source (rule 5).
  function galaxy(ctx, x, y, r, o = {}) {
    if (o.kind === 'young') return youngGalaxy(ctx, x, y, r, o);
    const kind = o.kind || 'spiral', tilt = o.tilt ?? 0.55, rot = o.rot ?? 0, seed = o.seed ?? 3;
    const c1 = o.c1 || P.violet, c2 = o.c2 || P.blue, c3 = o.c3 || P.pink, alpha = o.alpha ?? 1;
    ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(1, tilt);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r * 1.25);
    g.addColorStop(0, rgba(mix(c1, '#ffffff', 0.25), 0.55)); g.addColorStop(0.5, rgba(c1, 0.22)); g.addColorStop(1, rgba(c1, 0));
    ctx.fillStyle = g; disk(ctx, 0, 0, r * 1.25);
    if (kind === 'spiral') {
      const arms = o.arms || 2, n = Math.max(40, Math.round(r * 1.6));
      for (let a = 0; a < arms; a++) for (let k = 0; k < n; k++) {
        const th = (k / n) * 2.4 * Math.PI, rad = r * 0.14 * Math.exp(0.28 * th);
        if (rad > r) continue;
        const ang = th + (a * TAU) / arms + (hash(k * 7 + a, seed) - 0.5) * 0.35;
        const jr = rad * (1 + (hash(k * 13 + a, seed) - 0.5) * 0.18);
        const px = Math.cos(ang) * jr, py = Math.sin(ang) * jr, s = Math.max(0.8, r * 0.035 * (1.1 - rad / r));
        ctx.fillStyle = hash(k * 3 + a, seed) < 0.18 ? c3 : hash(k * 5 + a, seed) < 0.5 ? c2 : mix(c2, '#ffffff', 0.5);
        disk(ctx, px, py, s);
      }
    } else {
      [[1, 0.25], [0.7, 0.35], [0.45, 0.5]].forEach(([k, a]) => { ctx.fillStyle = rgba(mix(c1, '#ffd9a8', 0.5), a); disk(ctx, 0, 0, r * k * 0.8); });
    }
    if (o.knots) for (let i = 0; i < o.knots; i++) {
      const ang = hash(i, seed + 9) * TAU, rad = r * (0.3 + 0.6 * hash(i, seed + 4));
      ctx.fillStyle = rgba(P.cyan, 0.9); disk(ctx, Math.cos(ang) * rad, Math.sin(ang) * rad, Math.max(1.2, r * 0.05));
    }
    ctx.restore();
    if (r > 14) S().light(ctx, I, { x, y, size: Math.max(2, r * 0.09), strength: Math.min(1, 0.35 + r / 160) * alpha, color: o.core || '#ffd27a', spread: Math.min(1, r / 90) });
    else { ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = mix(o.core || '#ffd27a', '#ffffff', 0.4); disk(ctx, x, y, Math.max(1, r * 0.22)); ctx.restore(); }
  }
  function field(ctx, n, seed, o = {}) {
    for (let i = 0; i < n; i++) {
      const x = hash(i, seed) * W, y = hash(i, seed + 1) * H, d = hash(i, seed + 2);
      if (o.skip && o.skip(x, y)) continue;
      const r = d < 0.08 ? 26 + 30 * hash(i, seed + 3) : d < 0.35 ? 9 + 10 * hash(i, seed + 3) : 2.5 + 4 * hash(i, seed + 3);
      galaxy(ctx, x, y, r, { kind: hash(i, seed + 5) < 0.3 ? 'elliptical' : 'spiral', rot: hash(i, seed + 6) * TAU, tilt: 0.35 + 0.6 * hash(i, seed + 7), seed: i + seed, alpha: r < 8 ? 0.7 : 1 });
    }
  }
  // Optional embedded font for titles: loadFont(family) registers window.ENGINE_FONTS[family] (data URLs, e.g.
  // assets/fonts/redhat-display.js) and makes title() use it. Without it, title() keeps its original font stack.
  let titleFamily = null;
  function loadFont(family) {
    const set = (window.ENGINE_FONTS || {})[family];
    if (!set || typeof FontFace === 'undefined' || !document.fonts) return Promise.resolve(false);
    return Promise.all(Object.entries(set).map(([wt, url]) => { const f = new FontFace(family, 'url(' + url + ')', { weight: String(wt) }); document.fonts.add(f); return f.load(); }))
      .then(() => { titleFamily = family; return true; }, () => false);
  }
  function title(ctx, text, sub) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = titleFamily ? '900 64px "' + titleFamily + '", sans-serif' : '800 64px "Arial Rounded MT Bold", "Segoe UI", sans-serif'; ctx.fillStyle = '#ffffff'; ctx.fillText(text, W / 2, H / 2 - 10);
    if (sub) { ctx.font = titleFamily ? '700 24px "' + titleFamily + '", sans-serif' : '600 24px "Segoe UI", sans-serif'; ctx.fillStyle = rgba('#c9c6ff', 0.9); ctx.fillText(sub, W / 2, H / 2 + 48); }
    ctx.restore();
  }
  function earth(ctx, x, y, r, o = {}) {
    if (o.deepTime) return earthDeep(ctx, x, y, r, o);
    const lx0 = o.lx ?? -1, ly0 = o.ly ?? -1, L = Math.hypot(lx0, ly0) || 1, lx = lx0 / L, ly = ly0 / L, fz = !!o.frozen;
    // atmosphere glow, stronger toward the light
    const ag = ctx.createRadialGradient(x, y, r * 0.96, x, y, r * 1.12); ag.addColorStop(0, rgba(fz ? '#dff3ff' : '#6fd8ff', 0.55)); ag.addColorStop(1, rgba('#6fd8ff', 0));
    ctx.fillStyle = ag; disk(ctx, x, y, r * 1.12);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    const g = ctx.createRadialGradient(x + lx * r * 0.4, y + ly * r * 0.4, r * 0.05, x, y, r * 1.05);
    if (fz) { g.addColorStop(0, '#ffffff'); g.addColorStop(0.55, '#d8ecff'); g.addColorStop(1, '#8fb2ea'); } else { g.addColorStop(0, '#62d6ff'); g.addColorStop(0.55, '#1f78e6'); g.addColorStop(1, '#16409c'); }
    ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    const blobs = [[-0.35, -0.15, 0.42, 0.3], [0.3, 0.2, 0.33, -0.4], [-0.05, 0.55, 0.26, 0.2], [0.45, -0.45, 0.2, 0.9]];
    blobs.forEach(([a, b, c, rot], k) => { ctx.fillStyle = fz ? rgba('#ffffff', 0.85) : (k % 2 ? '#3fb36a' : '#55c46f'); ctx.beginPath(); ctx.ellipse(x + a * r, y + b * r, c * r, c * r * 0.62, rot, 0, TAU); ctx.fill(); });
    ctx.lineCap = 'round';
    for (let k = 0; k < 14; k++) { const cx = x + (hash(k, 93) - 0.5) * 1.7 * r, cy = y + (hash(k, 95) - 0.5) * 1.7 * r, w = r * (0.12 + 0.22 * hash(k, 91)); ctx.strokeStyle = rgba('#ffffff', fz ? 0.5 : 0.6); ctx.lineWidth = Math.max(1.2, r * (0.012 + 0.014 * hash(k, 92))); ctx.beginPath(); ctx.ellipse(cx, cy, w, w * 0.35, (hash(k, 94) - 0.5) * 0.8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
    // soft terminator: dark on the side away from the light
    const tg = ctx.createLinearGradient(x + lx * r, y + ly * r, x - lx * r, y - ly * r);
    tg.addColorStop(0, 'rgba(5,4,26,0)'); tg.addColorStop(0.45, 'rgba(5,4,26,0.05)'); tg.addColorStop(0.62, 'rgba(5,4,26,0.72)'); tg.addColorStop(1, 'rgba(5,4,26,0.9)');
    ctx.fillStyle = tg; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    if (o.cities) for (let i = 0; i < o.cities; i++) {
      const a = hash(i, 61) * TAU, rr = r * Math.sqrt(hash(i, 62)), px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      const night = -((px - x) * lx + (py - y) * ly) / r; if (night < 0.15) continue;
      ctx.fillStyle = rgba('#ffd27a', Math.min(1, (night - 0.15) * 2) * (0.5 + 0.5 * hash(i, 63))); disk(ctx, px, py, 0.7 + 1.5 * hash(i, 64));
    }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = rgba(fz ? '#f2fbff' : '#a9ecff', 0.75); ctx.lineWidth = Math.max(1.5, r * 0.018); const a0 = Math.atan2(ly, lx); ctx.beginPath(); ctx.arc(x, y, r, a0 - 1.2, a0 + 1.2); ctx.stroke(); ctx.restore();
  }
  // The cosmic web as foam: points near the boundary between two void centres are walls/filaments; near three are knots.
  function foam(ctx, o = {}) {
    const seeds = []; const n = o.cells || 46, seed = o.seed || 5;
    for (let i = 0; i < n; i++) seeds.push([hash(i, seed) * (W + 200) - 100, hash(i, seed + 1) * (H + 200) - 100]);
    let merged = o.merged || [];
    if (o.mergeNear) { const [mx, my, mr] = o.mergeNear; merged = seeds.map((p, k) => Math.hypot(p[0] - mx, p[1] - my) < mr ? k : -1).filter((k) => k >= 0); }
    const same = (a, b) => merged.includes(a) && merged.includes(b);
    const samples = o.samples || 52000, wall = o.wall || 9;
    for (let i = 0; i < samples; i++) {
      const x = hash(i, seed + 7) * W, y = hash(i, seed + 8) * H;
      let d1 = 1e9, d2 = 1e9, d3 = 1e9, i1 = -1, i2 = -1;
      for (let k = 0; k < n; k++) { const d = Math.hypot(x - seeds[k][0], y - seeds[k][1]); if (d < d1) { d3 = d2; d2 = d1; i2 = i1; d1 = d; i1 = k; } else if (d < d2) { d3 = d2; d2 = d; i2 = k; } else if (d < d3) d3 = d; }
      const g = d2 - d1; if (g > wall) continue;
      const knot = d3 - d1 < wall * 2.2, ghost = same(i1, i2);
      const a = (ghost ? 0.12 : 1) * (1 - g / wall) * (knot ? 1 : 0.7);
      if (hash(i, seed + 9) > a) continue;
      const big = knot && hash(i, seed + 10) < 0.05;
      ctx.fillStyle = big ? '#ffe3f6' : hash(i, seed + 11) < 0.45 ? '#ff7ad1' : hash(i, seed + 12) < 0.5 ? '#9d7bff' : '#ffc4ec';
      ctx.globalAlpha = ghost ? 0.35 : 0.55 + 0.45 * (1 - g / wall);
      disk(ctx, x, y, big ? 2.2 : 0.6 + 1.1 * hash(i, seed + 13));
    }
    ctx.globalAlpha = 1;
    if (o.glow !== false) for (let k = 0; k < 14; k++) { const x = hash(k, seed + 40) * W, y = hash(k, seed + 41) * H; S().light(ctx, I, { x, y, size: 2 + 3 * hash(k, seed + 42), strength: 0.45, color: '#ffc4ec', spread: 0.6 }); }
    return seeds;
  }
  // The cosmic web over any world rectangle, for a camera that drifts across it (added 2026-12-13 for the Void film's
  // cold open). Same foam rule and colours as foam(), but cells and samples are counted PER 1280x720 of region, so a
  // wide region keeps foam()'s density with no tile seams. view [x0,y0,x1,y1] (world units) skips samples and cells
  // the camera can't see, so the cost follows the screen, not the region. voids: [[x,y,r,stretch,edge]] empty the
  // walls inside r (x distances divided by stretch, default 1) and thin them out to r*edge (default 1.6).
  function web(ctx, o = {}) {
    const [rx, ry, rw, rh] = o.region || [0, 0, W, H], per = (rw * rh) / (W * H), seed = o.seed || 5, wall = o.wall || 9;
    const n = Math.max(3, Math.round((o.cells || 46) * per)), samples = Math.round((o.samples || 52000) * per);
    const [vx0, vy0, vx1, vy1] = o.view || [rx, ry, rx + rw, ry + rh], reach = 2.5 * Math.sqrt((W * H) / (o.cells || 46));
    const seeds = [];
    for (let i = 0; i < n; i++) {
      const x = rx - 100 + hash(i, seed) * (rw + 200), y = ry - 100 + hash(i, seed + 1) * (rh + 200);
      if (x > vx0 - reach && x < vx1 + reach && y > vy0 - reach && y < vy1 + reach) seeds.push([x, y]);
    }
    if (seeds.length < 3) return;
    const voids = o.voids || [];
    for (let i = 0; i < samples; i++) {
      const x = rx + hash(i, seed + 7) * rw, y = ry + hash(i, seed + 8) * rh;
      if (x < vx0 - 4 || x > vx1 + 4 || y < vy0 - 4 || y > vy1 + 4) continue;
      let keep = 1;
      for (const [cx, cy, r, sx = 1, edge = 1.6] of voids) { const d = Math.hypot((x - cx) / sx, y - cy); keep *= d < r ? 0 : d < r * edge ? (d - r) / (r * (edge - 1)) : 1; }
      if (keep <= 0) continue;
      let d1 = 1e9, d2 = 1e9, d3 = 1e9;
      for (let k = 0; k < seeds.length; k++) { const d = Math.hypot(x - seeds[k][0], y - seeds[k][1]); if (d < d1) { d3 = d2; d2 = d1; d1 = d; } else if (d < d2) { d3 = d2; d2 = d; } else if (d < d3) d3 = d; }
      const g = d2 - d1; if (g > wall) continue;
      const knot = d3 - d1 < wall * 2.2, a = keep * (1 - g / wall) * (knot ? 1 : 0.7);
      if (hash(i, seed + 9) > a) continue;
      const big = knot && hash(i, seed + 10) < 0.05;
      ctx.fillStyle = big ? '#ffe3f6' : hash(i, seed + 11) < 0.45 ? '#ff7ad1' : hash(i, seed + 12) < 0.5 ? '#9d7bff' : '#ffc4ec';
      ctx.globalAlpha = 0.55 + 0.45 * (1 - g / wall);
      disk(ctx, x, y, big ? 2.2 : 0.6 + 1.1 * hash(i, seed + 13));
    }
    ctx.globalAlpha = 1;
  }
  // ================================================================================================================
  // Library parts promoted from the Boötes Void documentary (2026-12-13 port-back). Each was drawn locally in a
  // film scene and moved here verbatim, so the film renders the same frames; scene-specific numbers became options whose defaults are the film's own values.
  // ================================================================================================================
  const clamp01 = (x) => Math.max(0, Math.min(1, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const seg = (t, a, b) => clamp01((t - a) / (b - a));
  const cosEase = (u) => 0.5 - 0.5 * Math.cos(Math.PI * clamp01(u));
  const easeOut = (u) => 1 - Math.pow(1 - clamp01(u), 3);
  const smooth5 = (u) => { u = clamp01(u); return u * u * u * (u * (6 * u - 15) + 10); };
  const settle = (u) => { u = clamp01(u) - 1; return 1 + 2.70158 * u * u * u + 1.70158 * u * u; }; // overshoot, then settle
  const rgbaK = (c, a) => 'rgba(' + rgb(c).join(',') + ',' + clamp01(a) + ')';
  const mixK = (a, b, k) => mix(a, b, clamp01(k));
  const disk0 = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); ctx.fill(); };
  const diskE = (ctx, x, y, r) => { ctx.beginPath(); ctx.arc(x, y, Math.max(0.01, r), 0, TAU); ctx.fill(); };
  const light = (ctx, o) => S().light(ctx, I, o);
  const once = (fn) => { let v = null; return () => v || (v = fn()); };
  const gaussN = (i, seed) => Math.sqrt(-2 * Math.log(Math.max(1e-6, hash(i, seed)))) * Math.cos(TAU * hash(i, seed + 1));
  // A small offscreen canvas with pixel access, or null where there is none (the offline library capture has no
  // ImageData): callers then skip their texture and keep drawing the rest.
  function pixelCanvas(w, h) {
    try {
      if (typeof document === 'undefined' || typeof document.createElement !== 'function') return null;
      const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
      const g = cv.getContext('2d'), img = g.createImageData(w, h);
      return img && img.data ? { cv, g, img } : null;
    } catch (e) { return null; }
  }

  // ---- filmLabel ----------------------------------------------------------------------------------------------------
  // filmLabel(ctx,t,text,x,y,t0,t1,o): the film's one label at a time: bold sans in a solid
  // box (or o.plain: white text on a soft shadow), wiping in left to right with a small settle at t0 and wiping out
  // at t1 (null = stays); never an opacity fade. text may be an array of lines (o.stack lays them out from the top).
  // o: size 30, weight 800, pad 12 ('auto' = 0.42 x size), align left|center|right, color, ink, font, inEase
  // 'out'|'cos', inDur 0.5, outEase 'smooth'|'cos', outDur 0.35, rise 10 (riseText: only the words settle), clip
  // [side margin, top, extra height, follows the rise] (default [0,-6,22,false]), spark (a glint at the wipe edge).
  const LABEL_FONT = '"Red Hat Display", "Segoe UI", sans-serif';
  function filmLabel(ctx, t, text, x, y, t0, t1, o = {}) {
    const pin = (o.inEase === 'cos' ? cosEase : easeOut)(seg(t, t0, t0 + (o.inDur ?? 0.5)));
    const pout = t1 == null ? 0 : (o.outEase === 'cos' ? cosEase : smooth5)(seg(t, t1, t1 + (o.outDur ?? 0.35)));
    if (pin <= 0 || pout >= 1 || pin - pout <= 0) return;
    const lines = Array.isArray(text) ? text : [text], n = lines.length, size = o.size || 30;
    const pad = o.pad === 'auto' ? Math.round(size * 0.42) : o.pad ?? 12, lh = Math.round(size * 1.22);
    ctx.save(); ctx.font = (o.weight || 800) + ' ' + size + 'px ' + (o.font || LABEL_FONT); ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const w = Math.max(...lines.map((s) => ctx.measureText(s).width)) + 2 * pad;
    const h = o.stack ? 2 * pad + size * 1.05 + (n - 1) * lh : size * 1.25 + 2 * pad;
    const x0 = o.align === 'center' ? x - w / 2 : o.align === 'right' ? x - w : x;
    const rise = (o.rise ?? 10) * (1 - pin), by = o.riseText ? y : y + rise, ty = o.riseText ? rise : 0;
    const [mx, top, extra, follow] = o.clip || [0, -6, 22, false];
    ctx.beginPath(); ctx.rect(x0 - mx + (w + 2 * mx) * pout, (follow ? by : y) + top, (w + 2 * mx) * (pin - pout), h + extra); ctx.clip();
    if (o.plain) { ctx.shadowColor = 'rgba(3,2,14,.9)'; ctx.shadowBlur = 12; ctx.fillStyle = o.ink || '#ffffff'; }
    else { ctx.fillStyle = o.color || '#ffe12a'; ctx.fillRect(x0, by, w, h); ctx.fillStyle = o.ink || '#1c0a56'; }
    lines.forEach((s, i) => ctx.fillText(s, x0 + pad + (o.stack && o.align === 'center' ? (w - 2 * pad - ctx.measureText(s).width) / 2 : 0), o.stack ? by + pad + size * 0.55 + i * lh + ty : by + ty + h / 2 + 1));
    ctx.restore();
    if (o.spark && pin < 1) light(ctx, { x: x0 + pin * w, y: by + h / 2, size: 2.5, strength: 0.8 * (1 - pin), color: '#fff1cf', spread: 0.5 });
  }

  // ---- orbit view ---------------------------------------------------------------------------------------------------
  // A field of galaxies seen first from Earth (the flat sky), then from the side as the camera orbits round the
  // field's middle and dollies back, so depth opens. Points are in Earth-view units: x,y = screen offset * z / 1500,
  // z = distance (field middle at 1). orbitProj(phi,axis,m1): axis 'yaw' swings sideways (far = right), 'pitch' tilts
  // back (far = up); returns project(x,y,z) -> [sx, sy, pixels per unit] or null behind the camera.
  const F0 = 1500;
  function orbitProj(phi, axis = 'yaw', m1 = 0.34) {
    const s = Math.sin(phi), c = Math.cos(phi), Rc = 1 + 3 * s, f = F0 * Rc * (1 + (m1 - 1) * s);
    return (x, y, z) => {
      const vz = z - 1; let xp = x, yp = y, d;
      if (axis === 'pitch') { yp = y * c - vz * s; d = Rc + y * s + vz * c; } else { xp = x * c + vz * s; d = Rc - x * s + vz * c; }
      return d > 0.12 ? [W / 2 + f * xp / d, H / 2 + f * yp / d, f / d] : null;
    };
  }
  // orbitField(n,seed): n galaxies spread over the frame at depths 0.3-1.75, sized so they all look alike from Earth.
  function orbitField(n, seed) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const sx = lerp(-60, W + 60, hash(i, seed)), sy = lerp(-40, H + 40, hash(i, seed + 1)), z = lerp(0.3, 1.75, hash(i, seed + 2)), d = hash(i, seed + 3);
      const rs = d < 0.1 ? 13 + 8 * hash(i, seed + 4) : d < 0.4 ? 6 + 5 * hash(i, seed + 4) : 2.5 + 3 * hash(i, seed + 4);
      out.push({ i, x: (sx - W / 2) * z / F0, y: (sy - H / 2) * z / F0, z, R: rs * z / F0, sx, sy, o: { kind: hash(i, seed + 5) < 0.3 ? 'elliptical' : 'spiral', rot: hash(i, seed + 6) * TAU, tilt: 0.35 + 0.6 * hash(i, seed + 7), seed: i + seed } });
    }
    return out;
  }
  // orbitHero(sx,sy,z,rs,o): one chosen galaxy at screen (sx,sy), depth z, screen radius rs from Earth (hero: true).
  const orbitHero = (sx, sy, z, rs, o) => ({ x: (sx - W / 2) * z / F0, y: (sy - H / 2) * z / F0, z, R: rs * z / F0, sx, sy, o, hero: true });
  // drawOrbitField(ctx,list,proj,g,ring): draws a field far to near through a projection; g = size boost toward the
  // side view; ring(ctx,q,p,r) adds a marker per galaxy. Returns the drawn [p, r, q].
  function drawOrbitField(ctx, list, proj, g, ring) {
    const pts = [];
    for (const q of list) { const p = proj(q.x, q.y, q.z); if (!p) continue; const r = Math.min(230, q.R * p[2] * g); if (r < 0.4 || p[0] < -r * 1.4 - 20 || p[0] > W + r * 1.4 + 20 || p[1] < -r - 20 || p[1] > H + r + 20) continue; pts.push([p, r, q]); }
    pts.sort((a, b) => a[0][2] - b[0][2]);
    for (const [p, r, q] of pts) { galaxy(ctx, p[0], p[1], r, q.o); if (ring) ring(ctx, q, p, r); }
    return pts;
  }

  // ---- spectrum and light waves -------------------------------------------------------------------------------------
  const SPEC = ['#7a4cff', '#3a6cff', '#2ad0ff', '#4be08a', '#ffe800', '#ff9a2a', '#ff3b3b'];
  // spectrumColor(u): the colour at u (0 = violet, 1 = red) of the film's spectrum strip.
  function spectrumColor(u) { u = clamp01(u) * (SPEC.length - 1); const i = Math.min(SPEC.length - 2, Math.floor(u)); return mixK(SPEC[i], SPEC[i + 1], u - i); }
  // spectrumGradient(ctx,x0,y0,x1,y1,a): a canvas gradient of the strip from (x0,y0) violet to (x1,y1) red, at alpha a.
  function spectrumGradient(ctx, x0, y0, x1, y1, a = 1) { const g = ctx.createLinearGradient(x0, y0, x1, y1); SPEC.forEach((c, i) => g.addColorStop(i / (SPEC.length - 1), rgbaK(c, a))); return g; }
  // lightWave(ctx,x0,x1,y,lam0,grow,amp,phase,c0,c1,lw): a travelling light wave from x0 to x1 at height y whose
  // wavelength grows by (1 + grow) along the way (redshift); colour runs c0 -> c1.
  function lightWave(ctx, x0, x1, y, lam0, grow, amp, phase, c0, c1, lw = 3) {
    ctx.save(); const g = ctx.createLinearGradient(x0, 0, x1, 0); g.addColorStop(0, c0); g.addColorStop(1, c1);
    ctx.strokeStyle = g; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.beginPath(); let ph = 0;
    for (let x = x0; x <= x1; x += 2) { const lam = lam0 * (1 + grow * (x - x0) / (x1 - x0)); ph += TAU * 2 / lam; const yy = y + amp * Math.sin(ph - phase); if (x === x0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy); }
    ctx.stroke(); ctx.restore();
  }

  // ---- batched points -----------------------------------------------------------------------------------------------
  // batchDot(ci,a,x,y,r) queues a disc in dotPalette colour ci at alpha a (8 alpha steps); flushDots(ctx,{rect,add,
  // alpha}) fills each colour/alpha batch with one path, so 20-50k points a frame stay cheap. dotPalette: foam()'s four
  // web colours, then gas cyan, warm galaxy, void blue, white, and the early-universe afterglow tones.
  const dotPalette = ['#ffe3f6', '#ff7ad1', '#9d7bff', '#ffc4ec', '#5fe3ff', '#ffd27a', '#6fb7ff', '#ffffff', '#ff9a5a', '#ffcf7a', '#d2459c', '#7a4ad0', '#ffe800'];
  const NA = 8, BK = dotPalette.map(() => Array.from({ length: NA }, () => []));
  function batchDot(ci, a, x, y, r) { if (a <= 0.03) return; BK[ci][Math.min(NA - 1, Math.floor(a * NA))].push(x, y, r); }
  // In an EXPLAIN.parts trace (the offline library capture) each path holds at most 200 discs, so the tracer's bounds
  // stay small; on a real canvas a batch is always one path.
  function flushDots(ctx, o = {}) {
    const PT = window.EXPLAIN.parts, step = PT && PT.enabled && PT.enabled(ctx) ? 600 : Infinity;
    ctx.save(); if (o.add) ctx.globalCompositeOperation = 'lighter';
    for (let ci = 0; ci < dotPalette.length; ci++) for (let k = 0; k < NA; k++) {
      const b = BK[ci][k]; if (!b.length) continue;
      ctx.fillStyle = dotPalette[ci]; ctx.globalAlpha = (o.alpha ?? 1) * (k + 0.5) / NA;
      if (o.rect) { for (let i = 0; i < b.length; i += 3) { const r = b[i + 2]; ctx.fillRect(b[i] - r, b[i + 1] - r, 2 * r, 2 * r); } }
      else for (let s = 0; s < b.length; s += step) { ctx.beginPath(); for (let i = s; i < Math.min(b.length, s + step); i += 3) { ctx.moveTo(b[i] + b[i + 2], b[i + 1]); ctx.arc(b[i], b[i + 1], b[i + 2], 0, TAU); } ctx.fill(); }
      b.length = 0;
    }
    ctx.restore();
  }
  // clearDots(): drops anything still queued (a scene calls it after each frame, so an error mid-frame leaves nothing).
  function clearDots() { BK.forEach((b) => b.forEach((a) => { a.length = 0; })); }

  // ---- the web as data ----------------------------------------------------------------------------------------------
  // makeSeeds(region,cells,seed,margin): foam()/web()'s void centres for a world region [x,y,w,h] (cells per 1280x720),
  // spread margin (100) past its edges.
  function makeSeeds(region, cells, seed, margin = 100) {
    const [rx, ry, rw, rh] = region, per = (rw * rh) / (W * H), n = Math.max(3, Math.round(cells * per)), out = [];
    for (let i = 0; i < n; i++) out.push([rx - margin + hash(i, seed) * (rw + 2 * margin), ry - margin + hash(i, seed + 1) * (rh + 2 * margin)]);
    return out;
  }
  // seedGrid(seeds,cell): a bucket grid over the seeds for near3.
  function seedGrid(seeds, cell) {
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const [x, y] of seeds) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); }
    x0 -= cell; y0 -= cell; const nx = Math.ceil((x1 - x0) / cell) + 2, ny = Math.ceil((y1 - y0) / cell) + 2, b = Array.from({ length: nx * ny }, () => []);
    seeds.forEach(([x, y], i) => b[Math.floor((y - y0) / cell) * nx + Math.floor((x - x0) / cell)].push(i));
    return { seeds, cell, x0, y0, nx, ny, b };
  }
  const NR = new Float64Array(6); // d1,d2,d3,i1,i2,i3
  // near3(G,x,y): the three nearest void centres to (x,y), exact; returns one shared buffer [d1,d2,d3,i1,i2,i3].
  function near3(G, x, y) {
    let d1 = 1e9, d2 = 1e9, d3 = 1e9, i1 = -1, i2 = -1, i3 = -1;
    const cx = Math.max(0, Math.min(G.nx - 1, Math.floor((x - G.x0) / G.cell))), cy = Math.max(0, Math.min(G.ny - 1, Math.floor((y - G.y0) / G.cell)));
    const out = Math.max(0, (G.x0 - x), x - (G.x0 + G.nx * G.cell), G.y0 - y, y - (G.y0 + G.ny * G.cell));
    for (let r = 0; r < Math.max(G.nx, G.ny); r++) {
      for (let gy = cy - r; gy <= cy + r; gy++) {
        if (gy < 0 || gy >= G.ny) continue;
        const step = (gy === cy - r || gy === cy + r) ? 1 : 2 * r || 1;
        for (let gx = cx - r; gx <= cx + r; gx += step) {
          if (gx < 0 || gx >= G.nx) continue;
          for (const k of G.b[gy * G.nx + gx]) {
            const d = Math.hypot(x - G.seeds[k][0], y - G.seeds[k][1]);
            if (d < d1) { d3 = d2; i3 = i2; d2 = d1; i2 = i1; d1 = d; i1 = k; } else if (d < d2) { d3 = d2; i3 = i2; d2 = d; i2 = k; } else if (d < d3) { d3 = d; i3 = k; }
          }
        }
      }
      if (d3 <= r * G.cell - out) break;
    }
    NR[0] = d1; NR[1] = d2; NR[2] = d3; NR[3] = i1; NR[4] = i2; NR[5] = i3; return NR;
  }
  // toWalls(G,x,y,iters): slides (x,y) onto the wall between its nearest two cells; repeated, it settles on walls and
  // into knots (the even scatter becoming the web). Returns [x, y, wall normal x, wall normal y].
  function toWalls(G, x, y, iters = 4) {
    let nx = 1, ny = 0;
    for (let k = 0; k < iters; k++) {
      near3(G, x, y); const a = G.seeds[NR[3]], b = G.seeds[NR[4]];
      nx = b[0] - a[0]; ny = b[1] - a[1]; const L = Math.hypot(nx, ny) || 1; nx /= L; ny /= L;
      const s = (x - (a[0] + b[0]) / 2) * nx + (y - (a[1] + b[1]) / 2) * ny; x -= s * nx; y -= s * ny;
    }
    return [x, y, nx, ny];
  }
  // foamPoints({region,cells,seed,samples,wall,voids,merged,mergeNear,seeds,margin,gridCell,precise}): foam() as DATA,
  // with the same seeds, sample rule and colours as foam()/web(), so a scene can move, thin, recolour or zoom through
  // single points. Per point: x, y, r, ci (dotPalette index), a, q (keep-hash over keep-chance, to thin merged walls),
  // i1/i2 (its two cells), knot (1, or 2 = bright), ghost (a merged wall). voids [[x,y,r,stretch,edge]] as web();
  // precise: true keeps 64-bit positions (for deep zooms through the points).
  function foamPoints(o) {
    const [rx, ry, rw, rh] = o.region, per = (rw * rh) / (W * H), seed = o.seed || 5, wall = o.wall || 9;
    const seeds = o.seeds || makeSeeds(o.region, o.cells || 46, seed, o.margin ?? 100), G = seedGrid(seeds, o.gridCell || 140);
    let merged = new Set(o.merged || []);
    if (o.mergeNear) { const [mx, my, mr] = o.mergeNear; seeds.forEach((p, k) => { if (Math.hypot(p[0] - mx, p[1] - my) < mr) merged.add(k); }); }
    const m = Math.round((o.samples || 52000) * per), X = [], Y = [], R = [], CI = [], A = [], Q = [], I1 = [], I2 = [], KN = [], GH = [];
    for (let i = 0; i < m; i++) {
      const x = rx + hash(i, seed + 7) * rw, y = ry + hash(i, seed + 8) * rh;
      let keep = 1;
      if (o.voids) for (const [cx, cy, r, sx = 1, edge = 1.6] of o.voids) { const d = Math.hypot((x - cx) / sx, y - cy); keep *= d < r ? 0 : d < r * edge ? (d - r) / (r * (edge - 1)) : 1; }
      if (keep <= 0) continue;
      near3(G, x, y); const g = NR[1] - NR[0]; if (g > wall) continue;
      const knot = NR[2] - NR[0] < wall * 2.2, i1 = NR[3], i2 = NR[4], ghost = merged.has(i1) && merged.has(i2);
      const a0 = keep * (1 - g / wall) * (knot ? 1 : 0.7), h = hash(i, seed + 9);
      if (h > a0) continue;
      const big = knot && hash(i, seed + 10) < 0.05;
      X.push(x); Y.push(y); R.push(big ? 2.2 : 0.6 + 1.1 * hash(i, seed + 13));
      CI.push(big ? 0 : hash(i, seed + 11) < 0.45 ? 1 : hash(i, seed + 12) < 0.5 ? 2 : 3);
      A.push(0.55 + 0.45 * (1 - g / wall)); Q.push(h / Math.max(1e-6, a0)); I1.push(i1); I2.push(i2); KN.push(knot ? (big ? 2 : 1) : 0); GH.push(ghost ? 1 : 0);
    }
    const F = o.precise ? (a) => Float64Array.from(a) : (a) => Float32Array.from(a);
    return { n: X.length, x: F(X), y: F(Y), r: F(R), ci: Uint8Array.from(CI), a: F(A), q: F(Q), i1: Int32Array.from(I1), i2: Int32Array.from(I2), knot: Uint8Array.from(KN), ghost: Uint8Array.from(GH), seeds, G, merged };
  }
  // drawFoam(ctx,P,view,{alpha,r,thr,tint}): queues a foamPoints set (call flushDots after) inside the current
  // transform; view [x0,y0,x1,y1] culls; merged (ghost) walls show while q < thr (1 = solid, 0.12 = foam()'s merged
  // look); tint(i,ci) recolours.
  function drawFoam(ctx, P, view, o = {}) {
    const ka = o.alpha ?? 1, kr = o.r ?? 1, thr = o.thr ?? 0.12;
    for (let i = 0; i < P.n; i++) {
      const x = P.x[i], y = P.y[i]; if (x < view[0] || x > view[2] || y < view[1] || y > view[3]) continue;
      let a = P.a[i] * ka, ci = P.ci[i];
      if (P.ghost[i]) { if (P.q[i] > thr) continue; a = lerp(0.35, P.a[i], clamp01((thr - 0.12) / 0.88)) * ka; }
      if (o.tint) ci = o.tint(i, ci);
      batchDot(ci, a, x, y, P.r[i] * kr);
    }
  }
  // cellPolys(seeds,box): each void's Voronoi cell clipped to box, with centre, principal axes and rough radius
  // ({poly,cx,cy,ax,bx,rot,r}), to fill or ring a void.
  function cellPolys(seeds, box) {
    return seeds.map((s, i) => {
      let poly = [[box[0], box[1]], [box[2], box[1]], [box[2], box[3]], [box[0], box[3]]];
      for (let j = 0; j < seeds.length && poly.length; j++) {
        if (j === i) continue; const o = seeds[j], nx = o[0] - s[0], ny = o[1] - s[1], mx = (o[0] + s[0]) / 2, my = (o[1] + s[1]) / 2;
        if (Math.hypot(nx, ny) > 900) continue;
        const f = (p) => (p[0] - mx) * nx + (p[1] - my) * ny, out = [];
        for (let k = 0; k < poly.length; k++) {
          const p = poly[k], q = poly[(k + 1) % poly.length], fp = f(p), fq = f(q);
          if (fp <= 0) out.push(p);
          if ((fp <= 0) !== (fq <= 0)) { const u = fp / (fp - fq); out.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]); }
        }
        poly = out;
      }
      let cx = 0, cy = 0; poly.forEach((p) => { cx += p[0]; cy += p[1]; }); cx /= poly.length || 1; cy /= poly.length || 1;
      let xx = 0, yy = 0, xy = 0; poly.forEach((p) => { xx += (p[0] - cx) ** 2; yy += (p[1] - cy) ** 2; xy += (p[0] - cx) * (p[1] - cy); });
      const n = poly.length || 1, tr = (xx + yy) / n, det = (xx * yy - xy * xy) / (n * n), l1 = tr / 2 + Math.sqrt(Math.max(0, tr * tr / 4 - det)), l2 = tr / 2 - Math.sqrt(Math.max(0, tr * tr / 4 - det));
      return { poly, cx, cy, ax: Math.sqrt(2 * l1), bx: Math.sqrt(2 * Math.max(1, l2)), rot: 0.5 * Math.atan2(2 * xy, xx - yy), r: Math.sqrt(xx / n + yy / n) * 1.25 };
    });
  }

  // ---- redshift survey wedge ----------------------------------------------------------------------------------------
  // surveyWedge({apex,R,a0,a1,fans,count,cells,wall,seed,size}): a redshift-survey slice: galaxies placed on the web
  // inside a fan (apex = us), thinning with distance like a magnitude-limited survey, each with a reveal rank so the
  // map draws itself galaxy by galaxy. -> {pts:[[x,y,r,ci,rank]], apex, R, fans}. fans [[a0,a1],...] for several fans.
  function surveyWedge(o) {
    const [ax, ay] = o.apex, R = o.R, a0 = o.a0, a1 = o.a1, seed = o.seed || 41, wall = o.wall || 8;
    const region = [ax - R - 20, ay - R - 20, 2 * R + 40, 2 * R + 40], seeds = makeSeeds(region, o.cells || 60, seed), G = seedGrid(seeds, 120), pts = [];
    for (let i = 0; pts.length < o.count && i < o.count * 400; i++) {
      const x = region[0] + hash(i, seed + 7) * region[2], y = region[1] + hash(i, seed + 8) * region[3], d = Math.hypot(x - ax, y - ay), ang = Math.atan2(y - ay, x - ax);
      if (d > R || d < 12) continue;
      let inside = false; for (const [b0, b1] of (o.fans || [[a0, a1]])) { let u = ang; while (u < b0) u += TAU; if (u <= b1) inside = true; }
      if (!inside) continue;
      near3(G, x, y); const g = NR[1] - NR[0]; if (g > wall) continue;
      const knot = NR[2] - NR[0] < wall * 2.2, a = (1 - g / wall) * (knot ? 1 : 0.65) * (1 - 0.55 * d / R);
      if (hash(i, seed + 9) > a) continue;
      pts.push([x, y, (o.size || 1) * (knot && hash(i, seed + 10) < 0.06 ? 2.4 : 1.1 + 0.9 * hash(i, seed + 13)), knot && hash(i, seed + 10) < 0.06 ? 0 : hash(i, seed + 11) < 0.45 ? 1 : hash(i, seed + 12) < 0.5 ? 2 : 3, d + 30 * hash(i, seed + 14)]);
    }
    pts.sort((p, q) => p[4] - q[4]); pts.forEach((p, k) => { p[4] = k / pts.length; });
    return { pts, apex: o.apex, R, fans: o.fans || [[a0, a1]] };
  }
  // drawWedge(ctx,Wd,p,{lineA,lineW,scan}): the survey fan outline and its galaxies revealed up to p (0..1), each new
  // one flashing white; a scan arc marks the reveal front.
  function drawWedge(ctx, Wd, p, o = {}) {
    const [ax, ay] = Wd.apex, R = Wd.R;
    ctx.save(); ctx.strokeStyle = rgbaK(P.cyan, o.lineA ?? 0.5); ctx.lineWidth = o.lineW || 2;
    Wd.fans.forEach(([b0, b1]) => { ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(ax + R * Math.cos(b0), ay + R * Math.sin(b0)); ctx.arc(ax, ay, R, b0, b1); ctx.closePath(); ctx.stroke();
      const g = ctx.createRadialGradient(ax, ay, 0, ax, ay, R); g.addColorStop(0, rgbaK('#2a8cff', 0.09)); g.addColorStop(1, rgbaK('#2a8cff', 0.02)); ctx.fillStyle = g; ctx.fill(); });
    ctx.restore();
    const n = Wd.pts.length, shown = p * n, flash = Math.max(8, n * 0.012);
    for (let k = 0; k < Math.min(n, Math.ceil(shown)); k++) {
      const q = Wd.pts[k], age = (shown - k) / flash;
      if (age < 1) batchDot(7, 1, q[0], q[1], q[2] * (1.9 - 0.9 * age)); else batchDot(q[3], 0.85, q[0], q[1], q[2]);
    }
    flushDots(ctx);
    if (p > 0 && p < 1 && o.scan !== false) {
      const last = Wd.pts[Math.min(n - 1, Math.floor(shown))], d = Math.hypot(last[0] - ax, last[1] - ay);
      ctx.save(); ctx.strokeStyle = rgbaK(P.cyan, 0.35); ctx.lineWidth = 1.5; Wd.fans.forEach(([b0, b1]) => { ctx.beginPath(); ctx.arc(ax, ay, d, b0, b1); ctx.stroke(); }); ctx.restore();
    }
    light(ctx, { x: ax, y: ay, size: 4, strength: 0.9, color: P.cyan, spread: 0.6 });
  }
  // wedgeEmptiest(Wd,test): the screen point (12 px grid, passing test(x,y)) farthest from every galaxy of a wedge:
  // [x, y, distance].
  function wedgeEmptiest(Wd, test) {
    let best = -1, bx = 0, by = 0;
    for (let y = 0; y < H; y += 12) for (let x = 0; x < W; x += 12) { if (!test(x, y)) continue; let m = 1e9; for (const q of Wd.pts) m = Math.min(m, Math.hypot(q[0] - x, q[1] - y)); if (m > best) { best = m; bx = x; by = y; } }
    return [bx, by, best];
  }

  // ---- the web in 3D ------------------------------------------------------------------------------------------------
  // web3d({box,cell,seed,fil,tube,walls,wall,special,spCount}): the cosmic web in 3D for a moving camera: points placed
  // ON its filaments (random points settled, by alternating projections onto the planes halfway between cells, onto
  // the lines equidistant from three cells), knots where filaments meet, a sparse veil on the walls. special [x,y,z]:
  // the most face-on wall near that point is sampled densely and shown only as highlight rises (a Great Wall).
  function web3d(o) {
    const [x0, y0, z0, x1, y1, z1] = o.box, cell = o.cell, seed = o.seed || 9, wall = o.wall;
    const n = Math.round(((x1 - x0) * (y1 - y0) * (z1 - z0)) / cell ** 3), sd = [];
    for (let i = 0; i < n; i++) sd.push([x0 - cell / 2 + hash(i, seed) * (x1 - x0 + cell), y0 - cell / 2 + hash(i, seed + 1) * (y1 - y0 + cell), z0 - cell / 2 + hash(i, seed + 2) * (z1 - z0 + cell)]);
    const gx = Math.ceil((x1 - x0 + 2 * cell) / cell) + 1, gy = Math.ceil((y1 - y0 + 2 * cell) / cell) + 1, gz = Math.ceil((z1 - z0 + 2 * cell) / cell) + 1;
    const ox = x0 - cell, oy = y0 - cell, oz = z0 - cell, B = Array.from({ length: gx * gy * gz }, () => []);
    sd.forEach(([x, y, z], i) => B[(Math.floor((z - oz) / cell) * gy + Math.floor((y - oy) / cell)) * gx + Math.floor((x - ox) / cell)].push(i));
    const d = new Float64Array(4), id = new Int32Array(4);
    function near4(x, y, z) {
      d.fill(1e9); id.fill(-1);
      const cx = Math.floor((x - ox) / cell), cy = Math.floor((y - oy) / cell), cz = Math.floor((z - oz) / cell);
      for (let r = 0; r < 6; r++) {
        for (let k = cz - r; k <= cz + r; k++) for (let j = cy - r; j <= cy + r; j++) for (let i = cx - r; i <= cx + r; i++) {
          if (Math.max(Math.abs(i - cx), Math.abs(j - cy), Math.abs(k - cz)) !== r || i < 0 || j < 0 || k < 0 || i >= gx || j >= gy || k >= gz) continue;
          for (const s of B[(k * gy + j) * gx + i]) {
            const q = sd[s], dd = Math.hypot(x - q[0], y - q[1], z - q[2]);
            if (dd < d[3]) { let m = 3; while (m > 0 && dd < d[m - 1]) { d[m] = d[m - 1]; id[m] = id[m - 1]; m--; } d[m] = dd; id[m] = s; }
          }
        }
        if (d[3] <= r * cell) break;
      }
    }
    // Project p onto the plane halfway between cells a and b; alternating two such planes settles p on a filament.
    const plane = (p, a, b) => { const A = sd[a], Bq = sd[b], nx = Bq[0] - A[0], ny = Bq[1] - A[1], nz = Bq[2] - A[2], s = ((p[0] - (A[0] + Bq[0]) / 2) * nx + (p[1] - (A[1] + Bq[1]) / 2) * ny + (p[2] - (A[2] + Bq[2]) / 2) * nz) / (nx * nx + ny * ny + nz * nz); p[0] -= s * nx; p[1] -= s * ny; p[2] -= s * nz; };
    const rnd = (i, k) => [x0 + hash(i, seed + k) * (x1 - x0), y0 + hash(i, seed + k + 1) * (y1 - y0), z0 + hash(i, seed + k + 2) * (z1 - z0)];
    const gauss = (i, k) => hash(i, k) + hash(i, k + 1) + hash(i, k + 2) - 1.5;
    const X = [], Y = [], Z = [], T = [], CI = [], SP = [];
    const push = (p, type, i, sp) => { X.push(p[0]); Y.push(p[1]); Z.push(p[2]); T.push(type); SP.push(sp); CI.push(type === 2 && hash(i, seed + 11) < 0.15 ? 0 : hash(i, seed + 12) < 0.45 ? 1 : hash(i, seed + 13) < 0.5 ? 2 : 3); };
    // filaments (and the knots where they meet)
    for (let i = 0; i < o.fil; i++) {
      const p = rnd(i, 20);
      for (let it = 0; it < 5; it++) { near4(p[0], p[1], p[2]); const a = id[0], b = id[1], c = id[2]; for (let k = 0; k < 3; k++) { plane(p, a, b); plane(p, a, c); } }
      near4(p[0], p[1], p[2]); if (d[2] - d[0] > 4 || p[0] < x0 || p[0] > x1 || p[1] < y0 || p[1] > y1 || p[2] < z0 || p[2] > z1) continue;
      const knot = d[3] - d[0] < cell * 0.14, tube = o.tube * (knot ? 1.6 : 1);
      p[0] += gauss(i, 300) * tube; p[1] += gauss(i, 310) * tube; p[2] += gauss(i, 320) * tube;
      push(p, knot ? 2 : 1, i, 0);
    }
    // a sparse veil on the walls
    for (let i = 0; i < o.walls; i++) {
      const p = rnd(i, 40); near4(p[0], p[1], p[2]); const a = id[0], b = id[1]; plane(p, a, b); near4(p[0], p[1], p[2]);
      if (!((id[0] === a && id[1] === b) || (id[0] === b && id[1] === a))) continue;
      push(p, 0, i, 0);
    }
    // the special wall (the Great Wall): the face-on wall nearest o.special, densely sampled, shown when highlighted
    if (o.special) {
      const score = new Map(), [sx, sy, sz] = o.special;
      for (let i = 0; i < 300; i++) { near4(sx + gauss(i, 500) * 500, sy + gauss(i, 510) * 500, sz + gauss(i, 520) * 300); const a = Math.min(id[0], id[1]), b = Math.max(id[0], id[1]), A = sd[a], Bq = sd[b], L = Math.hypot(Bq[0] - A[0], Bq[1] - A[1], Bq[2] - A[2]); const k = a * 100000 + b; score.set(k, (score.get(k) || 0) + Math.abs(Bq[2] - A[2]) / L); }
      let best = -1, bs = -1; score.forEach((v, k) => { if (v > bs) { bs = v; best = k; } });
      const a = Math.floor(best / 100000), b = best % 100000;
      for (let i = 0; i < o.spCount; i++) {
        const p = [sx + (hash(i, 600) - 0.5) * 1800, sy + (hash(i, 601) - 0.5) * 1800, sz + (hash(i, 602) - 0.5) * 1800]; plane(p, a, b); near4(p[0], p[1], p[2]);
        if (!((id[0] === a && id[1] === b) || (id[0] === b && id[1] === a))) continue;
        const clump = 0.5 + 0.25 * Math.sin(p[0] * 0.006 + 1.3) * Math.sin(p[1] * 0.007 + 0.4) + 0.25 * Math.sin(p[2] * 0.008 + p[0] * 0.003); if (hash(i, 640) > clump * clump * Math.exp(-Math.pow(Math.hypot(p[0] - sx, p[1] - sy, p[2] - sz) / 650, 2))) continue;
        p[0] += gauss(i, 610) * 8; p[1] += gauss(i, 620) * 8; p[2] += gauss(i, 630) * 8; push(p, 0, i, 2);
      }
    }
    const F = (a) => Float32Array.from(a);
    return { n: X.length, x: F(X), y: F(Y), z: F(Z), type: Uint8Array.from(T), ci: Uint8Array.from(CI), sp: Uint8Array.from(SP) };
  }
  // draw3d(ctx,P,cam{x,y,z,yaw,pitch,f},{fog0,fog1,size,gain,add,ball,highlight}): projects a web3d set with depth
  // fog, near fade and size by distance; ball [x,y,z,r,soft] keeps a sphere; highlight 0..1 raises the special wall.
  function draw3d(ctx, Pt, cam, o = {}) {
    const cy = Math.cos(cam.yaw || 0), sy = Math.sin(cam.yaw || 0), cp = Math.cos(cam.pitch || 0), sp = Math.sin(cam.pitch || 0), f = cam.f || 760;
    const fog0 = o.fog0 ?? 1400, fog1 = o.fog1 ?? 2600, hl = o.highlight || 0, ball = o.ball;
    for (let i = 0; i < Pt.n; i++) {
      if (Pt.sp[i] === 2 && hl <= hash(i, 77)) continue;
      let dx = Pt.x[i] - cam.x, dy = Pt.y[i] - cam.y, dz = Pt.z[i] - cam.z;
      const rx = cy * dx - sy * dz, rz0 = sy * dx + cy * dz, ry = cp * dy - sp * rz0, rz = sp * dy + cp * rz0;
      if (rz < 30) continue;
      const X = W / 2 + f * rx / rz, Y = H / 2 + f * ry / rz; if (X < -10 || X > W + 10 || Y < -10 || Y > H + 10) continue;
      let a = clamp01((rz - 30) / 220) * (1 - clamp01((rz - fog0) / (fog1 - fog0)));
      if (ball) { const q = Math.hypot(Pt.x[i] - ball[0], Pt.y[i] - ball[1], Pt.z[i] - ball[2]); a *= 1 - clamp01((q - ball[3]) / ball[4]); }
      a *= Pt.type[i] === 2 ? 1 : Pt.type[i] === 1 ? 0.9 : Pt.sp[i] === 2 ? 0.5 + 0.6 * hl : 0.45;
      if (a <= 0.03) continue;
      const r = Math.max(0.5, Math.min(4, (Pt.type[i] === 2 ? 2.2 : 1.3) * f / rz * (o.size || 1)));
      if (Pt.sp[i] && hl > 0) batchDot(hash(i, 78) < 0.55 * hl ? 5 : Pt.ci[i], Math.min(1, a * (0.8 + 0.6 * hl)), X, Y, r * (1 + 0.3 * hl)); else batchDot(Pt.ci[i], Math.min(1, a * (o.gain || 1)), X, Y, r);
    }
    flushDots(ctx, { add: o.add });
  }

  // ---- Zel'dovich: early-universe ripples growing into the web ------------------------------------------------------
  // Each particle moves from its start q along a fixed direction, x = q + D * psi(q), psi from a smooth random
  // potential. At D = 0 the particles overlap into a smooth glow whose colour carries the faint ripples (the
  // afterglow); as D grows the dense regions draw together into filaments and the thin ones empty into voids.
  function zelModes(seed, n, lmin, lmax, dims) {
    const out = [];
    for (let i = 0; i < n; i++) {
      const lam = lmin * Math.pow(lmax / lmin, hash(i, seed)), k = TAU / lam, ph = hash(i, seed + 1) * TAU, A = Math.pow(lam, 1.15);
      if (dims === 2) { const th = hash(i, seed + 2) * TAU; out.push([k * Math.cos(th), k * Math.sin(th), 0, ph, A]); }
      else { const u = 2 * hash(i, seed + 2) - 1, th = hash(i, seed + 3) * TAU, s = Math.sqrt(1 - u * u); out.push([k * s * Math.cos(th), k * s * Math.sin(th), k * u, ph, A]); }
    }
    return out;
  }
  // zelField2d({region,spacing,seed,lmin,lmax,modes}): a 2D Zel'dovich particle sheet plus its afterglow grid (6 px
  // bins). Where there is no pixel canvas (offline capture) the glow is skipped and the particles still draw.
  function zelField2d(o) {
    const [rx, ry, rw, rh] = o.region, sp = o.spacing || 5, M = zelModes(o.seed || 3, o.modes || 44, o.lmin || 130, o.lmax || 520, 2);
    const nx = Math.floor(rw / sp), ny = Math.floor(rh / sp), N = nx * ny, qx = new Float32Array(N), qy = new Float32Array(N), px = new Float32Array(N), py = new Float32Array(N);
    let s2 = 0;
    for (let j = 0, k = 0; j < ny; j++) for (let i = 0; i < nx; i++, k++) {
      const x = rx + (i + 0.5 + (hash(k, 41) - 0.5) * 0.9) * sp, y = ry + (j + 0.5 + (hash(k, 42) - 0.5) * 0.9) * sp; let vx = 0, vy = 0;
      for (const [kx, ky, , ph, A] of M) { const s = Math.sin(kx * x + ky * y + ph); vx += A * kx * s; vy += A * ky * s; }
      qx[k] = x; qy[k] = y; px[k] = vx; py[k] = vy; s2 += vx * vx + vy * vy;
    }
    const norm = 1 / Math.sqrt(s2 / N), late = new Uint8Array(N);
    for (let k = 0; k < N; k++) { px[k] *= norm; py[k] *= norm; late[k] = hash(k, 51) < 0.04 ? 0 : hash(k, 52) < 0.45 ? 1 : hash(k, 53) < 0.5 ? 2 : 3; }
    // the glow grid: the linear density (the ripples, plus a finer texture that only the afterglow shows) per 6 px bin
    const bs = 6, gx = Math.ceil(rw / bs), gy = Math.ceil(rh / bs), lin = new Float32Array(gx * gy), fine = zelModes((o.seed || 3) + 99, 90, 30, 110, 2);
    let lmax = 0;
    for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) {
      const x = rx + (i + 0.5) * bs, y = ry + (j + 0.5) * bs; let de = 0, df = 0;
      for (const [kx, ky, , ph, A] of M) de += A * (kx * kx + ky * ky) * Math.cos(kx * x + ky * y + ph);
      for (const [kx, ky, , ph, A] of fine) df += A * (kx * kx + ky * ky) * Math.cos(kx * x + ky * y + ph);
      lin[j * gx + i] = de + 0.12 * df; lmax = Math.max(lmax, Math.abs(de + 0.12 * df));
    }
    for (let i = 0; i < lin.length; i++) lin[i] /= lmax;
    const pc = pixelCanvas(gx, gy);
    return { N, qx, qy, px, py, late, sp, rx, ry, bs, gx, gy, lin, cnt: new Float32Array(gx * gy), tmp: new Float32Array(gx * gy), cv: pc && pc.cv, g: pc && pc.g, img: pc && pc.img };
  }
  // zelBin(Z,D,dm): the particles' density per 6 px bin at growth D (blurred twice), into Z.cnt.
  function zelBin(Z, D, dm = 30) {
    const { gx, gy, bs, rx, ry, cnt, tmp } = Z; cnt.fill(0);
    for (let k = 0; k < Z.N; k++) { const i = Math.floor((Z.qx[k] + D * dm * Z.px[k] - rx) / bs), j = Math.floor((Z.qy[k] + D * dm * Z.py[k] - ry) / bs); if (i >= 0 && j >= 0 && i < gx && j < gy) cnt[j * gx + i]++; }
    for (let pass = 0; pass < 2; pass++) { // separable box blur, radius 1, twice
      for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) { const a = j * gx; tmp[a + i] = (cnt[a + Math.max(0, i - 1)] + cnt[a + i] + cnt[a + Math.min(gx - 1, i + 1)]) / 3; }
      for (let j = 0; j < gy; j++) for (let i = 0; i < gx; i++) cnt[j * gx + i] = (tmp[Math.max(0, j - 1) * gx + i] + tmp[j * gx + i] + tmp[Math.min(gy - 1, j + 1) * gx + i]) / 3;
    }
  }
  // zelEmptiest(Z,D,rad,test): the emptiest spot (lowest density over a disc of radius rad) among the bin centres that
  // pass test(x,y): where a void is. -> [x, y].
  function zelEmptiest(Z, D, rad, test) {
    zelBin(Z, D); const { gx, gy, bs, rx, ry, cnt } = Z, k = Math.round(rad / bs); let best = 1e9, bx = 0, by = 0;
    for (let j = k; j < gy - k; j += 2) for (let i = k; i < gx - k; i += 2) {
      const x = rx + (i + 0.5) * bs, y = ry + (j + 0.5) * bs; if (!test(x, y)) continue; let sum = 0;
      for (let b = -k; b <= k; b += 2) for (let a = -k; a <= k; a += 2) if (a * a + b * b <= k * k) sum += cnt[(j + b) * gx + i + a];
      if (sum < best) { best = sum; bx = x; by = y; }
    }
    return [bx, by];
  }
  // drawZel(ctx,Z,D,view,{dmax,r}): D 0..1 growth (dmax px of travel at 1). The glow: at D = 0 the afterglow, warm and
  // smooth with faint ripples; as D grows it hands over to the real density of the moving particles, which gathers
  // into the web while the thin regions empty. Dots on top give the grown web its galaxies.
  function drawZel(ctx, Z, D, view, o = {}) {
    const dm = o.dmax || 30, w = smooth5((D - 0.2) / 0.55), hs = smooth5(D / 0.45), dots = smooth5((D - 0.3) / 0.55);
    if (Z.img) {
      const { gx, gy, bs, rx, ry, cnt } = Z; zelBin(Z, D, dm);
      const mean = Z.N / (gx * gy), d = Z.img.data, amp = lerp(0.5, 1.7, smooth5(D / 0.35));
      for (let b = 0; b < gx * gy; b++) {
        const e = clamp01(0.5 + 0.5 * Z.lin[b] * amp), ea = lerp(0.55 + 0.35 * e, 0.25 + 0.75 * e * e, hs);
        // afterglow tones (violet -> rose -> warm), drifting toward the web's violet -> pink as the ripples deepen
        const er = lerp(e < 0.5 ? lerp(74, 192, e * 2) : lerp(192, 255, (e - 0.5) * 2), lerp(122, 255, e), hs), eg = lerp(e < 0.5 ? lerp(47, 64, e * 2) : lerp(64, 196, (e - 0.5) * 2), lerp(74, 150, e * e), hs), eb = lerp(e < 0.5 ? lerp(154, 138, e * 2) : lerp(138, 110, (e - 0.5) * 2), lerp(208, 215, e), hs);
        const rho = cnt[b] / mean, la = Math.pow(clamp01((rho - 0.25) / 2.6), 0.9), h = clamp01((rho - 1.2) / 3.5);
        const lr = rho < 1.2 ? 122 : lerp(255, 255, h), lg = rho < 1.2 ? 74 : lerp(122, 227, h), lb = rho < 1.2 ? 208 : lerp(209, 246, h);
        d[4 * b] = lerp(er, lr, w); d[4 * b + 1] = lerp(eg, lg, w); d[4 * b + 2] = lerp(eb, lb, w); d[4 * b + 3] = 255 * lerp(ea, 0.8 * la, w);
      }
      Z.g.putImageData(Z.img, 0, 0);
      ctx.save(); ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = 'high'; ctx.drawImage(Z.cv, rx, ry, gx * bs, gy * bs); ctx.restore();
    }
    if (dots > 0.02) {
      for (let k = 0; k < Z.N; k++) {
        if (hash(k, 55) > 0.6) continue;
        const x = Z.qx[k] + D * dm * Z.px[k], y = Z.qy[k] + D * dm * Z.py[k];
        if (x < view[0] || x > view[2] || y < view[1] || y > view[3]) continue;
        batchDot(Z.late[k], 0.5 * dots, x, y, 0.85 * (o.r || 1));
      }
      flushDots(ctx, { rect: true, add: true });
    }
  }
  // zelCube3d({L,n,seed,modes}): a Zel'dovich particle cube of side L (n^3 particles), for a simulation box.
  function zelCube3d(o) {
    const L = o.L, n = o.n, M = zelModes(o.seed || 5, o.modes || 36, L * 0.22, L * 0.8, 3), N = n * n * n;
    const q = new Float32Array(N * 3), p = new Float32Array(N * 3), ci = new Uint8Array(N); let s2 = 0, k = 0;
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) for (let c = 0; c < n; c++, k++) {
      const x = (a + hash(k, 1) * 0.6 - 0.3 + 0.5) / n * L - L / 2, y = (b + hash(k, 2) * 0.6 - 0.3 + 0.5) / n * L - L / 2, z = (c + hash(k, 3) * 0.6 - 0.3 + 0.5) / n * L - L / 2;
      let vx = 0, vy = 0, vz = 0; for (const [kx, ky, kz, ph, A] of M) { const s = Math.sin(kx * x + ky * y + kz * z + ph); vx += A * kx * s; vy += A * ky * s; vz += A * kz * s; }
      q[3 * k] = x; q[3 * k + 1] = y; q[3 * k + 2] = z; p[3 * k] = vx; p[3 * k + 1] = vy; p[3 * k + 2] = vz; s2 += vx * vx + vy * vy + vz * vz;
      ci[k] = hash(k, 9) < 0.45 ? 1 : hash(k, 10) < 0.5 ? 2 : 3;
    }
    const nm = 1 / Math.sqrt(s2 / N); for (let i = 0; i < N * 3; i++) p[i] *= nm;
    return { N, q, p, ci, L };
  }
  function cubeProject(cam, x, y, z) {
    const cy = Math.cos(cam.yaw), sy = Math.sin(cam.yaw), cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    const rx = cy * x - sy * z, rz0 = sy * x + cy * z, ry = cp * y - sp * rz0, rz = sp * y + cp * rz0 + cam.dist;
    return [cam.cx + cam.f * rx / rz, cam.cy + cam.f * ry / rz, rz];
  }
  // drawZelCube(ctx,Z,D,cam{yaw,pitch,dist,f,cx,cy},{dmax,r}): a zelCube3d at growth D inside its wire box (back edges
  // faint, front edges bright). Returns the eight projected corners.
  function drawZelCube(ctx, Z, D, cam, o = {}) {
    const L = Z.L / 2, dm = o.dmax || 40, corners = [];
    for (let i = 0; i < 8; i++) corners.push(cubeProject(cam, i & 1 ? L : -L, i & 2 ? L : -L, i & 4 ? L : -L));
    const edges = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
    const zmid = cam.dist;
    ctx.save(); ctx.lineWidth = 1.6;
    edges.forEach(([a, b]) => { const back = (corners[a][2] + corners[b][2]) / 2 > zmid; if (!back) return; ctx.strokeStyle = rgbaK(P.cyan, 0.22); ctx.beginPath(); ctx.moveTo(corners[a][0], corners[a][1]); ctx.lineTo(corners[b][0], corners[b][1]); ctx.stroke(); });
    ctx.restore();
    for (let k = 0; k < Z.N; k++) {
      const x = Math.max(-L, Math.min(L, Z.q[3 * k] + D * dm * Z.p[3 * k])), y = Math.max(-L, Math.min(L, Z.q[3 * k + 1] + D * dm * Z.p[3 * k + 1])), z = Math.max(-L, Math.min(L, Z.q[3 * k + 2] + D * dm * Z.p[3 * k + 2]));
      const [X, Y, rz] = cubeProject(cam, x, y, z), depth = clamp01((rz - (cam.dist - L * 1.6)) / (L * 3.2));
      batchDot(Z.ci[k], (0.42 + 0.25 * smooth5(D)) * (1 - 0.55 * depth), X, Y, (1.25 + 0.4 * (1 - depth)) * (o.r || 1));
    }
    flushDots(ctx, { add: true });
    ctx.save(); ctx.lineWidth = 2;
    edges.forEach(([a, b]) => { const back = (corners[a][2] + corners[b][2]) / 2 > zmid; if (back) return; ctx.strokeStyle = rgbaK(P.cyan, 0.6); ctx.beginPath(); ctx.moveTo(corners[a][0], corners[a][1]); ctx.lineTo(corners[b][0], corners[b][1]); ctx.stroke(); });
    ctx.restore();
    return corners;
  }

  // ---- our galaxy's band, from inside -------------------------------------------------------------------------------
  // milkyBand(ctx,{x,y,angle,width,t}): our galaxy's band across the sky, seen from inside: a soft glowing band of
  // thousands of stars with dark dust lanes along its middle (that drift slowly with t).
  const BAND = once(() => { const st = []; for (let i = 0; i < 9000; i++) { const u = (hash(i, 501) - 0.5) * 2200, g = (hash(i, 502) + hash(i, 503) + hash(i, 504) - 1.5) * 1.4; st.push([u, g, hash(i, 505), hash(i, 506)]); } return st; });
  function milkyBand(ctx, o) {
    const w = o.width || 120;
    ctx.save(); ctx.translate(o.x, o.y); ctx.rotate(o.angle);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createLinearGradient(0, -w * 1.6, 0, w * 1.6);
    g.addColorStop(0, 'rgba(160,140,255,0)'); g.addColorStop(0.3, 'rgba(160,140,255,.10)'); g.addColorStop(0.5, 'rgba(255,226,190,.24)'); g.addColorStop(0.7, 'rgba(160,140,255,.10)'); g.addColorStop(1, 'rgba(160,140,255,0)');
    ctx.fillStyle = g; ctx.fillRect(-1300, -w * 1.6, 2600, w * 3.2); ctx.restore();
    BAND().forEach(([u, v, a, b]) => batchDot(b < 0.15 ? 5 : b < 0.5 ? 7 : 3, (0.35 + 0.6 * a) * (1 - Math.abs(v) / 2.4), u, v * w * 0.55, 0.5 + 0.9 * a * a));
    flushDots(ctx, { add: true });
    ctx.lineCap = 'round';
    [[2, 46, 0.08], [0, 30, 0.1], [4, 16, 0.12], [-10, 8, 0.1], [12, 6, 0.09]].forEach(([off, lw, al], j) => {
      ctx.strokeStyle = rgbaK('#0a0820', al); ctx.lineWidth = lw; ctx.beginPath();
      for (let u = -1300; u <= 1300; u += 20) { const v = off + 9 * Math.sin(u * 0.004 + j * 0.7 + (o.t || 0) * 0.02) + 4 * Math.sin(u * 0.013 + j * 1.9); if (u === -1300) ctx.moveTo(u, v); else ctx.lineTo(u, v); }
      ctx.stroke();
    });
    ctx.restore();
  }

  // ---- cosmic flows -------------------------------------------------------------------------------------------------
  // flowField({vel,stop,cols,rows,origin,cell,steps,step,seed,minPoints}): streamlines of a smooth velocity field
  // vel(x,y) -> [vx,vy], one per jittered grid cell (38 x 22 cells of 80 x 72 from [-200,-60] by default), traced
  // in 9 px steps until stop(x,y). -> {lines:[{pts,off,sp}]}.
  function flowField(o) {
    const cols = o.cols ?? 38, rows = o.rows ?? 22, [x0, y0] = o.origin || [-200, -60], [dx, dy] = o.cell || [80, 72], steps = o.steps ?? 80, step = o.step ?? 9, seed = o.seed ?? 701, lines = [];
    for (let gy = 0; gy < rows; gy++) for (let gx = 0; gx < cols; gx++) {
      const k = gy * cols + gx; let x = x0 + (gx + hash(k, seed)) * dx, y = y0 + (gy + hash(k, seed + 1)) * dy; const pts = [[x, y]];
      for (let s = 0; s < steps; s++) { const [vx, vy] = o.vel(x, y), m = Math.hypot(vx, vy) || 1; x += step * vx / m; y += step * vy / m; pts.push([x, y]); if (o.stop && o.stop(x, y)) break; }
      if (pts.length > (o.minPoints ?? 12)) lines.push({ pts, off: hash(k, seed + 2), sp: 0.6 + 0.6 * hash(k, seed + 3) });
    }
    return { lines };
  }
  // drawFlowLines(ctx,F,t,view,scale): a flowField's streamlines drawn faint, with dots gliding along them, inside the
  // current transform (scale = its zoom, so lines and dots keep their screen size).
  function drawFlowLines(ctx, F, t, v, scale = 1) {
    const kr = 1 / Math.sqrt(scale);
    ctx.strokeStyle = rgbaK('#6fb7ff', 0.13); ctx.lineWidth = 1.4 / scale; ctx.beginPath();
    F.lines.forEach(({ pts }) => { if (pts[0][0] < v[0] - 400 || pts[0][0] > v[2] + 400) return; pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); }); ctx.stroke();
    F.lines.forEach(({ pts, off, sp }) => {
      for (const ph of [0, 0.5]) {
        const u = ((t * 0.045 * sp + off + ph) % 1) * (pts.length - 1), i = Math.floor(u), f = u - i, p = pts[i], q = pts[Math.min(pts.length - 1, i + 1)], x = lerp(p[0], q[0], f), y = lerp(p[1], q[1], f);
        if (x < v[0] || x > v[2] || y < v[1] || y > v[3]) continue;
        for (let k = 0; k < 4; k++) { const j = Math.max(0, i - k); batchDot(k ? 4 : 7, (k ? 0.5 / k : 0.95) * clamp01(u / 3) * clamp01((pts.length - 1 - u) / 3), k ? pts[j][0] : x, k ? pts[j][1] : y, (k ? 1.4 : 2.1) * kr); }
      }
    });
    flushDots(ctx, { add: true });
  }

  // ---- star-forming knots -------------------------------------------------------------------------------------------
  // armPoint(i,seed,x,y,r,arms,rot,tilt): point i ON a galaxy()'s spiral arms (same arm curve, rot and tilt), in
  // screen space, for star-forming knots, new-star births and the ultraviolet look.
  function armPoint(i, seed, x, y, r, arms, rot, tilt) {
    const a = i % arms, th = 2.72 + 4.1 * hash(i, seed), rad = r * 0.14 * Math.exp(0.28 * th);
    const ang = th + (a * TAU) / arms + (hash(i, seed + 1) - 0.5) * 0.3;
    const px = Math.cos(ang) * rad, py = Math.sin(ang) * rad * tilt;
    return [x + Math.cos(rot) * px - Math.sin(rot) * py, y + Math.sin(rot) * px + Math.cos(rot) * py];
  }
  // knotLight(ctx,x,y,size,strength,color,spread): one bright knot (a small light source).
  function knotLight(ctx, x, y, size, strength, color, spread = 0.22) {
    light(ctx, { x, y, size, strength: Math.max(0, Math.min(2, strength)), color, spread });
  }
  // starBirth(ctx,t,tb,x,y,size,color,steady): a new star switching on at tb: a flash that settles to a steady knot.
  function starBirth(ctx, t, tb, x, y, size, color, steady = 0.75) {
    if (t < tb) return; const u = seg(t, tb, tb + 1.1);
    knotLight(ctx, x, y, size * (0.4 + 0.6 * settle(seg(t, tb, tb + 0.35))), steady + (1.4 - steady) * (1 - easeOut(u)), color, 0.22 + 0.5 * (1 - easeOut(u)));
  }

  // ---- survey maps, old and new -------------------------------------------------------------------------------------
  // surveyMap({seed,cells,wall,knot,count,samples,hole,cell}): one patch of sky as galaxy points on the web with a
  // round hole (hole [x,y,r,stretch,edge]), plus the old coarse survey's cells (bright galaxies only, a sample of
  // them, binned into cell x cell squares). -> {pts:[{x,y,b,s,c}], cells:[{x,y,n}], cell}.
  function surveyMap(o = {}) {
    const seed = o.seed ?? 61, cells = o.cells ?? 46, wall = o.wall ?? 10, knotW = o.knot ?? 22, count = o.count ?? 1700, tries = o.samples ?? 70000, CELL = o.cell ?? 24;
    const [hx, hy, hr, hsx, hedge] = o.hole || [640, 360, 220, 1.3, 110];
    const seeds = []; for (let i = 0; i < cells; i++) seeds.push([hash(i, seed) * 1480 - 100, hash(i, seed + 1) * 920 - 100]);
    const pts = [];
    for (let i = 0; i < tries && pts.length < count; i++) {
      const x = hash(i, seed + 2) * W, y = hash(i, seed + 3) * H, d = Math.hypot((x - hx) / hsx, y - hy), keep = clamp01((d - hr) / hedge);
      if (keep <= 0) continue;
      let d1 = 1e9, d2 = 1e9, d3 = 1e9;
      for (const [sx, sy] of seeds) { const e = Math.hypot(x - sx, y - sy); if (e < d1) { d3 = d2; d2 = d1; d1 = e; } else if (e < d2) { d3 = d2; d2 = e; } else if (e < d3) d3 = e; }
      const g = d2 - d1; if (g > wall) continue;
      const knot = d3 - d1 < knotW; if (hash(i, seed + 4) > keep * (1 - g / wall) * (knot ? 1 : 0.7)) continue;
      pts.push({ x, y, b: hash(i, seed + 5), s: hash(i, seed + 6), c: hash(i, seed + 7) });
    }
    const m = new Map();
    pts.forEach((p) => { if (p.b < 0.8 || p.s > 0.6) return; const k = Math.floor(p.x / CELL) + ',' + Math.floor(p.y / CELL); m.set(k, (m.get(k) || 0) + 1); });
    const old = [...m.entries()].map(([k, n]) => { const [cx, cy] = k.split(',').map(Number); return { x: cx * CELL, y: cy * CELL, n }; });
    return { pts, cells: old, cell: CELL };
  }
  // drawOldMap(ctx,M,t,scanX): the old coarse survey map (warm archival family): a grid, bright cells filled only
  // left of the scan line scanX, the scan glowing as it passes.
  function drawOldMap(ctx, M, t, scanX = W + 99) {
    const CELL = M.cell;
    ctx.fillStyle = '#1b120b'; ctx.fillRect(-200, -200, W + 400, H + 400);
    const g = ctx.createRadialGradient(640, 300, 0, 640, 300, 760); g.addColorStop(0, 'rgba(90,58,28,.35)'); g.addColorStop(1, 'rgba(90,58,28,0)'); ctx.fillStyle = g; ctx.fillRect(-200, -200, W + 400, H + 400);
    ctx.fillStyle = 'rgba(232,160,64,.09)';
    for (let x = 0; x <= W; x += CELL) ctx.fillRect(x, 0, 1, H);
    for (let y = 0; y <= H; y += CELL) ctx.fillRect(0, y, W, 1);
    M.cells.forEach((c) => { if (c.x + CELL > scanX) return; ctx.fillStyle = rgbaK('#e8a040', 0.32 + 0.24 * Math.min(c.n, 3)); ctx.fillRect(c.x + 2, c.y + 2, CELL - 3, CELL - 3); });
    if (scanX > 0 && scanX < W) { const sg = ctx.createLinearGradient(scanX - 40, 0, scanX, 0); sg.addColorStop(0, 'rgba(255,199,90,0)'); sg.addColorStop(1, 'rgba(255,199,90,.5)'); ctx.fillStyle = sg; ctx.fillRect(scanX - 40, 0, 40, H); ctx.fillStyle = 'rgba(255,220,150,.9)'; ctx.fillRect(scanX - 1, 0, 2, H); }
  }
  // drawNewMap(ctx,M,t): the same patch as a modern map: night ground, a faint grid, every galaxy a twinkling dot.
  function drawNewMap(ctx, M, t) {
    const CELL = M.cell;
    S().ground(ctx, I, { family: 'night', t }); ctx.fillStyle = 'rgba(5,4,26,.45)'; ctx.fillRect(-200, -200, W + 400, H + 400);
    ctx.fillStyle = 'rgba(201,198,255,.05)';
    for (let x = 0; x <= W; x += CELL) ctx.fillRect(x, 0, 1, H);
    for (let y = 0; y <= H; y += CELL) ctx.fillRect(0, y, W, 1);
    M.pts.forEach((p, i) => { ctx.fillStyle = p.c < 0.45 ? '#ff7ad1' : p.c < 0.7 ? '#9d7bff' : '#ffc4ec'; ctx.globalAlpha = 0.45 + 0.45 * p.b * (0.75 + 0.25 * Math.sin(t * (0.8 + p.s) + i)); disk0(ctx, p.x, p.y, 0.7 + 1.4 * p.b); });
    ctx.globalAlpha = 1;
  }

  // ---- night sky from a planet's surface ----------------------------------------------------------------------------
  const SKYSTARS = once(() => { const a = []; for (let i = 0; i < 5200; i++) a.push({ x: hash(i, 201) * W, y: -460 + hash(i, 202) * 1180, b: hash(i, 203), c: hash(i, 204), ph: hash(i, 205) * TAU, sel: hash(i, 206) }); return a; });
  const SKY_BANDS = { earth: { a: [0, 470], b: [W, 290], w: 110, glow: 0.12, base: 0.11, inBand: 0.22 }, void: { a: [0, 540], b: [W, 360], w: 115, glow: 0.3, base: 0.014, inBand: 0.9 } };
  function bandDist(B, x, y) { const [ax, ay] = B.a, [bx, by] = B.b, dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy); return Math.abs((x - ax) * dy - (y - ay) * dx) / L; }
  // nightSky(ctx,t,band,oy,ox): the night sky from a planet's surface: a band of its own galaxy (stars + glow) on a
  // dark ground. band 'earth' (a faint band in a starry sky), 'void' (a bright band, almost nothing else) or
  // {a,b,w,glow,base,inBand}; oy tilts the view (content moves down), ox pans.
  function nightSky(ctx, t, kind, oy = 0, ox = 0) {
    const B = typeof kind === 'string' ? SKY_BANDS[kind] : kind;
    S().ground(ctx, I, { family: 'night', t }); ctx.fillStyle = 'rgba(4,3,22,.55)'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(ox, oy);
    // the band's glow
    const [ax, ay] = B.a, [bx, by] = B.b, ang = Math.atan2(by - ay, bx - ax);
    ctx.save(); ctx.translate((ax + bx) / 2, (ay + by) / 2); ctx.rotate(ang);
    const g = ctx.createLinearGradient(0, -B.w * 1.6, 0, B.w * 1.6); g.addColorStop(0, 'rgba(160,150,255,0)'); g.addColorStop(0.5, rgbaK('#c9c0ff', B.glow)); g.addColorStop(1, 'rgba(160,150,255,0)');
    ctx.fillStyle = g; ctx.fillRect(-900, -B.w * 1.6, 1800, B.w * 3.2);
    const g2 = ctx.createLinearGradient(0, -B.w * 0.5, 0, B.w * 0.5); g2.addColorStop(0, 'rgba(255,236,210,0)'); g2.addColorStop(0.5, rgbaK('#ffe8d0', B.glow * 0.6)); g2.addColorStop(1, 'rgba(255,236,210,0)');
    ctx.fillStyle = g2; ctx.fillRect(-900, -B.w * 0.5, 1800, B.w); ctx.restore();
    SKYSTARS().forEach((s) => {
      const d = bandDist(B, s.x, s.y), p = B.base + B.inBand * Math.exp(-Math.pow(d / B.w, 2)); if (s.sel > p) return;
      const sy = s.y + oy; if (sy < -10 || sy > H + 10) return;
      ctx.fillStyle = s.c < 0.15 ? '#ffd9b0' : s.c < 0.3 ? '#b9d4ff' : '#e6e3ff';
      const inb = Math.exp(-Math.pow(d / B.w, 2)); ctx.globalAlpha = (0.3 + 0.7 * s.b) * (0.55 + 0.45 * Math.sin(t * (0.7 + 1.6 * s.c) + s.ph)); disk0(ctx, s.x, s.y, 0.55 + (1.2 + 0.6 * inb) * s.b * s.b);
    });
    ctx.globalAlpha = 1; ctx.restore();
  }
  // horizonSilhouette(ctx,kind,oy,h0): the ground's dark silhouette at height h0: 'earth' = rolling hills and pines,
  // anything else = a rocky world's jagged ridge.
  function horizonSilhouette(ctx, kind, oy = 0, h0 = 610) {
    ctx.save(); ctx.translate(0, oy); ctx.fillStyle = '#05041a'; ctx.beginPath(); ctx.moveTo(-10, H + 40);
    if (kind === 'earth') {
      for (let x = -10; x <= W + 10; x += 8) ctx.lineTo(x, h0 + 22 * Math.sin(x / 190 + 0.6) + 12 * Math.sin(x / 71 + 2));
      ctx.lineTo(W + 10, H + 40); ctx.fill();
      for (let i = 0; i < 70; i++) { const x = hash(i, 301) * W, base = h0 + 22 * Math.sin(x / 190 + 0.6) + 12 * Math.sin(x / 71 + 2) + 4, hh = 18 + 30 * hash(i, 302), ww = hh * 0.36; ctx.beginPath(); ctx.moveTo(x - ww, base); ctx.lineTo(x, base - hh); ctx.lineTo(x + ww, base); ctx.fill(); }
    } else {
      for (let k = 0; k <= 34; k++) { const x = -10 + k * 40, y = h0 + 12 - 46 * hash(k, 311) * hash(k, 312) - (k === 9 ? 70 : k === 10 ? 40 : 0); ctx.lineTo(x, y); }
      ctx.lineTo(W + 10, H + 40); ctx.fill();
    }
    ctx.restore();
  }
  // observatoryDome(ctx,x,y,w,slit): an observatory dome silhouette (base centre x,y, width w) whose slit opens
  // (0..1) onto warm light.
  function observatoryDome(ctx, x, y, w, slit) {
    const r = w / 2, bh = w * 0.42;
    ctx.save(); ctx.fillStyle = '#0c0a2a'; ctx.fillRect(x - r, y - bh, w, bh);
    ctx.fillStyle = '#131040'; ctx.beginPath(); ctx.arc(x, y - bh, r, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(201,198,255,.28)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y - bh, r - 1, Math.PI * 1.05, Math.PI * 1.45); ctx.stroke();
    if (slit > 0) {
      const sw = w * 0.13 * easeOut(slit); ctx.fillStyle = '#ffc75a'; ctx.beginPath(); ctx.rect(x - sw / 2 + r * 0.18, y - bh - r * 0.97, sw, r * 0.97); ctx.fill();
      light(ctx, { x: x + r * 0.18, y: y - bh - r * 0.5, size: 3 + 3 * slit, strength: 0.8 * slit, color: '#ffc75a', spread: 0.5 });
    }
    ctx.restore();
  }
  // rockyPlanet(ctx,x,y,r,{theta,phase,seed}): a small airless rocky world lit from angle theta (screen radians, the
  // direction TO the star); phase 0 = fully lit, 1 = its night side to us. Craters stay fixed on the surface.
  function rockyPlanet(ctx, x, y, r, o = {}) {
    const th = o.theta ?? 0, p = o.phase ?? 0.5, seed = o.seed ?? 5;
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = '#120d24'; disk0(ctx, 0, 0, r);
    ctx.save(); ctx.beginPath(); ctx.arc(0, 0, r, 0, TAU); ctx.clip();
    for (let i = 0; i < 10; i++) { const a = hash(i, seed) * TAU, d = r * 0.8 * Math.sqrt(hash(i, seed + 1)), cr = r * (0.06 + 0.12 * hash(i, seed + 2)); ctx.fillStyle = 'rgba(30,22,52,.8)'; ctx.beginPath(); ctx.ellipse(Math.cos(a) * d, Math.sin(a) * d, cr, cr * 0.8, a, 0, TAU); ctx.fill(); }
    ctx.rotate(th); ctx.beginPath(); ctx.arc(0, 0, r, -Math.PI / 2, Math.PI / 2, false); const k = Math.cos(Math.PI * clamp01(p));
    if (k >= 0) ctx.ellipse(0, 0, Math.max(0.01, k * r), r, 0, Math.PI / 2, 1.5 * Math.PI, false); else ctx.ellipse(0, 0, Math.max(0.01, -k * r), r, 0, Math.PI / 2, -Math.PI / 2, true);
    ctx.closePath(); ctx.clip(); ctx.rotate(-th);
    const lx = Math.cos(th) * r * 0.5, ly = Math.sin(th) * r * 0.5, g = ctx.createRadialGradient(lx, ly, r * 0.05, 0, 0, r * 1.05);
    g.addColorStop(0, '#f0b27a'); g.addColorStop(0.5, '#c06a3e'); g.addColorStop(1, '#6e3426'); ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
    for (let i = 0; i < 10; i++) {
      const a = hash(i, seed) * TAU, d = r * 0.8 * Math.sqrt(hash(i, seed + 1)), cr = r * (0.06 + 0.12 * hash(i, seed + 2)), cx = Math.cos(a) * d, cy = Math.sin(a) * d;
      ctx.fillStyle = 'rgba(96,40,28,.55)'; ctx.beginPath(); ctx.ellipse(cx, cy, cr, cr * 0.8, a, 0, TAU); ctx.fill();
      ctx.strokeStyle = 'rgba(255,214,170,.45)'; ctx.lineWidth = Math.max(1, r * 0.012); ctx.beginPath(); ctx.ellipse(cx, cy, cr, cr * 0.8, a, th + 2.2, th + 4.1); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,214,170,.7)'; ctx.lineWidth = Math.max(1.5, r * 0.02); ctx.beginPath(); ctx.arc(0, 0, r, th - 1.25, th + 1.25); ctx.stroke();
    ctx.strokeStyle = 'rgba(201,198,255,.16)'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(0, 0, r, th + Math.PI - 1.4, th + Math.PI + 1.4); ctx.stroke();
    ctx.restore();
  }

  // ---- old light ----------------------------------------------------------------------------------------------------
  // lightRoad(ctx,pt,head,{dots,roadFrom,roadTo,road,color,size,trail}): the long road light travels: a dotted road
  // along pt(k) (k 0 = source, 1 = destination) and a photon head at k = head with its trail and light (head outside
  // 0..1 = no photon). roadFrom/roadTo limit the dotted road; road: false hides it.
  function lightRoad(ctx, pt, head, o = {}) {
    const n = o.dots || 60, r0 = o.roadFrom ?? 0, r1 = o.roadTo ?? 1, sz = o.size || 1, col = o.color || '#ffe8a0';
    if (o.road !== false) for (let i = 0; i <= n; i++) { const k = i / n; if (k < r0 || k > r1) continue; const [x, y] = pt(k); ctx.fillStyle = rgbaK('#fff1cf', 0.15 + 0.25 * (i % 2)); diskE(ctx, x, y, 1.6 * Math.max(1, sz * 0.8)); }
    if (head < 0 || head > 1) return;
    for (let i = 0; i < 26; i++) { const k = head - i * 0.006 * (o.trail || 1); if (k < 0) break; const [x, y] = pt(k); ctx.fillStyle = rgbaK(col, 0.9 * (1 - i / 26)); diskE(ctx, x, y, 7 * sz * (1 - i / 30)); }
    const [hx, hy] = pt(head); light(ctx, { x: hx, y: hy, size: 8 * sz, strength: 1.1, color: col });
  }
  // earth(..., {deepTime: true, ice, green, spin}): Earth through deep time. ice 0..1 = ice sheets from the poles to
  // the equator (1 = the frozen Earth), green 0..1 = bare land to forests, spin turns land and clouds. Same light,
  // atmosphere, terminator, cities and rim as earth().
  function earthDeep(ctx, x, y, r, o) {
    const ice = clamp01(o.ice ?? 0), green = clamp01(o.green ?? 1), spin = o.spin || 0;
    const lx0 = o.lx ?? -1, ly0 = o.ly ?? -1, L = Math.hypot(lx0, ly0) || 1, lx = lx0 / L, ly = ly0 / L;
    const ag = ctx.createRadialGradient(x, y, r * 0.96, x, y, r * 1.12); ag.addColorStop(0, rgbaK(mixK('#6fd8ff', '#dff3ff', ice), 0.55)); ag.addColorStop(1, rgbaK('#6fd8ff', 0));
    ctx.fillStyle = ag; diskE(ctx, x, y, r * 1.12);
    ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.clip();
    const g = ctx.createRadialGradient(x + lx * r * 0.4, y + ly * r * 0.4, r * 0.05, x, y, r * 1.05);
    g.addColorStop(0, '#62d6ff'); g.addColorStop(0.55, '#1f78e6'); g.addColorStop(1, '#16409c'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    const wrap = (a) => ((a + spin + 1.5) % 3 + 3) % 3 - 1.5;
    const blobs = [[-0.35, -0.15, 0.42, 0.3], [0.3, 0.2, 0.33, -0.4], [-0.05, 0.55, 0.26, 0.2], [0.45, -0.45, 0.2, 0.9], [1.05, 0.05, 0.3, 0.5], [-1.1, 0.3, 0.28, -0.2]];
    blobs.forEach(([a, b, c, rot], k) => { ctx.fillStyle = mixK(k % 2 ? '#8a7258' : '#9c8466', k % 2 ? '#3fb36a' : '#55c46f', green); ctx.beginPath(); ctx.ellipse(x + wrap(a) * r, y + b * r, c * r, c * r * 0.62, rot, 0, TAU); ctx.fill(); });
    if (ice > 0) {
      const yE = r * Math.sin((1 - ice) * Math.PI / 2) - r * 0.12 * Math.pow(ice, 8), wa = clamp01((1 - ice) * 6), wave = (px) => wa * r * (0.035 * Math.sin(px / r * 9 + 1.3 + spin * 3) + 0.02 * Math.sin(px / r * 23 + spin * 5));
      // each cap is its own clip (two subpaths in one clip cancel where they overlap)
      [-1, 1].forEach((d) => {
        ctx.save(); ctx.beginPath(); ctx.moveTo(x - r - 2, y + d * (r + 2));
        for (let i = 0; i <= 48; i++) { const px = -r + (2 * r * i) / 48; ctx.lineTo(x + px, y + d * yE + (d < 0 ? wave(px) : -wave(px + 0.7 * r))); }
        ctx.lineTo(x + r + 2, y + d * (r + 2)); ctx.closePath(); ctx.clip();
        const f = ctx.createRadialGradient(x + lx * r * 0.4, y + ly * r * 0.4, r * 0.05, x, y, r * 1.05);
        f.addColorStop(0, '#ffffff'); f.addColorStop(0.55, '#d8ecff'); f.addColorStop(1, '#8fb2ea'); ctx.fillStyle = f; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
        blobs.forEach(([a, b, c, rot]) => { ctx.fillStyle = rgbaK('#ffffff', 0.85); ctx.beginPath(); ctx.ellipse(x + wrap(a) * r, y + b * r, c * r, c * r * 0.62, rot, 0, TAU); ctx.fill(); });
        ctx.restore();
      });
    }
    ctx.lineCap = 'round';
    for (let k = 0; k < 14; k++) { const cx = x + (((hash(k, 93) - 0.5) * 1.7 + spin * 0.6 + 1.6) % 1.7 + 1.7) % 1.7 * r - 0.85 * r, cy = y + (hash(k, 95) - 0.5) * 1.7 * r, w = r * (0.12 + 0.22 * hash(k, 91)); ctx.strokeStyle = rgbaK('#ffffff', 0.6 - 0.1 * ice); ctx.lineWidth = Math.max(1.2, r * (0.012 + 0.014 * hash(k, 92))); ctx.beginPath(); ctx.ellipse(cx, cy, w, w * 0.35, (hash(k, 94) - 0.5) * 0.8, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke(); }
    const tg = ctx.createLinearGradient(x + lx * r, y + ly * r, x - lx * r, y - ly * r);
    tg.addColorStop(0, 'rgba(5,4,26,0)'); tg.addColorStop(0.45, 'rgba(5,4,26,0.05)'); tg.addColorStop(0.62, 'rgba(5,4,26,0.72)'); tg.addColorStop(1, 'rgba(5,4,26,0.9)');
    ctx.fillStyle = tg; ctx.fillRect(x - r, y - r, 2 * r, 2 * r);
    if (o.cities) for (let i = 0; i < o.cities; i++) {
      const a = hash(i, 61) * TAU, rr = r * Math.sqrt(hash(i, 62)), px = x + Math.cos(a) * rr, py = y + Math.sin(a) * rr;
      const night = -((px - x) * lx + (py - y) * ly) / r; if (night < 0.15) continue;
      ctx.fillStyle = rgbaK('#ffd27a', Math.min(1, (night - 0.15) * 2) * (0.5 + 0.5 * hash(i, 63))); diskE(ctx, px, py, 0.7 + 1.5 * hash(i, 64));
    }
    ctx.restore();
    ctx.save(); ctx.strokeStyle = rgbaK(mixK('#a9ecff', '#f2fbff', ice), 0.75); ctx.lineWidth = Math.max(1.5, r * 0.018); const a0 = Math.atan2(ly, lx); ctx.beginPath(); ctx.arc(x, y, r, a0 - 1.2, a0 + 1.2); ctx.stroke(); ctx.restore();
  }
  // voidPatch(ctx,cx,cy,R,{seed,n,spread,sx,scale,spin,t}): a void seen from far away: a dark heart of radius R with a
  // few faint galaxies inside, galaxies crowding back beyond it; spin * t turns each galaxy slowly (time passing).
  function voidPatch(ctx, cx, cy, R, o = {}) {
    const seed = o.seed || 7, n = o.n || 110, spread = o.spread || 2.6, sx = o.sx || 1.2, sc = o.scale || 1, turn = (o.spin || 0) * (o.t || 0);
    const g = ctx.createRadialGradient(cx, cy, R * 0.15, cx, cy, R * 1.5);
    g.addColorStop(0, 'rgba(3,2,14,.85)'); g.addColorStop(0.7, 'rgba(3,2,14,.5)'); g.addColorStop(1, 'rgba(3,2,14,0)');
    ctx.fillStyle = g; ctx.fillRect(cx - R * 1.6 * sx, cy - R * 1.6, R * 3.2 * sx, R * 3.2);
    for (let i = 0; i < n; i++) {
      const ang = hash(i, seed) * TAU, d = R * (0.1 + spread * Math.sqrt(hash(i, seed + 1))), inside = d < R;
      if (inside && hash(i, seed + 5) > 0.12) continue;
      const h = hash(i, seed + 2), h2 = hash(i, seed + 3);
      const r = sc * (inside ? 2 + 2 * h2 : h < 0.08 ? 12 + 12 * h2 : h < 0.35 ? 5 + 5 * h2 : 2 + 2.5 * h2);
      galaxy(ctx, cx + Math.cos(ang) * d * sx, cy + Math.sin(ang) * d, r, { kind: hash(i, seed + 4) < 0.3 ? 'elliptical' : 'spiral', rot: hash(i, seed + 6) * TAU + turn * (hash(i, seed + 8) - 0.3), tilt: 0.35 + 0.6 * hash(i, seed + 7), seed: i + seed, alpha: inside ? 0.6 : 0.9 });
    }
  }
  // galaxy(..., {kind: 'young', seed, glow}): an early, clumpy galaxy as the deepest pictures show it: a few hot knots
  // in a loose warm haze, no arms yet.
  function youngGalaxy(ctx, x, y, r, o = {}) {
    const seed = o.seed || 1, gl = o.glow ?? 1;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * 1.3); g.addColorStop(0, rgbaK('#ff9a6a', 0.45 * gl)); g.addColorStop(0.6, rgbaK('#d2459c', 0.18 * gl)); g.addColorStop(1, rgbaK('#d2459c', 0));
    ctx.fillStyle = g; diskE(ctx, x, y, r * 1.3);
    const n = 4 + Math.floor(hash(seed, 3) * 4) + Math.floor(r / 14);
    for (let i = 0; i < n; i++) {
      const a = hash(i, seed + 11) * TAU, d = r * 0.85 * Math.sqrt(hash(i, seed + 12)), kx = x + Math.cos(a) * d, ky = y + Math.sin(a) * d * 0.8, kr = Math.max(0.8, r * (0.06 + 0.09 * hash(i, seed + 13)));
      ctx.fillStyle = hash(i, seed + 14) < 0.35 ? '#7fd0ff' : hash(i, seed + 14) < 0.7 ? '#ffb36b' : '#ff7ab8'; diskE(ctx, kx, ky, kr);
      ctx.fillStyle = rgbaK('#fff1cf', 0.45); diskE(ctx, kx, ky, kr * 0.35);
    }
    if (r > 10) light(ctx, { x, y, size: Math.max(2, r * 0.12), strength: Math.min(1, 0.3 + r / 120) * gl, color: '#ffb36b', spread: Math.min(1, r / 70) });
  }
  // The cosmic background glow as an illustrative mottled texture (not measured sky data): oldLightNoise(u,v) is the
  // field, oldLightRamp(v) maps 0..1 to its colours, oldLightTexture() a 256 x 144 canvas of it (null without one).
  function vnoise(u, v, seed) {
    const xi = Math.floor(u), yi = Math.floor(v), fx = u - xi, fy = v - yi, sm = (q) => q * q * (3 - 2 * q);
    const h = (i, j) => hash(i * 7919 + j * 104729 + 13, seed);
    return lerp(lerp(h(xi, yi), h(xi + 1, yi), sm(fx)), lerp(h(xi, yi + 1), h(xi + 1, yi + 1), sm(fx)), sm(fy));
  }
  const WAVES = once(() => Array.from({ length: 14 }, (_, i) => { const a = hash(i, 71) * TAU, f = 0.35 + 1.6 * Math.pow(hash(i, 72), 1.5); return [Math.cos(a) * f, Math.sin(a) * f, hash(i, 73) * TAU, 1 / (0.6 + f)]; }));
  let WSUM = null;
  function oldLightNoise(u, v) { const WV = WAVES(); if (WSUM === null) WSUM = WV.reduce((s, w) => s + w[3], 0); let s = 0; for (const [a, b, ph, amp] of WV) s += amp * Math.sin(a * u + b * v + ph); return clamp01(0.5 + 0.9 * s / WSUM + 0.06 * (vnoise(u * 3, v * 3, 5) - 0.5)); }
  const RAMP = [[0, '#2a0b3a'], [0.35, '#8a1f5c'], [0.6, '#d8503e'], [0.8, '#ff9a3c'], [1, '#ffd9a0']];
  function oldLightRamp(v) { for (let i = 1; i < RAMP.length; i++) if (v <= RAMP[i][0]) return mixK(RAMP[i - 1][1], RAMP[i][1], (v - RAMP[i - 1][0]) / (RAMP[i][0] - RAMP[i - 1][0])); return RAMP[RAMP.length - 1][1]; }
  let TEX = null;
  function oldLightTexture() {
    if (TEX) return TEX;
    const pc = pixelCanvas(256, 144); if (!pc) return null;
    const im = pc.img;
    for (let j = 0; j < 144; j++) for (let i = 0; i < 256; i++) { const [r, g, b] = rgb(oldLightRamp(oldLightNoise(i / 14, j / 14))), p = (j * 256 + i) * 4; im.data[p] = r; im.data[p + 1] = g; im.data[p + 2] = b; im.data[p + 3] = 255; }
    pc.g.putImageData(im, 0, 0); TEX = pc.cv; return TEX;
  }
  // dinosaur(ctx,x,y,h,ang,k,color,flip): a long-necked dinosaur silhouette standing on a planet's limb at (x,y), up =
  // angle ang, height h; k 0..1 rises it from the ground (0 = not there); flip -1 faces it the other way.
  function dinosaur(ctx, x, y, h, ang, k, color = '#2f9a5e', flip = 1) {
    if (k <= 0.001) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang + Math.PI / 2); ctx.scale(h * flip, h * k); ctx.fillStyle = color;
    ctx.beginPath(); ctx.ellipse(0, -0.45, 0.45, 0.22, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0.22, -0.58); ctx.quadraticCurveTo(0.55, -0.75, 0.72, -1.05); ctx.lineTo(0.8, -1.0); ctx.quadraticCurveTo(0.62, -0.62, 0.38, -0.38); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.ellipse(0.8, -1.06, 0.11, 0.06, -0.2, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-0.3, -0.55); ctx.quadraticCurveTo(-0.75, -0.5, -1.05, -0.22); ctx.lineTo(-1.07, -0.2); ctx.quadraticCurveTo(-0.7, -0.32, -0.32, -0.32); ctx.closePath(); ctx.fill();
    [-0.28, -0.12, 0.14, 0.3].forEach((lx) => ctx.fillRect(lx - 0.045, -0.4, 0.09, 0.4));
    ctx.restore();
  }
  // lattice(ctx,a,{cx,cy,alpha}): space as a sheet of galaxies tied by faint threads, stretched by the scale factor a
  // about (cx,cy): the galaxies keep their size, the space between them grows.
  const LAT = once(() => { const a = []; for (let j = 0; j <= 10; j++) for (let i = 0; i <= 18; i++) a.push([-180 + i * 95 + (hash(i + j * 31, 5) - 0.5) * 40, -120 + j * 95 + (hash(i + j * 31, 6) - 0.5) * 40, i, j]); return a; });
  function lattice(ctx, a, o = {}) {
    const LT = LAT(), cx = o.cx ?? 640, cy = o.cy ?? 360, al = o.alpha ?? 1, Pp = (p) => [cx + (p[0] - cx) * a, cy + (p[1] - cy) * a];
    ctx.save(); ctx.strokeStyle = rgbaK('#7a6ae0', 0.22 * al); ctx.lineWidth = 1.2; ctx.beginPath();
    LT.forEach((p, n) => { const q = Pp(p); if (p[2] < 18) { const r = Pp(LT[n + 1]); ctx.moveTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); } if (p[3] < 10) { const r = Pp(LT[n + 19]); ctx.moveTo(q[0], q[1]); ctx.lineTo(r[0], r[1]); } });
    ctx.stroke(); ctx.restore();
    LT.forEach((p, n) => { const [x, y] = Pp(p); if (x < -30 || x > W + 30 || y < -30 || y > H + 30) return; galaxy(ctx, x, y, 3.5 + 3 * hash(n, 9), { seed: n, rot: hash(n, 2) * TAU, tilt: 0.45 + 0.4 * hash(n, 3), alpha: 0.75 * al }); });
  }
  // deepLayers(ctx,t,cz,{wall}): a flight back through layers of galaxies at camera depth cz: depth shells, bluer and
  // larger near, redder, smaller and younger far, ending at the old-light wall (o.wall = its opacity) at depth 36.
  const DEEP_LAYERS = [2, 4, 7, 11, 16, 22, 29], WALL_Z = 36, FOC = 640;
  const DEEP = once(() => { const a = []; DEEP_LAYERS.forEach((z, L) => { const n = L < 3 ? [40, 60, 90][L] : Math.min(230, Math.round(z * z * 0.8)); for (let i = 0; i < n; i++) { const s = L * 977 + i; const ux = 2 * hash(s, 401) - 1, uy = 2 * hash(s, 402) - 1, pw = L < 5 ? 1.7 : 1; a.push({ x: Math.sign(ux) * Math.pow(Math.abs(ux), pw) * 1.15 * z, y: Math.sign(uy) * Math.pow(Math.abs(uy), pw) * 0.68 * z, z: z + (hash(s, 403) - 0.5) * 1.2, R: (L < 3 ? 0.07 + 0.16 * Math.pow(hash(s, 404), 2) : L < 5 ? 0.06 + 0.12 * Math.pow(hash(s, 404), 2) : 0.04 + 0.08 * Math.pow(hash(s, 404), 2)), L, seed: s, rot: hash(s, 405) * TAU, tilt: 0.35 + 0.6 * hash(s, 406), ell: hash(s, 407) < 0.3 }); } }); return a.sort((p, q) => q.z - p.z); });
  function deepLayers(ctx, t, cz, o = {}) {
    const wallD = WALL_Z - cz, tex = o.wall ? oldLightTexture() : null;
    if (o.wall && tex) { const sc = FOC / wallD, w = 48 * sc, h = 27 * sc; ctx.save(); ctx.globalAlpha = o.wall; ctx.imageSmoothingEnabled = true; ctx.drawImage(tex, W / 2 - w / 2 + 6 * Math.sin(t * 0.07), H / 2 - h / 2, w, h); ctx.restore(); }
    for (const g of DEEP()) {
      const d = g.z - cz; if (d < 0.35) continue;
      const sx = W / 2 + (g.x * FOC) / d, sy = H / 2 + (g.y * FOC) / d, r = (g.R * FOC) / d;
      if (sx < -r - 20 || sx > W + r + 20 || sy < -r - 20 || sy > H + r + 20) continue;
      const far = clamp01(g.L / 6), nearFade = clamp01((d - 0.35) / 0.6);
      if (g.L >= 5) { if (r < 2.2) { ctx.fillStyle = rgbaK(mixK('#ff9a6a', '#ffd27a', hash(g.seed, 9)), 0.85 * nearFade); diskE(ctx, sx, sy, Math.max(0.7, r)); } else youngGalaxy(ctx, sx, sy, r, { seed: g.seed, glow: nearFade }); continue; }
      if (r < 2.2) { ctx.fillStyle = rgbaK(mixK('#cfe6ff', '#ff9ac8', far), 0.8 * nearFade); diskE(ctx, sx, sy, Math.max(0.7, r)); continue; }
      galaxy(ctx, sx, sy, Math.min(r, 260), { kind: g.ell ? 'elliptical' : 'spiral', rot: g.rot, tilt: g.tilt, seed: g.seed, alpha: nearFade, c1: mixK('#4a3aa8', '#7a1d4a', far), c2: mixK('#5fb2ff', '#ff7a5a', far), c3: mixK('#9ef0ff', '#ffb36b', far), core: mixK('#ffd27a', '#ffb36b', far) });
    }
  }

  // ---- home: the Milky Way, a town's lights, one lit window ---------------------------------------------------------
  // milkyWay(): a barred spiral built from fixed-size star points (galaxy units, radius 1), so a camera can zoom from
  // the whole galaxy down to one star without the dots swelling into blobs; points near the Sun (about halfway out, in
  // a spur past a major arm) resolve in two extra layers (L1, L2) as the zoom deepens. {pts,glow,COLORS,sun,L1,L2}.
  const milkyWay = once(() => {
    const pts = [], glow = [], BAR = 0.5, COLORS = ['#cfe0ff', '#8fb8ff', '#2a8cff', '#ffd9a8', '#ffc4ec', '#ff7ad1', '#9d93e8'];
    for (let i = 0; i < 1800; i++) { const a = gaussN(i, 301) * 0.15, b = gaussN(i, 303) * 0.06; pts.push([a * Math.cos(BAR) - b * Math.sin(BAR), a * Math.sin(BAR) + b * Math.cos(BAR), 0.6 + 1.1 * hash(i, 305), hash(i, 306) < 0.7 ? 3 : 4, 0.5 + 0.5 * hash(i, 307)]); }
    [[0, 2800, 1], [Math.PI / 2, 1500, 0], [Math.PI, 2800, 1], [1.5 * Math.PI, 1500, 0]].forEach(([ph, n, major], k) => {
      const arm = (th) => { const r = 0.17 * Math.exp(0.235 * th), ang = th + ph + BAR; return [r * Math.cos(ang), r * Math.sin(ang), r]; };
      const span = major ? 7.2 : 6.2;
      for (let i = 0; i < n; i++) {
        const [x, y, r] = arm(hash(i, 410 + k) * span), sp = (0.018 + 0.045 * r) * (major ? 1 : 1.35), h = hash(i, 440 + k);
        pts.push([x + gaussN(i, 420 + k) * sp, y + gaussN(i, 430 + k) * sp, 0.55 + 1.3 * hash(i, 450 + k) * hash(i, 451 + k), major && h < 0.05 ? 5 : h < 0.45 ? 0 : h < 0.8 ? 1 : 2, 0.45 + 0.55 * hash(i, 460 + k)]);
      }
      for (let j = 0; j < 36; j++) { const [x, y, r] = arm((j + 0.5) / 36 * span); glow.push([x, y, (0.05 + 0.06 * r) * (major ? 1.2 : 0.9), major ? 0.11 : 0.07]); }
    });
    for (let i = 0; i < 3200; i++) { const r = -0.32 * Math.log(Math.max(1e-4, hash(i, 501))), a = hash(i, 502) * TAU; if (r > 1.15) continue; pts.push([r * Math.cos(a), r * Math.sin(a), 0.5 + 0.8 * hash(i, 503), 6, 0.25 + 0.4 * hash(i, 504)]); }
    pts.sort((p, q) => p[3] - q[3]);
    const th0 = Math.log(0.55 / 0.17) / 0.235, sa = th0 + BAR + 0.45, sun = [0.55 * Math.cos(sa), 0.55 * Math.sin(sa)];
    const local = (n, sigma, seed) => { const out = []; for (let i = 0; i < n; i++) { const h = hash(i, seed + 5); out.push([sun[0] + gaussN(i, seed) * sigma, sun[1] + gaussN(i, seed + 2) * sigma, 0.6 + 1.2 * hash(i, seed + 4) * hash(i, seed + 6), h < 0.4 ? 0 : h < 0.6 ? 1 : h < 0.8 ? 3 : 6, 0.45 + 0.55 * hash(i, seed + 7)]); } return out.sort((p, q) => p[3] - q[3]); };
    return { pts, glow, COLORS, sun, L1: local(3000, 0.12, 610), L2: local(1100, 0.05, 640) };
  });
  // drawMilkyWay(ctx,{ox,oy,scale,rot,tilt,zoom,sunZoom}): the milkyWay() centred at (ox,oy), scale px per galaxy
  // unit, turned by rot in its own plane, tilted (0.58); zoom grows the dots gently and resolves the Sun's
  // neighbourhood; the Sun lights up between sunZoom [2.5, 17]. Returns the Sun's screen point.
  function drawMilkyWay(ctx, v) {
    const MW = milkyWay(), Rz = v.scale, ox = v.ox, oy = v.oy, rot = v.rot || 0, tilt = v.tilt ?? 0.58, z = v.zoom ?? 1, [sz0, sz1] = v.sunZoom || [2.5, 17];
    const pj = (gx, gy) => [gx * Math.cos(rot) - gy * Math.sin(rot), (gx * Math.sin(rot) + gy * Math.cos(rot)) * tilt];
    // halo and arm glow, in the galaxy's own tilted, turning plane
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.translate(ox, oy); ctx.scale(Rz, Rz * tilt); ctx.rotate(rot);
    let g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1.2); g.addColorStop(0, 'rgba(120,100,220,.35)'); g.addColorStop(0.35, 'rgba(74,58,168,.18)'); g.addColorStop(1, 'rgba(74,58,168,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1.2, 0, TAU); ctx.fill();
    MW.glow.forEach(([x, y, r, a], i) => { g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, rgba(i % 3 ? '#4a6ad8' : '#6a4ac8', a)); g.addColorStop(1, rgba('#4a3aa8', 0)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); });
    ctx.restore();
    const grow = 1 + 0.18 * Math.log2(Math.max(1, z));
    const dots = (list, sizeK) => {
      if (sizeK <= 0.02) return;
      let col = -1;
      for (const [gx, gy, s, ci, a] of list) {
        const [px, py] = pj(gx, gy), x = ox + px * Rz, y = oy + py * Rz;
        if (x < -4 || x > W + 4 || y < -4 || y > H + 4) continue;
        if (ci !== col) { col = ci; ctx.fillStyle = MW.COLORS[ci]; }
        const r = s * sizeK; ctx.globalAlpha = a;
        if (r < 1.1) ctx.fillRect(x - r, y - r, 2 * r, 2 * r); else { ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
      }
      ctx.globalAlpha = 1;
    };
    dots(MW.pts, grow);
    dots(MW.L1, grow * clamp01(Math.log(z / 1.6) / Math.log(4)));
    dots(MW.L2, grow * clamp01(Math.log(z / 5) / Math.log(3)));
    // the core: a light source, sized to the zoom while it is on screen
    if (ox > -400 && ox < W + 400 && oy > -400 && oy < H + 400) light(ctx, { x: ox, y: oy, size: Math.min(60, 0.022 * Rz), strength: 0.95, color: '#ffd27a', spread: 1 });
    // the Sun: one of the dots until the zoom finds it
    const [spx, spy] = pj(MW.sun[0], MW.sun[1]), sx = ox + spx * Rz, sy = oy + spy * Rz, k = clamp01(Math.log(z / sz0) / Math.log(sz1 / sz0));
    if (k > 0) light(ctx, { x: sx, y: sy, size: 1.4 + 5 * k, strength: 0.5 + 0.6 * k, color: '#ffd27a', spread: 0.4 + 0.8 * k });
    return [sx, sy];
  }
  // cityLights({x,y,r,lx,ly,town:{x,y}}): night-side lights for an earth() at (x,y,r) lit from (lx,ly), as fixed-size
  // points (earth()'s own rule), plus one town at town seen from above: lights strung along a slightly turned street
  // grid and three highways, with finer neighbourhood streets that resolve as a camera dives in. World units.
  // -> {lights, town, hoods, roads, at}, each a list of [x, y, size, alpha].
  function cityLights(o) {
    const E = o, TOWN = o.town, L = Math.hypot(E.lx, E.ly), lx = E.lx / L, ly = E.ly / L, out = [];
    for (let i = 0; i < 2600; i++) {
      const a = hash(i, 61) * TAU, rr = E.r * Math.sqrt(hash(i, 62)), px = E.x + Math.cos(a) * rr, py = E.y + Math.sin(a) * rr;
      const night = -((px - E.x) * lx + (py - E.y) * ly) / E.r; if (night < 0.15) continue;
      out.push([px, py, 0.7 + 1.5 * hash(i, 64), Math.min(1, (night - 0.15) * 2) * (0.5 + 0.5 * hash(i, 63))]);
    }
    const th = 0.35, dirs = [[Math.cos(th), Math.sin(th)], [-Math.sin(th), Math.cos(th)]], town = [], hoods = [], roads = [];
    const edge = (x, y) => { const a = Math.atan2(y, x); return 15 + 5 * Math.sin(3 * a + 1) + 3 * Math.sin(5 * a + 2); };
    let n = 0;
    const road = (list, fam, off, from, to, step, keep, size, alpha) => {
      const [dx, dy] = dirs[fam], [nx, ny] = dirs[1 - fam];
      for (let u = from; u <= to; u += step) {
        n++; const x = dx * u + nx * off + gaussN(n, 741) * step * 0.12, y = dy * u + ny * off + gaussN(n, 743) * step * 0.12;
        if (hash(n, 745) > keep(x, y)) continue;
        list.push([TOWN.x + x, TOWN.y + y, size * (0.75 + 0.5 * hash(n, 747)), alpha * (0.55 + 0.45 * hash(n, 749))]);
      }
    };
    const inTown = (x, y) => clamp01(1.25 - Math.hypot(x, y) / edge(x, y));
    // streets: the grid breaks block by block, so it reads as a town, not graph paper
    for (let fam = 0; fam < 2; fam++) for (let j = -7; j <= 7; j++) {
      const off = j * 3.1 + (hash(j + 9, 751 + fam) - 0.5) * 0.9;
      road(town, fam, off, -24, 24, 0.4, (x, y) => { const [dx, dy] = dirs[fam], blk = Math.floor((x * dx + y * dy) / 3.1); return hash(blk * 31 + j * 7 + fam, 753) < 0.78 ? inTown(x, y) : 0.08 * inTown(x, y); }, 1.0, j % 3 ? 0.85 : 1);
    }
    // three highways leave the town at uneven angles, bending as they go
    [0.62, 2.35, 4.3].forEach((a0, k) => {
      for (let r = 12; r < 48; r += 0.8) {
        n++; const a = a0 + 0.3 * Math.sin(r * 0.07 + 2 * k), x = r * Math.cos(a) + gaussN(n, 771) * 0.15, y = r * Math.sin(a) + gaussN(n, 773) * 0.15;
        if (hash(n, 775) < 0.6 * clamp01(1.4 - r / 48)) roads.push([TOWN.x + x, TOWN.y + y, 1.0 + 0.4 * hash(n, 777), 0.6 + 0.4 * hash(n, 779)]);
      }
    });
    for (let i = 0; i < 500; i++) { const r = 16 * Math.sqrt(hash(i, 761)), a = hash(i, 763) * TAU, x = r * Math.cos(a), y = r * Math.sin(a); if (hash(i, 765) < inTown(x, y)) town.push([TOWN.x + x, TOWN.y + y, 0.7 + 0.5 * hash(i, 767), 0.35 + 0.4 * hash(i, 769)]); }
    const hood = (x, y) => clamp01(1.3 - Math.hypot(x, y) / (3.4 + 0.6 * Math.sin(4 * Math.atan2(y, x))));
    for (let fam = 0; fam < 2; fam++) for (let j = -7; j <= 7; j++) road(hoods, fam, j * 0.52 + 0.26, -5, 5, 0.11, hood, 0.9, 0.9);
    return { lights: out, town, hoods, roads, at: TOWN };
  }
  // drawCityLights(ctx,CL,cam{x,y,s}): a cityLights set through a camera (world point x,y at the centre, zoom s): the
  // night side's lights, then the town, its highways and neighbourhood streets resolving as s grows, and the one
  // light we land on.
  function drawCityLights(ctx, CL, c) {
    const sc = (wx, wy) => [W / 2 + (wx - c.x) * c.s, H / 2 + (wy - c.y) * c.s];
    const grow = Math.min(2.2, 1 + 0.3 * Math.log2(Math.max(1, c.s)));
    const pts = (list, sizeK, warm) => {
      if (sizeK <= 0.02) return;
      ctx.fillStyle = warm;
      for (const [wx, wy, s, a] of list) {
        const [x, y] = sc(wx, wy); if (x < -4 || x > W + 4 || y < -4 || y > H + 4) continue;
        const r = s * sizeK; ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    pts(CL.lights, grow, '#ffd27a');
    pts(CL.town, grow * (0.42 + 0.58 * clamp01(Math.log(c.s) / Math.log(6))), '#ffd27a');
    pts(CL.roads, grow * (0.3 + 0.7 * clamp01(Math.log(c.s / 1.2) / Math.log(4))), '#ffd27a');
    pts(CL.hoods, grow * clamp01(Math.log(c.s / 5) / Math.log(4)), '#ffc75a');
    // the one light we land on
    if (c.s > 2) { const [x, y] = sc(CL.at.x, CL.at.y), k = clamp01(Math.log(c.s / 2) / Math.log(24)); light(ctx, { x, y, size: 1 + 9 * k, strength: 0.5 + 0.5 * k, color: '#ffc75a', spread: 0.5 + 0.7 * k }); }
  }
  // street(ctx,t,{houses,window}): a night street of house silhouettes under fixed twinkling stars, one litWindow, a
  // low hedge in front; the world runs below the frame into dark ground so a camera can tilt down into black.
  // houses [[x, roof-base y, width]], window {x,y,w,h}. World = the 1280 x 720 design frame, extended down.
  const STREET_STARS = once(() => { const out = []; for (let i = 0; i < 260; i++) { const x = hash(i, 801) * 1300 - 10, y = -40 + Math.pow(hash(i, 802), 1.25) * 520, b = hash(i, 803); out.push([x, y, 0.6 + 1.5 * b * b, hash(i, 804) * TAU, 0.7 + 1.8 * hash(i, 805), b]); } return out; });
  const HOUSES = [[0, 470, 230], [210, 430, 260], [450, 490, 200], [640, 400, 300], [930, 460, 350]];
  const WINDOW = { x: 740, y: 470, w: 90, h: 110 };
  // litWindow(ctx,{x,y,w,h}): one warm lit window with a lamp, curtains, and a person in profile in the left pane,
  // head tilted back, looking up and out (never moves); mullions and a sill.
  function litWindow(ctx, win = WINDOW) {
    const { x, y, w, h } = win;
    const g = ctx.createLinearGradient(x, y, x, y + h); g.addColorStop(0, '#ffd98a'); g.addColorStop(1, '#ffb44f');
    ctx.fillStyle = g; ctx.fillRect(x, y, w, h);
    // the lamp inside, high on the left, and the curtains at both sides
    const lg = ctx.createRadialGradient(x + 18, y + 22, 0, x + 18, y + 22, 70); lg.addColorStop(0, 'rgba(255,248,220,.85)'); lg.addColorStop(1, 'rgba(255,248,220,0)');
    ctx.fillStyle = lg; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(176,92,30,.55)'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 13, y); ctx.quadraticCurveTo(x + 8, y + h * 0.5, x + 15, y + h); ctx.lineTo(x, y + h); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + w, y); ctx.lineTo(x + w - 11, y); ctx.quadraticCurveTo(x + w - 6, y + h * 0.5, x + w - 13, y + h); ctx.lineTo(x + w, y + h); ctx.fill();
    // the person, in profile in the left pane, head tilted back, looking up and right through the glass (never moves)
    const px = x + 27, py = y + 60; // top of the neck
    ctx.fillStyle = '#2a1a0a';
    ctx.beginPath(); ctx.moveTo(x - 2, y + h); ctx.bezierCurveTo(x, y + 84, x + 8, y + 70, px - 6, py + 6); ctx.lineTo(px + 9, py + 5);
    ctx.bezierCurveTo(px + 26, py + 9, px + 36, py + 22, px + 40, y + h); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(px - 7, py + 8); ctx.lineTo(px - 6, py - 4); ctx.lineTo(px + 8, py - 6); ctx.lineTo(px + 11, py + 8); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.translate(px, py); ctx.rotate(-0.55);
    ctx.beginPath(); ctx.ellipse(-1, -15, 13, 14.5, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(8, -27); ctx.quadraticCurveTo(13, -24, 13, -19); ctx.lineTo(18.5, -13.5); ctx.lineTo(13.5, -11.5);
    ctx.quadraticCurveTo(15, -9, 13.5, -7.5); ctx.quadraticCurveTo(14.5, -5, 12.5, -3.5); ctx.quadraticCurveTo(12, 0, 6, 0.5); ctx.lineTo(6, 4); ctx.lineTo(-4, 2); ctx.closePath(); ctx.fill();
    ctx.restore();
    // the frame: mullions and a sill catching the light
    ctx.fillStyle = '#090826'; ctx.fillRect(x + w / 2 - 2, y, 4, h); ctx.fillRect(x, y + 53, w, 4);
    ctx.fillStyle = '#3a2a1c'; ctx.fillRect(x - 6, y + h, w + 12, 5);
  }
  function street(ctx, t, o = {}) {
    const houses = o.houses || HOUSES, WIN = o.window || WINDOW;
    ctx.fillStyle = '#15144f'; ctx.fillRect(-400, -500, 2100, 800);
    S().ground(ctx, I, { family: 'night', t });
    // stars: fixed, twinkling in place
    ctx.fillStyle = '#d9d6ff';
    for (const [x, y, r, ph, f, b] of STREET_STARS()) { ctx.globalAlpha = 0.25 + 0.7 * (0.55 + 0.45 * Math.sin(t * f + ph)) * (0.5 + 0.5 * b); ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
    ctx.globalAlpha = 1;
    STREET_STARS().forEach(([x, y, r, ph, f, b], i) => { if (b > 0.93) light(ctx, { x, y, size: 1.6, strength: 0.35 + 0.35 * (0.5 + 0.5 * Math.sin(t * f * 0.8 + ph)), color: '#d9d6ff', spread: 0.35 }); });
    galaxy(ctx, 1010, 150, 26, { seed: 2, rot: 0.5, tilt: 0.5, alpha: 0.8 });
    // the window's glow on the wall, then the houses
    ctx.fillStyle = '#090826';
    houses.forEach(([x, y, w]) => { ctx.fillRect(x, y, w, 1400); ctx.beginPath(); ctx.moveTo(x - 10, y); ctx.lineTo(x + w / 2, y - 70); ctx.lineTo(x + w + 10, y); ctx.fill(); });
    ctx.fillRect(395, 362, 18, 50); ctx.fillRect(1188, 398, 16, 46); ctx.fillRect(-200, 470, 200, 1400); ctx.fillRect(1280, 460, 200, 1400);
    light(ctx, { x: WIN.x + WIN.w / 2, y: WIN.y + WIN.h / 2, size: 0, strength: 0.7, color: '#ffb347', spread: 1 });
    litWindow(ctx, WIN);
    // the ground: the house fronts darken toward the street, and a low hedge runs along the front
    const dg = ctx.createLinearGradient(0, 600, 0, 740); dg.addColorStop(0, 'rgba(3,2,10,0)'); dg.addColorStop(1, 'rgba(3,2,10,.85)');
    ctx.fillStyle = dg; ctx.fillRect(-300, 600, 1900, 140);
    ctx.fillStyle = '#040310'; ctx.beginPath(); ctx.moveTo(-300, 2200); ctx.lineTo(-300, 668);
    for (let x = -300; x <= 1600; x += 20) ctx.lineTo(x, 664 + 7 * Math.sin(x * 0.045) + 4 * hash(Math.round(x), 811));
    ctx.lineTo(1600, 2200); ctx.closePath(); ctx.fill();
    const bg = ctx.createLinearGradient(0, 760, 0, 1000); bg.addColorStop(0, 'rgba(1,1,5,0)'); bg.addColorStop(1, 'rgba(1,1,5,1)');
    ctx.fillStyle = bg; ctx.fillRect(-300, 760, 1900, 1500);
  }
  // ---- showcase -----------------------------------------------------------------------------------------------------
  // draw(ctx,V,{t,card}): card 0 = the approved cosmos card; cards 1-5 = sheets of the parts promoted from the Void
  // film, four panels each (1280 x 720 drawings at half size), every drawing inside a named part.
  const SHOW = {};
  const shown = (k, fn) => SHOW[k] || (SHOW[k] = fn());
  function panel(ctx, i, fn) {
    const px = (i % 2) * 640, py = Math.floor(i / 2) * 360;
    ctx.save(); ctx.beginPath(); ctx.rect(px, py, 640, 360); ctx.clip(); ctx.translate(px, py); ctx.scale(0.5, 0.5); fn(); ctx.restore();
  }
  const SHEETS = [null,
    // 1  the survey: an orbit view of a galaxy field, a film label, the spectrum and a light wave, old and new maps
    (ctx, t, part) => {
      part('orbit-field', 'region', () => panel(ctx, 0, () => {
        space(ctx, t, { stars: 1.6, seed: 13 });
        const list = shown('orbit', () => orbitField(70, 111).concat([orbitHero(470, 330, 0.42, 26, { rot: 0.5, tilt: 0.55, seed: 5, arms: 2 }), orbitHero(820, 380, 1.62, 26, { rot: 0.5, tilt: 0.55, seed: 9, arms: 2 })]));
        drawOrbitField(ctx, list, orbitProj(0.9, 'yaw'), 1 + 1.6 * Math.sin(0.9), (c, q, p, r) => { if (!q.hero) return; c.save(); c.strokeStyle = rgbaK(P.accent, 0.9); c.lineWidth = 2.5; c.beginPath(); c.arc(p[0], p[1], r * 1.25 + 8, 0, TAU); c.stroke(); c.restore(); });
      }));
      part('film-label', 'label', () => panel(ctx, 0, () => filmLabel(ctx, 9, 'near and small, or far and big?', 60, 56, 0, null, { size: 40 })));
      part('spectrum', 'region', () => panel(ctx, 1, () => {
        space(ctx, t, { stars: 1.2, seed: 17 });
        lightWave(ctx, 120, 760, 360, 26, 0.9, 14, t * 6, '#cfe9ff', '#ff7a3a', 3.5);
        galaxy(ctx, 110, 360, 60, { rot: -0.4, tilt: 0.5, seed: 5, arms: 2 });
        ctx.fillStyle = spectrumGradient(ctx, 0, 140, 0, 580, 1); ctx.fillRect(900, 140, 90, 440);
        [0.22, 0.31, 0.5].forEach((u) => { ctx.fillStyle = 'rgba(6,5,24,.92)'; ctx.fillRect(896, 140 + 440 * (u + 0.12) - 4, 98, 8); });
        ctx.fillStyle = spectrumColor(0.8); ctx.fillRect(1040, 330, 60, 60);
      }));
      const M = shown('map', () => surveyMap());
      part('old-map', 'region', () => panel(ctx, 2, () => drawOldMap(ctx, M, t, 900)));
      part('new-map', 'region', () => panel(ctx, 3, () => drawNewMap(ctx, M, t)));
    },
    // 2  looking closer: night skies from two planets' surfaces, an observatory, a rocky world, star births, foam data
    (ctx, t, part) => {
      part('earth-sky', 'region', () => panel(ctx, 0, () => { nightSky(ctx, t, 'earth'); horizonSilhouette(ctx, 'earth'); observatoryDome(ctx, 900, 604, 120, 0.8); }));
      part('void-sky', 'region', () => panel(ctx, 1, () => { nightSky(ctx, t, 'void', 0, 0); horizonSilhouette(ctx, 'void'); rockyPlanet(ctx, 1000, 200, 110, { theta: -2.6, phase: 0.35, seed: 9 }); }));
      part('star-births', 'region', () => panel(ctx, 2, () => {
        space(ctx, t, { stars: 0.8, deep: 0.5, seed: 21 });
        galaxy(ctx, 640, 360, 210, { kind: 'spiral', arms: 3, rot: 0.3, tilt: 0.62, seed: 12, c1: '#3a4bd0', c2: '#5fb2ff', c3: '#9ef0ff', core: '#bfe8ff' });
        for (let k = 0; k < 9; k++) { const [kx, ky] = armPoint(k, 91, 640, 360, 210, 3, 0.3, 0.62); if (k < 6) knotLight(ctx, kx, ky, 4, 1.1, '#eaf4ff', 0.16); else starBirth(ctx, t, 1.5 + 0.1 * k, kx, ky, 6, '#dff4ff', 0.9); }
      }));
      part('foam-data', 'region', () => panel(ctx, 3, () => {
        space(ctx, t, { stars: 1, seed: 23 });
        const F = shown('foam', () => { const Q = foamPoints({ region: [0, 0, W, H], cells: 30, seed: 23, samples: 26000, wall: 10, mergeNear: [640, 360, 200] }); Q.cells = cellPolys(Q.seeds, [0, 0, W, H]); return Q; });
        drawFoam(ctx, F, [0, 0, W, H], { thr: 0.12 }); flushDots(ctx);
        const near = near3(F.G, 640, 360), cell = F.cells[near[3]], to = toWalls(F.G, 640, 360, 4);
        ctx.save(); ctx.strokeStyle = rgbaK(P.accent, 0.9); ctx.lineWidth = 3; ctx.setLineDash([12, 9]); ctx.beginPath(); cell.poly.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.closePath(); ctx.stroke(); ctx.restore();
        light(ctx, { x: to[0], y: to[1], size: 5, strength: 1, color: P.cyan });
      }));
    },
    // 3  old light: the long road, Earth through deep time, a dinosaur, a void from afar, a young galaxy, stretching
    //    space, the flight back to the oldest light
    (ctx, t, part) => {
      part('light-road', 'region', () => panel(ctx, 0, () => {
        space(ctx, t, { stars: 1.6, seed: 15 });
        galaxy(ctx, 1060, 150, 95, { seed: 4, rot: 0.8, tilt: 0.55, arms: 2 });
        const road = (k) => { const u = 1 - k; return [u * u * 1030 + 2 * u * k * 640 + k * k * 300, u * u * 185 + 2 * u * k * 250 + k * k * 500]; };
        lightRoad(ctx, road, 0.55);
        earth(ctx, 190, 570, 120, { deepTime: true, ice: 0.35, green: 0.6, spin: 0.4, lx: 0.9, ly: -0.6 });
        dinosaur(ctx, 190 + 120 * Math.cos(-1.2), 570 + 120 * Math.sin(-1.2), 46, -1.2, 1, '#2f9a5e');
      }));
      part('void-patch', 'region', () => panel(ctx, 1, () => { space(ctx, t, { stars: 1.2, seed: 31 }); voidPatch(ctx, 640, 360, 150, { seed: 7, t, spin: 0.02 }); galaxy(ctx, 1080, 160, 60, { kind: 'young', seed: 77 }); }));
      part('lattice', 'region', () => panel(ctx, 2, () => { space(ctx, t, { stars: 0.8, seed: 41 }); lattice(ctx, 1.35); }));
      part('deep-layers', 'region', () => panel(ctx, 3, () => { space(ctx, t, { stars: 0.5, deep: 0.6, seed: 141 }); deepLayers(ctx, t, 20, { wall: 0.7 }); }));
    },
    // 4  the web: a redshift survey wedge, the web in 3D, ripples growing into the web, the simulation cube
    (ctx, t, part) => {
      part('survey-wedge', 'region', () => panel(ctx, 0, () => { space(ctx, t, { stars: 1, seed: 51 }); drawWedge(ctx, shown('wedge', () => surveyWedge({ apex: [640, 694], R: 600, a0: -Math.PI / 2 - 1.08, a1: -Math.PI / 2 + 1.08, count: 600, cells: 44, wall: 13, seed: 41, size: 1.35 })), 0.8); }));
      part('web-3d', 'region', () => panel(ctx, 1, () => { space(ctx, t, { stars: 0.8, seed: 53 }); draw3d(ctx, shown('web3d', () => web3d({ box: [-700, -700, 0, 700, 700, 1400], cell: 430, seed: 19, fil: 2500, tube: 9, walls: 400 })), { x: 0, y: 0, z: -300, yaw: 0.2, pitch: 0.1, f: 760 }, { add: true }); }));
      part('zeldovich', 'region', () => panel(ctx, 2, () => { space(ctx, t, { stars: 0.6, seed: 55 }); drawZel(ctx, shown('zel', () => zelField2d({ region: [0, 0, W, H], spacing: 10, seed: 7 })), 0.7, [0, 0, W, H]); }));
      part('zel-cube', 'region', () => panel(ctx, 3, () => { space(ctx, t, { stars: 0.6, seed: 57 }); drawZelCube(ctx, shown('cube', () => zelCube3d({ L: 600, n: 14, seed: 13 })), 0.8, { yaw: 0.6, pitch: 0.35, dist: 1500, f: 900, cx: 640, cy: 360 }); }));
    },
    // 5  home: our galaxy's band and cosmic flows, the Milky Way from outside, a town's lights, the lit window
    (ctx, t, part) => {
      part('milky-band', 'region', () => panel(ctx, 0, () => {
        space(ctx, t, { stars: 1, seed: 61 }); milkyBand(ctx, { x: 640, y: 300, angle: -0.25, width: 110, t });
        const F = shown('flow', () => flowField({ vel: (x, y) => { const ax = 300 - x, ay = 560 - y, d = Math.hypot(ax, ay) + 1; return [ax / d, ay / d + 0.3]; }, stop: (x, y) => Math.hypot(x - 300, y - 560) < 50, cols: 18, rows: 10, steps: 50 }));
        drawFlowLines(ctx, F, t, [0, 0, W, H], 1);
      }));
      part('milky-way', 'region', () => panel(ctx, 1, () => { space(ctx, t, { stars: 1.1, seed: 41, deep: 0.25 }); drawMilkyWay(ctx, { ox: 640, oy: 360, scale: 430 * 0.82, rot: 0.25, tilt: 0.58, zoom: 0.82 }); }));
      part('city-lights', 'region', () => panel(ctx, 2, () => {
        space(ctx, t, { stars: 2.6, seed: 33 });
        earth(ctx, 560, 1000, 720, { lx: 1, ly: 0.15, cities: 0 });
        drawCityLights(ctx, shown('city', () => cityLights({ x: 560, y: 1000, r: 720, lx: 1, ly: 0.15, town: { x: 330, y: 470 } })), { x: 640, y: 360, s: 1 });
      }));
      part('street', 'region', () => panel(ctx, 3, () => street(ctx, t)));
    },
  ];
  function draw(ctx, V = { ox: 0, oy: 0, s: 1 }, o = {}) {
    const t = Number.isFinite(o.t) ? o.t : 2, card = o.card || 0;
    ctx.save(); ctx.translate(V.ox || 0, V.oy || 0); ctx.scale(V.s || 1, V.s || 1);
    const PT = window.EXPLAIN.parts, part = (id, kind, fn) => (PT && PT.part ? PT.part(ctx, id, kind, fn) : fn());
    if (SHEETS[card]) SHEETS[card](ctx, t, part);
    else {
      part('sky', 'region', () => space(ctx, t));
      part('web', 'region', () => foam(ctx, { cells: 30, seed: 8, samples: 12000, wall: 8, glow: false }));
      part('galaxy', 'mark', () => galaxy(ctx, 860, 300, 120, { rot: -0.4, tilt: 0.5, seed: 5 }));
      part('earth', 'mark', () => earth(ctx, 250, 520, 120, { lx: 1, ly: -0.6, cities: 200 }));
    }
    ctx.restore();
  }
  const api = {
    space, galaxy, field, foam, web, earth, title, loadFont, draw, palette: P,
    // promoted from the Void documentary (2026-12-13)
    filmLabel, orbitProj, orbitField, orbitHero, drawOrbitField, spectrumColor, spectrumGradient, lightWave,
    dotPalette, batchDot, flushDots, clearDots, makeSeeds, seedGrid, near3, toWalls, foamPoints, drawFoam, cellPolys,
    surveyWedge, drawWedge, wedgeEmptiest, web3d, draw3d, zelField2d, zelBin, zelEmptiest, drawZel, zelCube3d, drawZelCube,
    milkyBand, flowField, drawFlowLines, armPoint, knotLight, starBirth, surveyMap, drawOldMap, drawNewMap,
    nightSky, horizonSilhouette, observatoryDome, rockyPlanet, lightRoad, voidPatch, oldLightNoise, oldLightRamp,
    oldLightTexture, dinosaur, lattice, deepLayers, milkyWay, drawMilkyWay, cityLights, drawCityLights, street, litWindow,
  };
  window.EXPLAIN.cosmos = api; if (window.EXPLAIN.pieces) window.EXPLAIN.pieces.cosmos = api;
})();
