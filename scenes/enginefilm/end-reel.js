/* scenes/enginefilm/end-reel.js [enginefilm-lab, 2026-12-02 23:20]: the end card's builds reel (EF.cardFx.end).
   Since 22:56 each build gets its own shot: the narration names it (n15-n18) and the same words sit on screen, so it
   reads with the sound off. The demo gate is out; the fourth build hands off to thecodingrecruiter.com.
   - Until shots[0].start: the end card as BLUEPRINT.card ("Here's what else / I've built."), without its URL line.
   - At shots[0].start: the red card opens in a circle from the word "built", onto the first build.
   - Shot k (c.P.reel.shots[k], line n15..n18): the build's screen drafts itself in ink and floods with its own colours
     inside its first 0.8 s; its title (the line's words, look D poster type) settles in as each part is spoken; its
     action lands on a cue word; a slow push-in keeps it alive. Between shots: the film's pencil-line wipe, quick.
       1 Offer to Day One   a new hire moves to the next stage, big in a detail view   ("onboarding")
       2 agent harness      a task card lifts ("agent harness") and lands in the next column ("kanban")
       3 ConLang Studio     a glyph draws itself ("invent"), then a line of glyphs types into a field ("type")
       4 the game           a pin drops on a gym ("GPS"), the check-in ring pulses and a check lands ("real gyms")
   - out: the check-in ring floods out into the vermilion field; thecodingrecruiter.com settles and locks at
     reel.land (the 'sting'), perfectly still to the end.
   App text is grey bars, never letters or numbers. Glyphs are invented primitives; the map is a generic grid.
   Every time comes from c (c.P.reel, c.cue); each frame is a pure function of c.t. */
(function () {
  'use strict';
  const EF = window.ENGINEFILM, BP = window.BLUEPRINT, F = window.FLAT, C = BP.C, E = F.ease, TAU = Math.PI * 2;
  const W = 1280, H = 720, SHEET = 'cyan', URL = 'thecodingrecruiter.com';
  const PUSH = [640, 431];        // the push-in's anchor: the middle of the screen area under the title

  /* ---------- timing: one source for draw() and cues(), all from c ---------- */
  function plan(c) {
    const R = c.P.reel;
    return {
      s: R.shots.map((x) => x.start), e: R.shots.map((x) => x.end), out: R.out, land: R.land,
      open: 0.3,     // the red card opens
      wipe: 0.24,    // the pencil-line wipe between shots
      flood: 0.5,    // the check-in ring floods out into the vermilion field
    };
  }
  /* the slow push-in of shot k (3 % over the shot) */
  const pushK = (t, tm, k) => 1 + 0.03 * E.inOut(F.seg(t, tm.s[k], tm.e[k]));

  /* ---------- the titles: the script's words exactly. *word* = the keyword (vermilion): the word the action lands on.
     bAt: the word line two starts on; lag: seconds after that word's aligned start (after a pause the aligner's start
     runs early, so a part that follows a pause waits for the sound) ---------- */
  const TITLES = [
    { line: 'n15', a: 'Offer to Day One:', b: 'an agent-assisted *onboarding* demo.', bAt: 'an', lag: 0.1 },
    { line: 'n16', a: 'A goal-oriented agent harness,', b: 'run from a *kanban* board.', bAt: 'run', lag: 0.42 },
    { line: 'n17', a: 'ConLang Studio:', b: 'invent a *writing system*, then type in it.', bAt: 'invent', lag: 0.32 },
    { line: 'n18', a: 'An intelligence-agency game,', b: 'played by *GPS* at real gyms.', bAt: 'played', lag: 0.1 },
  ];
  const TT = { x: 64, y1: 114, s1: 64, y2: 167, s2: 40 };
  const parts = (s) => s.split(/(\*[^*]+\*)/).filter(Boolean).map((p) => (p[0] === '*' && p.length > 2 ? { s: p.slice(1, -1), key: true } : { s: p, key: false }));
  function titleLine(ctx, s, x, y, size, weight, color, u) {
    if (u <= 0) return;
    const e = E.out(u);
    let xx = x;
    for (const g of parts(s)) {
      const wt = g.key ? 900 : weight;
      BP.text(ctx, g.s, xx, y + (1 - e) * 12, { size, weight: wt, color: g.key ? C.vermilion : color, alpha: e });
      xx += BP.measure(ctx, g.s, size, wt);
    }
  }
  function title(ctx, c, k, t) {
    const T = TITLES[k], ta = c.cue(T.line, 0) - 0.08, tb = c.cue(T.line, T.bAt) + T.lag;
    titleLine(ctx, T.a, TT.x, TT.y1, TT.s1, 900, C.ink, F.seg(t, ta, ta + 0.4));
    titleLine(ctx, T.b, TT.x + 2, TT.y2, TT.s2, 700, C.inkSoft, F.seg(t, tb, tb + 0.4));
  }

  /* ---------- drawing primitives that record well inside BLUEPRINT.drawOn (kit candidates) ---------- */
  const R = (c, col, x, y, w, h, r = 0) => { c.fillStyle = col; c.beginPath(); if (r) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); c.fill(); };
  const RS = (c, fill, stroke, x, y, w, h, r, lw = 1) => {
    c.beginPath(); c.roundRect(x, y, w, h, r);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
  };
  /* a line of app "text": a bar, never letters */
  const bar = (c, col, x, y, w, h = 6) => R(c, col, x, y, w, h, h > 10 ? 4 : h / 2);
  const dot = (c, col, x, y, r) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, TAU); c.fill(); };
  const ring = (c, col, x, y, r, lw = 1.5, dash) => {
    c.strokeStyle = col; c.lineWidth = lw; if (dash) c.setLineDash(dash);
    c.beginPath(); c.arc(x, y, Math.max(0.01, r), 0, TAU); c.stroke(); if (dash) c.setLineDash([]);
  };
  const lnS = (c, col, pts, lw = 1.5) => { c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); F.line(c, pts); c.stroke(); };
  const poly = (c, col, pts) => { c.fillStyle = col; c.beginPath(); F.line(c, pts); c.closePath(); c.fill(); };
  /* a rectangle with its own corner radii [tl, tr, br, bl] (arcTo, so drawOn records the true outline) */
  function rpath(c, x, y, w, h, r) {
    const [a, b, d, e] = r;
    c.moveTo(x + a, y); c.lineTo(x + w - b, y); if (b) c.arcTo(x + w, y, x + w, y + b, b); else c.lineTo(x + w, y);
    c.lineTo(x + w, y + h - d); if (d) c.arcTo(x + w, y + h, x + w - d, y + h, d); else c.lineTo(x + w, y + h);
    c.lineTo(x + e, y + h); if (e) c.arcTo(x, y + h, x, y + h - e, e); else c.lineTo(x, y + h);
    c.lineTo(x, y + a); if (a) c.arcTo(x, y, x + a, y, a); else c.lineTo(x, y);
    c.closePath();
  }
  const RC = (c, col, x, y, w, h, r) => { c.fillStyle = col; c.beginPath(); rpath(c, x, y, w, h, r); c.fill(); };
  /* a pencil line that reads on the sheet and on a dark screen alike: a paper-white halo under an ink core */
  const halo = (ctx, pts, p, w = 1.5) => {
    BP.pen(ctx, pts, p, { color: C.paperWhite, alpha: 0.9, width: w + 2.6 });
    BP.pen(ctx, pts, p, { color: C.ink, alpha: 0.85, width: w });
  };
  /* the check mark of a "done" badge (lines, so it reads at any size) */
  const tick = (c, col, x, y, s, lw, p = 1) => {
    const pts = [[x - 0.5 * s, y + 0.02 * s], [x - 0.15 * s, y + 0.36 * s], [x + 0.52 * s, y - 0.34 * s]];
    if (p <= 0) return;
    lnS(c, col, p >= 1 ? pts : F.sub(F.poly(pts), 0, p), lw);
  };

  /* ---------- devices, drafting marks, detail views ---------- */
  const DRAW = { skin: false, dir: 'down', keep: 0.12, width: 1.5, spread: 0.6, hatch: true };
  /* a desktop app window at its own origin: 1024 x 576, the content (1024 x 554) below a 22 px bar */
  function inWindow(c, bg, chrome, body) {
    RS(c, bg, null, 0, 0, 1024, 576, 12);
    RC(c, chrome, 0, 0, 1024, 22, [12, 12, 0, 0]);
    dot(c, '#3a3f48', 18, 11, 4); dot(c, '#3a3f48', 32, 11, 4); dot(c, '#3a3f48', 46, 11, 4);
    R(c, F.mixHex(chrome, '#ffffff', 0.06), 362, 5, 300, 12, 6);
    c.save(); c.translate(0, 22); body(c); c.restore();
  }
  /* a device placed at L = {x, y, s} (screen px, s its scale): drawn on and flooded, then its live overlay on top */
  function device(ctx, L, draw, prog, overlay) {
    ctx.save(); ctx.translate(L.x, L.y); ctx.scale(L.s, L.s);
    BP.drawOn(ctx, draw, prog, DRAW);
    if (overlay && prog.fill > 0) { ctx.globalAlpha = E.inOut(prog.fill); overlay(ctx); }
    ctx.restore();
  }
  /* the drafting marks of a device box (screen px): dimension lines under and left of it, and a construction circle on
     the spot where its action will happen (erased as the colour floods in) */
  function marks(ctx, box, hero, line, fill) {
    const pc = BP.tint(SHEET).pencil, q = E.inOut(F.seg(line, 0.05, 0.85));
    BP.dim(ctx, [box.x, box.y + box.h], [box.x + box.w, box.y + box.h], { p: q, offset: -18, color: pc, alpha: 0.9 });
    BP.dim(ctx, [box.x, box.y + box.h], [box.x, box.y], { p: q, offset: 24, color: pc, alpha: 0.9 });
    const ha = 1 - E.inOut(fill);
    if (ha > 0) BP.construction(ctx, hero[0], hero[1], hero[2], F.seg(line, 0.1, 0.95), { color: C.inkSoft, alpha: 0.75 * ha, width: 1.2 });
  }
  /* a detail view, as in a technical drawing: a ring on the source spot and a leader (lead 0..1), then the circle's
     bezel and its content, drawn on and flooded (prog) and clipped to the circle, then its live overlay */
  function detail(ctx, D, src, srcR, bezel, draw, overlay, lead, prog) {
    if (lead > 0) {
      const dx = D.x - src[0], dy = D.y - src[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, a0 = Math.atan2(uy, ux);
      halo(ctx, BP.circlePts(src[0], src[1], srcR, a0, TAU, 96), E.inOut(F.seg(lead, 0, 0.5)), 1.5);
      halo(ctx, [[src[0] + ux * srcR, src[1] + uy * srcR], [D.x - ux * (D.r + 12), D.y - uy * (D.r + 12)]], E.inOut(F.seg(lead, 0.4, 1)), 1.5);
    }
    if (prog.line <= 0) return;
    BP.drawOn(ctx, (c) => dot(c, bezel, D.x, D.y, D.r + 9), prog, DRAW);
    ctx.save(); ctx.beginPath(); ctx.arc(D.x, D.y, D.r, 0, TAU); ctx.clip();
    BP.drawOn(ctx, draw, prog, DRAW);
    if (overlay && prog.fill > 0) { ctx.globalAlpha = E.inOut(prog.fill); overlay(ctx); }
    ctx.restore();
  }

  /* ============================================================================================================
     1. Offer to Day One: the command center (the app's own screen design and palette).
        The first hire's stage tracker carries the action: st.adv 0..1 moves the hire from its stage (Laptop) to the
        next (Accounts); st.pop 0..1 fills that marker.
     ============================================================================================================ */
  const OF = { side: '#10141d', panel: '#151a24', card: '#1a202b', card3: '#262e3c', line: '#262e3c', line2: '#343d4f', tx: '#e9edf4', tx2: '#b3bccb', mut: '#828c9e', faint: '#626b7d', teal: '#1c9184', teal2: '#22a596', tealHi: '#45d4c1', amber: '#f3a862', gold: '#f0b45e' };
  const HIRES = [
    { av: '#3b74d9', nw: 86, rw: 128, done: 2, cur: 2, badge: 0 },
    { av: '#8b54e8', nw: 96, rw: 96, done: 1, cur: -1, badge: 140 },
    { av: '#ef7a30', nw: 72, rw: 150, done: 2, cur: -1, badge: 78 },
  ];
  const ACC = [198 + 40 + 3 * 92, 168 + 88];        // the next stage's marker on the first hire's tracker (content px)
  function hireCard(c, i, st) {
    const h = HIRES[i], x = 198, y = 168 + i * 126;
    RS(c, OF.card, '#2a3242', x, y, 540, 114, 10);
    dot(c, h.av, x + 34, y + 32, 18);
    bar(c, OF.tx, x + 62, y + 18, h.nw, 10); bar(c, OF.tx2, x + 62, y + 36, h.rw, 6);
    if (h.badge) { R(c, '#3a2a1c', x + 60, y + 48, h.badge, 18, 9); R(c, OF.amber, x + 68, y + 53, 8, 8, 2); bar(c, OF.amber, x + 82, y + 54, h.badge - 30, 6); }
    else bar(c, OF.tx2, x + 62, y + 50, 82, 6);
    dot(c, OF.mut, x + 506, y + 20, 2); dot(c, OF.mut, x + 513, y + 20, 2); dot(c, OF.mut, x + 520, y + 20, 2);
    const ny = y + 88, nx = (k) => x + 40 + k * 92;
    const p = st ? 2 + st.adv : (h.cur >= 0 ? h.cur : h.done - 1 + 0.5);
    R(c, OF.line2, nx(0), ny - 1.5, nx(5) - nx(0), 3, 1.5);
    R(c, OF.teal2, nx(0), ny - 1.5, 92 * p, 3, 1.5);
    for (let k = 0; k < 6; k++) {
      const cur = !st && k === h.cur, done = st ? k < p - 0.12 : k < h.done;
      if (cur) { dot(c, '#163a38', nx(k), ny, 10); ring(c, OF.tealHi, nx(k), ny, 9, 2); dot(c, OF.tealHi, nx(k), ny, 5); }
      else if (done) { dot(c, OF.teal, nx(k), ny, 7.5); dot(c, OF.tealHi, nx(k), ny, 5); }
      else { dot(c, '#2b3343', nx(k), ny, 7); ring(c, '#4a5468', nx(k), ny, 6.5, 1.4); }
      bar(c, k <= (st ? p + 0.4 : Math.max(h.cur, h.done - 1)) ? OF.tx2 : OF.mut, nx(k) - 15, ny + 14, 30, 5);
    }
    if (st) {
      // the hire on the move: the current-stage ring travels on to the next stage, and there it fills
      const rx = nx(0) + 92 * p, f = st.pop > 0 ? F.bump(st.pop, 0.28, 0.28) : 0;
      dot(c, '#163a38', rx, ny, 10 + 2.5 * f); ring(c, OF.tealHi, rx, ny, 9 + 2.5 * f, 2); dot(c, OF.tealHi, rx, ny, 5 + 4.5 * f);
    }
  }
  function offer(c, st) {
    // sidebar
    RC(c, OF.side, 0, 0, 180, 554, [0, 0, 0, 12]);
    R(c, OF.line, 180, 0, 1, 554);
    poly(c, OF.tealHi, [[26, 10], [38, 22], [14, 22]]); poly(c, '#4f7cf0', [[14, 22], [38, 22], [26, 34]]);
    bar(c, OF.tx, 46, 13, 96, 9); bar(c, OF.tealHi, 46, 28, 60, 5);
    R(c, '#173532', 8, 56, 164, 32, 8);
    dot(c, OF.tealHi, 24, 68, 4); dot(c, OF.tealHi, 33, 69, 3.2); R(c, OF.tealHi, 18, 74, 20, 7, 3.5);
    bar(c, OF.tx, 46, 69, 48, 7);
    [[60, 1], [52, 0], [64, 0], [36, 0]].forEach(([w, badge], i) => {
      const y = 106 + i * 34;
      RS(c, null, OF.mut, 18, y - 3, 14, 14, 3, 1.4);
      bar(c, OF.tx2, 46, y + 1, w, 7);
      if (badge) R(c, OF.card3, 46 + w + 8, y - 2, 16, 14, 7);
    });
    // header
    bar(c, OF.tx, 198, 16, 200, 15);
    RS(c, OF.panel, OF.line, 560, 9, 360, 28, 14);
    ring(c, OF.mut, 578, 22, 5, 1.6); lnS(c, OF.mut, [[582, 26], [586, 30]], 1.6);
    bar(c, OF.faint, 594, 20, 170, 6);
    R(c, OF.card3, 884, 15, 28, 16, 4);
    dot(c, OF.line2, 972, 23, 14);
    R(c, '#1b2130', 181, 46, 843, 1);
    // KPI tiles
    [[OF.tealHi, '#163a38', 46], [OF.tealHi, '#163a38', 22], [OF.tealHi, '#163a38', 52], [OF.gold, '#3a2e1a', 44]].forEach(([ic, tint, vw], i) => {
      const x = 198 + i * 205;
      RS(c, OF.panel, OF.line, x, 62, 193, 54, 9);
      R(c, tint, x + 12, 75, 28, 28, 7);
      if (i === 3) dot(c, ic, x + 26, 89, 7); else ring(c, ic, x + 26, 89, 6.5, 2);
      bar(c, OF.tx, x + 52, 76, vw, 11); bar(c, OF.tx2, x + 52, 95, 84, 6);
    });
    // hires
    bar(c, OF.tx, 200, 140, 52, 11);
    R(c, OF.card3, 548, 134, 34, 22, 11); bar(c, OF.tx, 557, 142, 16, 6);
    bar(c, OF.tx2, 594, 142, 58, 6); bar(c, OF.tx2, 664, 142, 64, 6);
    for (let i = 0; i < 3; i++) hireCard(c, i, i === 0 ? st : null);
    // needs you
    RS(c, OF.panel, OF.line, 752, 130, 262, 416, 12);
    bar(c, OF.tx, 768, 146, 84, 11); bar(c, OF.tealHi, 962, 149, 38, 6);
    [[1, 0], [0, 1], [0, 1]].forEach(([two], i) => {
      const x = 764, y = 172 + i * 124;
      RS(c, OF.card, OF.line, x, y, 238, 112, 9);
      R(c, '#3a2e1f', x + 12, y + 12, 24, 24, 6); RS(c, null, OF.amber, x + 18, y + 18, 12, 12, 2, 1.5);
      bar(c, OF.tx, x + 46, y + 14, [150, 132, 156][i], 8); bar(c, OF.tx, x + 46, y + 28, [72, 52, 84][i], 8);
      bar(c, OF.tx2, x + 12, y + 48, 206, 5); bar(c, OF.tx2, x + 12, y + 60, [150, 172, 128][i], 5);
      R(c, OF.teal, x + 12, y + 78, [72, 62, 56][i], 24, 6);
      bar(c, '#e6fbf7', x + 22 + (i ? 0 : 10), y + 87, [36, 42, 36][i], 6);
      if (!i) lnS(c, '#e6fbf7', [[x + 19, y + 90], [x + 22, y + 93], [x + 28, y + 86]], 1.8);
      if (two) { R(c, OF.card3, x + 166, y + 78, 60, 24, 6); bar(c, OF.tx, x + 178, y + 87, 36, 6); }
    });
  }
  /* the filled marker's pulse (content px) */
  function offerPulse(c, st) {
    if (st.pop <= 0 || st.pop >= 1) return;
    const e = E.out(st.pop);
    ring(c, F.rgba(OF.tealHi, 0.95 * (1 - e)), ACC[0], ACC[1], 11 + 24 * e, 2.6 - 1.2 * e);
  }
  const L1 = { x: 100, y: 238, s: 0.66 };                                  // the window
  const D1 = { x: 1010, y: 428, r: 182, z: 2.15, ax: 478, ay: 248 };        // the detail: centre, radius, zoom, content point
  function shotOffer(ctx, c, t, sh) {
    const tOn = c.cue('n15', 'onboarding');
    const st = { adv: E.inOut(F.seg(t, tOn - 0.05, tOn + 0.55)), pop: F.seg(t, tOn + 0.42, tOn + 1.2) };
    const box = { x: L1.x, y: L1.y, w: 1024 * L1.s, h: 576 * L1.s };
    const src = [L1.x + D1.ax * L1.s, L1.y + (D1.ay + 22) * L1.s], srcR = D1.r / D1.z * L1.s;
    marks(ctx, box, [src[0], src[1], srcR], sh.line, sh.fill);
    device(ctx, L1, (cc) => inWindow(cc, '#0e121a', '#161b25', (b) => offer(b, st)), { line: sh.line, fill: sh.fill },
      (cc) => { cc.translate(0, 22); offerPulse(cc, st); });
    const zoom = (cc) => { cc.translate(D1.x, D1.y); cc.scale(D1.z, D1.z); cc.translate(-D1.ax, -D1.ay); };
    const d0 = sh.s0 + 0.55;
    detail(ctx, D1, src, srcR, '#22252b',
      (cc) => { dot(cc, '#0e121a', D1.x, D1.y, D1.r); cc.save(); zoom(cc); hireCard(cc, 0, st); hireCard(cc, 1, null); cc.restore(); },
      (cc) => { zoom(cc); offerPulse(cc, st); },
      F.seg(t, d0, d0 + 0.5), { line: F.seg(t, d0 + 0.2, d0 + 0.75), fill: F.seg(t, d0 + 0.55, d0 + 1.05) });
  }

  /* ============================================================================================================
     2. The agent team's control room: clock, tabs, the run line, the four-column board (layout only).
        The top "to do" card lifts on "agent harness", flies on a dashed arc and lands in "doing" on "kanban".
     ============================================================================================================ */
  const TM = { pan: '#111317', col: '#171a1f', crd: '#1d2127', ln: '#262a31', tx: '#e8eaed', tx2: '#a9afb8', mut: '#6b727c', blue: '#4a9bf7', blueDk: '#13284b', yel: '#e3b341', grn: '#40b76d' };
  const TODO_H = 60, DOING_H = 74, CARD_A = [28, 202], CARD_B = [276, 282];   // the moving card's slots (top-left, content px)
  /* one task card at (x, y), 224 wide: kind 0 to do, 1 doing, 2 review, 3 done; m 0..1 morphs a "to do" into "doing" */
  function taskCard(c, x, y, h, kind, k, prog = 0.6, m = kind === 1 ? 1 : 0) {
    const edge = kind === 1 || m > 0 ? F.mixHex(TM.mut, TM.blue, m) : [TM.mut, TM.blue, TM.yel, TM.grn][kind];
    RS(c, TM.crd, m > 0 ? F.mixHex('#2a2f37', '#2d4a72', m) : '#2a2f37', x, y, 224, h, 6);
    R(c, edge, x, y + 1, 3, h - 2);
    const rows = kind === 2 ? [196, 184, 112 + (k % 2) * 40] : kind === 1 || m >= 1 ? [184] : (k % 2 ? [190, 96] : [170, 120]);
    rows.forEach((w, r) => bar(c, TM.tx, x + 12, y + 11 + r * 12, w, 6));
    if (m > 0) { R(c, F.mixHex(TM.crd, '#1a2a40', m), x + 12, y + 32, 196, 5, 2.5); if (prog > 0) R(c, F.mixHex(TM.crd, TM.blue, m), x + 12, y + 32, 196 * prog, 5, 2.5); }
    const my = y + h - 17;
    bar(c, TM.mut, x + 12, my, 22, 5);
    R(c, TM.blueDk, x + 40, my - 3.5, 64, 12, 6); bar(c, TM.blue, x + 46, my, 52, 5);
    bar(c, TM.mut, x + 110, my, 34, 5);
    RS(c, null, TM.mut, x + 152, my - 1.5, 9, 7, 2, 1.2);
  }
  function team(c, st) {
    // clock and date
    bar(c, TM.tx, 20, 14, 78, 24); bar(c, TM.tx, 20, 46, 42, 24);
    bar(c, TM.tx2, 118, 26, 62, 8); bar(c, TM.tx2, 118, 42, 74, 8);
    // tabs (two rows)
    let x = 236, y = 14;
    [30, 70, 46, 36, 24, 38, 32, 56, 50, 30, 54].forEach((w, i) => {
      const pw = w + 26;
      if (x + pw > 846) { x = 236; y += 32; }
      if (i === 0) { R(c, TM.blue, x, y, pw, 24, 12); bar(c, '#f5f9ff', x + 13, y + 9, w, 6); }
      else { RS(c, '#15181d', '#2a2f37', x, y, pw, 24, 12); bar(c, '#c9cdd3', x + 13, y + 9, w, 6); }
      x += pw + 6;
    });
    // host status and restart
    bar(c, TM.tx, 868, 18, 44, 8); bar(c, TM.tx2, 878, 32, 34, 6); bar(c, TM.tx2, 896, 44, 16, 6);
    RS(c, '#15181d', '#2a2f37', 924, 24, 88, 26, 13); ring(c, TM.tx2, 940, 37, 5, 1.6); bar(c, TM.tx2, 952, 34, 48, 6);
    // the board and its filters
    RS(c, TM.pan, TM.ln, 10, 92, 1004, 452, 10);
    RS(c, '#0d0f12', TM.ln, 20, 102, 984, 26, 6); bar(c, TM.tx2, 32, 112, 120, 6);
    bar(c, TM.tx, 22, 141, 48, 12);
    R(c, TM.blue, 78, 136, 34, 22, 11); bar(c, '#f5f9ff', 87, 144, 16, 6);
    let fx = 118;
    for (const w of [74, 50, 64]) { RS(c, '#15181d', '#2a2f37', fx, 136, w + 22, 22, 11); bar(c, '#c9cdd3', fx + 11, 144, w, 6); fx += w + 28; }
    bar(c, TM.tx2, 456, 144, 112, 6);
    let rx = 1004;
    for (const [w, on] of [[30, 1], [60, 0], [34, 0], [34, 0]]) {
      const pw = w + 24; rx -= pw;
      if (on) { R(c, TM.blue, rx, 134, pw, 26, 13); bar(c, '#f5f9ff', rx + 12, 144, w, 6); }
      else { RS(c, '#15181d', '#2a2f37', rx, 134, pw, 26, 13); bar(c, '#c9cdd3', rx + 12, 144, w, 6); }
      rx -= 8;
    }
    // columns: to do, doing, review, done
    for (let i = 0; i < 4; i++) {
      const cx = 20 + i * 248;
      RS(c, TM.col, null, cx, 170, 240, 366, 8);
      bar(c, TM.tx2, cx + 12, 182, [40, 46, 52, 38][i], 7); bar(c, TM.tx, cx + 216, 182, 12, 7);
    }
    // to do: the moving card's slot (until it lifts), then the queue closes up
    if (!st.moving) taskCard(c, CARD_A[0], CARD_A[1], TODO_H, 0, 0);
    for (let k = 1; k < 4; k++) taskCard(c, 28, 202 + k * (TODO_H + 6) - (TODO_H + 6) * st.up, TODO_H, 0, k);
    // doing: one card already running (its bar keeps moving); review; done
    taskCard(c, 276, 202, DOING_H, 1, 0, 0.42 + 0.3 * st.run);
    for (let k = 0; k < 4; k++) taskCard(c, 524, 202 + k * 81, 74, 2, k);
    for (let k = 0; k < 5; k++) taskCard(c, 772, 202 + k * 60, 54, 3, k);
  }
  /* the moving card, above the board: lifted, on its dashed arc, landing (content px) */
  function flyer(c, st) {
    if (!st.moving) return;
    const a = [CARD_A[0] + 112, CARD_A[1] + TODO_H / 2], b = [CARD_B[0] + 112, CARD_B[1] + DOING_H / 2];
    const P = BP.arcPath(a, b, 0.3), u = E.inOut(st.fly), at = BP.along(P, u), lift = st.lift * (1 - st.settle);
    // the drop slot opens in "doing" while the card is in the air
    const slot = E.out(F.seg(st.fly, 0, 0.35)) * (1 - st.settle);
    if (slot > 0) { c.setLineDash([7, 5]); RS(c, F.rgba(TM.blue, 0.08 * slot), F.rgba(TM.blue, 0.85 * slot), CARD_B[0], CARD_B[1], 224, DOING_H, 6, 2); c.setLineDash([]); }
    if (st.fly > 0 && st.settle < 1) BP.dashed(c, P, Math.max(0.002, u), { color: '#c3d2e2', alpha: 0.85 * (1 - st.settle), width: 2.6, dash: [9, 7], head: false });
    const h = F.lerp(TODO_H, DOING_H, st.settle), sc = 1 + 0.1 * lift;
    c.save(); c.translate(at.x, at.y);
    if (lift > 0) { c.fillStyle = F.rgba('#000000', 0.5 * lift); c.beginPath(); c.roundRect(-112 * sc + 5, -h / 2 * sc + 14 * lift, 224 * sc, h * sc, 9); c.fill(); }
    c.rotate(-0.035 * lift); c.scale(sc, sc);
    taskCard(c, -112, -h / 2, h, 0, 0, 0.06 * st.job + 0.02, st.settle);
    if (lift > 0) RS(c, null, F.rgba('#c3d2e2', 0.9 * lift), -112, -h / 2, 224, h, 6, 1.6);
    c.restore();
  }
  const L2 = { x: 251, y: 210, s: 0.76 };
  function shotTeam(ctx, c, t, sh) {
    const tLift = c.cue('n16', 'agent harness'), tLand = c.cue('n16', 'kanban');
    const st = {
      moving: t >= tLift, lift: E.out(F.seg(t, tLift, tLift + 0.3)), fly: F.seg(t, tLift + 0.18, tLand),
      settle: E.out(F.seg(t, tLand, tLand + 0.35)), up: E.inOut(F.seg(t, tLift + 0.3, tLift + 0.85)),
      run: F.seg(t, sh.s0, sh.s1), job: F.seg(t, tLand + 0.2, sh.s1),
    };
    const box = { x: L2.x, y: L2.y, w: 1024 * L2.s, h: 576 * L2.s };
    marks(ctx, box, [L2.x + (CARD_A[0] + 112) * L2.s, L2.y + (22 + CARD_A[1] + TODO_H / 2) * L2.s, 62], sh.line, sh.fill);
    device(ctx, L2, (cc) => inWindow(cc, '#0b0d10', '#15171b', (b) => team(b, st)), { line: sh.line, fill: sh.fill },
      (cc) => { cc.translate(0, 22); flyer(cc, st); });
  }

  /* ============================================================================================================
     3. ConLang Studio: top bar, glyph rail, tools, the drawing square, the typing field, the inspector. The glyph is
        INVENTED (a lens, a dot inside it and a bar under it): no letter, no digit, nothing from a real script. It draws itself
        stroke by stroke on "invent", then a line of glyphs (invented marks and the new one) types in on "type".
     ============================================================================================================ */
  const CL = { surf: '#0c0c10', pan: '#111115', p2: '#17171c', p3: '#1c1c22', ln: '#26262d', lns: '#1c1c22', tx: '#f1f1f5', tx2: '#a2a2ae', tx3: '#6b6b77', acc: '#7c5cff', accHi: '#9078ff', accDim: '#1d1736', warm: '#f0b64a', grn: '#4ade80' };
  /* one invented mark (circle, diamond, arc, chevron, two dots, square, triangle, wave, bar-ring) */
  function mark(c, kind, x, y, s, col, lw = 2) {
    c.strokeStyle = col; c.fillStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.lineJoin = 'round';
    const k = s / 9;
    c.beginPath();
    switch (kind) {
      case 0: c.arc(x, y, 6.5 * k, 0, TAU); c.stroke(); dot(c, col, x, y, 1.8 * k); break;
      case 1: c.moveTo(x, y - 7 * k); c.lineTo(x + 7 * k, y); c.lineTo(x, y + 7 * k); c.lineTo(x - 7 * k, y); c.closePath(); c.stroke(); break;
      case 2: c.arc(x, y - 1 * k, 7 * k, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); dot(c, col, x, y - 5 * k, 2 * k); break;
      case 3: c.moveTo(x - 7 * k, y + 1 * k); c.lineTo(x, y - 7 * k); c.lineTo(x + 7 * k, y + 1 * k); c.stroke(); dot(c, col, x, y + 6 * k, 2 * k); break;
      case 4: dot(c, col, x - 4 * k, y, 2.4 * k); dot(c, col, x + 4 * k, y, 2.4 * k); break;
      case 5: c.rect(x - 6 * k, y - 6 * k, 12 * k, 12 * k); c.stroke(); break;
      case 6: c.moveTo(x, y - 7 * k); c.lineTo(x + 7 * k, y + 6 * k); c.lineTo(x - 7 * k, y + 6 * k); c.closePath(); c.stroke(); break;
      case 7: c.moveTo(x - 7 * k, y + 2 * k); c.bezierCurveTo(x - 3 * k, y - 8 * k, x + 3 * k, y + 8 * k, x + 7 * k, y - 2 * k); c.stroke(); dot(c, col, x - 7 * k, y + 2 * k, 1.8 * k); dot(c, col, x + 7 * k, y - 2 * k, 1.8 * k); break;
      default: c.moveTo(x - 8 * k, y + 5 * k); c.lineTo(x + 8 * k, y + 5 * k); c.stroke(); c.beginPath(); c.arc(x, y - 3 * k, 4 * k, 0, TAU); c.stroke();
    }
  }
  /* the invented glyph: lens = [left node, upper handles x2, right node, lower handles x2], a bar, a dot.
     Drawn at origin (ox, oy) and scale s; p (0..4) draws it stroke by stroke (upper curve, lower curve, bar, dot) */
  const GL = { lens: [[392, 292], [446, 176], [578, 176], [632, 292], [578, 408], [446, 408]], bar: [[448, 458], [576, 458]], dot: [512, 292, 19] };
  const cubic = (a, b, d, e, n = 48) => {
    const out = [];
    for (let i = 0; i <= n; i++) {
      const u = i / n, v = 1 - u;
      out.push([v * v * v * a[0] + 3 * v * v * u * b[0] + 3 * v * u * u * d[0] + u * u * u * e[0], v * v * v * a[1] + 3 * v * v * u * b[1] + 3 * v * u * u * d[1] + u * u * u * e[1]]);
    }
    return F.poly(out);
  };
  function glyphGeo(ox, oy, s) {
    const m = ([x, y]) => [ox + (x - 512) * s, oy + (y - 300) * s];
    const P = GL.lens.map(m), B = GL.bar.map(m), d = m(GL.dot);
    return { P, B, d, dr: GL.dot[2] * s, up: cubic(P[0], P[1], P[2], P[3]), lo: cubic(P[3], P[4], P[5], P[0]), bar: F.poly([B[0], B[1]]) };
  }
  /* draw the glyph up to p (0..4); returns the pen's tip while a stroke is being drawn */
  function glyph(c, G, col, lw, p = 4) {
    let tip = null;
    const stroke = (Pl, q) => {
      if (q <= 0) return;
      const pts = q >= 1 ? Pl.pts || F.sub(Pl, 0, 1) : F.sub(Pl, 0, q);
      lnS(c, col, pts, lw);
      if (q < 1) { const e = pts[pts.length - 1]; tip = e; }
    };
    stroke(G.up, F.clamp(p)); stroke(G.lo, F.clamp(p - 1)); stroke(G.bar, F.clamp(p - 2));
    const q = F.clamp(p - 3);
    if (q > 0) { dot(c, col, G.d[0], G.d[1], G.dr * E.back(q, 1.6)); if (q < 1) tip = [G.d[0], G.d[1]]; }
    return tip;
  }
  const GO = { x: 512, y: 197, s: 0.74 };                               // the drawing square's glyph (content px)
  const FIELD = { x: 262, y: 394, w: 500, h: 134 };                       // the typing field (content px)
  const TYPED = [6, 2, 'g', 0, null, 7, 'g', 3];                          // what types in: marks, the new glyph ('g'), a space
  const TYPE_DT = 0.1;
  function writingStudio(c) {
    const K = CL;
    // top bar
    R(c, K.pan, 0, 0, 1024, 44); R(c, K.lns, 0, 44, 1024, 1);
    poly(c, K.acc, [[22, 11], [33, 22], [22, 33], [11, 22]]);
    bar(c, K.tx, 42, 18, 88, 8);
    R(c, K.ln, 142, 12, 1, 20);
    bar(c, K.tx2, 154, 19, 104, 6);
    RS(c, '#1f1a10', '#4a3a1e', 268, 13, 62, 18, 9); bar(c, K.warm, 278, 19, 42, 6);
    RS(c, K.p2, K.ln, 736, 10, 100, 24, 12); dot(c, K.grn, 752, 22, 4); bar(c, K.tx2, 762, 19, 62, 6);
    R(c, K.acc, 846, 10, 70, 24, 8); bar(c, '#ffffff', 862, 19, 38, 6);
    RS(c, K.p2, K.ln, 924, 10, 88, 24, 8); bar(c, K.tx2, 938, 19, 60, 6);
    // rail: the two tabs, then the tiles (the selected tile waits for the new glyph)
    RC(c, K.pan, 0, 45, 196, 509, [0, 0, 0, 12]); R(c, K.lns, 196, 45, 1, 509);
    R(c, K.p2, 12, 58, 172, 28, 8); RS(c, K.p3, K.ln, 15, 61, 84, 22, 6); bar(c, K.tx, 34, 69, 46, 6); bar(c, K.tx3, 118, 69, 50, 6);
    for (let i = 0; i < 36; i++) {
      const x = 14 + (i % 4) * 43, y = 98 + Math.floor(i / 4) * 49, on = i === 5;
      RS(c, on ? K.accDim : K.p2, on ? K.acc : K.ln, x, y, 37, 37, 8, on ? 1.6 : 1);
      if (!on) mark(c, (i * 5 + 3) % 9, x + 18.5, y + 17, 8, K.tx2);
      if (y > 480) break;
    }
    // tools
    for (let i = 0; i < 5; i++) {
      const y = 58 + i * 40, on = i === 0;
      RS(c, on ? K.accDim : K.p2, on ? K.acc : K.ln, 206, y, 30, 30, 8, on ? 1.6 : 1);
      if (i === 0) poly(c, '#d9d0ff', [[215, 80], [219, 66], [227, 66], [231, 80], [223, 76]]);
      else if (i === 1) poly(c, K.tx2, [[216, y + 8], [228, y + 16], [222, y + 17], [219, y + 23]]);
      else if (i === 2) ring(c, K.tx2, 221, y + 15, 5.5, 1.6);
      else if (i === 3) lnS(c, K.tx2, [[214, y + 22], [228, y + 8]], 1.8);
      else R(c, K.tx2, 215, y + 9, 12, 12, 2);
    }
    // stage: the drawing square with its guides, and the typing field under it
    RS(c, K.surf, K.lns, 246, 56, 532, 488, 12);
    RS(c, K.pan, K.ln, 342, 68, 340, 310, 10);
    c.setLineDash([5, 5]); RS(c, null, '#34343e', 362, 86, 300, 274, 6, 1); c.setLineDash([]);
    R(c, '#1e1e25', 352, 191, 320, 1); R(c, '#24242c', 352, 334, 320, 1.5);
    RS(c, K.pan, K.ln, FIELD.x, FIELD.y, FIELD.w, FIELD.h, 10);
    bar(c, K.tx3, FIELD.x + 18, FIELD.y + 16, 64, 6);
    R(c, K.lns, FIELD.x + 18, FIELD.y + 108, FIELD.w - 36, 1.5);
    // inspector
    RC(c, K.pan, 788, 45, 236, 509, [0, 0, 12, 0]); R(c, K.lns, 788, 45, 1, 509);
    bar(c, K.tx, 804, 62, 74, 8);
    RS(c, K.surf, K.ln, 804, 80, 204, 92, 10);
    mark(c, 6, 922, 128, 11, K.tx); mark(c, 1, 962, 128, 11, K.tx);
    [[194, 124], [238, 70]].forEach(([y, f]) => {
      bar(c, K.tx2, 804, y, 34, 6); bar(c, K.tx3, 984, y, 24, 6);
      R(c, K.p3, 804, y + 18, 204, 5, 2.5); R(c, K.acc, 804, y + 18, f, 5, 2.5);
      dot(c, K.tx, 804 + f, y + 20.5, 8); ring(c, K.acc, 804 + f, y + 20.5, 8, 2);
    });
    bar(c, K.tx2, 804, 286, 52, 6);
    RS(c, K.p2, K.ln, 804, 300, 204, 32, 8); bar(c, K.tx, 816, 313, 64, 6);
    RS(c, K.p2, K.ln, 804, 346, 56, 22, 11); bar(c, K.tx2, 816, 354, 32, 6);
    RS(c, K.p2, K.ln, 866, 346, 56, 22, 11); bar(c, K.tx2, 878, 354, 32, 6);
    RS(c, K.accDim, '#5a4aa8', 928, 346, 64, 22, 11); bar(c, '#d9d0ff', 940, 354, 40, 6);
    R(c, K.lns, 804, 384, 204, 1);
    for (let i = 0; i < 3; i++) {
      const y = 398 + i * 32;
      RS(c, K.p2, K.ln, 804, y, 24, 24, 6); mark(c, [6, 0, 7][i], 816, y + 12, 6, K.tx2);
      bar(c, K.tx2, 838, y + 6, [90, 72, 104][i], 6); bar(c, K.tx3, 838, y + 16, 40, 5);
    }
    R(c, K.acc, 804, 502, 204, 36, 9); bar(c, '#ffffff', 870, 517, 72, 6);
  }
  /* the live layer: the glyph drawing itself, its handles, its tile and preview, the line typing in (content px) */
  function writingStudioLive(c, st) {
    const K = CL, G = glyphGeo(GO.x, GO.y, GO.s), g = st.g;
    // the strokes: upper curve, lower curve, bar, dot (seconds from "invent")
    const p = F.seg(g, 0, 0.46) + F.seg(g, 0.46, 0.92) + F.seg(g, 0.98, 1.24) + F.seg(g, 1.3, 1.5);
    const tip = glyph(c, G, K.tx, 16 * GO.s, p);
    if (tip) { dot(c, F.rgba(K.accHi, 0.35), tip[0], tip[1], 13); dot(c, K.accHi, tip[0], tip[1], 6); }
    // its bezier handles, once it is drawn
    const hA = E.out(F.seg(g, 1.5, 1.85));
    if (hA > 0) {
      const P = G.P, hi = F.rgba(K.accHi, hA), lo = F.rgba('#5a4aa8', hA);
      lnS(c, hi, [P[2], P[3], P[4]], 1.4); lnS(c, lo, [P[1], P[0], P[5]], 1.2);
      dot(c, hi, P[2][0], P[2][1], 4.5); dot(c, hi, P[4][0], P[4][1], 4.5); dot(c, lo, P[1][0], P[1][1], 3.6); dot(c, lo, P[5][0], P[5][1], 3.6);
      for (const [q, on] of [[P[0], 0], [P[3], 1], [G.B[0], 0], [G.B[1], 0]]) RS(c, on ? hi : F.rgba('#0a0a0d', hA), hi, q[0] - 5, q[1] - 5, 10, 10, 2, 1.6);
      // the new glyph takes its place in the rail and the preview
      glyph(c, glyphGeo(75.5, 162, 0.1), F.rgba('#d9d0ff', hA), 2.2);
      glyph(c, glyphGeo(862, 124, 0.17), F.rgba(K.tx, hA), 4);
    }
    // the typing field: each glyph types in, the cursor moves on; the new glyph is among them (in the accent)
    const gy = FIELD.y + 70, ty = st.ty;
    let x = FIELD.x + 40, cx = x;
    TYPED.forEach((m, i) => {
      if (m === null) { if (ty >= i * TYPE_DT) cx = x + 26; x += 26; return; }
      const u = F.seg(ty, i * TYPE_DT, i * TYPE_DT + 0.08);
      if (u > 0) {
        const s = 0.6 + 0.4 * E.back(u, 1.4);
        if (m === 'g') glyph(c, glyphGeo(x, gy - 9, 0.17 * s), F.rgba(K.accHi, u), 3.8);
        else mark(c, m, x, gy, 26 * s, F.rgba(K.tx, u), 4.2);
        cx = x + 30;
      }
      x += 56;
    });
    // the cursor: waits at the start, then follows the typing
    R(c, K.accHi, cx - 12 + 0, gy - 26, 3, 52, 1.5);
  }
  const L3 = { x: 251, y: 210, s: 0.76 };
  function shotWritingStudio(ctx, c, t, sh) {
    const st = { g: t - (c.cue('n17', 'invent') + 0.32), ty: t - c.cue('n17', 'type') };
    const box = { x: L3.x, y: L3.y, w: 1024 * L3.s, h: 576 * L3.s };
    marks(ctx, box, [L3.x + GO.x * L3.s, L3.y + (22 + 222) * L3.s, 118], sh.line, sh.fill);
    device(ctx, L3, (cc) => inWindow(cc, '#0a0a0d', '#141418', writingStudio), { line: sh.line, fill: sh.fill },
      (cc) => { cc.translate(0, 22); writingStudioLive(cc, st); });
  }

  /* ============================================================================================================
     4. The game's gym check-in, as a phone, with a detail view of its map: a GENERIC street grid, a gym marker,
        no place. The pin drops on "GPS"; the check-in ring pulses and a check lands on "real gyms".
     ============================================================================================================ */
  const GY = { tx: '#eef2f5', tx2: '#c3cad1', mut: '#8a96a0', grn: '#5ad59e', card: '#11161b', ln: '#1f262d', ln2: '#2a3540', blu: '#8fb3c9', amb: '#f3b54a' };
  const MAP_PIN = [140, 388];                          // the gym on the phone's map (screen px of the phone)
  function phone(c, st) {
    const k = st.chk, on = (a, b) => F.mixHex(a, b, k);
    RS(c, '#22252b', null, 0, 0, 296, 600, 42);
    RS(c, '#0a0d10', null, 8, 8, 280, 584, 35);
    dot(c, '#000000', 148, 22, 5.5);
    c.save(); c.translate(8, 8);
    bar(c, GY.tx2, 28, 12, 26, 5); bar(c, GY.tx2, 228, 12, 26, 5);
    ring(c, GY.blu, 26, 50, 7, 1.6); lnS(c, GY.blu, [[16, 50], [36, 50]], 1.4); lnS(c, GY.blu, [[26, 40], [26, 60]], 1.4);
    bar(c, '#d0d6dc', 42, 47, 96, 6); bar(c, GY.mut, 204, 47, 54, 5);
    R(c, '#161c22', 0, 70, 280, 1);
    RS(c, GY.card, GY.ln, 10, 82, 260, 418, 16);
    bar(c, GY.mut, 24, 100, 62, 5); bar(c, GY.mut, 196, 100, 60, 5);
    dot(c, on('#1d242b', '#173a2c'), 31, 128, 9.5); dot(c, on('#55606b', GY.grn), 31, 128, 5.5);
    bar(c, on('#55606b', GY.grn), 46, 118, 116, 20); bar(c, GY.tx, 186, 118, 72, 20);
    bar(c, GY.tx, 24, 152, 98, 9); bar(c, GY.mut, 24, 168, 166, 6);
    RS(c, null, GY.ln2, 24, 184, 232, 50, 10, 1.4); R(c, GY.ln2, 101, 184, 1.4, 50); R(c, GY.ln2, 178, 184, 1.4, 50);
    bar(c, GY.mut, 34, 196, 46, 4); bar(c, GY.tx, 34, 210, 48, 11);
    bar(c, GY.mut, 111, 196, 54, 4); bar(c, on('#55606b', GY.grn), 111, 210, 44, 11);
    bar(c, GY.mut, 188, 196, 36, 4); bar(c, GY.tx, 188, 210, 42, 11);
    bar(c, GY.tx2, 24, 248, 226, 5); bar(c, GY.tx2, 24, 260, 212, 5); bar(c, GY.tx2, 24, 272, 124, 5);
    // the map: a generic grid, one avenue, the gym's block and its marker
    RS(c, '#0d1216', GY.ln, 24, 290, 232, 196, 12);
    for (let i = 1; i <= 5; i++) R(c, '#18212a', 24 + i * 38.6, 291, 1.2, 194);
    for (let j = 1; j <= 4; j++) R(c, '#18212a', 25, 290 + j * 39.2, 230, 1.2);
    lnS(c, '#1d2832', [[26, 470], [120, 486]], 7);
    R(c, '#16212a', 118.5, 370.5, 37.4, 36.6, 3);
    dot(c, '#3a2e14', MAP_PIN[0], MAP_PIN[1], 8.5); dot(c, GY.amb, MAP_PIN[0], MAP_PIN[1], 6);
    poly(c, GY.mut, [[242, 300], [247, 312], [237, 312]]);
    // the check-in button
    R(c, on('#1a2027', GY.grn), 10, 512, 260, 56, 18); bar(c, on('#7d8892', '#0a1510'), 104, 535, 72, 10);
    c.restore();
  }
  /* the dumbbell of a gym marker (filled shapes) */
  function dumbbell(c, x, y, s, col) {
    R(c, col, x - 9 * s, y - 1.6 * s, 18 * s, 3.2 * s, 1.2 * s);
    R(c, col, x - 9.5 * s, y - 6 * s, 3.6 * s, 12 * s, 1.2 * s); R(c, col, x + 5.9 * s, y - 6 * s, 3.6 * s, 12 * s, 1.2 * s);
    R(c, col, x - 12.6 * s, y - 3.8 * s, 2.6 * s, 7.6 * s, 1 * s); R(c, col, x + 10 * s, y - 3.8 * s, 2.6 * s, 7.6 * s, 1 * s);
  }
  /* the gym's marker: an amber badge with a dumbbell (s = 1 at the detail view's size) */
  function gymBadge(c, x, y, s) { dot(c, '#3a2e14', x, y, 29 * s); dot(c, GY.amb, x, y, 23 * s); dumbbell(c, x, y, 1.35 * s, '#2a1f08'); }
  const D4 = { x: 846, y: 432, r: 198 };                // the detail view of the map (screen px), the gym at its centre
  function mapDetail(c) {
    const { x: bx, y: by, r: br } = D4;
    dot(c, '#0d1216', bx, by, br);
    // blocks, then streets (chords of the circle), then one avenue
    for (const [x0, y0, w, h] of [[-58, -58, 116, 116], [-166, -58, 100, 116], [66, -58, 100, 116], [-58, -146, 116, 80], [-58, 66, 116, 80], [66, 66, 100, 80], [66, -146, 100, 80], [-166, -146, 100, 80]])
      R(c, x0 === -58 && y0 === -58 ? '#17232d' : '#111920', bx + x0, by + y0, w, h, 6);
    for (const d of [-170, -62, 62, 170]) { const h = Math.sqrt(br * br - d * d) - 1; R(c, '#1f2a35', bx + d - 2, by - h, 4, 2 * h); }
    for (const d of [-150, -62, 62, 150]) { const h = Math.sqrt(br * br - d * d) - 1; R(c, '#1f2a35', bx - h, by + d - 2, 2 * h, 4); }
    c.lineCap = 'butt'; c.strokeStyle = '#243241'; c.lineWidth = 16; c.beginPath(); c.moveTo(bx - 230, by + 40); c.lineTo(bx + 30, by + 260); c.stroke();
    // the gym's marker
    gymBadge(c, bx, by, 1);
  }
  /* the map pin (a teardrop, its tip at x, y, size s); head colour, core colour */
  function pin(c, x, y, s, head, core) {
    const r = 15 * s, cy = y - 31 * s, b = Math.acos(r / (31 * s)), a0 = Math.PI / 2 + b, a1 = Math.PI / 2 - b;
    c.fillStyle = head; c.beginPath(); c.moveTo(x, y); c.lineTo(x + r * Math.cos(a0), cy + r * Math.sin(a0));
    c.arc(x, cy, r, a0, a1 + TAU); c.closePath(); c.fill();
    dot(c, core, x, cy, 6.5 * s);
  }
  /* the live layer at the gym (centre x, y; size s): the GPS pin drops, its accuracy ring settles, the check-in ring
     pulses, the check lands on the pin's head */
  function gymLive(c, x, y, s, st) {
    const d = st.drop, b = s / 1.4;
    // until the pin lands, the gym's marker breathes (slowly)
    if (d < 1) { const w = 0.5 + 0.5 * Math.sin(TAU * st.lt / 1.7); ring(c, F.rgba(GY.amb, (0.22 + 0.2 * w) * (1 - d)), x, y, (33 + 5 * w) * b, 2.2 * Math.max(0.6, b)); }
    if (d > 0) {
      // the accuracy ring of the GPS fix (the badge stays bright on top of it)
      if (st.fix > 0) { dot(c, F.rgba('#2b4352', 0.55 * st.fix), x, y, 58 * s * st.fix); ring(c, F.rgba(GY.blu, 0.9 * st.fix), x, y, 58 * s * st.fix, 2 * Math.max(0.6, s)); gymBadge(c, x, y, b); }
      // the check-in ring and its two pulses
      if (st.pulse > 0) {
        for (const off of [0, 0.3]) {
          const u = F.seg(st.pulse, off, off + 0.7);
          if (u > 0 && u < 1) ring(c, F.rgba(GY.grn, 0.95 * (1 - u)), x, y, (30 + 92 * E.out(u)) * s, (3.2 - 1.6 * u) * Math.max(0.6, s));
        }
        const k = E.back(F.seg(st.pulse, 0, 0.3), 1.8);
        ring(c, GY.grn, x, y, 30 * s * k, 3.4 * Math.max(0.6, s));
      }
      // the pin, dropping in (its shadow grows as it lands)
      const py = y - 13 * s, yo = -150 * s * (1 - E.back(d, 1.4)), a = F.seg(d, 0, 0.25), sh = E.inOut(d);
      c.fillStyle = F.rgba('#000000', 0.45 * sh); c.beginPath(); c.ellipse(x, py, 11 * s * (0.5 + 0.5 * sh), 4 * s * (0.5 + 0.5 * sh), 0, 0, TAU); c.fill();
      c.save(); c.globalAlpha *= a;
      const hc = F.mixHex(GY.tx, GY.grn, st.mark > 0 ? 1 : 0);
      pin(c, x, py + yo, s, hc, st.mark > 0 ? GY.grn : '#3d6f9e');
      c.restore();
      // the check lands on the pin's head
      if (st.mark > 0) {
        const k = E.back(st.mark, 1.6), hy = py + yo - 31 * s;
        dot(c, GY.grn, x, hy, 15 * s * Math.min(1, 0.7 + 0.3 * k));
        tick(c, '#0a1510', x, hy, 13 * s * k, 3.4 * Math.max(0.55, s), F.seg(st.mark, 0.15, 0.8));
      }
    }
  }
  const L4 = { x: 236, y: 210, s: 0.74 };
  function shotGym(ctx, c, t, sh) {
    const tGps = c.cue('n18', 'GPS'), tGyms = c.cue('n18', 'real gyms');
    const st = {
      drop: F.seg(t, tGps, tGps + 0.45), fix: E.out(F.seg(t, tGps + 0.3, tGps + 0.9)),
      chk: E.out(F.seg(t, tGyms, tGyms + 0.3)), pulse: F.seg(t, tGyms, tGyms + 1.1), mark: F.seg(t, tGyms + 0.05, tGyms + 0.5),
      lt: t - sh.s0,
    };
    const box = { x: L4.x, y: L4.y, w: 296 * L4.s, h: 600 * L4.s };
    const src = [L4.x + (8 + MAP_PIN[0]) * L4.s, L4.y + (8 + MAP_PIN[1]) * L4.s];
    marks(ctx, box, [src[0], src[1], 52], sh.line, sh.fill);
    device(ctx, L4, (cc) => phone(cc, st), { line: sh.line, fill: sh.fill }, (cc) => {
      cc.translate(8, 8); cc.beginPath(); cc.roundRect(24, 290, 232, 196, 12); cc.clip();
      gymLive(cc, MAP_PIN[0], MAP_PIN[1], 0.42, st);
    });
    const d0 = sh.s0 + 0.55;
    detail(ctx, D4, src, 30, '#22252b', mapDetail, (cc) => gymLive(cc, D4.x, D4.y, 1.4, st),
      F.seg(t, d0, d0 + 0.5), { line: F.seg(t, d0 + 0.2, d0 + 0.75), fill: F.seg(t, d0 + 0.55, d0 + 1.05) });
  }

  /* ---------- the reel ---------- */
  const SHOTS = [shotOffer, shotTeam, shotWritingStudio, shotGym];
  /* shot k at film time t: the sheet, the build drafting and flooding (in its first 0.8 s), its action, the push-in,
     and its title */
  function shotFrame(ctx, c, k, t, tm) {
    BP.sheet(ctx, W, H, { tint: SHEET });
    const s0 = tm.s[k], s1 = tm.e[k];
    // the first shot's ink starts 0.2 s early (under the red card), so the opening circle shows a drawing
    const sh = { s0, s1, line: F.seg(t, k ? s0 : s0 - 0.2, s0 + 0.45), fill: F.seg(t, s0 + 0.35, s0 + 0.8) };
    const p = pushK(t, tm, k);
    ctx.save(); ctx.translate(PUSH[0], PUSH[1]); ctx.scale(p, p); ctx.translate(-PUSH[0], -PUSH[1]);
    SHOTS[k](ctx, c, t, sh);
    ctx.restore();
    title(ctx, c, k, t);
  }

  /* the card before the reel: as the skeleton draws it, without the small URL line (the URL is the payoff) */
  const card = (ctx, c) => BP.card(ctx, W, H, { field: c.card.field, lines: c.card.lines });
  /* where the lime word "built" sits on that card (BLUEPRINT.card's own layout) */
  function builtAt(ctx, c) {
    const lines = c.card.lines, x0 = W * 0.07, maxW = 0.86 * W - x0 * 0.3, plain = (s) => s.replace(/\*/g, '');
    let size = 118;
    const widest = Math.max(...lines.map((l) => BP.measure(ctx, plain(l), size, 900)));
    if (widest > maxW) size = Math.floor(size * maxW / widest);
    const lh = size * 1.08, blockH = lh * (lines.length - 1) + size * 0.72, base = (H - blockH) / 2 + size * 0.72 + lh;
    const pre = BP.measure(ctx, 'I’ve ', size, 900), wd = BP.measure(ctx, 'built', size, 900);
    return [x0 + pre + wd / 2, base - size * 0.36];
  }
  /* the landing: the vermilion field and the URL, settling in (u 0..1); u = 1 is the poster frame */
  const urlCard = (ctx, u) => BP.card(ctx, W, H, { field: 'vermilion', lines: [URL], p: u >= 1 ? 1 : 0.25 * u, dy: 12 * (1 - E.out(u)) });

  EF.cardFx.end = {
    draw(ctx, c) {
      const t = c.t, tm = plan(c);
      if (t < tm.s[0]) { card(ctx, c); return; }
      const uURL = F.seg(t, tm.out.start + 0.32, tm.land);
      if (t >= tm.out.start + tm.flood) { urlCard(ctx, t >= tm.land ? 1 : uURL); return; }
      // the shots
      let k = 0;
      for (let i = 1; i < 4; i++) if (t >= tm.s[i]) k = i;
      shotFrame(ctx, c, k, t, tm);
      if (k > 0 && t < tm.s[k] + tm.wipe) {
        // the film's pencil-line wipe, quick: the next sheet comes in from the left over the last shot, finished
        const x = Math.round(E.inOut((t - tm.s[k]) / tm.wipe) * W);
        ctx.save(); ctx.beginPath(); ctx.rect(x, 0, W - x, H); ctx.clip();
        shotFrame(ctx, c, k - 1, tm.s[k] - 1e-3, tm);
        ctx.restore();
        BP.pen(ctx, [[x + 0.5, 0], [x + 0.5, H]], 1, { color: C.ink, alpha: 0.55, width: 1.5 });
      }
      // at the first shot: the red card opens in a circle from the word "built"
      const uo = F.seg(t, tm.s[0], tm.s[0] + tm.open);
      if (uo < 1) {
        const [bx, by] = builtAt(ctx, c), Rm = Math.hypot(Math.max(bx, W - bx), Math.max(by, H - by)) + 6, r = Rm * uo * uo;
        ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.arc(bx, by, Math.max(0.5, r), 0, TAU); ctx.clip('evenodd');
        card(ctx, c); ctx.restore();
        if (r > 1) BP.pen(ctx, BP.circlePts(bx, by, r, 0, TAU, 120), 1, { color: C.ink, alpha: 0.55, width: 1.5 });
      }
      // out: the check-in ring floods out from the gym into the vermilion field, and the URL settles in
      if (t >= tm.out.start) {
        const u = F.seg(t, tm.out.start, tm.out.start + tm.flood), p = pushK(t, tm, 3);
        const gx = PUSH[0] + (D4.x - PUSH[0]) * p, gy = PUSH[1] + (D4.y - PUSH[1]) * p;
        const Rm = Math.hypot(Math.max(gx, W - gx), Math.max(gy, H - gy)) + 8, r = F.lerp(44 * p, Rm, u * u);   // from the check-in ring
        ctx.save(); ctx.beginPath(); ctx.arc(gx, gy, r, 0, TAU); ctx.clip();
        urlCard(ctx, uURL);
        const ga = 1 - E.inOut(F.seg(u, 0, 0.75));
        if (ga > 0) {
          ctx.globalAlpha = ga;
          [[0.62, F.mixHex(C.vermilion, '#ffffff', 0.16)], [0.36, F.mixHex(C.vermilion, '#ffffff', 0.3)]].forEach(([f, col]) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(gx, gy, r * f, 0, TAU); ctx.fill(); });
        }
        ctx.restore();
        if (r < Rm) BP.pen(ctx, BP.circlePts(gx, gy, r, 0, TAU, 160), 1, { color: C.ink, alpha: 0.5, width: 1.5 });
      }
    },
    cues(c, cue) { cue(c.P.reel.land, 'sting'); },
  };
})();
