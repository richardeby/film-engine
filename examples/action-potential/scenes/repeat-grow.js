/* scenes/repeat-grow.js: WHAT YOU RUN ON REPEAT IS THE YOU THAT YOU GROW.
   Verse 3, lines 77-78 and the pickup of the final hook, one shot of 3 bars (207.97-213.17 s). A running track at night,
   seen from above at an angle, a young tree in the middle of the loop, the city on the horizon.
     77 "whatever you run on repeat is the you that you grow,"
        the runner is out on another lap of the oval, at a readable pace (about one lap per two bars: from the far side,
        round the left bend and down the home straight to the line); the worn lane brightens behind them, every rep
        cuts the path deeper (a new glowing ring round the track, one on the beat mid-bar, one on "grow") and grows the
        tree a stage; on "grow" they pull up at the line and the tree blooms in full light. The motion smear is only
        on the burst.
     78 "all or nothin', cross the line, now go!"
        "all or nothin'": the runner sets at the gold line (the threshold), the charge climbing the tree in steps on
        the beats; "cross": they burst across it, the line flashes, the tree fires gold from the roots to every tip
        and a gold ring races round the track; "now go!": the runner launches out of the loop to the right.
     79 (pickup, "Action po-" before the cut) the gold signal loops the track faster and faster, the rings pulse out
        on the beats and the light builds to the cut into the final hook (the skeleton's zap at 213.17).
   Gold (AP.SIGNAL) is only the threshold line and the firing. On-screen text: none. Uses AP.pkgE (draft-page.js). */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2, GOLD = AP.SIGNAL;

  let C = null;
  const onFrame = (s) => Math.round(s * 24) / 24;
  const cues = (b) => C || (C = {
    start: onFrame(AP.rangeOf('repeat-grow')[0]), run: onFrame(b.cue(77, 'run')), repeat: onFrame(b.cue(77, 'repeat')), grow: onFrame(b.cue(77, 'grow')),
    all: onFrame(b.cue(78, 'all')), nothin: onFrame(b.cue(78, "nothin'")), cross: onFrame(b.cue(78, 'cross')),
    line: onFrame(b.cue(78, 'line')), now: onFrame(b.cue(78, 'now')), go: onFrame(b.cue(78, 'go')),
    action: onFrame(b.cue(79, 'action')), end: onFrame(AP.rangeOf('repeat-grow')[1]),
    beats: b.T.beats.filter((x) => x > AP.rangeOf('repeat-grow')[0] - 0.01 && x < AP.rangeOf('repeat-grow')[1] + 0.01),
  });

  /* ---------------------------------------------------------------- the track */
  const TX = 640, TY = 320, RX = 318, RY = 114;           // the lane's centre ellipse
  const RIN = 0.8, ROUT = 1.2;                           // the track's inner and outer edge (x the lane ellipse)
  const HZ = 166;                                        // the horizon
  const at = (th, r = 1) => [TX + RX * r * Math.cos(th), TY + RY * r * Math.sin(th)];
  const depth = (th) => 0.78 + 0.22 * (0.5 + 0.5 * Math.sin(th));      // 1 at the front, smaller at the back
  /* the runner's angle, clockwise (seen from above). They are already running at the cut, part-way round a lap: a
     steady pace of about one lap per two bars (RUN_LAPS of a lap in the bar before "grow"), then they ease to a stop
     at the set spot, just short of the line, ON "grow" */
  const TH0 = Math.PI / 2, TH_SET = Math.PI / 2 - 2 * TAU + 0.2;
  const RUN_LAPS = 0.43, TH_START = TH_SET + RUN_LAPS * TAU;
  const U_BRAKE = 0.7, A_RUN = 2 / (1 + U_BRAKE);        // steady to 70% of the run, then a constant brake to a stop
  function runDone(t, c) {                               // 0..1: how much of the run is behind them
    const u = K.seg(t, c.start, c.grow);
    if (u <= U_BRAKE) return A_RUN * u;
    const v = u - U_BRAKE;
    return A_RUN * (u - v * v / (2 * (1 - U_BRAKE)));
  }
  function lapAngle(t, c) { return K.lerp(TH_START, TH_SET, runDone(t, c)); }
  const RUN_RATE = A_RUN * (TH_START - TH_SET);          // rad per unit of u at the steady pace

  /* ---------------------------------------------------------------- the tree (a constant shape; growth reveals it) */
  let TREE = null;
  const tree = () => TREE || (TREE = (() => {
    const r = K.rng(2024), out = [];
    // depth-first, so a branch always comes after its parent
    const grow = (x, y, a, len, w, d, birth, parent) => {
      const br = { x, y, len, w, d, birth, id: out.length, a, parent };
      out.push(br);
      if (d >= 5) { br.tip = true; return; }
      const n = d >= 1 && r() < 0.3 ? 3 : 2, x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      for (let k = 0; k < n; k++) {
        const spread = n === 3 ? (k - 1) * 0.5 : (k ? 1 : -1) * (0.36 + 0.14 * r());
        const ca = K.lerp(a + spread + (r() - 0.5) * 0.1, -Math.PI / 2, 0.14);      // a pull upward keeps the crown round
        grow(x2, y2, ca, len * (0.7 + 0.08 * r()), w * 0.66, d + 1, (d + 1) / 6 + 0.04 * r(), br.id);
      }
    };
    grow(TX, TY + 6, -Math.PI / 2, 74, 19, 0, 0, -1);
    return out;
  })());
  function growth(t, c) {
    const l1 = c.start + (c.grow - c.start) * 0.5;
    return 0.22 + 0.33 * K.ease.out(K.seg(t, l1 - 0.05, l1 + 0.3)) + 0.45 * K.ease.back(K.seg(t, c.grow - 0.05, c.grow + 0.32), 1.3) + 0.03 * Math.sin(t * 3);
  }
  function drawTree(ctx, b, c) {
    const t = b.t, G = Math.min(1.04, growth(t, c)), T = tree();
    // the charge: gold climbs the trunk in steps on the beats of "all or nothin'", then fires through it all on "cross"
    const stepBeats = c.beats.filter((x) => x > c.all - 0.05 && x < c.cross);
    let charge = 0;
    stepBeats.forEach((x, i) => { charge = Math.max(charge, (i + 1) / (stepBeats.length + 1) * K.ease.out(K.seg(t, x, x + 0.12))); });
    charge *= 1 - K.seg(t, c.cross, c.cross + 0.05);
    const fire = t >= c.cross ? 1 : 0, fireAge = t - c.cross;
    // in the build after "go", the crown flashes gold on every beat, stronger each time
    let pulse = 0;
    for (const bt of c.beats) if (bt > c.go - 0.05 && t >= bt) pulse = Math.max(pulse, Math.exp(-(t - bt) / 0.16) * (0.35 + 0.5 * K.seg(bt, c.go, c.end)));
    const sway = (d) => 0.02 * d * Math.sin(t * 1.6 + d);
    ctx.save(); ctx.lineCap = 'round';
    // this frame's positions, parents first (nothing is stored on the shared tree)
    const pos = new Array(T.length);
    for (const br of T) {
      const g = K.clamp((G - br.birth) * 6);
      const a = br.a + sway(br.d), len = br.len * K.ease.out(g);
      const P0 = br.parent >= 0 ? pos[br.parent].p1 : [br.x, br.y];
      const x2 = P0[0] + Math.cos(a) * len, y2 = P0[1] + Math.sin(a) * len;
      pos[br.id] = { p1: [x2, y2], g };
      if (g <= 0) continue;
      // gold that has climbed this far (the charge) and the firing (a front racing up from the roots)
      const level = (TY + 6 - P0[1]) / 230;
      const firing = fire ? K.clamp(1 - Math.abs(fireAge * 3.2 - br.d / 5) * 2.2) + Math.exp(-fireAge / 0.9) * 0.35 : 0;
      const gold = Math.max(level < charge * 0.9 ? 0.85 : 0, firing, 0.8 * pulse);
      const base = K.mixHex('#4a2f8a', '#9a6cf0', br.d / 5);
      ctx.strokeStyle = K.mix(base, GOLD, gold);
      ctx.lineWidth = Math.max(1.5, br.w * (0.6 + 0.4 * g));
      ctx.beginPath(); ctx.moveTo(P0[0], P0[1]); ctx.lineTo(x2, y2); ctx.stroke();
      ctx.strokeStyle = K.rgba(gold > 0.3 ? '#fff6d0' : '#d8c0ff', 0.45 + 0.4 * gold); ctx.lineWidth = Math.max(1, br.w * 0.22);
      ctx.beginPath(); ctx.moveTo(P0[0] - br.w * 0.18, P0[1]); ctx.lineTo(x2 - br.w * 0.12, y2); ctx.stroke();
    }
    // the crown: rounded puffs of light at the tips and the last forks (flat, layered: shade, colour, highlight).
    // Buds before "grow", a full crown after; gold while the tree fires; a breath on every beat
    const bloom = K.ease.back(K.seg(t, c.grow - 0.02, c.grow + 0.35), 1.8);
    const firing = Math.max(fire ? Math.exp(-Math.max(0, fireAge - 0.3) / 0.5) * K.seg(fireAge, 0.2, 0.32) : 0, pulse);
    const puffs = [];
    for (const br of T) {
      if (br.d < 4) continue;
      const g = pos[br.id].g;
      if (g <= 0.15) continue;
      const [x, y] = pos[br.id].p1, h = K.clamp((TY - y) / 260);
      const rr = (br.tip ? 1 : 0.8) * (3 + (10 + 6 * K.hash(br.id, 3)) * bloom) * (0.6 + 0.4 * g) * (1 + 0.12 * b.beat.kick * bloom);
      const accent = K.hash(br.id, 4);
      const col = accent < 0.12 ? '#ffb26b' : accent < 0.24 ? '#7fd3ff' : K.mixHex('#9a5cf0', '#ff8fd0', h);
      puffs.push({ x, y, rr, col });
    }
    for (const q of puffs) { ctx.fillStyle = K.mix('#2a1460', GOLD, 0.6 * firing); ctx.beginPath(); ctx.arc(q.x + 2, q.y + 3, q.rr * 1.08, 0, TAU); ctx.fill(); }
    for (const q of puffs) { ctx.fillStyle = K.mix(q.col, GOLD, 0.85 * firing); ctx.beginPath(); ctx.arc(q.x, q.y, q.rr, 0, TAU); ctx.fill(); }
    for (const q of puffs) { ctx.fillStyle = K.mix(K.mixHex(q.col, '#ffffff', 0.55), '#fff6d0', firing); ctx.beginPath(); ctx.arc(q.x - q.rr * 0.3, q.y - q.rr * 0.32, q.rr * 0.42, 0, TAU); ctx.fill(); }
    if (bloom > 0.01) for (let k = 0; k < puffs.length; k += 3) K.dot(ctx, puffs[k].x, puffs[k].y, puffs[k].rr * 1.8, firing > 0.1 ? GOLD : puffs[k].col, 0.22 * K.clamp(bloom));
    ctx.restore();
    return { charge, bloom };
  }

  /* ---------------------------------------------------------------- the runner */
  const LOOK = { shirt: '#ff5fa2', fore: '#7a4a35', pants: '#2a2a7a', skin: '#7a4a35', shoe: '#7fd3ff', hair: '#120a20', hairStyle: 'crop', rim: '#fff1c9' };
  function runPose(ph, sprint) {
    const sw = Math.sin(ph), cw = Math.cos(ph);
    const leg = (s, c2) => [0.15 + 0.75 * s, 0.35 + 1.05 * K.clamp(0.5 - 0.5 * c2 + 0.3 * (s < 0 ? -s : 0))];
    return { lean: 0.22 + 0.12 * sprint, head: -0.12,
      legs: [leg(sw, cw), leg(-sw, -cw)],
      arms: [[-0.85 * sw, 1.6], [0.85 * sw, 1.6]] };
  }
  // the set position: front foot under the hips, back leg long, shoulders over the hands, hands on the track
  const SET = { lean: 1.78, head: -0.35, legs: [[1.0, 1.2], [-0.35, 0.5]], arms: [[0.0, 0.0], [0.06, 0.0]] };
  function blend(A, B, u) {
    const l = (a, z) => K.lerp(a, z, u), pair = (p, q) => [l(p[0], q[0]), l(p[1], q[1])];
    return { lean: l(A.lean, B.lean), head: l(A.head, B.head), legs: [pair(A.legs[0], B.legs[0]), pair(A.legs[1], B.legs[1])], arms: [pair(A.arms[0], B.arms[0]), pair(A.arms[1], B.arms[1])] };
  }
  /* where the runner is and how they move at time t: {x, y, s, dir, pose, speed, gone} */
  function runnerAt(t, c) {
    const circ = 2 * Math.PI * Math.sqrt((RX * RX + RY * RY) / 2);
    if (t < c.cross) {
      const th = lapAngle(t, c), dTh = (lapAngle(t + 0.02, c) - th) / 0.02;
      const [x, y] = at(th), s = 132 * depth(th), dist = (TH_START - th) / TAU * circ;
      const ph = dist / (2.2 * 132) * TAU;             // about three steps a second at the steady pace
      const moving = K.clamp(Math.abs(dTh) / (0.85 * RUN_RATE / (c.grow - c.start)));
      const dir = Math.sin(th) >= 0 ? 1 : -1;          // front straight: moving right; back straight: moving left
      const setU = K.ease.inOut(K.seg(t, c.grow + 0.05, c.all + 0.12));
      let pose = runPose(ph, 0);
      pose = blend(pose, runPose(0, 0), 1 - moving);
      pose = blend(pose, SET, setU);
      return { x, y, s, dir, pose, speed: 0, th };      // speed 0: no motion smear on the lap (it is for the burst)
    }
    // the burst: across the line and out of the loop to the right, coming a little toward us
    const s0 = t - c.cross, [x0, y0] = at(TH_SET);
    const x = x0 + 300 * s0 + 360 * s0 * s0, y = y0 + 16 * s0, sc = 132 * (1 + 0.35 * s0);
    const ph = (300 * s0 + 360 * s0 * s0) / (3.6 * 132) * TAU;
    const pose = blend(SET, runPose(ph, 1), K.ease.out(K.seg(s0, 0, 0.14)));
    return { x, y, s: sc, dir: 1, pose, speed: 1, th: TH_SET, gone: x > W + 160 };
  }
  function drawRunner(ctx, b, c, q, alpha = 1, glow = 0) {
    if (q.gone) return;
    const E = AP.pkgE;
    const P = Object.assign({ x: q.x, s: q.s, dir: q.dir, view: 'side' }, q.pose);
    P.y = q.y - E.legDrop(P.legs, q.s) * (1 - 0.0) + 2;
    // the set position: hands to the ground (lower the hips so the hands touch)
    const R = E.rig(P);
    // the shadow on the track
    ctx.save(); ctx.globalAlpha = 0.35 * alpha; ctx.fillStyle = '#0c0628';
    ctx.beginPath(); ctx.ellipse(q.x, q.y + 3, q.s * 0.28, q.s * 0.06, 0, 0, TAU); ctx.fill(); ctx.restore();
    if (glow > 0.01) K.glow(ctx, R.shC[0], (R.shC[1] + q.y) / 2, q.s * (0.9 + 0.6 * glow), GOLD, 0.6 * glow);
    E.drawFigure(ctx, R, Object.assign({}, LOOK, { alpha, lx: 0.5, ly: -0.85, rim: glow > 0.3 ? '#fff1a0' : LOOK.rim }));
  }

  /* ---------------------------------------------------------------- the night, the field, the city on the horizon */
  let SK = null;
  function night(ctx, b, c, build) {
    const t = b.t;
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, HZ, [[0, '#1a1048'], [0.6, '#4a2f86'], [1, '#8a5cc0']]);
    ctx.fillRect(0, 0, W, HZ);
    for (let i = 0; i < 46; i++) K.dot(ctx, K.hash(i, 41) * W, K.hash(i, 42) * (HZ - 50), 1.4 + 1.8 * K.hash(i, 43), '#ffffff', 0.3 + 0.35 * (0.5 + 0.5 * Math.sin(t * (1.1 + 2 * K.hash(i, 44)) + i)));
    if (!SK) SK = [AP.pkgE.skyline(97, -20, W + 20, HZ, 40, 110, 30, 70), AP.pkgE.skyline(98, -20, W + 20, HZ, 18, 56, 40, 90)];
    AP.pkgE.drawSkyline(ctx, SK[0], '#3e2b80', '#ffd9a0', t, 0.25 + 0.4 * build, 0.6 + 0.4 * build);
    AP.pkgE.drawSkyline(ctx, SK[1], '#2a1c5e', '#ffcf86', t, 0.3 + 0.4 * build, 0.9, 'rgba(210,180,255,0.5)');
    // the field
    ctx.fillStyle = K.lin(ctx, 0, HZ, 0, H, [[0, '#3a2672'], [0.35, '#2a1a58'], [1, '#140a32']]);
    ctx.fillRect(0, HZ, W, H - HZ);
    ctx.fillStyle = 'rgba(255,220,200,0.25)'; ctx.fillRect(0, HZ, W, 1.5);
    // soft rolling stripes of grass light, drifting slowly (depth)
    for (let k = 0; k < 5; k++) {
      const y = HZ + 22 + k * 50, off = K.fract(t * 0.02 + k * 0.3) * 200;
      ctx.fillStyle = 'rgba(176,124,255,0.05)'; ctx.fillRect(-200 + off, y, W + 400, 14 + k * 4);
    }
  }
  function drawTrack(ctx, b, c, rings, crossFlash) {
    const t = b.t;
    // the growth rings round the track, one per rep: the path cut deeper
    rings.forEach((rg, i) => {
      const r = ROUT + 0.08 + 0.09 * i, a = rg * (0.55 + 0.25 * b.beat.kick);
      if (a <= 0.01) return;
      ctx.strokeStyle = K.rgba(['#7fd3ff', '#ff8fd0', '#b07cff'][i % 3], a); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(TX, TY, RX * r, RY * r, 0, 0, TAU); ctx.stroke();
      ctx.strokeStyle = K.rgba('#ffffff', 0.4 * a); ctx.lineWidth = 1.2; ctx.stroke();
    });
    // the track: a deep plum band with lane lines
    ctx.fillStyle = K.lin(ctx, 0, TY - RY * ROUT, 0, TY + RY * ROUT, [[0, '#5a2a6e'], [1, '#8a3a7a']]);
    ctx.beginPath(); ctx.ellipse(TX, TY, RX * ROUT, RY * ROUT, 0, 0, TAU); ctx.ellipse(TX, TY, RX * RIN, RY * RIN, 0, 0, TAU, true); ctx.fill();
    ctx.fillStyle = K.lin(ctx, 0, TY - RY * RIN, 0, TY + RY * RIN, [[0, '#2c1d5c'], [1, '#3e2870']]);
    ctx.beginPath(); ctx.ellipse(TX, TY, RX * RIN, RY * RIN, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(255,225,240,0.5)'; ctx.lineWidth = 1.4;
    for (const r of [RIN, 0.93, 1.07, ROUT]) { ctx.beginPath(); ctx.ellipse(TX, TY, RX * r, RY * r, 0, 0, TAU); ctx.stroke(); }
    // the worn lane where the runner runs: it brightens as they run
    const worn = runDone(t, c);
    ctx.strokeStyle = K.rgba('#ff9fd0', 0.18 + 0.35 * worn); ctx.lineWidth = 10 + 6 * worn;
    ctx.beginPath(); ctx.ellipse(TX, TY, RX, RY, 0, 0, TAU); ctx.stroke();
    // the gold line: the threshold, across the track at the front
    const [ax, ay] = at(TH0, RIN - 0.02), [bx, by] = at(TH0, ROUT + 0.02);
    const wake = K.seg(t, c.all - 0.1, c.all + 0.2), f = crossFlash;
    ctx.save(); ctx.lineCap = 'round';
    ctx.shadowColor = GOLD; ctx.shadowBlur = 12 + 26 * Math.max(wake * (0.5 + 0.5 * b.beat.kick), f);
    ctx.strokeStyle = K.mix(GOLD, '#ffffff', f); ctx.lineWidth = 7 + 5 * f;
    ctx.beginPath(); ctx.moveTo(ax, ay); ctx.lineTo(bx, by); ctx.stroke();
    ctx.restore();
    if (f > 0.01) K.glow(ctx, (ax + bx) / 2, (ay + by) / 2, 120 + 160 * (1 - f), GOLD, 0.9 * f);
  }

  /* ---------------------------------------------------------------- the scene */
  AP.scenes['repeat-grow'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t;
      const build = K.seg(t, c.go, c.end);                       // the riser into the final hook
      night(ctx, b, c, build);
      // rep rings: one on the beat halfway through the run, the second on "grow"
      const l1 = c.start + (c.grow - c.start) * 0.5;
      const rings = [K.ease.out(K.seg(t, l1 - 0.02, l1 + 0.2)), K.ease.out(K.seg(t, c.grow - 0.02, c.grow + 0.2))];
      const crossFlash = t >= c.cross ? Math.exp(-(t - c.cross) / 0.3) : 0;
      drawTrack(ctx, b, c, rings, crossFlash);
      // the gold ring racing round the track from the line when it is crossed; then the looping signal, faster and faster
      const comet = (head, sgn, alpha, n, size) => {
        if (alpha <= 0.01) return;
        for (let k = 0; k < n; k++) { const [x, y] = at(head - sgn * k * 0.07); K.dot(ctx, x, y, size * (1 - k / (n + 4)), k === 0 ? '#ffffff' : GOLD, alpha * (1 - k / n)); }
      };
      if (t >= c.cross) {
        // two gold fronts race both ways round the track from the line and meet at the far side
        const s = t - c.cross, sp = Math.min(Math.PI, 5.5 * s);
        for (const sgn of [1, -1]) comet(TH0 + sgn * sp, sgn, 1 - K.seg(s, 0.62, 0.85), 14, 15);
      }
      if (t >= c.go) {
        // then the signal loops the track, faster and faster, into the hook
        const s = t - c.go;
        comet(TH0 - (4 * s + 6 * s * s), -1, K.seg(s, 0, 0.12), 24, 14 + 8 * build);
      }
      // ripples off the track on the beats of the build
      for (const bt of c.beats) {
        if (bt < c.go - 0.05) continue;
        const s = t - bt;
        if (s < 0 || s > 0.6) continue;
        const r = ROUT + 0.1 + 0.9 * K.ease.out(s / 0.6);
        ctx.strokeStyle = K.rgba(GOLD, 0.55 * (1 - s / 0.6) * (0.4 + 0.6 * build)); ctx.lineWidth = 3;
        ctx.beginPath(); ctx.ellipse(TX, TY, RX * r, RY * r, 0, 0, TAU); ctx.stroke();
      }
      // the runner behind or in front of the tree, by which side of the loop they are on
      const q = runnerAt(t, c);
      const glow = Math.max(K.seg(t, c.all, c.cross) * (0.4 + 0.6 * b.beat.kick) * 0.8, t >= c.cross ? Math.exp(-(t - c.cross) / 0.6) : 0);
      const behind = t < c.cross && Math.sin(q.th) < 0;
      // a smear of the last few steps on the burst out of the loop (q.speed is 0 on the lap)
      const smear = (alpha) => { for (let k = 3; k >= 1; k--) { const qq = runnerAt(t - k * 0.035, c); if ((t - k * 0.035 < c.cross) === (t < c.cross)) drawRunner(ctx, b, c, qq, alpha * (0.22 - k * 0.05) * q.speed, 0); } };
      if (behind) { smear(1); drawRunner(ctx, b, c, q, 1, glow); }
      const tr = drawTree(ctx, b, c);
      if (!behind) { smear(1); drawRunner(ctx, b, c, q, 1, glow); }
      // the bloom of the tree on "grow", the firing flash on "cross"
      const gAge = t - c.grow;
      if (gAge >= 0 && gAge < 0.6) K.glow(ctx, TX, TY - 150, 260, '#ff8fd0', 0.6 * (1 - gAge / 0.6));
      if (crossFlash > 0.01) K.glow(ctx, TX, TY - 120, 340, GOLD, 0.55 * crossFlash);
      // sparks rising from the tree, more as the build climbs
      for (let k = 0; k < 24; k++) {
        const u = K.fract(t * (0.35 + 0.5 * K.hash(k, 2)) + K.hash(k, 3)), x = TX + (K.hash(k, 4) - 0.5) * 360 + 14 * Math.sin(t * 2 + k);
        const y = TY - 40 - 260 * u;
        K.dot(ctx, x, y, 3 + 3 * K.hash(k, 5), k % 3 ? '#fff1c9' : GOLD, (0.25 + 0.6 * build + 0.3 * tr.bloom * 0.5) * Math.sin(Math.PI * u));
      }
      K.field(ctx, { seed: 101, n: 22, t, vx: 10, vy: -14 - 20 * b.energy, col: '#fff1c9', alpha: 0.3, size: [0.8, 2.2], wobble: 14 });
      // the last beat before the hook: the light swells toward the cut
      const swell = K.ease.in(K.seg(t, c.end - 0.42, c.end));
      if (swell > 0.01) {
        K.glow(ctx, TX, TY - 60, 500 + 400 * swell, GOLD, 0.5 * swell);
        ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.fillStyle = K.rgba('#fff1c9', 0.3 * swell); ctx.fillRect(0, 0, W, H); ctx.restore();
      }
      K.vignette(ctx, 0.45 * (1 - 0.5 * swell));
    },
  };
})();
