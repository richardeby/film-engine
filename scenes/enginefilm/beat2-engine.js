/* scenes/enginefilm/beat2-engine.js: beat "What the engine is". One builder owns this file; nothing else in the film needs to change.
   The skeleton has already drawn this beat's sheet (warm cream) when draw runs, and draws any title card or title block
   itself. Script (rev 17):
   0:08-0:22. n2-n4. A flow drafts itself left to right: a question card, a script page that gets a check mark, a sound
   wave, a finished scene. Cues: "question", "approve the script", "voices the narration", "builds every scene". On "64
   topic packs" the scene pulls back into a grid of 64 small boxes, each filling with colour and its own icon. Four labels:
   Question, Script approved, Voice, Scene.
   How it plays (every time below is a cue word, through b.cue):
   - n2: the flow's frame drafts itself: a centre line, a construction circle and a crosshair, then the four empty
     stations (each with a pencil placeholder X) and the dashed arcs between them, left to right on n2's words.
   - n3 "question": the card's "?" draws and the card floods mustard. A chip travels the arc to the page, its grey lines
     write themselves, and on "approve the script" a teal check badge lands.
   - n4 "voices the narration": a chip travels on, the waveform draws and floods purple, then moves while he speaks.
     "builds every scene": a real library scene (EXPLAIN.cell, the bio pack) draws on and floods inside a screen frame.
   - "64 topic packs": the camera pulls back. The flow shrinks and fades, the scene frame shrinks into one box of an 8 x 8
     grid of boxes the scene's own shape, and the 63 other boxes draw on and fill in a wave from the scene outwards, each
     with a tint and a library icon (EXPLAIN.icons). It holds from about 21.5 s until the skeleton's wipe at 22.50.
   Icons: the library has no per-pack icon. EXPLAIN.icons has 30 distinct pictograms; every one of them is used (PACKS
   maps each real pack to the nearest one, so some repeat). Three boxes hold a pack's own drawing: bio (the scene's box,
   the real cell), astro (its ringed planet, EXPLAIN.astro.solarPlanet) and histkit (its pyramid, EXPLAIN.histIcons).
   33 distinct drawings in 64 boxes.
   Pure function of b.t: no state between frames; CELLS is a fixed layout computed once from constants. */
(function () {
  'use strict';
  const EF = window.ENGINEFILM = window.ENGINEFILM || { beats: {} };
  const F = window.FLAT, BP = window.BLUEPRINT, C = BP.C, TAU = Math.PI * 2, E = F.ease;
  const PAPER = '#fbf7ee', INK = C.ink;
  const ID = { ox: 0, oy: 0, s: 1 };

  /* ---------- the flow (1280 x 720) ---------- */
  const CY = 344, LY = 496;
  const Q = { x: 80, y: 246, w: 150, h: 196 };    // question card
  const P = { x: 330, y: 239, w: 160, h: 210 };   // script page (dog-ear top right)
  const V = { x: 590, y: 269, w: 210, h: 150 };   // voice panel
  const S = { x: 900, y: 264, w: 300, h: 160 };   // scene frame: a grid box x 2.5
  const mid = (r) => [r.x + r.w / 2, r.y + r.h / 2];
  const rectPts = (r) => [[r.x, r.y], [r.x + r.w, r.y], [r.x + r.w, r.y + r.h], [r.x, r.y + r.h], [r.x, r.y]];
  const DOG = 30;
  const pagePts = [[P.x, P.y], [P.x + P.w - DOG, P.y], [P.x + P.w, P.y + DOG], [P.x + P.w, P.y + P.h], [P.x, P.y + P.h], [P.x, P.y]];
  const roundPts = (r, rad) => {
    const out = [], c = [[r.x + r.w - rad, r.y + rad, -Math.PI / 2], [r.x + r.w - rad, r.y + r.h - rad, 0], [r.x + rad, r.y + r.h - rad, Math.PI / 2], [r.x + rad, r.y + rad, Math.PI]];
    for (const [x, y, a0] of c) for (let i = 0; i <= 6; i++) { const a = a0 + Math.PI / 2 * i / 6; out.push([x + rad * Math.cos(a), y + rad * Math.sin(a)]); }
    out.push(out[0]);
    return out;
  };
  /* the arcs between stations: from just right of one to just left of the next, bowing up */
  const ARCS = [
    BP.arcPath([Q.x + Q.w + 14, CY - 34], [P.x - 14, CY - 34], 0.32),
    BP.arcPath([P.x + P.w + 14, CY - 34], [V.x - 14, CY - 34], 0.32),
    BP.arcPath([V.x + V.w + 14, CY - 34], [S.x - 14, CY - 34], 0.32),
  ];

  /* ---------- the grid of 64: 8 x 8 boxes, each the scene frame's shape at 0.4 ---------- */
  const GX = 128, GY = 72, PW = 128, PH = 72, BW = 120, BH = 64, SC = [7, 3];
  const K = BW / S.w;                                            // 0.4, the pull-back's end scale
  const S0 = mid(S), S1 = [GX + PW * SC[0] + PW / 2, GY + PH * SC[1] + PH / 2];
  const COLS = [C.coral, C.mustard, C.purple, C.teal];
  /* two packs draw their own picture (through their own drawOn, re-skinned): astro's ringed planet, histkit's pyramid */
  const OWN = {
    saturn: (c, g) => window.EXPLAIN.astro.solarPlanet(c, g.cx, g.cy, 15, 'Saturn', 1),
    pyramid: (c, g) => window.EXPLAIN.histIcons.draw(c, ID, { kind: 'pyramid', x: g.cx, y: g.cy - 1, size: 52, labels: false, p: 1, t: 0 }),
  };
  /* the engine's 64 topic packs (LIBRARY.md order) and the EXPLAIN.icons pictogram nearest each (or an OWN drawing); bio
     is the scene's box */
  const PACKS = [['connect', 'phone'], ['bio', null], ['chem', 'atom'], ['astro', 'saturn'], ['intel', 'lock'], ['dino', 'clock'],
    ['seti', 'question'], ['ai', 'brain'], ['research', 'check'], ['code', 'computer'], ['lang', 'book'], ['gov', 'building'],
    ['story', 'document'], ['physics', 'energy'], ['cipher', 'lock'], ['coin', 'money'], ['econ', 'factory'], ['strength', 'person'],
    ['muscle', 'heart'], ['vegan', 'leaf'], ['neuro2', 'brain'], ['people', 'group'], ['hardware', 'gear'], ['nutrition', 'food'],
    ['robot', 'gear'], ['lingo', 'book'], ['ocean', 'water'], ['earth', 'globe'], ['math', 'cross'], ['histkit', 'pyramid'],
    ['intel2', 'document'], ['astro2', 'sun'], ['bio2', 'dna'], ['chem2', 'atom'], ['physics2', 'energy'], ['earth2', 'globe'],
    ['ai2', 'brain'], ['econ2', 'money'], ['story2', 'book'], ['maps', 'car'], ['blackholes', 'sun'], ['quantum', 'atom'],
    ['qcomp', 'computer'], ['strings', 'energy'], ['models', 'computer'], ['algo', 'gear'], ['workpsych', 'person'],
    ['survival', 'warning'], ['mresearch', 'check'], ['dreams', 'house'], ['worlds', 'ship'], ['research2', 'check'],
    ['body', 'person'], ['longevity', 'heart'], ['electronics', 'energy'], ['markets', 'money'], ['gamedesign', 'computer'],
    ['fungi', 'leaf'], ['startup', 'plane'], ['comedy', 'group'], ['nerves', 'brain'], ['music', 'phone'], ['audio', 'phone'],
    ['prompting', 'question']];
  /* the 63 boxes around the scene's: packs placed in order, skipping one whose icon matches the box to its left or above */
  const CELLS = (() => {
    const pool = PACKS.filter((p) => p[1]), out = [], at = {};
    for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) {
      if (c === SC[0] && r === SC[1]) continue;
      const left = at[(c - 1) + ',' + r], up = at[c + ',' + (r - 1)];
      let k = pool.findIndex((p) => p[1] !== left && p[1] !== up); if (k < 0) k = 0;
      const [pack, icon] = pool.splice(k, 1)[0];
      at[c + ',' + r] = icon;
      const x = GX + PW * c + (PW - BW) / 2, y = GY + PH * r + (PH - BH) / 2, col = COLS[(c + 2 * r) % 4];
      out.push({ c, r, pack, icon, x, y, cx: x + BW / 2, cy: y + BH / 2, col, tint: F.mixHex(col, PAPER, 0.8), d: Math.hypot((c - SC[0]) * PW, (r - SC[1]) * PH) });
    }
    const dmax = Math.max(...out.map((g) => g.d));
    out.forEach((g) => { g.dn = g.d / dmax; });
    return out.sort((a, b) => a.d - b.d);   // paint order = distance from the scene's box, so pens radiate from it
  })();

  /* ---------- cue times (film s) ---------- */
  function cues(b) {
    const T = {
      film: b.cue('n2', 'film'), engine: b.cue('n2', 'engine'), built: b.cue('n2', 'built'), ai: b.cue('n2', 'AI'),
      q: b.cue('n3', 'question'), ap: b.cue('n3', 'approve the script'), apEnd: b.cue('n3', 'approve the script', 1),
      vo: b.cue('n4', 'voices the narration'), sc: b.cue('n4', 'builds every scene'), scEnd: b.cue('n4', 'builds every scene', 1),
      lib: b.cue('n4', 'library'), g: b.cue('n4', '64 topic packs'), gEnd: b.cue('n4', '64 topic packs', 1),
    };
    T.pull0 = T.g - 0.12; T.pull1 = T.g + 0.92;      // the camera pull-back
    T.wave0 = T.g + 0.34; T.waveSpan = 1.0; T.cellDur = 0.3;   // box fills: last one lands at about T.g + 1.64
    return T;
  }

  /* ---------- station drawings (recorded by BP.drawOn; screen px under the camera transform) ---------- */
  function drawCard(c) {
    c.fillStyle = C.mustard; c.beginPath(); F.rrect(c, Q.x, Q.y, Q.w, Q.h, 14); c.fill();
    window.EXPLAIN.icons.draw(c, ID, 'question', { x: Q.x + Q.w / 2, y: CY + 2, size: 122, p: 1, labels: false, color: INK, accent: INK });
  }
  function drawPage(c) {
    c.fillStyle = '#fffdf8'; c.beginPath(); F.line(c, pagePts); c.closePath(); c.fill();
    c.fillStyle = F.mixHex(PAPER, C.pencil, 0.35); c.beginPath(); c.moveTo(P.x + P.w - DOG, P.y); c.lineTo(P.x + P.w - DOG, P.y + DOG); c.lineTo(P.x + P.w, P.y + DOG); c.closePath(); c.fill();
  }
  const LINES = [0.78, 0.92, 0.66, 0.86, 0.95, 0.58, 0.84, 0.48];   // grey "text" lines, as fractions of the page's text width
  function pageLines(ctx, t, t0, t1, alpha) {
    const n = LINES.length, x0 = P.x + 20, wMax = P.w - 40;
    for (let i = 0; i < n; i++) {
      const q = E.inOut(F.seg(t, t0 + (t1 - t0) * i / n, t0 + (t1 - t0) * (i + 0.9) / n));
      if (q <= 0) continue;
      const y = P.y + 46 + i * 20, w = (i === 0 ? wMax * 0.55 : wMax * LINES[i]) * (i === 0 ? 1 : 1);
      BP.pen(ctx, [[x0, y], [x0 + w, y]], q, { color: i === 0 ? C.inkSoft : '#b3aa9c', width: i === 0 ? 7 : 5.5, alpha });
    }
  }
  const BADGE = [P.x + P.w - 6, P.y + P.h - 14, 34];
  function drawBadge(c) {
    const [x, y, r] = BADGE;
    c.fillStyle = C.teal; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
    c.strokeStyle = PAPER; c.lineWidth = 8; c.lineCap = 'round'; c.lineJoin = 'round';
    c.beginPath(); c.moveTo(x - 15, y + 1); c.lineTo(x - 4, y + 12); c.lineTo(x + 16, y - 11); c.stroke();
  }
  const NB = 13, BAR = 7, STEP = 13;
  const ENV = Array.from({ length: NB }, (_, i) => Math.pow(Math.sin(Math.PI * (i + 0.5) / NB), 0.7));
  const SHAPE = [0.42, 0.7, 0.5, 0.92, 0.64, 1, 0.78, 0.96, 0.58, 0.86, 0.48, 0.66, 0.4];
  function drawVoice(c, tv, live) {
    c.fillStyle = F.mixHex(C.purple, PAPER, 0.86); c.beginPath(); F.rrect(c, V.x, V.y, V.w, V.h, 16); c.fill();
    c.fillStyle = C.purple;
    const x0 = V.x + V.w / 2 - (NB - 1) * STEP / 2;
    for (let i = 0; i < NB; i++) {
      const wob = Math.sin(TAU * (1.15 * tv + i * 0.41)) * Math.cos(TAU * (0.47 * tv + i * 0.23));
      const h = 12 + 104 * ENV[i] * F.lerp(SHAPE[i], 0.55 + 0.45 * Math.abs(wob), live);
      c.beginPath(); F.rrect(c, x0 + i * STEP - BAR / 2, CY - h / 2, BAR, h, BAR / 2); c.fill();
    }
  }
  /* the finished scene: a real library scene (the bio pack's cell, centred on its view origin) inside a screen frame */
  function drawScene(c, ts) {
    window.EXPLAIN.cell.draw(c, { ox: S.x + S.w / 2, oy: S.y + S.h / 2 + 2, s: 0.335 }, { p: 1, t: ts, labels: false, variant: 'animal' });
  }
  /* the scene's own sheet: a film frame from another film, pale cyan with a fine grid (fades in under the scene) */
  function sceneSheet(ctx, a, w) {
    if (a <= 0) return;
    const T = BP.TINTS.cyan;
    ctx.save(); ctx.globalAlpha *= a;
    ctx.fillStyle = T.paper; ctx.fillRect(S.x, S.y, S.w, S.h);
    ctx.strokeStyle = T.grid; ctx.lineWidth = w(1); ctx.beginPath();
    for (let x = S.x + 15; x < S.x + S.w; x += 15) { ctx.moveTo(x, S.y); ctx.lineTo(x, S.y + S.h); }
    for (let y = S.y + 16; y < S.y + S.h; y += 16) { ctx.moveTo(S.x, y); ctx.lineTo(S.x + S.w, y); }
    ctx.stroke(); ctx.restore();
  }

  /* ---------- the grid ---------- */
  const cellFill = (g, t, T) => E.inOut(F.seg(t, T.wave0 + T.waveSpan * g.dn, T.wave0 + T.waveSpan * g.dn + T.cellDur));
  function drawGrid(ctx, b, T) {
    const t = b.t;
    if (t < T.g - 0.2) return;
    const EXI = window.EXPLAIN.icons;
    // the boxes: outlines radiate from the scene's box, paper floods in behind
    BP.drawOn(ctx, (c) => { c.fillStyle = PAPER; for (const g of CELLS) { c.beginPath(); c.rect(g.x, g.y, BW, BH); c.fill(); } },
      { line: E.inOut(b.seg(T.g - 0.16, T.g + 0.8)), fill: b.seg(T.g + 0.1, T.g + 0.85) }, { skin: false, hatch: false, spread: 0.86, width: 1.6, dir: 'left' });
    // each box fills from the bottom with its tint and its icon, in a wave from the scene's box outwards
    for (const g of CELLS) {
      const f = cellFill(g, t, T);
      if (f <= 0) continue;
      ctx.save();
      ctx.beginPath(); ctx.rect(g.x + 1.2, g.y + 1.2 + (BH - 2.4) * (1 - f), BW - 2.4, (BH - 2.4) * f); ctx.clip();
      ctx.fillStyle = g.tint; ctx.fillRect(g.x, g.y, BW, BH);
      if (!OWN[g.icon]) EXI.draw(ctx, ID, g.icon, { x: g.cx, y: g.cy, size: 48, p: 1, t: 0, labels: false, color: g.col, accent: PAPER });
      ctx.restore();
      if (OWN[g.icon]) { const s0 = T.wave0 + T.waveSpan * g.dn; BP.drawOn(ctx, (c) => OWN[g.icon](c, g), { line: b.seg(s0 - 0.3, s0 + 0.02), fill: f }, { dir: 'up', skin: true, hatch: false }); }
    }
    // the icons' line art, a beat ahead of each fill
    const li = b.seg(T.wave0 - 0.3, T.wave0 + T.waveSpan + 0.05);
    if (li > 0) BP.drawOn(ctx, (c) => { for (const g of CELLS) if (!OWN[g.icon]) EXI.draw(c, ID, g.icon, { x: g.cx, y: g.cy, size: 48, p: 1, t: 0, labels: false, color: g.col, accent: PAPER }); },
      { line: li, fill: 0 }, { skin: false, hatch: false, spread: 0.82, width: 1.5, maxWidth: 1.8 });
    // drafting marks around the grid
    const dp = E.inOut(b.seg(T.g + 0.5, T.g + 1.4));
    BP.dim(ctx, [GX + 4, GY + 8 * PH - 4], [GX + 8 * PW - 4, GY + 8 * PH - 4], { p: dp, offset: -18 });
    BP.dim(ctx, [GX + 8 * PW - 4, GY + 4], [GX + 8 * PW - 4, GY + 8 * PH - 4], { p: dp, offset: 20 });
  }

  /* ---------- the beat ---------- */
  EF.beats['engine'] = {
    draw(ctx, b) {
      const t = b.t, T = cues(b), sheet = b.sheet;
      // the camera: 1 until "64", then a pull-back that lands the scene frame on its grid box
      const u = E.inOut(b.seg(T.pull0, T.pull1)), k = Math.exp(Math.log(K) * u);
      const sx = F.lerp(S0[0], S1[0], u), sy = F.lerp(S0[1], S1[1], u);
      const fade = 1 - E.inOut(F.seg(u, 0, 0.36));         // everything but the scene fades as the camera pulls back

      drawGrid(ctx, b, T);

      ctx.save();
      ctx.setTransform(k, 0, 0, k, sx - k * S0[0], sy - k * S0[1]);
      const w = (px) => px / k;                               // screen-constant line widths under the camera

      if (fade > 0) {
        ctx.save(); ctx.globalAlpha = fade;
        // construction: a centre line through the stations, a circle on the voice station, a crosshair above
        BP.pen(ctx, [[56, CY], [1224, CY]], E.inOut(b.local(0.08, 1.0)), { color: sheet.pencil, alpha: 0.55, width: w(1.1), dash: [26, 6, 4, 6] });
        BP.construction(ctx, V.x + V.w / 2, CY, 132, b.local(0.3, 1.9), { color: sheet.pencil, alpha: 0.5 });
        BP.crosshair(ctx, 640, 138, 24, b.local(0.6, 1.8), { color: C.inkSoft, alpha: 0.7 });
        BP.pen(ctx, BP.circlePts(S.x + S.w / 2, CY, 218, -Math.PI * 0.96, Math.PI * 0.62), E.inOut(b.seg(T.built - 0.2, T.ai + 0.6)), { color: sheet.pencil, alpha: 0.35, width: w(1.1) });
        // the four empty stations, left to right on n2's words, each with a pencil placeholder X until it's filled
        const frames = [
          { pts: roundPts(Q, 14), a: T.film - 0.12, z: T.film + 0.6, r: Q, full: T.q - 0.4 },
          { pts: pagePts.concat([[P.x + P.w - DOG, P.y], [P.x + P.w - DOG, P.y + DOG], [P.x + P.w, P.y + DOG]]), a: T.film + 0.62, z: T.engine + 0.25, r: P, full: T.q + 0.3 },
          { pts: roundPts(V, 16), a: T.engine + 0.12, z: T.built + 0.1, r: V, full: T.vo - 0.4 },
          { pts: rectPts(S), a: T.built - 0.05, z: T.ai + 0.32, r: S, full: T.sc - 0.5 },
        ];
        frames.forEach((fr, i) => {
          const p = E.inOut(b.seg(fr.a, fr.z));
          const xA = (1 - E.inOut(b.seg(fr.full, fr.full + 0.45))) * E.out(b.seg(fr.z - 0.2, fr.z + 0.3));
          if (xA > 0) {
            const r = fr.r, s = { color: sheet.pencil, alpha: 0.55 * xA, width: w(1) };
            BP.pen(ctx, [[r.x + 10, r.y + 10], [r.x + r.w - 10, r.y + r.h - 10]], 1, s);
            BP.pen(ctx, [[r.x + r.w - 10, r.y + 10], [r.x + 10, r.y + r.h - 10]], 1, s);
          }
          BP.pen(ctx, fr.pts, p, { color: INK, alpha: 0.9, width: w(i === 3 ? 2.4 : 2) });
          if (i < 3) BP.dashed(ctx, ARCS[i], E.inOut(b.seg(fr.z - 0.15, fr.z + 0.4)), { color: C.inkSoft, width: w(1.6), head: true });
        });
        // dimension lines: the flow's overall width, and the card's height
        const dp = E.inOut(b.seg(T.ai - 0.1, T.ai + 0.8));
        BP.dim(ctx, [Q.x, 462], [S.x + S.w, 462], { p: dp, offset: -94 });
        BP.dim(ctx, [Q.x, Q.y], [Q.x, Q.y + Q.h], { p: dp, offset: -22 });

        // 1. the question card: its "?" draws just before the word, the card floods on it
        BP.drawOn(ctx, drawCard, { line: b.seg(T.q - 0.5, T.q + 0.02), fill: b.after('n3', 'question', 0.5) }, { dir: 'up', skin: false });
        // 2. the script page: it floods paper, its grey lines write themselves, the check badge lands on "approve"
        BP.drawOn(ctx, drawPage, { line: b.seg(T.q + 0.2, T.q + 0.55), fill: b.seg(T.q + 0.4, T.q + 0.75) }, { dir: 'down', skin: false, hatch: false });
        pageLines(ctx, t, T.q + 0.5, T.ap + 0.25, 1);
        BP.drawOn(ctx, drawBadge, { line: b.seg(T.ap - 0.32, T.ap + 0.04), fill: b.after('n3', 'approve the script', 0.45) }, { dir: 'up', skin: false });
        // 3. the voice: the waveform draws, floods purple on "voices", then moves while he speaks
        const live = E.inOut(b.seg(T.vo, T.vo + 0.5));
        BP.drawOn(ctx, (c) => drawVoice(c, Math.max(t, T.vo), live), { line: b.seg(T.vo - 0.45, T.vo + 0.02), fill: b.after('n4', 'voices the narration', 0.55) }, { dir: 'right', skin: false });
        // the pieces that travel the arcs: question -> page, page -> voice, voice -> scene
        const chips = [[0, C.mustard, T.q + 0.22, T.ap - 0.12], [1, C.teal, T.vo - 0.62, T.vo - 0.06], [2, C.purple, T.sc - 0.66, T.sc - 0.1]];
        for (const [i, col, a, z] of chips) {
          const q = b.seg(a, z); if (q <= 0 || q >= 1) continue;
          const h = BP.along(ARCS[i], E.inOut(q)), al = E.out(F.seg(q, 0, 0.15)) * (1 - E.inOut(F.seg(q, 0.85, 1)));
          ctx.save(); ctx.globalAlpha *= al; ctx.translate(h.x, h.y); ctx.rotate(h.a * 0.5);
          BP.shape(ctx, [[-11, -8], [11, -8], [11, 8], [-11, 8]], { line: 1, fill: 1 }, { color: col });
          ctx.restore();
        }
        // the labels, each on its word
        const lab = { size: 26, weight: 700, align: 'center', color: INK };
        BP.label(ctx, 'Question', Q.x + Q.w / 2, LY, b.after('n3', 'question', 0.5), lab);
        BP.label(ctx, 'Script approved', P.x + P.w / 2, LY, b.seg(T.ap + 0.12, T.ap + 0.62), lab);
        BP.label(ctx, 'Voice', V.x + V.w / 2, LY, b.seg(T.vo + 0.12, T.vo + 0.62), lab);
        BP.label(ctx, 'Scene', S.x + S.w / 2, LY, b.seg(T.sc + 0.2, T.sc + 0.7), lab);
        ctx.restore();
      }

      // 4. the scene: a real library scene draws on in the frame and floods over "builds every scene";
      //    it stays at full strength through the pull-back and becomes one box of the grid
      if (t >= T.sc - 0.6) {
        sceneSheet(ctx, E.inOut(b.seg(T.sc - 0.3, T.sc + 0.4)), w);
        BP.drawOn(ctx, (c) => drawScene(c, t - T.sc), { line: b.seg(T.sc - 0.55, T.sc + 0.4), fill: b.seg(T.sc + 0.05, T.scEnd - 0.1) }, { dir: 'right', skin: true, spread: 0.6 });
        BP.pen(ctx, rectPts(S), 1, { color: INK, alpha: 0.9, width: w(F.lerp(2.4, 1.6, u)) });
      }
      ctx.restore();
    },
    cues(b, cue) {
      const T = cues(b);
      cue(T.q, 'pop', 'n3');
      cue(T.ap, 'click', 'n3');
      cue(T.vo, 'pop', 'n4');
      cue(T.sc, 'pop', 'n4');
      cue(T.pull0, 'whoosh', 'n4');
    },
  };
})();
