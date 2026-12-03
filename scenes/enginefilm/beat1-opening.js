/* scenes/enginefilm/beat1-opening.js: beat "Opening" (pale cyan sheet, film 0.00 to the vermilion card). One builder
   owns this file. Script (rev 17), n1 "I know people, I know AI, and I know tech.":
   - a blank pale-cyan sheet; a construction circle and crosshair draw themselves in the first 0.9 s;
   - three line drawings build left to right: four people, a neural network, a gear locked to a circuit board. Each
     one's line art is drawn just before its word, so its colour floods in ON the word (n1 "people", "AI", "tech");
   - dashed arcs carry small pieces between the drawings (frame B-1);
   - the caption at the bottom: "Every frame is drawn by code. The voice is mine, cloned."
   The vermilion title card after it is the skeleton's.

   This file also defines EF.heroes: the three drawings, their construction marks and the travelling pieces, so the
   closing beat (beat5-looking.js, loaded later) draws the very same pictures. Every call is a pure function of its
   arguments. EF.heroes.people / network / board / gear (ctx, {line, fill}, o) draw one hero on and flood it;
   EF.heroes.marks.* draw the pencil construction; EF.heroes.L is the layout (1280x720). */
(function () {
  'use strict';
  const EF = window.ENGINEFILM = window.ENGINEFILM || { beats: {} };
  const F = window.FLAT, BP = window.BLUEPRINT, C = BP.C, TAU = Math.PI * 2;
  const shade = (hex, k) => F.mixHex(hex, C.ink, k);

  /* ======================= the layout (1280x720), shared with the closing beat ======================= */
  const L = {
    feet: 478,
    handY: 361,   // every figure's hands hang at this height, level with the network's third input

    people: [   // x: centre, h: height (feet to the top of the head), k: build (widths); neighbours hold hands
      { x: 138, h: 252, col: C.coral, k: 1.0 },
      { x: 222, h: 238, col: C.mustard, k: 0.96 },
      { x: 299, h: 225, col: C.purple, k: 0.93 },
      { x: 382, h: 256, col: C.teal, k: 1.03 },
    ],
    net: { xs: [536, 614, 692, 770], cy: 330, gap: 62, r: 16, layers: [4, 5, 4, 3] },
    gear: { x: 950, y: 330, R: 104, n: 12 },
    board: { x: 982, y: 180, w: 214, h: 300, r: 16 },
    circle: { x: 168, y: 132, r: 62 },    // the sheet's construction circle (top left)
    cross: { x: 494, y: 86, r: 24 },      // the crosshair (top, between people and network)
  };
  const NET_COLS = [
    [C.paperWhite, C.paperWhite, C.paperWhite, C.paperWhite],   // inputs: open circles with a centre mark
    [C.purple, C.coral, C.purple, C.coral, C.purple],
    [C.coral, C.mustard, C.mustard, C.mustard],
    [C.teal, C.teal, C.teal],
  ];
  const netNodes = () => L.net.layers.map((n, l) => Array.from({ length: n }, (_, i) => ({
    x: L.net.xs[l], y: L.net.cy + (i - (n - 1) / 2) * L.net.gap, r: L.net.r, col: NET_COLS[l][i], l, i })));

  /* ======================= the drawings: flat shapes only (BLUEPRINT.drawOn adds the ink) ======================= */
  /* one faceless figure, front view: feet centred at (x, y), height h, build k. Arms hang a little away from the body
     and the hands sit at the hip line, so neighbours hold hands. */
  function person(c, x, y, h, col, k) {
    const X = (v) => x + v * h * k, Y = (v) => y - h + v * h, rh = 0.029 * h * k, hy = L.handY;   // hy: the hands' centre
    // trousers: one shape, the legs split by a notch
    c.fillStyle = shade(col, 0.1);
    c.beginPath();
    c.moveTo(X(-0.095), Y(0.53)); c.lineTo(X(-0.086), Y(0.958)); c.lineTo(X(-0.016), Y(0.958)); c.lineTo(X(0), Y(0.61));
    c.lineTo(X(0.016), Y(0.958)); c.lineTo(X(0.086), Y(0.958)); c.lineTo(X(0.095), Y(0.53)); c.closePath(); c.fill();
    // shoes
    c.fillStyle = C.ink;
    for (const s of [-1, 1]) { c.beginPath(); c.ellipse(X(s * 0.057), Y(0.975), 0.05 * h * k, 0.024 * h, 0, 0, TAU); c.fill(); }
    // the upper body and both arms: one outline; the hands hang at the hip line
    c.fillStyle = col;
    c.beginPath();
    c.moveTo(X(-0.095), Y(0.53));
    c.lineTo(X(-0.112), Y(0.27));
    c.lineTo(X(-0.122), hy);
    c.arc(X(-0.151), hy, rh, 0, Math.PI, false);      // left hand (round the bottom)
    c.lineTo(X(-0.155), Y(0.236));
    c.quadraticCurveTo(X(-0.153), Y(0.196), X(-0.113), Y(0.196));
    c.lineTo(X(0.113), Y(0.196));
    c.quadraticCurveTo(X(0.153), Y(0.196), X(0.155), Y(0.236));
    c.lineTo(X(0.18), hy);
    c.arc(X(0.151), hy, rh, 0, Math.PI, false);       // right hand
    c.lineTo(X(0.112), Y(0.27));
    c.lineTo(X(0.095), Y(0.53));
    c.closePath(); c.fill();
    // head
    c.beginPath(); c.arc(x, Y(0.085), 0.085 * h, 0, TAU); c.fill();
  }
  function drawPeople(c) { for (const P of L.people) person(c, P.x, L.feet, P.h, P.col, P.k); }

  function drawNetwork(c) {
    const layers = netNodes();
    c.strokeStyle = C.inkSoft; c.lineWidth = 1.3;
    for (let l = 0; l + 1 < layers.length; l++) for (const a of layers[l]) for (const z of layers[l + 1]) {
      const dx = z.x - a.x, dy = z.y - a.y, d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d;
      c.beginPath(); c.moveTo(a.x + ux * (a.r + 1.5), a.y + uy * (a.r + 1.5)); c.lineTo(z.x - ux * (z.r + 1.5), z.y - uy * (z.r + 1.5)); c.stroke();
    }
    for (const n of layers[layers.length - 1]) {   // outputs
      c.strokeStyle = C.inkSoft; c.lineWidth = 1.5;
      c.beginPath(); c.moveTo(n.x + n.r + 3, n.y); c.lineTo(n.x + n.r + 27, n.y); c.stroke();
      c.fillStyle = C.ink; c.beginPath(); c.moveTo(n.x + n.r + 36, n.y); c.lineTo(n.x + n.r + 25, n.y - 5.5); c.lineTo(n.x + n.r + 25, n.y + 5.5); c.closePath(); c.fill();
    }
    for (const layer of layers) for (const n of layer) { c.fillStyle = n.col; c.beginPath(); c.arc(n.x, n.y, n.r, 0, TAU); c.fill(); }
  }

  /* a spur gear: 12 teeth, a rim, six spokes with windows (real holes), a dark hub with a keyed bore */
  function drawGear(c, rot) {
    const G = L.gear, R = G.R, n = G.n, a = TAU / n, Rr = R * 0.83;
    c.save(); c.translate(G.x, G.y); c.rotate(rot || 0);
    c.fillStyle = C.teal;
    c.beginPath();
    for (let i = 0; i < n; i++) {
      const th = i * a;
      if (i === 0) c.moveTo(Rr * Math.cos(th - 0.25 * a), Rr * Math.sin(th - 0.25 * a));
      c.lineTo(R * Math.cos(th - 0.13 * a), R * Math.sin(th - 0.13 * a));
      c.arc(0, 0, R, th - 0.13 * a, th + 0.13 * a, false);
      c.lineTo(Rr * Math.cos(th + 0.25 * a), Rr * Math.sin(th + 0.25 * a));
      c.arc(0, 0, Rr, th + 0.25 * a, th + 0.75 * a, false);
    }
    c.closePath();
    const r1 = 0.4 * R, r2 = 0.66 * R, ws = 0.085 * R, o1 = Math.asin(ws / r1), o2 = Math.asin(ws / r2);
    for (let j = 0; j < 6; j++) {
      const m = j * TAU / 6 + TAU / 12;
      c.moveTo(r2 * Math.cos(m + o2), r2 * Math.sin(m + o2));
      c.arc(0, 0, r2, m + o2, m + TAU / 6 - o2, false);
      c.lineTo(r1 * Math.cos(m + TAU / 6 - o1), r1 * Math.sin(m + TAU / 6 - o1));
      c.arc(0, 0, r1, m + TAU / 6 - o1, m + o1, true);
      c.closePath();
    }
    c.fill('evenodd');
    // the hub boss with a keyed bore (a hole)
    const rb = 0.13 * R, kw = 0.04 * R, kh = 0.06 * R, d = Math.asin(kw / rb);
    c.fillStyle = shade(C.teal, 0.3);
    c.beginPath(); c.arc(0, 0, 0.29 * R, 0, TAU);
    c.moveTo(rb * Math.cos(-Math.PI / 2 + d), rb * Math.sin(-Math.PI / 2 + d));
    c.arc(0, 0, rb, -Math.PI / 2 + d, Math.PI * 1.5 - d, false);
    c.lineTo(-kw, -rb - kh); c.lineTo(kw, -rb - kh); c.closePath();
    c.fill('evenodd');
    c.restore();
  }

  /* the circuit board the gear is locked to: mounting holes with pads, a chip, traces to the edges, components */
  function boardGeo() {
    const B = L.board, cx = B.x + B.w * 0.665, cy = L.gear.y, cs = 30;   // the chip: centre and half-size
    return { B, cx, cy, cs, holes: [[B.x + 20, B.y + 20], [B.x + B.w - 20, B.y + 20], [B.x + 20, B.y + B.h - 20], [B.x + B.w - 20, B.y + B.h - 20]] };
  }
  function drawBoard(c) {
    const g = boardGeo(), B = g.B, cx = g.cx, cy = g.cy, cs = g.cs;
    c.fillStyle = C.purple;
    c.beginPath(); c.roundRect(B.x, B.y, B.w, B.h, B.r);
    for (const [hx, hy] of g.holes) { c.moveTo(hx + 6, hy); c.arc(hx, hy, 6, 0, TAU); }
    c.fill('evenodd');
    // copper pads round the mounting holes
    c.fillStyle = C.mustard;
    c.beginPath();
    for (const [hx, hy] of g.holes) { c.moveTo(hx + 11, hy); c.arc(hx, hy, 11, 0, TAU); c.moveTo(hx + 6, hy); c.arc(hx, hy, 6, 0, TAU); }
    c.fill('evenodd');
    // traces (ink), each ending in a via or leaving the board as a pin
    c.strokeStyle = C.ink; c.lineWidth = 1.7; c.lineJoin = 'round';
    const tr = (pts) => { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.stroke(); };
    const pinY = [-16, -8, 0, 8, 16];
    // right: fan out to the edge and on, as pins
    const ex = B.x + B.w, outY = [-58, -29, 0, 29, 58];
    pinY.forEach((v, i) => tr([[cx + cs + 6, cy + v], [cx + cs + 14, cy + v], [ex - 12, cy + outY[i]], [ex + 20, cy + outY[i]]]));
    // left: into the gear (they run on under it)
    pinY.forEach((v) => tr([[cx - cs - 6, cy + v], [L.gear.x + L.gear.R * 0.55, cy + v]]));
    // top: two to the edge connector, two to the capacitor, one to a via
    const ty = cy - cs - 6;
    tr([[cx - 16, ty], [cx - 16, ty - 22], [cx - 44, ty - 50], [cx - 44, B.y + 26]]);
    tr([[cx - 8, ty], [cx - 8, ty - 26], [cx - 30, ty - 48], [cx - 30, B.y + 26]]);
    tr([[cx + 8, ty], [cx + 8, ty - 30], [cx + 22, ty - 44]]);
    tr([[cx + 16, ty], [cx + 16, ty - 22], [cx + 40, ty - 46]]);
    tr([[cx, ty], [cx, ty - 34]]);
    // bottom: to the resistor, the small chip and two vias
    const by = cy + cs + 6;
    tr([[cx - 16, by], [cx - 16, by + 20], [cx - 34, by + 38], [cx - 34, by + 52]]);
    tr([[cx - 8, by], [cx - 8, by + 40]]);
    tr([[cx + 8, by], [cx + 8, by + 22], [cx + 26, by + 40], [cx + 26, by + 50]]);
    tr([[cx + 16, by], [cx + 16, by + 16], [cx + 46, by + 46], [cx + 46, by + 88]]);
    tr([[cx, by], [cx, by + 28]]);
    // vias and pin ends
    const vias = [[cx, ty - 34], [cx + 22, ty - 44], [cx - 8, by + 40], [cx, by + 28], [cx + 46, by + 88]];
    c.fillStyle = C.paperWhite;
    for (const [vx, vy] of vias) { c.beginPath(); c.arc(vx, vy, 3.6, 0, TAU); c.fill(); }
    for (const v of outY) { c.beginPath(); c.arc(ex + 22, cy + v, 3.4, 0, TAU); c.fill(); }
    // edge connectors (gold fingers on the top and bottom edges) and components
    c.fillStyle = C.mustard;
    for (let i = 0; i < 4; i++) { c.beginPath(); c.rect(cx - 51 + i * 10, B.y + 7, 6, 17); c.fill(); }
    for (let i = 0; i < 3; i++) { c.beginPath(); c.rect(B.x + 46 + i * 10, B.y + B.h - 24, 6, 17); c.fill(); }
    c.beginPath(); c.rect(cx + 30, ty - 62, 26, 14); c.fill();                 // capacitor
    c.fillStyle = C.coral; c.beginPath(); c.rect(cx - 42, by + 50, 16, 26); c.fill();   // resistor
    c.fillStyle = shade(C.purple, 0.38); c.beginPath(); c.rect(cx + 14, by + 50, 26, 22); c.fill();  // small chip
    // the chip: pins, then the body
    c.strokeStyle = C.ink; c.lineWidth = 1.6;
    c.beginPath();
    for (const v of pinY) {
      c.moveTo(cx + cs, cy + v); c.lineTo(cx + cs + 6, cy + v); c.moveTo(cx - cs, cy + v); c.lineTo(cx - cs - 6, cy + v);
      c.moveTo(cx + v, cy - cs); c.lineTo(cx + v, cy - cs - 6); c.moveTo(cx + v, cy + cs); c.lineTo(cx + v, cy + cs + 6);
    }
    c.stroke();
    c.fillStyle = shade(C.purple, 0.38); c.beginPath(); c.roundRect(cx - cs, cy - cs, cs * 2, cs * 2, 4); c.fill();
    c.fillStyle = C.purple; c.beginPath(); c.roundRect(cx - cs + 8, cy - cs + 8, cs * 2 - 16, cs * 2 - 16, 3); c.fill();
    c.fillStyle = C.paperWhite; c.beginPath(); c.arc(cx - cs + 7, cy - cs + 7, 2.6, 0, TAU); c.fill();
  }

  /* ======================= draw-on wrappers (ink, hatching, flood) ======================= */
  const heroes = EF.heroes = {
    L, netNodes, boardGeo,
    people: (ctx, prog, o = {}) => BP.drawOn(ctx, drawPeople, prog, Object.assign({ skin: false, dir: 'right', width: 2, order: 'x', spread: 0.6 }, o)),
    network: (ctx, prog, o = {}) => BP.drawOn(ctx, drawNetwork, prog, Object.assign({ skin: false, dir: 'right', width: 2, order: 'x', spread: 0.62 }, o)),
    board: (ctx, prog, o = {}) => BP.drawOn(ctx, drawBoard, prog, Object.assign({ skin: false, dir: 'right', width: 2, order: 'x', spread: 0.55 }, o)),
    gear: (ctx, prog, o = {}) => BP.drawOn(ctx, (c) => drawGear(c, o.rot || 0), prog, Object.assign({ skin: false, dir: 'right', width: 2.1, spread: 0.5 }, o)),
  };

  /* ======================= pencil construction marks ======================= */
  const dashDot = [16, 5, 3, 5];
  const guide = (ctx, pts, p, col, a = 0.6, dash) => BP.pen(ctx, pts, F.ease.inOut(p), { color: col, alpha: a, width: 1.1, dash });
  heroes.marks = {
    circle: (ctx, p, pencil) => BP.construction(ctx, L.circle.x, L.circle.y, L.circle.r, p, { color: pencil }),
    crosshair: (ctx, p) => BP.crosshair(ctx, L.cross.x, L.cross.y, L.cross.r, p),
    /* behind the people: the ground line, guides at head, shoulder and hip height, a centre line per figure */
    people(ctx, p, pencil) {
      if (p <= 0) return;
      const y = L.feet, x0 = 66, x1 = 450, top = Math.min(...L.people.map((P) => y - P.h)), h0 = L.people[0].h;
      guide(ctx, [[x0 - 8, top], [x1, top]], F.seg(p, 0.15, 0.7), pencil, 0.5);
      guide(ctx, [[x0 - 8, y - 0.804 * h0], [x1, y - 0.804 * h0]], F.seg(p, 0.25, 0.8), pencil, 0.45);
      guide(ctx, [[x0 - 8, y - 0.47 * h0], [x1, y - 0.47 * h0]], F.seg(p, 0.35, 0.9), pencil, 0.45);
      L.people.forEach((P, i) => guide(ctx, [[P.x, y + 14], [P.x, y - P.h - 14]], F.seg(p, 0.3 + i * 0.1, 0.75 + i * 0.07), pencil, 0.5, dashDot));
      BP.pen(ctx, [[x0 - 6, y], [x1 + 4, y]], F.ease.inOut(F.seg(p, 0, 0.55)), { color: C.ink, width: 1.6 });
    },
    /* the people's dimensions: overall height (left) and the group's spread (below) */
    peopleDims(ctx, p) {
      if (p <= 0) return;
      const y = L.feet, top = Math.min(...L.people.map((P) => y - P.h));
      BP.dim(ctx, [66, y], [66, top], { p: F.seg(p, 0, 0.8), offset: -2 });
      BP.dim(ctx, [L.people[0].x, y], [L.people[3].x, y], { p: F.seg(p, 0.2, 1), offset: -34 });
    },
    /* joint circles on the figures (shoulders, elbows, knees), drawn over the line art; they fade as colour floods */
    joints(ctx, p, pencil, alpha = 0.6) {
      if (p <= 0 || alpha <= 0) return;
      L.people.forEach((P, i) => {
        const q = F.ease.out(F.seg(p, i * 0.12, 0.6 + i * 0.12)); if (q <= 0) return;
        const X = (v) => P.x + v * P.h * P.k, Y = (v) => L.feet - P.h + v * P.h;
        for (const [u, v] of [[-0.135, 0.24], [0.135, 0.24], [-0.14, 0.37], [0.14, 0.37], [-0.05, 0.77], [0.05, 0.77]]) {
          BP.pen(ctx, BP.circlePts(X(u), Y(v), 4.2, 0, TAU, 24), q, { color: pencil, alpha, width: 1 });
        }
      });
    },
    /* behind the network: a centre line per layer */
    network(ctx, p, pencil) {
      if (p <= 0) return;
      const N = L.net;
      N.xs.forEach((x, l) => guide(ctx, [[x, N.cy - 152], [x, N.cy + 152]], F.seg(p, l * 0.12, 0.55 + l * 0.12), pencil, 0.45, dashDot));
      guide(ctx, [[N.xs[0] - 40, N.cy], [N.xs[3] + 60, N.cy]], F.seg(p, 0.3, 0.9), pencil, 0.4, dashDot);
    },
    /* the open input nodes' centre marks (pencil, over the ink) */
    inputs(ctx, p, pencil) {
      if (p <= 0) return;
      netNodes()[0].forEach((n, i) => {
        const q = F.ease.out(F.seg(p, i * 0.15, 0.55 + i * 0.15)), e = 6.5;
        BP.pen(ctx, [[n.x - e, n.y - e], [n.x + e, n.y + e]], q, { color: pencil, alpha: 0.9, width: 1.1 });
        BP.pen(ctx, [[n.x + e, n.y - e], [n.x - e, n.y + e]], q, { color: pencil, alpha: 0.9, width: 1.1 });
      });
    },
    networkDims(ctx, p) {
      if (p <= 0) return;
      const N = L.net, top = N.cy - 2 * N.gap - N.r, bot = N.cy + 2 * N.gap + N.r;
      BP.dim(ctx, [N.xs[0], top], [N.xs[3], top], { p: F.seg(p, 0, 0.75), offset: 22 });
      BP.dim(ctx, [N.xs[0] - N.r, N.cy + 1.5 * N.gap], [N.xs[0] - N.r, N.cy - 1.5 * N.gap], { p: F.seg(p, 0.15, 0.9), offset: 24 });
      BP.dim(ctx, [N.xs[0], bot], [N.xs[2], bot], { p: F.seg(p, 0.3, 1), offset: -22 });
    },
    /* behind the gear: centre lines, the pitch circle, and the big construction arc round the gear and board */
    gear(ctx, p, pencil) {
      if (p <= 0) return;
      const G = L.gear, R = G.R;
      guide(ctx, [[G.x - R - 34, G.y], [G.x + R + 34, G.y]], F.seg(p, 0, 0.5), pencil, 0.55, dashDot);
      guide(ctx, [[G.x, G.y - R - 34], [G.x, G.y + R + 34]], F.seg(p, 0.1, 0.6), pencil, 0.55, dashDot);
      BP.pen(ctx, BP.circlePts(G.x, G.y, R * 0.915, -Math.PI / 2, TAU, 96), F.ease.inOut(F.seg(p, 0.2, 0.8)), { color: pencil, alpha: 0.5, width: 1, dash: [5, 5] });
      BP.pen(ctx, BP.circlePts(G.x + 30, G.y + 8, 262, -Math.PI * 0.74, Math.PI * 0.62, 90), F.ease.inOut(F.seg(p, 0.3, 1)), { color: pencil, alpha: 0.5, width: 1.1 });
    },
    boardDims(ctx, p) {
      if (p <= 0) return;
      const B = L.board;
      BP.dim(ctx, [B.x, B.y + B.h], [B.x + B.w, B.y + B.h], { p: F.seg(p, 0, 0.8), offset: -24 });
      BP.dim(ctx, [B.x + B.w + 30, B.y], [B.x + B.w + 30, B.y + B.h], { p: F.seg(p, 0.2, 1), offset: 0 });
    },
  };

  /* ======================= small pieces on dashed arcs ======================= */
  const rect = (w, h) => [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  const PIECES = {
    bar: { col: C.coral, pts: rect(34, 13) },
    para: { col: C.teal, pts: [[-17, -8], [10, -8], [17, 8], [-10, 8]] },
    rhomb: { col: C.teal, pts: [[-4, -12], [16, -3], [4, 12], [-16, 3]] },
    chip: { col: C.paperWhite, pts: rect(26, 17), pins: true },
    dot: { col: C.paperWhite, circle: 6.5 },
    wedge: { col: C.purple, pts: [[-16, 9], [16, 9], [9, -9], [-5, -9]] },
    trap: { col: C.mustard, pts: [[-15, 8], [15, 8], [9, -8], [-9, -8]] },
    tee: { col: C.mustard, pts: [[-12, -9], [12, -9], [12, -2], [4, -2], [4, 10], [-4, 10], [-4, -2], [-12, -2]] },
    usb: { col: C.paperWhite, pts: rect(14, 24), cap: true },
    mustardBar: { col: C.mustard, pts: rect(28, 12) },
  };
  /* one piece at (x, y): flat colour, an ink outline. s: scale, rot: radians, a: alpha */
  heroes.piece = (ctx, kind, x, y, s = 1, rot = 0, a = 1) => {
    const K = PIECES[kind]; if (!K || s <= 0.01 || a <= 0) return;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.globalAlpha *= a;
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    ctx.beginPath();
    if (K.circle) ctx.arc(0, 0, K.circle, 0, TAU); else { F.line(ctx, K.pts); ctx.closePath(); }
    ctx.fillStyle = K.col; ctx.fill();
    ctx.strokeStyle = F.rgba(C.ink, 0.92); ctx.lineWidth = 1.8 / s; ctx.stroke();
    ctx.lineWidth = 1.3 / s; ctx.beginPath();
    if (K.circle) { const r = K.circle * 0.55; ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); }
    if (K.pins) for (let i = -1; i <= 1; i++) { ctx.moveTo(i * 7, -8.5); ctx.lineTo(i * 7, -13); ctx.moveTo(i * 7, 8.5); ctx.lineTo(i * 7, 13); }
    if (K.cap) { ctx.rect(-4, -12, 8, 6); }
    ctx.stroke();
    ctx.restore();
  };
  /* pieces travelling one dashed arc: the dashes draw on ahead of the first piece and stay; each piece grows out of
     the source drawing, travels eased, and sinks into the target. flights: [{kind, t0, dur, rot}] in film seconds */
  heroes.arc = (ctx, t, a, z, bend, flights, o = {}) => {
    const P = BP.arcPath(a, z, bend);
    let lead = 0;
    for (const f of flights) lead = Math.max(lead, F.ease.inOut(F.seg(t, f.t0, f.t0 + f.dur)));
    if (o.trail !== undefined) lead = Math.max(lead, o.trail);
    if (lead > 0) BP.dashed(ctx, P, lead, { width: 1.9, dash: [7, 6], color: C.inkSoft, alpha: 0.95, headSize: 10 });
    for (const f of flights) {
      const u = F.seg(t, f.t0, f.t0 + f.dur); if (u <= 0 || u >= 1) continue;
      const e = F.ease.inOut(u), h = BP.along(P, e);
      const s = F.ease.out(F.seg(u, 0, 0.16)) * (1 - F.ease.in(F.seg(u, 0.86, 1)) * 0.75);
      const al = F.seg(u, 0, 0.08) * (1 - F.seg(u, 0.9, 1));
      heroes.piece(ctx, f.kind, h.x, h.y, s * (o.size || 1.35), (f.rot || 0) + (f.spin || 0.5) * (e - 0.5), al);
    }
    return P;
  };

  /* ======================= the beat ======================= */
  const CAPTION = 'Every frame is drawn by code. The voice is mine, cloned.';
  EF.beats['opening'] = {
    draw(ctx, b) {
      const t = b.t, s0 = b.start, T = b.sheet, M = heroes.marks;
      const cP = b.cue('n1', 'people'), cA = b.cue('n1', 'AI'), cT = b.cue('n1', 'tech');
      // 1. the blank sheet's first marks: a construction circle and a crosshair (the first 0.9 s)
      M.circle(ctx, b.seg(s0 + 0.04, s0 + 0.86), T.pencil);
      M.crosshair(ctx, b.seg(s0 + 0.18, s0 + 0.9));
      // 2. pencil construction, each drawing's just before its ink
      M.people(ctx, b.seg(s0 + 0.2, s0 + 1.0), T.pencil);
      M.network(ctx, b.seg(cP - 0.1, cP + 0.7), T.pencil);
      M.gear(ctx, b.seg(cA - 0.15, cA + 0.85), T.pencil);
      // 3. the three drawings, left to right: ink before the word, colour on it
      const rot = (TAU / L.gear.n) * F.ease.inOut(b.seg(cT + 0.1, cT + 1.3));
      // the eased flood starts 0.1 s before the word's first sound, so colour is visibly arriving as it is heard
      // and is all in by about the word's end (each word lasts about 0.44 s)
      const onWord = (c) => b.seg(c - 0.1, c + 0.5);
      heroes.people(ctx, { line: b.seg(s0 + 0.3, cP - 0.12), fill: onWord(cP) });
      heroes.network(ctx, { line: b.seg(cP + 0.06, cA - 0.12), fill: onWord(cA) });
      heroes.board(ctx, { line: b.seg(cA + 0.42, cT - 0.12), fill: onWord(cT) });
      heroes.gear(ctx, { line: b.seg(cA + 0.06, cT - 0.42), fill: onWord(cT) }, { rot });
      M.joints(ctx, b.seg(s0 + 0.7, cP + 0.2), T.pencil, 0.6 * (1 - b.seg(cP - 0.1, cP + 0.4)));
      M.inputs(ctx, b.seg(cP + 0.3, cA - 0.2), T.pencil);
      M.peopleDims(ctx, b.seg(cP - 0.35, cP + 0.55));
      M.networkDims(ctx, b.seg(cA - 0.45, cA + 0.5));
      M.boardDims(ctx, b.seg(cT - 0.55, cT + 0.45));
      // 4. dashed arcs carry pieces between the drawings (frame B-1)
      heroes.arc(ctx, t, [318, 206], [516, 220], 0.32, [
        { kind: 'bar', t0: cP + 0.3, dur: 1.25, rot: -0.35 }, { kind: 'para', t0: cP + 0.68, dur: 1.25, rot: 0.1 },
        { kind: 'mustardBar', t0: cT + 0.55, dur: 1.3, rot: -0.2 }]);
      heroes.arc(ctx, t, [786, 258], [1012, 196], 0.3, [
        { kind: 'chip', t0: cA + 0.45, dur: 1.3, rot: -0.15 }, { kind: 'rhomb', t0: cA + 0.78, dur: 1.3 },
        { kind: 'dot', t0: cA + 1.1, dur: 1.2 }, { kind: 'usb', t0: cT + 0.3, dur: 1.35, rot: -0.6 }]);
      heroes.arc(ctx, t, [700, 448], [868, 424], -0.34, [
        { kind: 'wedge', t0: cA + 0.55, dur: 1.2, rot: 0.15 }, { kind: 'trap', t0: cA + 0.92, dur: 1.2 },
        { kind: 'tee', t0: cT + 0.45, dur: 1.25, rot: 0.25 }]);
      heroes.arc(ctx, t, [516, 270], [339, 248], 0.26, [{ kind: 'trap', t0: cT + 0.2, dur: 1.4, rot: 0.3 }]);
      // 5. the caption
      const size = Math.min(38, Math.floor(38 * 1080 / BP.measure(ctx, CAPTION, 38, 700)));
      BP.label(ctx, CAPTION, b.W / 2, 642, b.seg(s0 + 0.62, s0 + 1.25), { size, weight: 700, align: 'center', color: C.ink });
    },
    cues(b, cue) {
      cue(b.cue('n1', 'people'), 'pop', 'n1');
      cue(b.cue('n1', 'AI'), 'pop', 'n1');
      cue(b.cue('n1', 'tech'), 'pop', 'n1');
    },
  };
})();
