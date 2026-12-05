/* scenes/musicvideo-perform.js [action-potential-lab, Claude, 2026-12-04]: PERFORMANCES, the demo of
   scenes/musicvideo/perform.js (the contract is FIGURE-PERFORM.md). One 16-bar shot on the "Action Potential" beat grid,
   from hook 1's first downbeat (film time START): a small story told by two performance tracks and a crowd.
     bars 1-3    a worker in a hard hat walks in, stops on his mark at a box and picks it up (the lift ON bar 4)
     bars 4-6    he carries it across (the box stays in his hands), sets it down ON bar 7's downbeat, and sighs
     bars 4-9    a friend walks in behind him, stops and waves; the worker turns round; the friend walks up to him
     bar 10      they high-five: the slap ON beat 3, overhead, and the crowd at the back goes up
     bars 11-12  both celebrate, jumping on the beat
     bars 13-16  the worker steps back and sits down on the box he carried; the friend laughs, then a thumbs up
   index.html?scene=musicvideo-perform        the shot (16 bars, about 28 s)
     &debug=1   the marks on the floor, each performer's clip, floor ticks and foot contacts, bones
     &labels=0  no caption
   window.PERFORM_DEMO.build(F, o) makes the tracks without a page, so tools/check_track_node.mjs checks exactly these.
   Everything is a pure function of the frame. SCENE.info().test.from = START: the tools take film times. */
(function () {
  'use strict';
  const q = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
  const DEBUG = q.get('debug') === '1', LABELS = q.get('labels') !== '0';
  const FPS = 24, W = 1280, H = 720, START = 363 / 24, BARS = 16;
  const PI = Math.PI, TAU = PI * 2;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
  const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
  const seg = (t, a, b) => clamp((t - a) / (b - a));
  const lerp = (a, b, t) => a + (b - a) * t;

  /* ================================================================== the story (no page needed) */
  const BOX0 = [-1.2, 0.125, 0.12];      // where the box starts: on the floor in front of the left pallet
  const BOX1 = [0.95, 0.125, -0.05];     // where it is set down: by the right pallet
  const WORKER = { shirt: '#ff8a3d', sleeves: 'long', pants: '#2a2f6e', skin: '#b0714f', hair: '#1a0c14', hairStyle: 'crop', shoes: '#3a2418', build: 1.08 };
  const FRIEND = { shirt: '#43e0ff', sleeves: 'short', pants: '#3a1f5e', skin: '#e0a680', hair: '#2a1830', hairStyle: 'curly', shoes: '#f2e8ff', build: 0.97 };
  /* the worker's hard hat: a prop worn every frame (track option dress), drawn over the head as a dome and a brim */
  function defineHat(F) {
    if (F.PROPS.hardhat) return;
    const U = F.U;
    F.PROPS.hardhat = {
      pts: ['at'],
      draw(ctx, it, X, pass) {
        if (pass === 'rim') return;
        const c = X.p(it.at), r = (it.r || 0.078) * X.px, up = X.p.dir(it.up || [0, 1, 0]), fw = X.p.dir(it.fwd || [1, 0, 0]);
        const ul = Math.hypot(up[0], up[1]) || 1, ang = Math.atan2(up[1] / ul, up[0] / ul) + PI / 2;
        const ca = Math.cos(-ang), sa = Math.sin(-ang), fx = fw[0] * ca - fw[1] * sa;          // forward along the hat's width
        const lx = X.S.light[0] * ca - X.S.light[1] * sa, ly = X.S.light[0] * sa + X.S.light[1] * ca;
        const col = it.col || '#ffcf3a', st = (X.p.view && X.p.view.st) || 0.25;
        ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ang);
        const by = -r * 0.16;
        /* the brim: a flat ellipse round the head, longer at the front */
        ctx.fillStyle = U.mix(col, X.S.shade, 0.42);
        ctx.beginPath(); ctx.ellipse(fx * r * 0.2, by + r * 0.03, r * 1.36, r * (0.12 + 0.3 * st), 0, 0, TAU); ctx.fill();
        /* the dome: shade, then the lit inset toward the light, then the ridge */
        ctx.fillStyle = U.mix(col, X.S.shade, 0.28);
        ctx.beginPath(); ctx.ellipse(0, by, r * 1.1, r * 1.1, 0, PI, TAU); ctx.closePath(); ctx.fill();
        ctx.fillStyle = col;
        ctx.beginPath(); ctx.ellipse(lx * r * 0.1, by + ly * r * 0.06, r * 0.94, r * 0.98, 0, PI, TAU); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = U.mix(col, '#ffffff', 0.45); ctx.lineWidth = Math.max(1, r * 0.13); ctx.lineCap = 'round';
        ctx.beginPath(); ctx.ellipse(fx * r * 0.08, by, r * 0.16, r * 0.98, 0, PI * 1.12, PI * 1.88); ctx.stroke();
        ctx.fillStyle = U.mix(col, X.S.shade, 0.55);
        ctx.fillRect(-r * 1.08, by - r * 0.02, r * 2.16, Math.max(1, r * 0.09));
        ctx.restore();
      },
    };
  }
  const DEMO = window.PERFORM_DEMO = {
    BOX0, BOX1, WORKER, FRIEND,
    /* o: {beat0 (the beat index of hook 1's first downbeat), downbeat (F.downbeat), spb (seconds a beat)} */
    build(F, o) {
      defineHat(F);
      const b0 = o.beat0, opt = { downbeat: o.downbeat, spb: o.spb || 0.434 };
      const props = F.stageProps({ box: { type: 'box', at: BOX0.slice(), size: [0.24, 0.25, 0.28], col: '#e0874e', top: '#ffbd7a' } });
      const pick = F.standFor('pickup', BOX0, 0);                    // where to stand so pickup's box is the box
      const drop = F.standFor('pickup', BOX1, 0, { phase: 1 });      // ... and where it sets it down
      const pm = F.pairMarks('highfive', [drop[0] - 0.22, drop[1]], PI);   // the worker (A) high-fives from the drop spot, facing back
      const seat = F.standFor('sit', BOX1, PI);                      // stand here, facing west, to sit on the box
      const hat = (pose, R) => [{ type: 'hardhat', at: R.head.slice(), up: R.headUp.slice(), fwd: R.headFwd.slice(), r: R.headR, col: '#ffcf3a', depth: -0.045 }];
      const worker = F.track([
        { walkTo: pick, face: 0, speed: 0.3, name: 'walk in' },
        { move: 'pickup', to: 0.5, take: 'box', name: 'pick up' },
        { walkTo: drop, face: 0, speed: 0.27, name: 'carry' },
        { move: 'pickup', from: 0.5, to: 1, put: 'box', name: 'set down' },
        { move: 'sigh', name: 'sigh' },
        { turnTo: PI, name: 'turn round' },
        { pair: 'highfive', role: 'a', at: 36, name: 'high five' },
        { move: 'celebrate', from: -0.25, beats: 8, name: 'celebrate' },
        { stepTo: seat, face: PI, name: 'step back' },
        { move: 'sit', with: 'box', to: 0.4, name: 'sit' },
        { move: 'sit', with: 'box', from: 0.4, to: 0.4, beats: 6, at: 58, blend: 1.25, upper: { move: 'wavehello', mirror: true }, name: 'wave from his seat' },
      ], Object.assign({ at: b0, start: { at: [-3.9, 0.12], face: 0 }, props, seed: 3, name: 'worker', id: 801, dress: hat }, opt));
      const friend = F.track([
        { walkTo: [-0.45, -0.05], face: 0, at: 10, speed: 0.3, name: 'walk in' },
        { move: 'wavehello', beats: 4, on: 'bar', name: 'hey!' },
        { walkTo: pm.b.at, face: pm.b.face, speed: 0.3, name: 'walk up' },
        { pair: 'highfive', role: 'b', at: 36, name: 'high five' },
        { move: 'celebrate', from: -0.25, beats: 8, name: 'celebrate' },
        { move: 'laugh', beats: 3, name: 'laugh' },
        { move: 'thumbsup', lead: 1, to: 0.4, at: 51, name: 'thumbs up' },     // the thumb lands ON beat 52, and stays up
        { turnTo: PI / 2, at: 56, name: 'turn to camera' },
        { move: 'wavehello', beats: 4, on: 'bar', name: 'wave' },
      ], Object.assign({ at: b0, start: { at: [-4.6, -0.05], face: 0 }, props, seed: 8, name: 'friend', id: 802 }, opt));
      /* a few co-workers at the back, in two small groups either side, watching: they go up when the slap lands, and
         again when he sits down */
      const palette = ['#ff3fa4', '#ffd34d', '#b05bff', '#3dffb5', '#ff6f8a', '#7f9bff'];
      const crowd = F.crowdLayout('audience', 31, 3, { cols: 3, gap: 0.72, rowGap: 0.5, z: -1.8, x: -2.45, toward: 1, focus: [0.4, 0.2], jitter: 0.35, turn: 0.1, palette, glass: 0 })
        .concat(F.crowdLayout('audience', 37, 4, { cols: 2, gap: 0.7, rowGap: 0.55, z: -1.75, x: 2.6, toward: 1, focus: [0.4, 0.2], jitter: 0.3, turn: 0.1, palette, glass: 0, first: 10 }));
      F.crowdMoves(crowd, (p) => ['idle', 'talkhands', 'nodyes', 'confident', 'headnod', 'shiftweight', 'idle'][(p.i * 3 + p.col) % 7], { seed: 9 });
      const cheerW = (bp) => {
        const r = bp - b0;
        return Math.max(smooth(seg(r, 37.7, 38.4)) * (1 - smooth(seg(r, 45.5, 47.5))), smooth(seg(r, 50.6, 51.3)) * (1 - smooth(seg(r, 54.5, 56.5))), smooth(seg(r, 59.6, 60.3)));
      };
      for (const p of crowd) p.mix = { move: 'cheer', opts: { up: 0.85 + 0.15 * F.U.hash(p.i, 4), hop: 0.3 + 0.35 * F.U.hash(p.i, 5) }, beats: 2,
        offset: Math.floor(F.U.hash(p.i, 6) * 2) / 2 + (F.U.hash(p.i, 7) - 0.5) * 0.06, w: cheerW };
      F.crowdRelax(crowd);
      return { tracks: [worker, friend], meets: [{ a: worker, b: friend, move: 'highfive', at: b0 + 36 }], props, crowd, from: b0, to: b0 + BARS * 4, spb: opt.spb,
        marks: { pick, drop, seat, pair: pm } };
    },
  };

  /* ================================================================== the page */
  if (typeof document === 'undefined') return;   // in Node (the checker) the story is all there is
  window.AP_DEFER_SCENE = true;
  const load = (src) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error('musicvideo-perform: could not load ' + src));
    document.body.appendChild(s);
  });
  let PROG = null;
  const K = () => window.AP.kit;
  const rgba = (c, a) => K().rgba(c, a);
  const beatIndexAt = (T, t) => { let i = 0; while (i + 1 < T.beats.length && T.beats[i + 1] <= t + 0.02) i++; return i; };

  /* ---- stage pieces, all through the one camera (FIGURE-CROWDS 2) */
  function stagePoly(ctx, cam, pts) { ctx.beginPath(); pts.forEach((p, i) => { const s = cam(p); i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]); }); ctx.closePath(); }
  function stageLine(ctx, cam, a, b) { const p = cam(a), e = cam(b); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(e[0], e[1]); ctx.stroke(); }
  function pool(ctx, cam, x, z, r, col, a) {
    if (a <= 0.003) return;
    const c = cam([x, 0, z]), ex = cam([x + r, 0, z]), ez = cam([x, 0, z + r]);
    const rx = Math.max(2, Math.hypot(ex[0] - c[0], ex[1] - c[1])), ry = Math.max(1.5, Math.abs(ez[1] - c[1]));
    ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.translate(c[0], c[1]); ctx.scale(1, ry / rx);
    ctx.fillStyle = K().rad(ctx, 0, 0, 0, rx, [[0, rgba(col, a)], [0.45, rgba(col, a * 0.45)], [1, rgba(col, 0)]]);
    ctx.fillRect(-rx, -rx, 2 * rx, 2 * rx); ctx.restore();
  }
  /* a box of the set (crates, shelves, posts), drawn with FIGURE's box prop through the stage camera */
  function setBox(ctx, F, cam, S, at, size, col, top, yaw) {
    const X = { p: (p) => cam(p), px: cam.px, S, ro: [0, 0] };
    X.p.view = cam.view; X.p.dir = (d) => { const a = cam([0, 0, 0]), b = cam(d); return [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; };
    F.PROPS.box.draw(ctx, { at, size, col, top, yaw: yaw || 0 }, X, 'fill');
  }
  /* a pallet with a stack of cartons on it (sorted in with the people: FIGURE.drawCrowd items) */
  function palletItem(F, S, x, z, rows, seed) {
    return { at: [x, 0.3, z], draw(ctx, cam) {
      const U = F.U;
      setBox(ctx, F, cam, S, [x, 0.04, z], [0.92, 0.08, 0.72], '#6a3f2c', '#8e5a3c');
      const cols = ['#d97a45', '#e8955a', '#c86a3c', '#efa66a'];
      for (let r = 0; r < rows; r++) for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) {
        if (r === rows - 1 && U.hash(seed * 7 + i * 3 + j, r) < 0.35) continue;
        const k = (seed + r * 4 + i * 2 + j) % 4, w = 0.4, d = 0.32, hgt = 0.27;
        setBox(ctx, F, cam, S, [x - 0.21 + i * 0.42 + (U.hash(seed + r, i + j) - 0.5) * 0.03, 0.08 + hgt / 2 + r * hgt, z - 0.17 + j * 0.34], [w, hgt, d], cols[k], U.mix(cols[k], '#ffe2b8', 0.35), (U.hash(seed * 3 + r, i * 2 + j) - 0.5) * 0.08);
      }
    } };
  }
  /* the warehouse: a back wall of racking full of cartons, lamps overhead, a concrete floor with safety lines */
  function drawSet(ctx, F, pal, cam, b, rel) {
    const kit = K(), U = F.U, kick = b.beat.kick, hit = b.hit, zw = -2.7;
    kit.sky(ctx, pal);
    const S = F.style({ shade: pal.deep, rim: pal.hi, light: [-0.55, -0.83] });
    /* the back wall, the racking (posts, beams, cartons), dimmer and hazier with height */
    ctx.fillStyle = kit.lin(ctx, 0, cam([0, 4, zw])[1], 0, cam([0, 0, zw])[1], [[0, '#1a0628'], [0.6, '#2c0c40'], [1, '#3e1452']]);
    stagePoly(ctx, cam, [[-9, 0, zw], [9, 0, zw], [9, 4.2, zw], [-9, 4.2, zw]]); ctx.fill();
    const bays = [];
    for (let k = -5; k <= 5; k++) bays.push(k * 1.5);
    for (const x of bays) {
      for (let lv = 0; lv < 4; lv++) {
        const y = 0.02 + lv * 0.72;
        for (let i = 0; i < 3; i++) {
          const h = U.hash(Math.round(x * 10) + 40, lv * 7 + i);
          if (h < 0.18) continue;
          const bw = 0.34 + 0.12 * U.hash(i, Math.round(x * 3) + lv), bh = 0.3 + 0.18 * U.hash(i + 9, lv + Math.round(x)), cx = x - 0.48 + i * 0.48;
          const c = ['#7a3a52', '#8e4a4e', '#6e3460', '#9a5648'][Math.floor(h * 4) % 4];
          setBox(ctx, F, cam, S, [cx, y + 0.06 + bh / 2, zw + 0.36], [bw, bh, 0.5], U.mix(c, '#2c0c40', lv * 0.12), U.mix(c, '#ffb3c8', 0.18));
        }
        setBox(ctx, F, cam, S, [x, y + 0.03, zw + 0.36], [1.46, 0.06, 0.62], '#4a1d5c', '#7a3a8c');   // the beam
      }
      for (const dx of [-0.73, 0.73]) setBox(ctx, F, cam, S, [x + dx, 1.5, zw + 0.36], [0.05, 3.0, 0.62], '#5a2470', '#8a4aa0');
    }
    /* haze over the racking, deeper toward the top */
    ctx.fillStyle = kit.lin(ctx, 0, cam([0, 3.2, zw])[1], 0, cam([0, 0.6, zw])[1], [[0, rgba(pal.deep, 0.75)], [1, rgba(pal.deep, 0)]]);
    ctx.fillRect(0, 0, W, Math.max(0, cam([0, 0.6, zw])[1]));
    /* the lamps: warm cones from above, breathing with the beat */
    for (let k = -3; k <= 3; k++) {
      const lx = k * 1.9 + 0.2, top = cam([lx, 3.1, -0.9]), bot = cam([lx, 0, -0.4]);
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      const w0 = 10, w1 = 140 * cam.px / 200;
      ctx.fillStyle = kit.lin(ctx, top[0], top[1], bot[0], bot[1], [[0, rgba(pal.warm, 0.2 + 0.08 * kick)], [1, rgba(pal.warm, 0)]]);
      ctx.beginPath(); ctx.moveTo(top[0] - w0, top[1]); ctx.lineTo(top[0] + w0, top[1]); ctx.lineTo(bot[0] + w1, bot[1]); ctx.lineTo(bot[0] - w1, bot[1]); ctx.closePath(); ctx.fill();
      ctx.restore();
      kit.glow(ctx, top[0], top[1], 60, pal.warm, 0.6 + 0.2 * kick);
      kit.glow(ctx, top[0], top[1], 10, '#fff3d6', 0.95);
    }
    /* the floor: concrete, safety lines, expansion joints, light pools */
    ctx.fillStyle = kit.lin(ctx, 0, cam([0, 0, zw])[1], 0, H, [[0, '#2a0f3a'], [0.5, '#3a1749'], [1, '#1c0828']]);
    stagePoly(ctx, cam, [[-12, 0, zw], [12, 0, zw], [12, 0, 4], [-12, 0, 4]]); ctx.fill();
    ctx.strokeStyle = 'rgba(255,214,240,0.06)'; ctx.lineWidth = 1.5;
    for (let k = -12; k <= 12; k++) stageLine(ctx, cam, [k * 1.2, 0, zw], [k * 1.2, 0, 4]);
    for (let k = 0; k < 6; k++) stageLine(ctx, cam, [-12, 0, zw + 0.3 + k * 1.2], [12, 0, zw + 0.3 + k * 1.2]);
    ctx.strokeStyle = rgba(pal.accent, 0.55); ctx.lineWidth = Math.max(2, 0.03 * cam.px);
    stageLine(ctx, cam, [-12, 0.001, 0.62], [12, 0.001, 0.62]);
    stageLine(ctx, cam, [-12, 0.001, -1.05], [12, 0.001, -1.05]);
    for (let k = -10; k <= 10; k++) { ctx.strokeStyle = rgba(pal.accent, 0.28); stageLine(ctx, cam, [k * 0.6, 0.001, 0.62], [k * 0.6 + 0.25, 0.001, 0.86]); }
    for (let k = -3; k <= 3; k++) pool(ctx, cam, k * 1.9 + 0.2, -0.3, 1.25, pal.warm, 0.2 + 0.08 * kick);
    pool(ctx, cam, 0.35, 0.0, 1.9, pal.glow, 0.12 + 0.1 * hit);
    pool(ctx, cam, -1.3, 0.1, 1.2, pal.glow, 0.08);
  }
  /* ---- debug (&debug=1). Under the figures: each mark (a ring, an arrow the way it faces, its clip and beat; labels
     staggered so close marks stay readable) and floor ticks 0.1 apart in the stage frame round each performer. Over them:
     a dot on every sole point that is on the floor (pink left, blue right: a planted dot must not move against the
     ticks) and each performer's clip, its kind and beats, and whether it is blending in, stepping or absorbed */
  function debugFloor(ctx, F, cam, tracks, bp, b0) {
    const BP = window.BLUEPRINT;
    ctx.save();
    let k = 0;
    for (const T of tracks) for (const m of T.marks) {
      const c = cam([m.at[0], 0, m.at[1]]), d = cam([m.at[0] + 0.2 * Math.cos(m.face), 0, m.at[1] + 0.2 * Math.sin(m.face)]);
      ctx.strokeStyle = T.name === 'worker' ? '#ffd34d' : '#43e0ff'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(c[0], c[1], 16, 16 * 0.35, 0, 0, TAU); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(d[0], d[1]); ctx.stroke();
      ctx.font = BP.font(11, 600); ctx.fillStyle = ctx.strokeStyle; ctx.textAlign = 'center';
      ctx.fillText(m.label + ' @' + (m.t - b0), c[0], c[1] + 34 + 13 * (k++ % 3));
    }
    for (const T of tracks) {
      const st = T.state(bp), x0 = Math.round(st.at[0] * 10) / 10, z0 = Math.round(st.at[2] * 10) / 10;
      ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.5;
      for (let j = -6; j <= 6; j++) for (const dz of [-0.3, 0.3]) stageLine(ctx, cam, [x0 + j * 0.1, 0, z0 + dz - 0.03], [x0 + j * 0.1, 0, z0 + dz + 0.03]);
      for (let j = -6; j <= 6; j++) for (const dx of [-0.35, 0.35]) stageLine(ctx, cam, [x0 + dx - 0.03, 0, z0 + j * 0.1], [x0 + dx + 0.03, 0, z0 + j * 0.1]);
    }
    ctx.restore();
  }
  function debugOver(ctx, F, cam, tracks, bp, b0) {
    const BP = window.BLUEPRINT;
    ctx.save();
    for (const T of tracks) {
      const st = T.state(bp), R = F.solve(st.pose), S = st.seg;
      for (const leg of ['legL', 'legR']) for (const pt of ['heel', 'ball']) {
        const q = R[leg][pt];
        if (q[1] > 0.004) continue;
        const s = cam([q[0], 0, q[2]]);
        ctx.fillStyle = leg === 'legL' ? '#ff5fa2' : '#7fd3ff'; ctx.beginPath(); ctx.arc(s[0], s[1], 3.5, 0, TAU); ctx.fill();
      }
      const head = cam([st.at[0], 1.14, st.at[2]]);
      ctx.font = BP.font(13, 700); ctx.textAlign = 'center'; ctx.fillStyle = '#ffffff';
      ctx.fillText(T.name + ' · ' + S.name + (st.blending ? ' (blending in)' : ''), head[0], head[1]);
      ctx.font = BP.font(11, 600); ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.fillText(S.kind + '  beats ' + (S.t0 - b0).toFixed(1) + '-' + (S.t1 - b0).toFixed(1) + (S.steps ? '  steps ' + S.steps.length : '') + (S.offsets ? '  absorbed' : ''), head[0], head[1] + 16);
    }
    ctx.restore();
  }
  /* the corner caption (review text in a corner, never on a figure) */
  const STORY = [[0, 'the worker walks in and stops on his mark'], [10, 'picks the box up'], [14, 'carries it across; his friend walks in behind'], [24, 'sets it down'],
    [28, 'a long sigh; his friend waves'], [32, 'he turns round as his friend walks up'], [36, 'the high five: the slap on beat 3'], [40, 'both celebrate, on the beat'],
    [48, 'he steps back and sits down on the box'], [51, 'thumbs up'], [56, 'his friend turns to the camera'], [58, 'and they wave']];
  function caption(ctx, rel) {
    if (!LABELS) return;
    const BP = window.BLUEPRINT, x = 34, y = H - 58;
    let line = STORY[0][1];
    for (const [t, s] of STORY) if (rel >= t) line = s;
    ctx.save();
    ctx.translate(250, H + 30); ctx.scale(1, 0.32);
    ctx.fillStyle = K().rad(ctx, 0, 0, 0, 720, [[0, 'rgba(4,0,14,0.72)'], [0.5, 'rgba(4,0,14,0.42)'], [1, 'rgba(4,0,14,0)']]);
    ctx.fillRect(-720, -720, 1440, 1440);
    ctx.restore();
    ctx.save();
    ctx.shadowColor = 'rgba(4,0,14,0.8)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.font = BP.font(22, 800); ctx.fillText('Performance', x, y);
    ctx.font = BP.font(14, 600); ctx.fillStyle = rgba('#ffd34d', 0.96); ctx.fillText(line, x, y + 22);
    ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.font = BP.font(12, 600);
    ctx.fillText('FIGURE performances  ·  two tracks, one crowd  ·  bar ' + Math.min(BARS, Math.floor(rel / 4) + 1) + ' of ' + BARS, x, y + 40);
    ctx.restore();
  }
  function beatDots(ctx, b) {
    if (!LABELS) return;
    for (let k = 0; k < 4; k++) {
      const on = k === b.beat.n, r = (k === 0 ? 6 : 4.5) + (on ? 3 * b.beat.kick : 0);
      ctx.fillStyle = on ? K().mix('#ffffff', window.AP.SIGNAL, 0.6) : 'rgba(255,255,255,0.25)';
      ctx.beginPath(); ctx.arc(W - 118 + k * 24, 40, r, 0, TAU); ctx.fill();
    }
  }
  /* the camera: follows the action across, a slow push in, a touch of orbit */
  function camAt(rel) {
    const cx = lerp(-1.2, 0.42, smooth(seg(rel, 6, 30))), push = smooth(seg(rel, 0, 64));
    const h = 226 + 26 * push;
    return { x: 640 - h * cx, y: 552 + 8 * push, h, angle: 0.07 - 0.1 * smooth(seg(rel, 20, 60)), tilt: 0.3 - 0.03 * push, dist: 11 };
  }

  const sc = window.SCENE = {
    explain: true, fps: FPS, duration: 1,
    async prepare() {
      await load('scenes/musicvideo/song.js');
      await window.AP.load();                         // the song's timeline, kit and palettes
      await load('scenes/musicvideo/figure.js');
      await load('scenes/musicvideo/pair.js');
      await load('scenes/musicvideo/crowd.js');
      await load('scenes/musicvideo/perform.js');
      await window.FIGURE.load();
      await window.FIGURE.loadPairs();
      const F = window.FIGURE, T = window.AP.T;
      const j = T.bars.findIndex((x) => x >= START - 0.02);
      const barAt = (k) => (k < T.bars.length ? T.bars[k] : T.bars[T.bars.length - 1] + (k - T.bars.length + 1) * T.bar_period);
      const t0 = barAt(j), t1 = barAt(j + BARS), beat0 = beatIndexAt(T, t0);
      const built = DEMO.build(F, { beat0, downbeat: T.downbeat_phase, spb: T.beat_period });
      const people = built.crowd.concat([built.tracks[0].person(WORKER), built.tracks[1].person(FRIEND)]);
      PROG = { built, people, beat0, t0, t1 };
      sc.duration = Math.round((t1 - START) * FPS) / FPS;
    },
    draw(ctx, t, frame) {
      const AP = window.AP, F = window.FIGURE, kit = K(), ft = START + t;
      const b = AP.context(ft, AP.shotAt(ft), frame), bp = F.beatPos(b), rel = bp - PROG.beat0, pal = AP.PAL.hook1;
      const cam = F.stageCam(camAt(rel));
      drawSet(ctx, F, pal, cam, b, rel);
      const look = { rim: pal.hi, rimA: 0.95, shade: pal.deep, light: [-0.55, -0.83], shadowCol: '#0a0214' };
      const S = F.style(look), built = PROG.built;
      built.props.shadows(ctx, cam, bp, look);
      const items = [palletItem(F, S, -1.35, -0.62, 2, 3), palletItem(F, S, 1.62, -1.0, 3, 7), palletItem(F, S, -3.35, -1.2, 3, 11), palletItem(F, S, 3.75, -1.25, 2, 5)]
        .concat(built.props.items(bp, look));
      if (DEBUG) debugFloor(ctx, F, cam, built.tracks, bp, PROG.beat0);
      F.drawCrowd(ctx, PROG.people, b, cam, {
        look, items, lod: 120, debug: DEBUG,
        style: (p, St, v) => (p.track ? St : Object.assign(St, ['skin', 'hair', 'shirt', 'pants', 'shoes'].reduce((o, k) => { o[k] = F.U.mix(St[k], '#2c0c40', 0.34); return o; }, {}), { rimA: 0.6 })),
      });
      /* in front: dust in the lamp light, the edges darkened */
      kit.field(ctx, { seed: 61, n: 34, t: b.t, x0: 0, y0: 0, w: W, h: H * 0.85, vx: 6, vy: -5, col: '#ffe2c4', alpha: 0.3, size: [0.7, 1.8], wobble: 12 });
      kit.vignette(ctx, 0.42);
      if (DEBUG) debugOver(ctx, F, cam, built.tracks, bp, PROG.beat0);
      caption(ctx, rel);
      beatDots(ctx, b);
    },
    info() {
      const P = PROG;
      return { source: 'scenes/musicvideo-perform.js', total: sc.duration, test: { from: START },
        tracks: P ? P.built.tracks.map((T) => ({ name: T.name, end: +(T.end - P.beat0).toFixed(3), clips: T.timeline() })) : [] };
    },
  };
})();
