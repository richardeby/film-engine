/* scenes/enginefilm/beat3b-team.js: "How it was built", parts 3, 4 and 5. One builder owns this file.
   beat3-built.js (the skeleton's) calls EF.parts.built2, built3 and built4 inside their windows and draws the pencil
   sweep between parts; the title block, bottom right (keep x > 880, y > 580 clear), is the skeleton's too.
   Script (rev 17):
   3. n8 "I run it as a team." n9 "Codex writes the code, Claude reviews and renders, and a render farm built with Gemini
      handles the heavy lifting." n10 "I set the direction and make the calls."
      Three stations draft themselves as line machines, labeled Codex, Claude and Render farm (each on its word in n9).
      On n10 "I set the direction", a figure at a drafting table appears above them. Arrows run from it to each station.
   4. n11 "When a shortcut would have let an AI work outside its sandbox, I took the safer path."
      A fenced box with a small agent inside. A dashed shortcut starts to draw out through the fence (on "shortcut"),
      stops and erases. A solid path draws inside the fence instead and fills teal (on "safer path").
   5. n12 "Every merge is checked frame by frame, and my first ten-minute film went from approved script to finished cut
      in about ninety minutes."
      A filmstrip drafts itself, and a check mark lands on each frame in turn (on "checked frame by frame"). A dimension
      line, the kind on an engineering drawing, measures from Approved script to Finished cut: about 90 min (on
      "ninety minutes").
   Product names are plain words, no logos. draw(ctx, b, w): b is the beat context (FILM-RECIPE.md section 3);
   w = EF.builtWindows(b)[k] = {k, from, to, wipeIn, wipeOut, group} in film seconds. Pure function of b.t.
   Every event is tied to a cue word (b.cue / b.after); the only fixed offsets are short lead-ins before a word.
   On-screen words (exactly): Codex, Claude, Render farm, Approved script, Finished cut, about 90 min. */
(function () {
  'use strict';
  const EF = window.ENGINEFILM = window.ENGINEFILM || { beats: {} };
  EF.parts = EF.parts || {};
  const F = window.FLAT, BP = window.BLUEPRINT, C = BP.C, E = F.ease, TAU = Math.PI * 2;

  /* ---------- small helpers (kit candidates: filled primitives for drawOn, a check mark, a hatch, a pulse) ---------- */
  const rect = (c, col, x, y, w, h) => { c.fillStyle = col; c.beginPath(); c.rect(x, y, w, h); c.fill(); };
  const rrect = (c, col, x, y, w, h, r) => { c.fillStyle = col; c.beginPath(); F.rrect(c, x, y, w, h, r); c.fill(); };
  const disc = (c, col, x, y, r) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill(); };
  const poly = (c, col, pts) => { c.fillStyle = col; c.beginPath(); F.line(c, pts); c.closePath(); c.fill(); };
  const cap = (c, col, ax, ay, bx, by, r) => { c.fillStyle = col; c.beginPath(); F.capsule(c, ax, ay, bx, by, r); c.fill(); };
  const LABEL = { size: 28, weight: 700, align: 'center', color: C.ink };

  /* a check mark that draws itself: teal with an ink edge (s = its width in px) */
  function check(ctx, x, y, s, p, col = C.teal) {
    if (p <= 0) return;
    const pts = [[x - 0.44 * s, y + 0.02 * s], [x - 0.13 * s, y + 0.33 * s], [x + 0.46 * s, y - 0.34 * s]];
    const q = E.out(F.clamp(p));
    BP.pen(ctx, pts, q, { color: C.ink, width: 0.19 * s + 4 });
    BP.pen(ctx, pts, q, { color: col, width: 0.19 * s });
  }
  /* pencil hatching on paper white inside a clip path (the kit's not-yet-flooded look, for shapes drawn by hand) */
  function hatch(ctx, clip, x, y, w, h, a) {
    if (a <= 0) return;
    ctx.save(); ctx.beginPath(); clip(ctx); ctx.clip();
    ctx.fillStyle = F.rgba(C.paperWhite, 0.62 * a); ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = F.rgba(C.pencil, 0.55 * a); ctx.lineWidth = 1; ctx.beginPath();
    for (let k = x - h; k < x + w; k += 6) { ctx.moveTo(k, y + h); ctx.lineTo(k + h, y); }
    ctx.stroke(); ctx.restore();
  }
  /* a ring that grows and fades (an arrival) */
  function pulse(ctx, x, y, r0, r1, p, col, w = 2.6) {
    if (p <= 0 || p >= 1) return;
    ctx.save(); ctx.strokeStyle = F.rgba(col, 0.95 * (1 - E.inOut(p))); ctx.lineWidth = w;
    ctx.beginPath(); ctx.arc(x, y, F.lerp(r0, r1, E.out(p)), 0, TAU); ctx.stroke(); ctx.restore();
  }
  /* a piece travelling on a dashed arc; the trail fades once it has arrived and the piece shrinks into its target */
  function travel(ctx, a, z, u, fade, item, bend) {
    if (u <= 0 || fade >= 1) return;
    const P = BP.arcPath(a, z, bend), e = E.inOut(u);
    BP.dashed(ctx, P, Math.max(e, 0.001), { head: false, width: 2, color: C.inkSoft, alpha: 0.85 * (1 - E.inOut(fade)) });
    if (u < 1) { const h = BP.along(P, e); item(ctx, h.x, h.y, 1 - 0.55 * E.in(F.seg(u, 0.7, 1))); }
  }
  /* a flat chip with an ink edge (the pieces that travel between stations) */
  function chip(ctx, x, y, s, rot, body) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
    ctx.lineJoin = 'round'; ctx.lineCap = 'round'; body(ctx); ctx.restore();
  }
  const codeChip = (ctx, x, y, s) => chip(ctx, x, y, s, -0.14, (c) => {
    c.fillStyle = C.coral; c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); F.rrect(c, -19, -13, 38, 26, 4); c.fill(); c.stroke();
    c.strokeStyle = C.cream; c.lineWidth = 3.2; c.beginPath(); c.moveTo(-11, -4); c.lineTo(9, -4); c.moveTo(-11, 5); c.lineTo(2, 5); c.stroke();
  });
  const frameChip = (ctx, x, y, s) => chip(ctx, x, y, s, 0.12, (c) => {
    c.fillStyle = C.teal; c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.rect(-20, -14, 40, 28); c.fill(); c.stroke();
    c.fillStyle = C.cream; c.beginPath(); c.rect(-14, -8, 28, 16); c.fill();
    c.fillStyle = C.purple; c.beginPath(); c.moveTo(-14, 8); c.lineTo(-3, -3); c.lineTo(4, 3); c.lineTo(8, -1); c.lineTo(14, 8); c.closePath(); c.fill();
  });

  /* ============================================================================================================
     Part 3: the team. Three line machines on one floor, the director above them.
     ============================================================================================================ */
  const FLOOR = 500;
  const X3 = { codex: 250, claude: 640, farm: 1030 };
  const DIR = { x: 602, y: 238, h: 172 };   // the seated figure's feet, and its height

  /* Codex: a code machine (a monitor on a console desk) */
  function codexShell(c) {
    const x = X3.codex;
    rrect(c, C.coral, x - 95, 322, 190, 128, 10);     // monitor
    rect(c, C.inkSoft, x - 12, 450, 24, 10);          // neck
    rrect(c, C.cream, x - 112, 460, 224, 40, 4);      // console desk
  }
  function codexDetail(c) {
    const x = X3.codex;
    rect(c, C.paperWhite, x - 83, 334, 166, 104);     // screen
    rrect(c, C.paperWhite, x - 74, 452, 148, 13, 3);  // keyboard on the desk
    rrect(c, C.coral, x - 98, 474, 64, 16, 3);        // drawer
    rrect(c, C.coral, x + 34, 474, 64, 16, 3);
    disc(c, C.mustard, x + 80, 444, 3.4);             // power light
  }
  /* the code on Codex's screen: grey lines with coloured tokens, typed in row by row (no real letters) */
  const CODE = [[0, 22, 70, C.purple], [1, 16, 92, C.teal], [2, 14, 58, C.coral], [2, 18, 84, C.mustard], [1, 12, 40, C.teal], [0, 22, 104, C.purple]];
  function codeLines(ctx, t, t0, t1, a) {
    if (a <= 0) return;
    const x = X3.codex, n = CODE.length;
    let lastX = x - 70, lastY = 352;
    for (let i = 0; i < n; i++) {
      const [ind, tok, len, col] = CODE[i], y = 352 + i * 15.5, x0 = x - 70 + ind * 16;
      const q = F.seg(t, F.lerp(t0, t1, i / n), F.lerp(t0, t1, (i + 1) / n));
      if (q <= 0) break;
      const total = tok + 6 + len, d = total * q;
      BP.pen(ctx, [[x0, y], [x0 + Math.min(d, tok), y]], 1, { color: col, width: 4.2, alpha: a });
      if (d > tok + 6) BP.pen(ctx, [[x0 + tok + 6, y], [x0 + d, y]], 1, { color: C.pencil, width: 4.2, alpha: 0.85 * a });
      lastX = x0 + d + 9; lastY = y;
    }
    // the cursor: a small coral block, blinking twice a second once the typing is done
    const blink = t < t1 ? 1 : (Math.floor((t - t1) * 2.2) % 2 === 0 ? 1 : 0.15);
    if (t >= t0) { ctx.save(); ctx.fillStyle = F.rgba(C.coral, a * blink); ctx.fillRect(lastX - 3, lastY - 6, 8, 12); ctx.restore(); }
  }

  /* Claude: a review station (an easel holding a picture, and a magnifier) */
  function claudeShell(c) {
    const x = X3.claude;
    // legs only where they show (below the ledge, above the canvas), so no line runs across the picture
    const leg = (sx) => { const L = (y) => x + sx * (66 - (500 - y) / 188 * 56); cap(c, C.inkSoft, L(463), 463, L(497), 497, 4.2); cap(c, C.inkSoft, L(330), 330, L(314), 314, 4.2); };
    leg(-1); leg(1);
    rrect(c, C.inkSoft, x - 16, 304, 32, 10, 3);      // the head of the easel
    rect(c, C.teal, x - 88, 326, 176, 126);           // the picture's frame
    rrect(c, C.inkSoft, x - 98, 452, 196, 10, 2);     // ledge
  }
  function claudeCanvas(c) { const x = X3.claude; rect(c, C.cream, x - 77, 337, 154, 104); }
  function claudePicture(c) {
    const x = X3.claude;
    disc(c, C.mustard, x - 38, 366, 12.5);
    poly(c, C.purple, [[x - 77, 441], [x - 36, 395], [x - 12, 418], [x + 26, 377], [x + 77, 441]]);
    poly(c, C.teal, [[x - 77, 441], [x - 77, 428], [x - 20, 420], [x + 40, 430], [x + 77, 422], [x + 77, 441]]);
  }
  function magnifier(c, mx, my) {
    c.fillStyle = C.coral; c.beginPath(); c.arc(mx, my, 27, 0, TAU); c.moveTo(mx + 19, my); c.arc(mx, my, 19, 0, TAU, true); c.fill();
    cap(c, C.inkSoft, mx + 20, my + 20, mx + 42, my + 42, 5.5);
  }

  /* Render farm: two racks of render units */
  const RACKS = [X3.farm - 104, X3.farm + 8];
  function farmShell(c) { for (const rx of RACKS) rrect(c, C.mustard, rx, 316, 96, 184, 6); }
  function farmDetail(c) { for (const rx of RACKS) for (let i = 0; i < 5; i++) rrect(c, C.cream, rx + 8, 328 + i * 34, 80, 26, 3); }
  /* each unit's light and load bar: idle grey until work arrives, then busy; "heavy lifting" fills every bar */
  function farmLoad(ctx, t, tOn, tHeavy, a) {
    if (a <= 0) return;
    RACKS.forEach((rx, r) => {
      for (let i = 0; i < 5; i++) {
        const k = r * 5 + i, uy = 328 + i * 34 + 13, t0 = tOn + k * 0.07;
        const on = F.seg(t, t0, t0 + 0.15);
        const base = (0.22 + 0.4 * F.mod(k * 0.618, 1)) * E.out(F.seg(t, t0, t0 + 1.2));
        const load = F.lerp(base, 1, E.inOut(F.seg(t, tHeavy - 0.05 + k * 0.035, tHeavy + 0.55 + k * 0.035)));
        BP.pen(ctx, [[rx + 32, uy], [rx + 80, uy]], 1, { color: C.pencil, width: 5, alpha: 0.4 * a });
        if (load > 0.01) BP.pen(ctx, [[rx + 32, uy], [rx + 32 + 48 * load, uy]], 1, { color: C.teal, width: 5, alpha: a });
        const lit = on > 0 && ((Math.floor(t * 5) + k * 3) % 7 !== 0);
        ctx.save(); ctx.fillStyle = lit ? F.rgba(C.coral, a * on) : F.rgba(C.pencil, 0.6 * a); ctx.beginPath(); ctx.arc(rx + 19, uy, 4.2, 0, TAU); ctx.fill();
        ctx.strokeStyle = F.rgba(C.ink, 0.8 * a); ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
      }
    });
  }
  function director(c) {
    BP.draftingTable(c, DIR.x, DIR.y, DIR.h, {});
    BP.person(c, DIR.x, DIR.y, DIR.h, { color: C.purple, pose: 'sit' });
  }
  const ARROWS = [
    { a: [624, 252], z: [262, 310], bend: -0.12 },
    { a: [652, 252], z: [640, 296], bend: 0 },
    { a: [680, 252], z: [1030, 304], bend: 0.12 },
  ];

  EF.parts.built2 = {
    draw(ctx, b, w) {
      const t = b.t, T = b.sheet, s = (a, z) => F.seg(t, a, z), io = (a, z) => E.inOut(F.seg(t, a, z));
      const n8 = b.line('n8').start;
      const tCodex = b.cue('n9', 'Codex'), tWrites = b.cue('n9', 'writes'), tCode = b.cue('n9', 'code', 1);
      const tClaude = b.cue('n9', 'Claude'), tReviews = b.cue('n9', 'reviews'), tRenders = b.cue('n9', 'renders');
      const tFarm = b.cue('n9', 'render farm'), tHeavy = b.cue('n9', 'heavy lifting');
      const tDir = b.cue('n10', 'I set the direction'), tDirection = b.cue('n10', 'direction'), tCalls = b.cue('n10', 'make the calls');

      // the sheet's own marks: a construction circle, a crosshair, a long arc, the floor and a height dimension
      BP.construction(ctx, 166, 166, 68, s(w.from + 0.25, n8 + 1.3), { color: T.pencil });
      BP.crosshair(ctx, 1080, 152, 26, s(n8 + 0.5, n8 + 1.7), { color: T.pencil });
      BP.pen(ctx, [[92, FLOOR], [1188, FLOOR]], io(w.from + 0.1, n8 + 0.6), { color: C.ink, width: 1.6 });
      BP.dim(ctx, [124, FLOOR], [124, 322], { offset: 14, p: s(n8 + 1.4, n8 + 2.6) });

      // n8: the three empty stations draft themselves; n9: each fills and is named on its word
      BP.drawOn(ctx, codexShell, { line: io(n8 + 0.05, n8 + 1.3), fill: b.after('n9', 'Codex', 0.6) }, { skin: false });
      BP.drawOn(ctx, claudeShell, { line: io(n8 + 0.45, n8 + 1.7), fill: b.after('n9', 'Claude', 0.6) }, { skin: false });
      BP.drawOn(ctx, farmShell, { line: io(n8 + 0.85, n8 + 2.1), fill: b.after('n9', 'render farm', 0.6) }, { skin: false });

      BP.drawOn(ctx, codexDetail, { line: io(tCodex - 0.6, tCodex + 0.05), fill: s(tCodex + 0.12, tCodex + 0.72) }, { skin: false, dir: 'down' });
      codeLines(ctx, t, tWrites - 0.08, tCode + 0.05, s(tCodex + 0.3, tCodex + 0.6));
      BP.label(ctx, 'Codex', X3.codex, 548, b.after('n9', 'Codex', 0.5), LABEL);

      BP.drawOn(ctx, claudeCanvas, { line: io(tClaude - 0.65, tClaude - 0.1), fill: s(tClaude + 0.12, tClaude + 0.72) }, { skin: false, dir: 'down' });
      BP.drawOn(ctx, claudePicture, { line: io(tClaude - 0.45, tClaude + 0.15), fill: b.after('n9', 'renders', 0.65) }, { skin: false, dir: 'right' });
      BP.label(ctx, 'Claude', X3.claude, 548, b.after('n9', 'Claude', 0.5), LABEL);
      // "reviews": the magnifier sweeps the picture; "renders": the picture floods and the magnifier steps aside
      const sweep = io(tReviews - 0.1, tRenders + 0.1), park = io(tRenders + 0.1, tRenders + 0.7);
      const mx = F.lerp(F.lerp(X3.claude - 44, X3.claude + 30, sweep), X3.claude + 58, park);
      const my = F.lerp(F.lerp(376, 398, sweep), 414, park);
      BP.drawOn(ctx, (c) => magnifier(c, mx, my), { line: io(tReviews - 0.5, tReviews - 0.05), fill: s(tReviews - 0.2, tReviews + 0.25) }, { skin: false });

      BP.drawOn(ctx, farmDetail, { line: io(tFarm - 0.65, tFarm + 0.05), fill: s(tFarm + 0.12, tFarm + 0.72) }, { skin: false, dir: 'down' });
      BP.label(ctx, 'Render farm', X3.farm, 548, b.after('n9', 'render farm', 0.5), LABEL);

      // the work moves on dashed arcs: code to review, then a frame to the farm, which takes the load
      travel(ctx, [334, 330], [552, 326], s(tReviews - 0.25, tReviews + 0.45), s(tReviews + 0.6, tReviews + 1.2), codeChip, 0.32);
      travel(ctx, [726, 328], [934, 322], s(tFarm + 0.05, tFarm + 0.8), s(tFarm + 0.95, tFarm + 1.55), frameChip, 0.32);
      farmLoad(ctx, t, tFarm + 0.8, tHeavy, s(tFarm + 0.45, tFarm + 0.75));
      for (let r = 0; r < 2; r++) pulse(ctx, RACKS[r] + 48, 316, 8, 34, s(tFarm + 0.8 + r * 0.1, tFarm + 1.4 + r * 0.1), C.teal);

      // n10: the director at the drafting table, above the stations; arrows run to each, and a call travels down each
      BP.pen(ctx, [[536, DIR.y], [748, DIR.y]], io(tDir - 0.9, tDir - 0.3), { color: C.ink, width: 1.6 });
      BP.drawOn(ctx, director, { line: io(tDir - 0.75, tDir + 0.05), fill: b.after('n10', 'I set the direction', 0.6) }, { skin: false, width: 1.9 });
      ARROWS.forEach((A, i) => {
        const P = BP.arcPath(A.a, A.z, A.bend);
        const p = io(tDirection - 0.35 + i * 0.16, tDirection + 0.4 + i * 0.16);
        BP.dashed(ctx, P, p, { head: true, width: 2.2, color: C.ink, alpha: 0.78, dash: [8, 6], headSize: 11 });
        const u = s(tCalls + i * 0.12, tCalls + 0.55 + i * 0.12);
        if (u > 0 && u < 1) {
          const h = BP.along(P, E.inOut(u));
          ctx.save(); ctx.fillStyle = C.mustard; ctx.strokeStyle = C.ink; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.arc(h.x, h.y, 7, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
        }
        pulse(ctx, A.z[0], A.z[1] + 6, 6, 26, s(tCalls + 0.55 + i * 0.12, tCalls + 1.15 + i * 0.12), C.mustard);
      });
    },
    cues(b, cue) {
      cue(b.cue('n9', 'Codex'), 'pop', 'n9'); cue(b.cue('n9', 'Claude'), 'pop', 'n9'); cue(b.cue('n9', 'render farm'), 'pop', 'n9');
      cue(b.cue('n9', 'reviews') - 0.2, 'whoosh', 'n9'); cue(b.cue('n9', 'render farm') + 0.1, 'whoosh', 'n9');
      cue(b.cue('n10', 'I set the direction'), 'pop', 'n10');
      for (let i = 0; i < 3; i++) cue(b.cue('n10', 'make the calls') + 0.55 + i * 0.12, 'click', 'n10');
    },
  };

  /* ============================================================================================================
     Part 4: the sandbox. A fenced yard (plan view), a small agent inside, a shortcut that is drawn and taken back,
     and the safer path, inside the fence, that fills teal.
     ============================================================================================================ */
  const FEN = { x: 196, y: 176, w: 640, h: 372, band: 10 };
  const SAND = F.mixHex(C.mustard, C.cream, 0.72);
  const POSTS = (() => {
    const o = FEN.band / 2, x0 = FEN.x + o, y0 = FEN.y + o, x1 = FEN.x + FEN.w - o, y1 = FEN.y + FEN.h - o, out = [];
    const nx = 10, ny = 6;
    for (let i = 0; i <= nx; i++) out.push([F.lerp(x0, x1, i / nx), y0]);
    for (let i = 1; i < ny; i++) out.push([x1, F.lerp(y0, y1, i / ny)]);
    for (let i = nx; i >= 0; i--) out.push([F.lerp(x0, x1, i / nx), y1]);
    for (let i = ny - 1; i > 0; i--) out.push([x0, F.lerp(y0, y1, i / ny)]);
    return out;
  })();
  const PAD = { x: 748, y: 284, r: 36 };
  const START = [318, 500];
  const SAFE = F.poly(F.sample([START, [436, 512], [540, 488], [606, 424], [648, 344], [700, 298], [PAD.x, PAD.y]], false, 14));
  const SHORT = { a: [352, 462], z: [1056, 392], max: 0.84 };
  const SHORT_P = F.poly([SHORT.a, SHORT.z]);
  const CROSS_U = (FEN.x + FEN.w - SHORT.a[0]) / (SHORT.z[0] - SHORT.a[0]);
  const CROSS = [FEN.x + FEN.w, F.lerp(SHORT.a[1], SHORT.z[1], CROSS_U)];

  function fenceYard(c) {
    rect(c, SAND, FEN.x + FEN.band, FEN.y + FEN.band, FEN.w - 2 * FEN.band, FEN.h - 2 * FEN.band);   // the sand
    c.fillStyle = C.paperWhite; c.beginPath();                                                         // the rail
    c.rect(FEN.x, FEN.y, FEN.w, FEN.h); c.rect(FEN.x + FEN.band, FEN.y + FEN.band, FEN.w - 2 * FEN.band, FEN.h - 2 * FEN.band);
    c.fill('evenodd');
  }
  function fencePosts(c) { for (const [x, y] of POSTS) rect(c, C.purple, x - 8, y - 8, 16, 16); }
  function padShape(c) {
    c.fillStyle = C.mustard; c.beginPath(); c.arc(PAD.x, PAD.y, PAD.r, 0, TAU); c.moveTo(PAD.x + 21, PAD.y); c.arc(PAD.x, PAD.y, 21, 0, TAU, true); c.fill('evenodd');
    disc(c, C.cream, PAD.x, PAD.y, 21);
  }
  /* the agent: a small, plain machine (a body, a sensor mast, two wheels). y = where its wheels touch. */
  function agent(c, x, y, roll) {
    cap(c, C.inkSoft, x + 14, y - 58, x + 14, y - 72, 2.6);       // mast
    rrect(c, C.mustard, x + 5, y - 84, 20, 12, 3);                // sensor
    rrect(c, C.coral, x - 32, y - 60, 64, 40, 8);                 // body
    rrect(c, C.cream, x - 24, y - 51, 30, 8, 2);                  // vent panel
    for (const wx of [x - 18, x + 18]) {
      disc(c, C.inkSoft, wx, y - 12, 12);
      disc(c, C.cream, wx, y - 12, 4.5);
    }
    // a spoke on each wheel shows it rolling (drawn as part of the drawing, so it stays inside the line art)
    c.strokeStyle = C.cream; c.lineWidth = 2.2;
    for (const wx of [x - 18, x + 18]) { c.beginPath(); c.moveTo(wx + 5 * Math.cos(roll), y - 12 + 5 * Math.sin(roll)); c.lineTo(wx + 10 * Math.cos(roll), y - 12 + 10 * Math.sin(roll)); c.stroke(); }
  }
  /* the band either side of a centre line, as a closed outline */
  function bandPts(pts, wd) {
    const L = [], R = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)], z = pts[Math.min(pts.length - 1, i + 1)];
      let dx = z[0] - a[0], dy = z[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      L.push([pts[i][0] - dy * wd / 2, pts[i][1] + dx * wd / 2]); R.push([pts[i][0] + dy * wd / 2, pts[i][1] - dx * wd / 2]);
    }
    return { L, R, ring: L.concat(R.slice().reverse()) };
  }
  const SAFE_W = 30, STOP_U = 1 - (PAD.r + 30) / SAFE.len;   // the agent stops with its front wheel at the pad

  EF.parts.built3 = {
    draw(ctx, b, w) {
      const t = b.t, T = b.sheet, s = (a, z) => F.seg(t, a, z), io = (a, z) => E.inOut(F.seg(t, a, z)), t0 = w.from;
      const tShort = b.cue('n11', 'shortcut'), tSand = b.cue('n11', 'sandbox'), tTook = b.cue('n11', 'I took');
      const tSafe = b.cue('n11', 'safer path');

      // the sheet's marks: the yard's two dimensions, a crosshair on the pad, a construction circle outside
      BP.dim(ctx, [FEN.x, FEN.y], [FEN.x + FEN.w, FEN.y], { offset: 26, p: s(t0 + 0.55, t0 + 1.6) });
      BP.dim(ctx, [FEN.x, FEN.y + FEN.h], [FEN.x, FEN.y], { offset: 26, p: s(t0 + 0.75, t0 + 1.8) });
      BP.construction(ctx, 1060, 196, 64, s(t0 + 0.4, t0 + 1.7), { color: T.pencil });

      // the yard: sand and rail, then the posts around it; the pad (the agent's job) and the agent come after the path
      BP.drawOn(ctx, fenceYard, { line: io(t0 + 0.05, t0 + 0.75), fill: s(t0 + 0.45, t0 + 1.05) }, { skin: false, hatch: false });
      BP.drawOn(ctx, fencePosts, { line: io(t0 + 0.2, t0 + 0.95), fill: s(t0 + 0.55, t0 + 1.1) }, { skin: false, spread: 0.8, hatch: false });
      BP.crosshair(ctx, PAD.x, PAD.y, 52, s(t0 + 0.9, t0 + 1.9), { color: T.pencil, alpha: 0.75 });

      // "shortcut": a dashed line starts out through the fence, stops at "sandbox", and is rubbed out before "I took"
      const grow = SHORT.max * io(tShort, tSand + 0.05), back = io(tSand + 0.45, tTook - 0.05);
      const tip = grow * (1 - back), head = back <= 0;
      if (tip > 0.002) {
        const ga = 1 - 0.35 * back;
        BP.dashed(ctx, SHORT_P, Math.min(tip, CROSS_U), { head: head && tip <= CROSS_U, width: 2.6, color: C.ink, alpha: 0.85 * ga, dash: [10, 7], headSize: 12 });
        if (tip > CROSS_U) BP.dashed(ctx, SHORT_P, tip, { from: CROSS_U, head, width: 2.6, color: C.coral, alpha: ga, dash: [10, 7], headSize: 12 });
      }
      // where it breaks through, the fence is marked in coral
      const breach = F.clamp((tip - CROSS_U) / 0.04);
      if (breach > 0) {
        ctx.save(); ctx.strokeStyle = F.rgba(C.coral, breach); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(CROSS[0], CROSS[1], 17, 0, TAU); ctx.stroke(); ctx.restore();
      }
      pulse(ctx, CROSS[0], CROSS[1], 10, 40, F.clamp((tip - CROSS_U) / 0.1) * (back > 0 ? 0 : 1), C.coral);

      // "safer path": an outlined band draws itself inside the fence, is hatched, then floods teal from the agent on
      const edge = io(tSafe - 0.7, tSafe - 0.05), fill = io(tSafe, tSafe + 0.6);
      if (edge > 0) {
        const pts = F.sub(SAFE, 0, edge);
        ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.strokeStyle = F.rgba(C.ink, 0.92); ctx.lineWidth = SAFE_W + 4; ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
        ctx.strokeStyle = C.paperWhite; ctx.lineWidth = SAFE_W; ctx.beginPath(); F.line(ctx, pts); ctx.stroke();
        ctx.restore();
        hatch(ctx, (c) => { F.line(c, bandPts(pts, SAFE_W - 2).ring); c.closePath(); }, 290, 250, 500, 290, s(tSafe - 0.45, tSafe - 0.15));
        if (fill > 0) {
          ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = C.teal; ctx.lineWidth = SAFE_W;
          ctx.beginPath(); F.line(ctx, F.sub(SAFE, 0, fill)); ctx.stroke(); ctx.restore();
        }
        // the centre line, cream dashes on the teal, once it has filled
        const dash = s(tSafe + 0.35, tSafe + 0.8);
        if (dash > 0) BP.pen(ctx, F.sub(SAFE, 0.03, 0.86), dash, { color: C.cream, width: 2.4, dash: [9, 8], alpha: 0.95 });
      }
      // the pad sits over the path's end; its centre turns teal when the agent arrives
      BP.drawOn(ctx, padShape, { line: io(t0 + 0.45, t0 + 1.0), fill: s(t0 + 0.75, t0 + 1.25) }, { skin: false });
      const done = io(tSafe + 0.72, tSafe + 0.98);
      if (done > 0) { ctx.save(); ctx.fillStyle = C.teal; ctx.strokeStyle = F.rgba(C.ink, 0.9); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(PAD.x, PAD.y, 21 * done, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore(); }
      pulse(ctx, PAD.x, PAD.y, 24, 60, s(tSafe + 0.75, tSafe + 1.25), C.teal, 3);
      // the agent takes the safer path and stops at the pad
      const go = io(tSafe + 0.12, tSafe + 0.78), at = BP.along(SAFE, go * STOP_U);
      const ax = go > 0 ? at.x : START[0], ay = go > 0 ? at.y : START[1];
      BP.drawOn(ctx, (c) => agent(c, ax, ay, go * SAFE.len * STOP_U / 12), { line: io(t0 + 0.3, t0 + 0.85), fill: s(t0 + 0.6, t0 + 1.15) }, { skin: false, width: 1.9 });
    },
    cues(b, cue) {
      cue(b.cue('n11', 'shortcut'), 'whoosh', 'n11'); cue(b.cue('n11', 'sandbox'), 'click', 'n11');
      cue(b.cue('n11', 'safer path'), 'pop', 'n11');
    },
  };

  /* ============================================================================================================
     Part 5: checked frame by frame. A script page, a filmstrip, a reel; checks land on the frames one by one, and a
     dimension line measures from the approved script to the finished cut.
     ============================================================================================================ */
  const PAGE = { x: 100, y: 216, w: 116, h: 156 };
  const STRIP = { x: 240, y: 222, w: 808, h: 146 };
  const NF = 8, PITCH = STRIP.w / NF, FW = 85, FH = 90, FY = 250;
  const FX = Array.from({ length: NF }, (_, i) => STRIP.x + i * PITCH + (PITCH - FW) / 2);
  const REEL = { x: 1112, y: 295, r: 74 };

  function pageShape(c) {
    const { x, y, w, h } = PAGE, k = 24;
    poly(c, C.cream, [[x, y], [x + w - k, y], [x + w, y + k], [x + w, y + h], [x, y + h]]);
    poly(c, C.paperWhite, [[x + w - k, y], [x + w - k, y + k], [x + w, y + k]]);
    rect(c, C.mustard, x + 14, y + 18, 54, 10);
  }
  function stripShape(c) {
    rect(c, C.purple, STRIP.x, STRIP.y, STRIP.w, STRIP.h);
    for (const fx of FX) rect(c, C.paperWhite, fx, FY, FW, FH);
    const holes = 16, hp = STRIP.w / holes;
    for (let j = 0; j < holes; j++) {
      const hx = STRIP.x + hp * (j + 0.5) - 7;
      rrect(c, C.cream, hx, STRIP.y + 9, 14, 12, 2.5); rrect(c, C.cream, hx, STRIP.y + STRIP.h - 21, 14, 12, 2.5);
    }
  }
  function reelShape(c, ang) {
    disc(c, C.coral, REEL.x, REEL.y, REEL.r);
    for (let i = 0; i < 5; i++) { const a = ang + i * TAU / 5 - Math.PI / 2; disc(c, C.cream, REEL.x + 43 * Math.cos(a), REEL.y + 43 * Math.sin(a), 17); }
    disc(c, C.inkSoft, REEL.x, REEL.y, 12);
    disc(c, C.cream, REEL.x, REEL.y, 4.5);
  }
  /* one frame's picture: a ball on its bounce across the strip (the frames of a film) */
  const ballAt = (i) => { const fx = FX[i]; return [fx + 16 + i * 1.5, FY + FH - 25 - 38 * Math.abs(Math.cos((i + 0.5) * Math.PI / 4))]; };
  const CHECK = { dx: 56, dy: 38, size: 40 };   // where the check lands in a frame: clear of the ball's bounce
  function framePicture(ctx, i, lineP, fillP) {
    const fx = FX[i], gy = FY + FH - 14, [bx, by] = ballAt(i);
    if (fillP > 0) {
      ctx.save(); ctx.beginPath(); ctx.rect(fx, FY, FW * fillP, FH); ctx.clip();
      ctx.fillStyle = C.cream; ctx.fillRect(fx, FY, FW, FH);
      ctx.fillStyle = C.teal; ctx.fillRect(fx, gy, FW, FY + FH - gy);
      ctx.fillStyle = C.coral; ctx.beginPath(); ctx.arc(bx, by, 10, 0, TAU); ctx.fill();
      ctx.restore();
    }
    const ink = { color: C.ink, width: 1.8, alpha: 0.9 };
    BP.pen(ctx, [[fx, gy], [fx + FW, gy]], lineP, ink);
    BP.pen(ctx, BP.circlePts(bx, by, 10, Math.PI, TAU, 40), lineP, ink);
  }

  EF.parts.built4 = {
    draw(ctx, b, w) {
      const t = b.t, T = b.sheet, s = (a, z) => F.seg(t, a, z), io = (a, z) => E.inOut(F.seg(t, a, z)), t0 = w.from;
      const tChecked = b.cue('n12', 'checked frame by frame'), tApproved = b.cue('n12', 'approved script');
      const tCut = b.cue('n12', 'finished cut'), tNinety = b.cue('n12', 'ninety minutes');
      const tLast = tCut - 0.15, step = (tLast - tChecked) / (NF - 1);   // the last frame is checked as the cut is named

      // the sheet's marks: a centre line through page, strip and reel, a crosshair, a frame-width dimension
      BP.pen(ctx, [[64, REEL.y], [1216, REEL.y]], io(t0 + 0.05, t0 + 0.9), { color: T.pencil, alpha: 0.75, width: 1.1, dash: [22, 6, 4, 6] });
      BP.crosshair(ctx, 640, 128, 26, s(t0 + 0.3, t0 + 1.4), { color: T.pencil });
      BP.dim(ctx, [FX[0], STRIP.y], [FX[0] + FW, STRIP.y], { offset: 18, p: s(t0 + 0.9, t0 + 1.9) });

      // the filmstrip drafts itself and floods; the page and the reel draft now and fill on their words
      BP.drawOn(ctx, stripShape, { line: io(t0 + 0.1, t0 + 1.15), fill: s(t0 + 0.8, t0 + 1.4) }, { skin: false, spread: 0.6 });
      for (let i = 0; i < NF; i++) {
        const tc = tChecked + i * step;
        framePicture(ctx, i, io(t0 + 1.0 + i * 0.05, t0 + 1.5 + i * 0.05), io(tc + 0.02, tc + 0.4));
        // the scan crosses the frame, then the check lands on it
        const sc = s(tc - 0.5, tc);
        if (sc > 0 && sc < 1) {
          const x = FX[i] + FW * E.inOut(sc);
          ctx.save(); ctx.fillStyle = F.rgba(C.teal, 0.16); ctx.fillRect(FX[i], FY, x - FX[i], FH); ctx.restore();
          BP.pen(ctx, [[x, FY - 6], [x, FY + FH + 6]], 1, { color: C.teal, width: 2.4 });
        }
        const land = s(tc - 0.04, tc + 0.24);
        if (land > 0) check(ctx, FX[i] + CHECK.dx, FY + CHECK.dy - 8 * (1 - E.out(land)), CHECK.size, land);
      }
      BP.drawOn(ctx, pageShape, { line: io(t0 + 0.2, t0 + 1.0), fill: b.after('n12', 'approved script', 0.6) }, { skin: false, dir: 'down' });
      for (let r = 0; r < 6; r++) {
        const y = PAGE.y + 48 + r * 16, len = [86, 70, 92, 60, 82, 48][r];
        BP.pen(ctx, [[PAGE.x + 14, y], [PAGE.x + 14 + len, y]], io(t0 + 0.7 + r * 0.06, t0 + 1.1 + r * 0.06), { color: C.pencil, width: 3.2, alpha: 0.9 });
      }
      const badge = s(tApproved + 0.25, tApproved + 0.6);
      if (badge > 0) {
        const bx = PAGE.x + PAGE.w - 18, by = PAGE.y + PAGE.h - 20, e = E.back(badge);
        ctx.save(); ctx.fillStyle = C.teal; ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(bx, by, 17 * e, 0, TAU); ctx.fill(); ctx.stroke(); ctx.restore();
        BP.pen(ctx, [[bx - 7, by], [bx - 2, by + 6], [bx + 8, by - 6]], s(tApproved + 0.4, tApproved + 0.65), { color: C.cream, width: 3.4 });
      }
      const spin = 0.5 + 1.3 * E.inOut(s(tCut, tCut + 1.8));
      BP.drawOn(ctx, (c) => reelShape(c, spin), { line: io(t0 + 0.35, t0 + 1.2), fill: b.after('n12', 'finished cut', 0.6) }, { skin: false, dir: 'down' });
      BP.label(ctx, 'Approved script', PAGE.x, 420, b.after('n12', 'approved script', 0.5), Object.assign({}, LABEL, { align: 'left' }));
      BP.label(ctx, 'Finished cut', REEL.x + REEL.r, 420, b.after('n12', 'finished cut', 0.5), Object.assign({}, LABEL, { align: 'right' }));

      // "ninety minutes": the dimension line from the approved script to the finished cut
      BP.dim(ctx, [PAGE.x + PAGE.w / 2, 434], [REEL.x, 434], { offset: -72, p: s(tNinety - 0.12, tNinety + 0.9), text: 'about 90 min', size: 30, weight: 700, width: 2 });
    },
    cues(b, cue) {
      const tChecked = b.cue('n12', 'checked frame by frame'), tNinety = b.cue('n12', 'ninety minutes'), step = (b.cue('n12', 'finished cut') - 0.15 - tChecked) / (NF - 1);
      for (let i = 0; i < NF; i++) cue(tChecked + i * step, 'click', 'n12');
      cue(b.cue('n12', 'approved script'), 'pop', 'n12'); cue(b.cue('n12', 'finished cut'), 'pop', 'n12');
      cue(tNinety, 'pulse', 'n12');
    },
  };
})();
