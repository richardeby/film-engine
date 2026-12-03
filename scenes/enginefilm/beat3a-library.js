/* scenes/enginefilm/beat3a-library.js: "How it was built", parts 1 and 2. One builder owns this file.
   beat3-built.js (the skeleton's) calls EF.parts.built0 and EF.parts.built1 inside their windows and draws the pencil
   sweep between parts; the title block, bottom right (keep x > 880, y > 580 clear), is the skeleton's too.
   Script (rev 17):
   1. n5 "I built it because I learn visually."
      A block of grey text lines with no real words folds into a clear diagram, which fills with color.
   2. n6 "Early in the design, I realized the first packs were being built as separate sets." n7 "So I redirected the
      design to one library, built so every component is interchangeable: every piece breaks into parts that move, swap
      and make transitions possible."
      Three closed boxes draw themselves apart from each other, each its own set. A redirect arrow sweeps them toward one
      library grid (on n7 "one library"). Their pieces lift out, break into parts and slot in. Two parts swap between
      pieces mid-move, turning one piece into another (on n7 "parts that move, swap"). That's the transition.
   draw(ctx, b, w): b is the beat context (FILM-RECIPE.md section 3); w = EF.builtWindows(b)[k] = {k, from, to, wipeIn,
   wipeOut, group} in film seconds. Pure function of b.t. cues(b, cue) is optional, as for a beat.

   How part 2 uses the engine's real pieces: every piece in the library grid is the library's own icons piece
   (EXPLAIN.icons, connect pack) drawn through BLUEPRINT.drawOn. The gear's eight teeth are real movable parts
   (EXPLAIN.parts ids 'icon-gear/gear-tooth-0..7'): a flying gear breaks into them with parts[id].dx/dy, and in the swap
   the teeth leave the hub (only / except) and travel to the sun. The sun's rays have no part ids in the library, so the
   swap draws them with the icon's own geometry (8 rays, r 32..44, width 5; core r 24). */
(function () {
  'use strict';
  const EF = window.ENGINEFILM = window.ENGINEFILM || { beats: {} };
  EF.parts = EF.parts || {};
  const F = window.FLAT, BP = window.BLUEPRINT, EX = window.EXPLAIN, C = BP.C, E = F.ease;
  const TAU = Math.PI * 2, V0 = { ox: 0, oy: 0, s: 1 };
  const seg = F.seg, lerp = F.lerp, clamp = F.clamp;

  /* ---------- small helpers ---------- */
  const polyFill = (c, pts) => { c.beginPath(); F.line(c, pts); c.closePath(); c.fill(); };
  const rr = (c, x, y, w, h, r) => { c.beginPath(); F.rrect(c, x, y, w, h, Math.max(0, Math.min(r, w / 2, h / 2))); };
  /* Catmull-Rom through control points -> dense points (for the redirect arrow) */
  function spline(ctrl, n = 14) {
    const out = [];
    for (let i = 0; i < ctrl.length - 1; i++) {
      const p0 = ctrl[Math.max(0, i - 1)], p1 = ctrl[i], p2 = ctrl[i + 1], p3 = ctrl[Math.min(ctrl.length - 1, i + 2)];
      for (let k = 0; k < n; k++) {
        const t = k / n, t2 = t * t, t3 = t2 * t;
        out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3),
          0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]);
      }
    }
    out.push(ctrl[ctrl.length - 1].slice());
    return out;
  }
  /* a thick arrow along path P from fraction u0 (its tail) to u (its tip): shaft width wid, head length hl, width hw */
  function arrowPts(P, u, wid, hl, hw, u0 = 0) {
    if ((u - u0) * P.len < hl + 4) return null;
    const uBase = u - hl / P.len, body = F.sub(P, u0, uBase);
    if (body.length < 2) return null;
    const L = [], R = [];
    for (let i = 0; i < body.length; i++) {
      const a = body[Math.max(0, i - 1)], z = body[Math.min(body.length - 1, i + 1)];
      let tx = z[0] - a[0], ty = z[1] - a[1]; const n = Math.hypot(tx, ty) || 1; tx /= n; ty /= n;
      const wv = wid * (0.55 + 0.45 * Math.min(1, i / 6)) / 2;   // the tail starts a little narrower
      L.push([body[i][0] - ty * wv, body[i][1] + tx * wv]); R.push([body[i][0] + ty * wv, body[i][1] - tx * wv]);
    }
    const tip = F.at(P, u), base = body[body.length - 1];
    let hx = tip[0] - base[0], hy = tip[1] - base[1]; const hn = Math.hypot(hx, hy) || 1; hx /= hn; hy /= hn;
    return L.concat([[base[0] - hy * hw / 2, base[1] + hx * hw / 2], [tip[0], tip[1]], [base[0] + hy * hw / 2, base[1] - hx * hw / 2]], R.reverse());
  }

  /* ---------- the library's real pieces ---------- */
  const icon = (c, name, x, y, size, col, acc, extra) =>
    EX.icons.draw(c, V0, name, Object.assign({ x, y, size, p: 1, t: 0, labels: false, color: col, accent: acc || C.cream }, extra || {}));
  /* the gear's teeth: real part ids, captured once from the piece itself (a cache of a constant query) */
  let TEETH = null;
  function gearTeeth() {
    if (TEETH) return TEETH;
    const recs = EX.parts.capture((sc) => EX.icons.draw(sc, V0, 'gear', { x: 0, y: 0, size: 100, p: 1, t: 0, labels: false }));
    TEETH = recs.filter((r) => /gear-tooth-\d+$/.test(r.id)).map((r) => ({ id: r.id, ang: Math.atan2(r.anchor[1], r.anchor[0]) }));
    return TEETH;
  }
  /* a gear whose teeth stand out by `out` px (its real parts, moved) */
  function gearBroken(c, x, y, size, col, out, extra) {
    const parts = {};
    for (const T of gearTeeth()) parts[T.id] = { dx: Math.cos(T.ang) * out, dy: Math.sin(T.ang) * out };
    icon(c, 'gear', x, y, size, col, C.cream, Object.assign({ parts }, extra || {}));
  }
  /* only the gear's teeth, centred at (x, y), spread by `out`, turned by `rot` about the centre */
  function gearTeethAt(c, x, y, size, col, out, rot) {
    const T = gearTeeth(), parts = {};
    for (const q of T) parts[q.id] = { rotate: rot, origin: [x, y], dx: Math.cos(q.ang + rot) * out, dy: Math.sin(q.ang + rot) * out };
    icon(c, 'gear', x, y, size, col, C.cream, { only: T.map((q) => q.id), parts });
  }
  const gearHub = (c, x, y, size, col) => icon(c, 'gear', x, y, size, col, C.cream, { except: gearTeeth().map((q) => q.id) });
  /* the sun piece's two parts, with the icon's own geometry (icons.js 'sun') */
  function sunRays(c, x, y, size, col, out, rot) {
    const k = size / 100;
    c.save(); c.strokeStyle = col; c.lineWidth = 5 * k; c.lineCap = 'round';
    for (let i = 0; i < 8; i++) {
      const a = i * TAU / 8 + rot, r0 = 32 * k + out, r1 = 44 * k + out;
      c.beginPath(); c.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); c.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); c.stroke();
    }
    c.restore();
  }
  const sunCore = (c, x, y, size, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, 24 * size / 100, 0, TAU); c.fill(); };

  /* =====================================================================================================
     PART 1 (n5): grey text lines fold into a diagram, which floods with colour on "visually"
     ===================================================================================================== */
  const P1 = {
    page: { x: 404, y: 166, w: 472, h: 338 },
    bars: [400, 372, 392, 300, 396, 360, 384, 232].map((len, i) => ({ x: 440, y: 205 + i * 37.5, len })),
    nodes: [[466, 335], [640, 222], [640, 448], [814, 335]],   // left, top, bottom, right
    R: 46,
    fills: [C.coral, C.mustard, C.purple, C.teal],
    edges: [[0, 1], [1, 3], [0, 2], [2, 3]],
    /* which bar becomes what (by place, so every bar travels a short way): ['n', node] or ['e', edge] */
    map: [['n', 1], ['e', 0], ['e', 1], ['n', 0], ['n', 3], ['e', 2], ['e', 3], ['n', 2]],
  };
  const GREY = '#aab5c0';
  function edgeEnds(k) {
    const [i, j] = P1.edges[k], a = P1.nodes[i], z = P1.nodes[j], dx = z[0] - a[0], dy = z[1] - a[1], L = Math.hypot(dx, dy);
    const ux = dx / L, uy = dy / L, g = P1.R + 6;
    return [[a[0] + ux * g, a[1] + uy * g], [z[0] - ux * (g + 2), z[1] - uy * (g + 2)], ux, uy];
  }
  /* the finished diagram (drawn through drawOn, so it floods like the rest of the film) */
  function diagram(c, headA) {
    for (let k = 0; k < 4; k++) {
      const [A, Z, ux, uy] = edgeEnds(k);
      c.strokeStyle = C.inkSoft; c.lineWidth = 3; c.lineCap = 'round';
      c.beginPath(); c.moveTo(A[0], A[1]); c.lineTo(Z[0] - ux * 12, Z[1] - uy * 12); c.stroke();
      if (headA > 0) {
        c.fillStyle = C.ink;
        polyFill(c, [[Z[0], Z[1]], [Z[0] - ux * 16 - uy * 8, Z[1] - uy * 16 + ux * 8], [Z[0] - ux * 16 + uy * 8, Z[1] - uy * 16 - ux * 8]]);
      }
    }
    P1.nodes.forEach((n, i) => {
      c.fillStyle = P1.fills[i]; c.beginPath(); c.arc(n[0], n[1], P1.R, 0, TAU); c.fill();
      c.fillStyle = F.mixHex(C.cream, P1.fills[i], 0.15); c.beginPath(); c.arc(n[0], n[1], P1.R * 0.36, 0, TAU); c.fill();
    });
  }

  EF.parts.built0 = {
    draw(ctx, b, w) {
      const t = b.t, T0 = w.from, pc = b.sheet.pencil;
      const tBec = b.cue('n5', 'because'), tVis = b.cue('n5', 'visually');
      const k0 = tBec - 0.16, kDur = 0.86;                              // the fold, 23.62..24.48 on the real voice
      const fill = b.after('n5', 'visually', 0.7);                      // the flood lands on "visually"
      // drafting marks: a crosshair and a construction circle behind the diagram
      BP.crosshair(ctx, 214, 156, 24, seg(t, T0 + 0.2, T0 + 1.2), { color: pc });
      BP.construction(ctx, 640, 335, 172, seg(t, k0 + 0.1, k0 + 1.3), { color: pc, alpha: 0.55 });
      // the page: its outline and dimension lines, then it folds away as the lines leave it
      const pk = E.inOut(seg(t, k0, k0 + 0.55)), pg = P1.page;
      if (pk < 1) {
        const sh = 1 - pk, cy = pg.y + pg.h / 2, h = pg.h * sh, y0 = cy - h / 2;
        ctx.save(); ctx.globalAlpha = 1 - pk * 0.6;
        ctx.fillStyle = F.rgba(C.paperWhite, 0.85 * seg(t, T0 + 0.1, T0 + 0.6)); ctx.fillRect(pg.x, y0, pg.w, h);
        BP.pen(ctx, [[pg.x, y0], [pg.x + pg.w, y0], [pg.x + pg.w, y0 + h], [pg.x, y0 + h], [pg.x, y0]], E.inOut(seg(t, T0 + 0.1, T0 + 0.8)), { color: C.inkSoft, width: 1.6, alpha: 0.85 });
        ctx.restore();
        BP.dim(ctx, [pg.x, pg.y + pg.h], [pg.x, pg.y], { p: seg(t, T0 + 0.5, T0 + 1.3) * (1 - pk), offset: 26, color: pc });
        BP.dim(ctx, [pg.x, pg.y], [pg.x + pg.w, pg.y], { p: seg(t, T0 + 0.6, T0 + 1.4) * (1 - pk), offset: 24, color: pc });
      }
      // the eight lines: grey bars that write themselves on, then fold into nodes and edges
      const headA = E.out(seg(t, k0 + kDur * 0.7, k0 + kDur + 0.1));
      let done = true;
      P1.bars.forEach((bar, i) => {
        const wr = E.inOut(seg(t, T0 + 0.25 + i * 0.07, T0 + 0.75 + i * 0.07));
        if (wr <= 0) { done = false; return; }
        const k = E.inOut(seg(t, k0 + i * 0.035, k0 + kDur - (7 - i) * 0.035 + i * 0.0));
        if (k < 1) done = false;
        const [kind, j] = P1.map[i], len = bar.len * wr, ink = F.ease.out(seg(k, 0.15, 0.85));
        ctx.save();
        if (kind === 'n') {
          const n = P1.nodes[j], d = P1.R * 2;
          const x = lerp(bar.x, n[0] - P1.R, k), y = lerp(bar.y - 7, n[1] - P1.R, k), ww = lerp(len, d, k), hh = lerp(14, d, k);
          ctx.fillStyle = F.mixHex(GREY, C.paperWhite, ink); rr(ctx, x, y, ww, hh, Math.min(ww, hh) / 2); ctx.fill();
          if (ink > 0) { ctx.strokeStyle = F.rgba(C.ink, 0.92 * ink); ctx.lineWidth = 2; ctx.stroke(); }
        } else {
          const [A, Z, ux, uy] = edgeEnds(j), Zs = [Z[0] - ux * 12, Z[1] - uy * 12];
          const ax = lerp(bar.x + 7, A[0], k), ay = lerp(bar.y, A[1], k), zx = lerp(bar.x + len - 7, Zs[0], k), zy = lerp(bar.y, Zs[1], k);
          ctx.strokeStyle = F.mixHex(GREY, C.ink, ink * 0.95); ctx.lineCap = 'round'; ctx.lineWidth = lerp(14, 2.4, k);
          ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(zx, zy); ctx.stroke();
        }
        ctx.restore();
      });
      // the folded diagram: paper-white node faces, then the drawOn outlines and the colour flood on "visually"
      if (done) {
        ctx.save(); ctx.fillStyle = C.paperWhite;
        for (const n of P1.nodes) { ctx.beginPath(); ctx.arc(n[0], n[1], P1.R, 0, TAU); ctx.fill(); }
        ctx.restore();
        BP.drawOn(ctx, (c) => diagram(c, headA), { line: 1, fill }, { skin: false, hatch: false, dir: 'right', width: 2 });
      } else if (headA > 0) {
        // arrowheads settle in as the fold finishes
        ctx.save(); ctx.globalAlpha = headA;
        for (let k = 0; k < 4; k++) {
          const [, Z, ux, uy] = edgeEnds(k);
          ctx.fillStyle = C.ink; polyFill(ctx, [[Z[0], Z[1]], [Z[0] - ux * 16 - uy * 8, Z[1] - uy * 16 + ux * 8], [Z[0] - ux * 16 + uy * 8, Z[1] - uy * 16 - ux * 8]]);
        }
        ctx.restore();
      }
      // once coloured, a dimension line measures the diagram (wordless), so the sheet keeps drafting to the cut
      BP.dim(ctx, [P1.nodes[0][0] - P1.R, 560], [P1.nodes[3][0] + P1.R, 560], { p: seg(t, tVis + 0.35, tVis + 1.15), offset: 0, color: pc });
    },
    cues(b, cue) { cue(b.cue('n5', 'visually'), 'pop', 'n5'); },
  };

  /* =====================================================================================================
     PART 2 (n6, n7): three separate sets -> one library; pieces lift out, break into parts, slot in; a swap
     ===================================================================================================== */
  const BOX = { w: 200, h: 112, dx: 34, dy: -24 };
  const ROW = [[250, 320], [640, 320], [1030, 320]];        // n6: three sets, apart
  const RS = 1.12;                                           // their scale there
  const COL = [[196, 186], [196, 354], [196, 520]];          // n7: gathered beside the library
  const CS = 0.62;                                           // their scale there
  const SETS = [{ col: C.coral, emblem: 'sun' }, { col: C.mustard, emblem: 'gear' }, { col: C.teal, emblem: 'leaf' }];
  /* n6: what each separate set builds for itself; every set makes its own gear (the duplication one library ends) */
  const OWN = [['atom', 'gear', 'globe'], ['computer', 'gear', 'lock'], ['heart', 'gear', 'leaf']];
  const G = { x: 470, y: 100, cols: 8, rows: 5, cell: 90 };   // the library grid: x 470..1190, y 100..550
  const cellC = (r, c) => [G.x + c * G.cell + G.cell / 2, G.y + r * G.cell + G.cell / 2];
  const SWAP = { a: [2, 2], b: [2, 5], big: 172, small: 60 };  // gear (teal) and sun (mustard) trade outer rings
  const PIECE = 60;
  const ARROW = spline([[1112, 214], [930, 116], [660, 76], [400, 74], [214, 88], [104, 166], [84, 330], [96, 486], [146, 584], [262, 622], [376, 606], [454, 556]], 12);
  const ARROW_P = F.poly(ARROW);

  /* what each set holds (the icons piece's own names) and where each piece lands */
  const NAMES = [['sun', 'globe', 'atom', 'water', 'energy', 'clock', 'plane', 'ship', 'globe', 'sun'],
    ['gear', 'computer', 'phone', 'lock', 'car', 'document', 'gear', 'building', 'factory', 'book'],
    ['leaf', 'heart', 'brain', 'dna', 'food', 'group', 'person', 'leaf', 'house', 'heart']];
  const FILLS = [C.coral, C.mustard, C.purple, C.teal];
  const FLIGHTS = (() => {
    const R = F.rng(20261202), cells = [];
    for (let r = 0; r < G.rows; r++) for (let c = 0; c < G.cols; c++) {
      if ((r === SWAP.a[0] && c === SWAP.a[1]) || (r === SWAP.b[0] && c === SWAP.b[1])) continue;
      cells.push({ r, c, k: R() });
    }
    cells.sort((p, q) => p.k - q.k);
    const keep = cells.slice(0, 34);                          // 34 pieces + the swap pair; 4 cells stay empty
    keep.sort((p, q) => (p.c - q.c) || (p.r - q.r));          // fill the grid left to right, near cells first
    const out = keep.map((cl, i) => {
      const set = i % 3, name = NAMES[set][Math.floor(i / 3) % NAMES[set].length];
      return { i, set, r: cl.r, c: cl.c, name, col: FILLS[(i * 3 + set) % 4] };
    });
    // the swap pair travels early, from the gear set and the sun set
    out.splice(3, 0, { set: 1, r: SWAP.a[0], c: SWAP.a[1], name: 'gear', col: C.teal, swap: 'a' });
    out.splice(6, 0, { set: 0, r: SWAP.b[0], c: SWAP.b[1], name: 'sun', col: C.mustard, swap: 'b' });
    out.forEach((f, i) => { f.i = i; });
    return out;
  })();

  /* an isometric box: front, right side, and a lid hinged at the back edge (open 0..1) */
  function boxShape(c, cx, cy, s, set, open) {
    const col = set.col, w = BOX.w * s, h = BOX.h * s, dx = BOX.dx * s, dy = BOX.dy * s;
    const x0 = cx - w / 2, y0 = cy - h / 2, x1 = cx + w / 2, y1 = cy + h / 2, b0 = [x0 + dx, y0 + dy], b1 = [x1 + dx, y0 + dy];
    c.fillStyle = F.mixHex(col, C.ink, 0.24); polyFill(c, [[x1, y0], b1, [x1 + dx, y1 + dy], [x1, y1]]);
    if (open > 0.02) { c.fillStyle = F.mixHex(col, C.ink, 0.5); polyFill(c, [[x0, y0], [x1, y0], b1, b0]); }
    c.fillStyle = col; polyFill(c, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]);
    // the lid: closed it lies on top (front edge at the box front); open it stands up behind the back edge
    const vx = lerp(-dx, 0.55 * dx, open), vy = lerp(-dy, -50 * s, open);
    c.fillStyle = F.mixHex(col, C.cream, 0.38); polyFill(c, [b0, b1, [b1[0] + vx, b1[1] + vy], [b0[0] + vx, b0[1] + vy]]);
    // a label plate and the set's emblem (the library's own icon)
    c.fillStyle = F.mixHex(C.cream, col, 0.12); rr(c, cx - 34 * s, cy - 34 * s, 68 * s, 68 * s, 10 * s); c.fill();
    icon(c, set.emblem, cx, cy, 50 * s, F.mixHex(col, C.ink, 0.1), C.cream);
  }
  const boxAt = (b, t, i, T) => {
    const m = E.inOut(seg(t, T.redir + 0.05 + i * 0.16, T.redir + 1.05 + i * 0.16));
    if (m <= 0) return { x: ROW[i][0], y: ROW[i][1], s: RS, m };
    const Pp = BP.arcPath(ROW[i], COL[i], -0.16), h = BP.along(Pp, m);
    return { x: h.x, y: h.y, s: lerp(RS, CS, m), m, P: Pp };
  };
  /* the box's mouth (top centre), where its pieces come out */
  const mouth = (bx) => [bx.x + BOX.dx * bx.s * 0.5, bx.y - BOX.h * bx.s / 2 + BOX.dy * bx.s * 0.5];

  /* the library tray: a frame, its cells and a front lip */
  function tray(c) {
    const W = G.cols * G.cell, H = G.rows * G.cell;
    c.fillStyle = F.mixHex(C.cream, C.pencil, 0.18); polyFill(c, [[G.x, G.y + H], [G.x + W, G.y + H], [G.x + W - 6, G.y + H + 12], [G.x + 6, G.y + H + 12]]);
    c.fillStyle = C.cream; c.fillRect(G.x, G.y, W, H);
    c.fillStyle = C.paperWhite;
    for (let r = 0; r < G.rows; r++) for (let k = 0; k < G.cols; k++) c.fillRect(G.x + k * G.cell + 6, G.y + r * G.cell + 6, G.cell - 12, G.cell - 12);
  }

  EF.parts.built1 = {
    draw(ctx, b, w) {
      const t = b.t, pc = b.sheet.pencil;
      const T = {
        early: b.cue('n6', 'Early'), first: b.cue('n6', 'first packs'), built: b.cue('n6', 'built'), sep: b.cue('n6', 'separate sets'),
        redir: b.cue('n7', 'redirected'), lib: b.cue('n7', 'one library'), builtSo: b.cue('n7', 'built so'),
        piece: b.cue('n7', 'every piece'), breaks: b.cue('n7', 'breaks into parts'), parts: b.cue('n7', 'parts that move'),
        swap: b.cue('n7', 'swap'), trans: b.cue('n7', 'transitions possible'),
      };
      // the stage dims behind the swap (the engine's pull-out), from "every piece" to "transitions possible"
      const dim = 1 - 0.66 * (E.inOut(seg(t, T.piece, T.piece + 0.45)) - E.inOut(seg(t, T.trans + 0.15, T.trans + 0.75)));
      const gone = seg(t, T.redir - 0.1, T.redir + 0.35);              // n6's drafting marks erase as the sets move

      ctx.save(); ctx.globalAlpha = dim;
      /* ---- n6: the sheet's drafting marks ---- */
      if (gone < 1) {
        ctx.save(); ctx.globalAlpha = dim * (1 - gone);
        BP.crosshair(ctx, 640, 150, 24, seg(t, T.early - 0.1, T.early + 0.9), { color: pc });
        const gy = ROW[0][1] + BOX.h * RS / 2 + 8, right = (i) => ROW[i][0] + (BOX.w / 2 + BOX.dx) * RS, left = (i) => ROW[i][0] - BOX.w * RS / 2;
        BP.pen(ctx, [[100, gy], [1180, gy]], E.inOut(seg(t, T.early, T.early + 1.1)), { color: pc, width: 1.1, alpha: 0.8 });
        // walls between the sets (on "built"), then dimension lines measure the gaps (on "separate sets")
        for (const i of [0, 1]) BP.pen(ctx, [[(right(i) + left(i + 1)) / 2, 196], [(right(i) + left(i + 1)) / 2, 556]], E.inOut(seg(t, T.built + i * 0.12, T.built + 0.7 + i * 0.12)), { color: C.inkSoft, width: 1.6, alpha: 0.8, dash: [9, 7] });
        BP.dim(ctx, [right(0), gy + 52], [left(1), gy + 52], { p: seg(t, T.sep, T.sep + 0.75), color: C.inkSoft });
        BP.dim(ctx, [right(1), gy + 52], [left(2), gy + 52], { p: seg(t, T.sep + 0.12, T.sep + 0.87), color: C.inkSoft });
        ctx.restore();
      }
      /* each set's own pieces, built under it (from "first packs"), packed back into the box on "So" */
      const pack = E.inOut(seg(t, T.redir - 0.4, T.redir + 0.05));
      if (pack < 1) {
        const gy = ROW[0][1] + BOX.h * RS / 2 + 8;
        for (let i = 0; i < 3; i++) {
          const line = seg(t, T.first + 0.2 + i * 0.35, T.first + 1.1 + i * 0.35), fill = seg(t, T.built + i * 0.2, T.built + 0.6 + i * 0.2);
          if (line <= 0) continue;
          ctx.save(); ctx.globalAlpha = dim * (1 - pack * pack);
          BP.drawOn(ctx, (c) => OWN[i].forEach((nm, j) => {
            const x0 = ROW[i][0] + (j - 1) * 74, y0 = gy + 108, x = lerp(x0, ROW[i][0], pack), y = lerp(y0, ROW[i][1], pack);
            icon(c, nm, x, y, 52 * (1 - 0.7 * pack), FILLS[(i + j * 2) % 4], C.cream);
          }), { line, fill }, { dir: 'right', width: 1.8 });
          ctx.restore();
        }
      }
      /* ---- n7: the redirect arrow sweeps round the sets to the library ---- */
      // it sweeps: the head runs on round the sets while its tail draws in after it, off the library's top edge
      const au = E.inOut(seg(t, T.redir - 0.05, T.lib - 0.02)), a0 = 0.47 * E.inOut(seg(t, T.lib - 0.25, T.lib + 0.75));
      const apts = au > 0 ? arrowPts(ARROW_P, au, 20, 46, 46, a0) : null;
      if (apts) BP.drawOn(ctx, (c) => { c.fillStyle = C.coral; polyFill(c, apts); }, { line: 1, fill: b.after('n7', 'one library', 0.6) }, { skin: false, hatch: false, dir: 'left', width: 2.2 });
      /* the library grid drafts itself on "one library" */
      const gl = seg(t, T.lib - 0.15, T.lib + 0.85);
      if (gl > 0) {
        BP.drawOn(ctx, tray, { line: gl, fill: seg(t, T.lib + 0.5, T.lib + 1.1) }, { skin: false, dir: 'right', width: 1.6, spread: 0.7, order: 'x' });
        BP.dim(ctx, [G.x, G.y], [G.x + G.cols * G.cell, G.y], { p: seg(t, T.lib + 0.3, T.lib + 1.2), offset: 24, color: pc });
        BP.dim(ctx, [G.x + G.cols * G.cell, G.y], [G.x + G.cols * G.cell, G.y + G.rows * G.cell], { p: seg(t, T.lib + 0.4, T.lib + 1.3), offset: 22, color: pc });
      }
      /* the three sets: drawn on apart (n6), flooded on "first packs", swept to the library, lids open */
      const open = E.inOut(seg(t, T.builtSo - 0.55, T.builtSo - 0.05));
      const boxes = [0, 1, 2].map((i) => boxAt(b, t, i, T));
      boxes.forEach((bx, i) => {
        if (bx.P && bx.m < 1) BP.dashed(ctx, bx.P, Math.max(0.001, bx.m), { head: false });
        else if (bx.P) { ctx.save(); ctx.globalAlpha = dim * (1 - seg(t, T.redir + 1.05 + i * 0.16, T.redir + 1.6 + i * 0.16)); BP.dashed(ctx, bx.P, 1, { head: true }); ctx.restore(); }
        const line = seg(t, T.early - 0.05 + i * 0.5, T.early + 1.2 + i * 0.5), fill = seg(t, T.first + i * 0.25, T.first + 0.7 + i * 0.25);
        BP.drawOn(ctx, (c) => boxShape(c, bx.x, bx.y, bx.s, SETS[i], open), { line, fill }, { skin: false, dir: 'right', width: 2 });
      });
      ctx.restore();

      /* ---- the pieces lift out, travel on dashed arcs, break into parts and slot in ---- */
      const t0 = T.builtSo - 0.05, STEP = 0.072, DUR = 0.78;
      const landed = [], flying = [];
      for (const f of FLIGHTS) {
        const ts = t0 + f.i * STEP, u = seg(t, ts, ts + DUR);
        if (u <= 0) continue;
        if (f.swap && t >= T.piece) continue;                         // the swap pair is drawn by the swap below
        const from = mouth(boxes[f.set]), to = cellC(f.r, f.c);
        if (u >= 1) { landed.push(f); }
        else flying.push({ f, u, from, to });
        // its dashed arc: grows with the piece, then fades once it has slotted in
        const ta = u < 1 ? 1 : 1 - seg(t, ts + DUR, ts + DUR + 0.4);
        if (ta > 0) {
          const P = BP.arcPath(from, to, 0.2), e = E.inOut(u);
          ctx.save(); ctx.globalAlpha = dim * ta; BP.dashed(ctx, P, Math.max(0.001, e), { head: u >= 1, width: 1.5 }); ctx.restore();
        }
      }
      ctx.save(); ctx.globalAlpha = dim;
      if (landed.length) BP.drawOn(ctx, (c) => {
        for (const f of landed) {
          const ts = t0 + f.i * STEP, q = seg(t, ts + DUR, ts + DUR + 0.25), s = PIECE * (1 + 0.08 * Math.sin(Math.PI * q)), at = cellC(f.r, f.c);
          icon(c, f.name, at[0], at[1], s, f.col, C.cream);
        }
      }, { line: 1, fill: 1 }, { hatch: false, width: 1.8 });
      ctx.restore();
      if (flying.length) BP.drawOn(ctx, (c) => {
        for (const { f, u, from, to } of flying) {
          const P = BP.arcPath(from, to, 0.2), h = BP.along(P, E.inOut(u)), lift = E.out(seg(u, 0, 0.25));
          const s = lerp(30, PIECE, E.inOut(u)) * (0.6 + 0.4 * lift);
          // mid-flight the piece comes apart into its parts and closes up again as it slots in
          if (f.name === 'gear') gearBroken(c, h.x, h.y, s, f.col, 10 * Math.sin(Math.PI * u) * s / PIECE);
          else icon(c, f.name, h.x, h.y, s, f.col, C.cream);
        }
      }, { line: 1, fill: 1 }, { hatch: false, width: 1.8 });

      /* ---- the swap: a gear and a sun lift out, break into parts, and trade their outer rings ---- */
      if (t >= T.piece) {
        const A = cellC(SWAP.a[0], SWAP.a[1]), B = cellC(SWAP.b[0], SWAP.b[1]);
        const up = E.inOut(seg(t, T.piece, T.piece + 0.5)), down = E.inOut(seg(t, T.trans, T.trans + 0.62));
        const big = up - down, size = lerp(SWAP.small, SWAP.big, big), lift = -22 * big;
        const u = E.inOut(seg(t, T.parts + 0.06, T.swap + 0.12));
        // the parts stand out on "breaks into parts", close up a little while they travel, and snap in after "swap"
        const ex = 26 * (size / SWAP.big) * E.out(seg(t, T.breaks, T.breaks + 0.42)) * (1 - 0.6 * Math.sin(Math.PI * u)) * (1 - E.inOut(seg(t, T.swap + 0.1, T.swap + 0.55)));
        const Ai = [A[0], A[1] + lift], Bi = [B[0], B[1] + lift];
        const over = BP.arcPath(Ai, Bi, 0.46), under = BP.arcPath(Bi, Ai, 0.46);
        // the two dashed arcs the parts travel on (they stay a moment after the swap, then fade)
        const arcA = 1 - seg(t, T.trans - 0.1, T.trans + 0.3);
        if (u > 0 && arcA > 0) {
          ctx.save(); ctx.globalAlpha = arcA;
          BP.dashed(ctx, over, Math.max(0.001, u), { head: true, width: 2.2, color: C.ink, dash: [10, 7], headSize: 13 });
          BP.dashed(ctx, under, Math.max(0.001, u), { head: true, width: 2.2, color: C.ink, dash: [10, 7], headSize: 13 });
          ctx.restore();
        }
        const ta = BP.along(over, u), ra = BP.along(under, u);
        BP.drawOn(ctx, (c) => {
          gearHub(c, Ai[0], Ai[1], size, C.teal);                       // the gear's hub stays
          sunCore(c, Bi[0], Bi[1], size, C.mustard);                     // the sun's core stays
          sunRays(c, ra.x, ra.y, size, C.mustard, ex, -u * TAU / 16);    // the sun's rays travel to the hub
          gearTeethAt(c, ta.x, ta.y, size, C.teal, ex, u * TAU / 8);     // the gear's teeth travel to the core
        }, { line: 1, fill: 1 }, { hatch: false, width: lerp(1.8, 2.2, big) });
        // the new pieces are marked like a revised drawing: a construction circle round each
        const mk = seg(t, T.swap + 0.25, T.swap + 1.0) * (1 - seg(t, T.trans + 0.5, T.trans + 1.0));
        if (mk > 0) for (const P of [Ai, Bi]) BP.construction(ctx, P[0], P[1], size * 0.64, mk, { color: C.inkSoft, alpha: 0.75, diag: false });
      }
    },
    cues(b, cue) {
      cue(b.cue('n6', 'first packs'), 'pop', 'n6');
      cue(b.cue('n7', 'redirected'), 'whoosh', 'n7');
      cue(b.cue('n7', 'swap'), 'click', 'n7');
    },
  };
})();
