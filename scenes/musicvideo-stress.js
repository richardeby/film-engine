/* scenes/musicvideo-stress.js [action-potential-lab, Claude, 2026-12-04]: RANDOM CHAINS, a reel of three of the random
   move chains tools/stress_tracks.mjs makes (seed 1: chains 17, 8 and 9), each played by one figure through
   scenes/musicvideo/perform.js exactly as the stress test ran it, one after another on the "Action Potential" beat grid
   from hook 1's first downbeat (film time START). Each chain starts on a bar; a hard cut to the next one.
     chain 17   pourbeaker, (settle), burpee down to the floor, pushup, burpee up, walkTo, surf, staffspin, knockdoor
     chain 8    traceair, sit (and up again), golfswing, stepTo, kneel, krump, shieldblock
     chain 9    getup down to the floor, getup, getup up, sit down, knit, sit up, (settle), charleston, angry, turnTo,
                walkTo, tutting, paperplane
   The clips and starts below are copied from `node tools/stress_tracks.mjs --json` (seed 1); the track adds the bridges,
   settles and waits itself. All three passed the stress test with no failure.
   index.html?scene=musicvideo-stress         the reel (28 bars, about 49 s)
     &debug=1   floor ticks round the figure and a dot on each sole point on the floor (a planted dot must not move)
     &labels=0  no caption
   window.PERFORM_DEMO.build(F, o) makes the tracks without a page, so
   `node tools/check_track_node.mjs --scene scenes/musicvideo-stress.js` checks exactly these.
   Everything is a pure function of the frame. SCENE.info().test.from = START: the tools take film times. */
(function () {
  'use strict';
  const q = new URLSearchParams(typeof location !== 'undefined' ? location.search : '');
  const DEBUG = q.get('debug') === '1', LABELS = q.get('labels') !== '0';
  const FPS = 24, W = 1280, H = 720, START = 363 / 24;
  const PI = Math.PI, TAU = PI * 2;
  const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);

  /* ================================================================== the chains (no page needed) */
  const CHAINS = [
    { seed: 1, chain: 17, start: { at: [0.3126603299751878, -0.24821311896666884], face: 5.787877468854287 },
      clips: [{ move: 'pourbeaker', name: 'pourbeaker' }, { move: 'pushup', name: 'pushup' }, { walkTo: [0.9486216550884661, -1.2], name: 'walkTo' },
        { move: 'surf', name: 'surf' }, { move: 'staffspin', name: 'staffspin' }, { move: 'knockdoor', name: 'knockdoor', to: 0.6699999999999999, beats: 5 }] },
    { seed: 1, chain: 8, start: { at: [-0.9305536053143442, -0.40836400324478744], face: 0.8740855502002343 },
      clips: [{ move: 'traceair', name: 'traceair' }, { move: 'sit', name: 'sit', to: 0.375, beats: 4 }, { move: 'golfswing', name: 'golfswing' },
        { stepTo: [-0.816750616884467, -0.34835223107635366], name: 'stepTo' }, { move: 'kneel', name: 'kneel' }, { move: 'krump', name: 'krump' },
        { move: 'shieldblock', name: 'shieldblock' }] },
    { seed: 1, chain: 9, start: { at: [-0.3587913974188268, -0.4801511999219656], face: 3.6178126996204982 },
      clips: [{ move: 'getup', name: 'getup' }, { move: 'knit', name: 'knit' }, { move: 'charleston', name: 'charleston' }, { move: 'angry', name: 'angry' },
        { turnTo: 4.921862104889823, name: 'turnTo' }, { walkTo: [0.6478524466040962, -0.7268103646912709], name: 'walkTo' },
        { move: 'tutting', name: 'tutting' }, { move: 'paperplane', name: 'paperplane' }] },
  ];
  const LOOKS = [
    { shirt: '#ff8a3d', sleeves: 'long', pants: '#2a2f6e', skin: '#b0714f', hair: '#1a0c14', hairStyle: 'crop', shoes: '#3a2418', build: 1.04 },
    { shirt: '#43e0ff', sleeves: 'short', pants: '#3a1f5e', skin: '#e0a680', hair: '#2a1830', hairStyle: 'curly', shoes: '#f2e8ff', build: 0.97 },
    { shirt: '#ff3fa4', sleeves: 'short', pants: '#1f2a4e', skin: '#8a5238', hair: '#120a10', hairStyle: 'bun', shoes: '#ffd34d', build: 1.0 },
  ];
  /* segments the track adds itself (FIGURE-PERFORM 3: bridges, settles, waits): named so the caption can say so */
  const added = (S) => S.name === 'settle' || S.name === 'wait' || / \((up|down)\)$/.test(S.name);
  const DEMO = window.PERFORM_DEMO = {
    CHAINS,
    /* o: {beat0 (the beat index of hook 1's first downbeat), downbeat (F.downbeat), spb (seconds a beat)} */
    build(F, o) {
      const tracks = [], spans = [];
      let at = o.beat0;
      CHAINS.forEach((ch, k) => {
        const T = F.track(ch.clips.map((c) => Object.assign({}, c)), { at, downbeat: o.downbeat, spb: o.spb || 0.434, start: ch.start, seed: ch.chain,
          name: 'chain ' + ch.chain, id: 900 + k });
        const len = Math.ceil((T.end - at) / 4 - 1e-9) * 4;      // to the next bar line
        tracks.push(T); spans.push({ from: at, to: at + len, k });
        at += len;
      });
      return { tracks, spans, meets: [], from: o.beat0, to: at, spb: o.spb || 0.434 };
    },
  };

  /* ================================================================== the page */
  if (typeof document === 'undefined') return;   // in Node (the checker) the chains are all there is
  window.AP_DEFER_SCENE = true;
  const load = (src) => new Promise((ok, no) => {
    const s = document.createElement('script');
    s.src = src; s.onload = () => ok(); s.onerror = () => no(new Error('musicvideo-stress: could not load ' + src));
    document.body.appendChild(s);
  });
  let PROG = null;
  const K = () => window.AP.kit;
  const rgba = (c, a) => K().rgba(c, a);
  const beatIndexAt = (T, t) => { let i = 0; while (i + 1 < T.beats.length && T.beats[i + 1] <= t + 0.02) i++; return i; };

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
  function setBox(ctx, F, cam, S, at, size, col, top, yaw) {
    const X = { p: (p) => cam(p), px: cam.px, S, ro: [0, 0] };
    X.p.view = cam.view; X.p.dir = (d) => { const a = cam([0, 0, 0]), b = cam(d); return [b[0] - a[0], b[1] - a[1], b[2] - a[2]]; };
    F.PROPS.box.draw(ctx, { at, size, col, top, yaw: yaw || 0 }, X, 'fill');
  }
  /* a rehearsal hall: a back wall of open shelving, lamps overhead, a sprung floor with tape marks; each chain gets the
     palette of a different part of the song */
  function drawSet(ctx, F, pal, cam, b) {
    const kit = K(), U = F.U, kick = b.beat.kick, hit = b.hit, zw = -2.7;
    kit.sky(ctx, pal);
    const S = F.style({ shade: pal.deep, rim: pal.hi, light: [-0.55, -0.83] });
    ctx.fillStyle = kit.lin(ctx, 0, cam([0, 4, zw])[1], 0, cam([0, 0, zw])[1], [[0, U.mix(pal.deep, '#000000', 0.35)], [1, U.mix(pal.deep, pal.glow, 0.18)]]);
    stagePoly(ctx, cam, [[-9, 0, zw], [9, 0, zw], [9, 4.2, zw], [-9, 4.2, zw]]); ctx.fill();
    for (let k = -5; k <= 5; k++) {
      const x = k * 1.5;
      for (let lv = 0; lv < 4; lv++) {
        const y = 0.02 + lv * 0.72;
        for (let i = 0; i < 3; i++) {
          const h = U.hash(Math.round(x * 10) + 40, lv * 7 + i);
          if (h < 0.3) continue;
          const bw = 0.3 + 0.12 * U.hash(i, Math.round(x * 3) + lv), bh = 0.26 + 0.18 * U.hash(i + 9, lv + Math.round(x)), cx = x - 0.48 + i * 0.48;
          const c = U.mix(pal.accent, pal.deep, 0.35 + 0.4 * h);
          setBox(ctx, F, cam, S, [cx, y + 0.06 + bh / 2, zw + 0.36], [bw, bh, 0.5], U.mix(c, pal.deep, lv * 0.12), U.mix(c, '#ffffff', 0.15));
        }
        setBox(ctx, F, cam, S, [x, y + 0.03, zw + 0.36], [1.46, 0.06, 0.62], U.mix(pal.deep, pal.hi, 0.2), U.mix(pal.deep, pal.hi, 0.4));
      }
      for (const dx of [-0.73, 0.73]) setBox(ctx, F, cam, S, [x + dx, 1.5, zw + 0.36], [0.05, 3.0, 0.62], U.mix(pal.deep, pal.hi, 0.25), U.mix(pal.deep, pal.hi, 0.45));
    }
    ctx.fillStyle = kit.lin(ctx, 0, cam([0, 3.2, zw])[1], 0, cam([0, 0.6, zw])[1], [[0, rgba(pal.deep, 0.75)], [1, rgba(pal.deep, 0)]]);
    ctx.fillRect(0, 0, W, Math.max(0, cam([0, 0.6, zw])[1]));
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
    ctx.fillStyle = kit.lin(ctx, 0, cam([0, 0, zw])[1], 0, H, [[0, U.mix(pal.deep, '#000000', 0.2)], [0.5, U.mix(pal.deep, pal.glow, 0.12)], [1, U.mix(pal.deep, '#000000', 0.4)]]);
    stagePoly(ctx, cam, [[-12, 0, zw], [12, 0, zw], [12, 0, 4], [-12, 0, 4]]); ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,250,0.07)'; ctx.lineWidth = 1.5;
    for (let k = -24; k <= 24; k++) stageLine(ctx, cam, [k * 0.5, 0, zw], [k * 0.5, 0, 4]);         // floorboards
    ctx.strokeStyle = rgba(pal.accent, 0.5); ctx.lineWidth = Math.max(2, 0.025 * cam.px);
    for (const [x, z] of [[-1.5, -1.6], [1.6, -1.6]]) {                                              // tape corners, at the back
      stageLine(ctx, cam, [x, 0.001, z], [x + (x < 0 ? 0.3 : -0.3), 0.001, z]);
      stageLine(ctx, cam, [x, 0.001, z], [x, 0.001, z + 0.3]);
    }
    for (let k = -3; k <= 3; k++) pool(ctx, cam, k * 1.9 + 0.2, -0.3, 1.25, pal.warm, 0.18 + 0.08 * kick);
    pool(ctx, cam, 0.0, -0.2, 1.9, pal.glow, 0.12 + 0.1 * hit);
  }
  /* &debug=1: floor ticks 0.1 apart round the figure (under it) and a dot on each sole point on the floor (over it) */
  function debugFloor(ctx, cam, T, bp) {
    const st = T.state(bp), x0 = Math.round(st.at[0] * 10) / 10, z0 = Math.round(st.at[2] * 10) / 10;
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 1.5;
    for (let j = -6; j <= 6; j++) for (const dz of [-0.3, 0.3]) stageLine(ctx, cam, [x0 + j * 0.1, 0, z0 + dz - 0.03], [x0 + j * 0.1, 0, z0 + dz + 0.03]);
    for (let j = -6; j <= 6; j++) for (const dx of [-0.35, 0.35]) stageLine(ctx, cam, [x0 + dx - 0.03, 0, z0 + j * 0.1], [x0 + dx + 0.03, 0, z0 + j * 0.1]);
    ctx.restore();
  }
  function debugOver(ctx, F, cam, T, bp) {
    const R = F.solve(T.state(bp).pose);
    ctx.save();
    for (const leg of ['legL', 'legR']) for (const pt of ['heel', 'ball']) {
      const p = R[leg][pt];
      if (p[1] > 0.004) continue;
      const s = cam([p[0], 0, p[2]]);
      ctx.fillStyle = leg === 'legL' ? '#ff5fa2' : '#7fd3ff'; ctx.beginPath(); ctx.arc(s[0], s[1], 3.5, 0, TAU); ctx.fill();
    }
    ctx.restore();
  }
  /* the corner caption (review text in a corner, never on a figure): the chain, its clips with the one playing lit, and
     the segment playing now (marked when the track added it: a bridge, a settle, a wait) */
  function caption(ctx, sp, T, bp) {
    if (!LABELS) return;
    const BP = window.BLUEPRINT, x = 34, y = H - 92, ch = CHAINS[sp.k], st = T.state(bp), S = st.seg;
    const own = T.segs.filter((s) => s.name !== 'start' && !added(s)), cur = added(S) ? null : S;
    ctx.save();
    ctx.translate(330, H + 30); ctx.scale(1, 0.34);
    ctx.fillStyle = K().rad(ctx, 0, 0, 0, 880, [[0, 'rgba(4,0,14,0.74)'], [0.5, 'rgba(4,0,14,0.44)'], [1, 'rgba(4,0,14,0)']]);
    ctx.fillRect(-880, -880, 1760, 1760);
    ctx.restore();
    ctx.save();
    ctx.shadowColor = 'rgba(4,0,14,0.8)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.font = BP.font(28, 800);
    ctx.fillText('Random chain ' + (sp.k + 1) + ' of ' + CHAINS.length, x, y);
    /* the clips, the one playing lit */
    let cx = x;
    ctx.font = BP.font(17, 700);
    own.forEach((s, i) => {
      const on = s === cur, label = s.name + (i < own.length - 1 ? '  ›  ' : '');
      ctx.fillStyle = on ? '#ffd34d' : 'rgba(255,255,255,0.55)';
      ctx.fillText(label, cx, y + 28);
      cx += ctx.measureText(label).width;
    });
    ctx.font = BP.font(16, 700); ctx.fillStyle = added(S) ? '#7fd3ff' : 'rgba(255,255,255,0.8)';
    ctx.fillText(added(S) ? 'the track adds: ' + S.name + (S.name === 'settle' ? ' (steps into the next clip\'s stance)' : S.name === 'wait' ? '' : ' (a posture bridge)')
      : 'now: ' + S.name + (st.blending ? ' (blending in)' : ''), x, y + 52);
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.font = BP.font(13, 600);
    ctx.fillText('stress test seed ' + ch.seed + ', chain ' + ch.chain + '  ·  ' + ch.clips.length + ' clips, picked at random  ·  FIGURE performances', x, y + 74);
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
  /* the camera: fixed on the area the chains use (x -1 .. 1, z -1.3 .. 1.2), a slow drift within each chain */
  function camAt(sp, bp) {
    const u = clamp((bp - sp.from) / (sp.to - sp.from)), side = sp.k % 2 ? -1 : 1;
    const h = 284 + 14 * u;
    return { x: 640 - h * (0.02 + 0.1 * side * (u - 0.5)), y: 512 + 6 * u, h, angle: 0.06 * side - 0.08 * side * u, tilt: 0.3 - 0.02 * u, dist: 11 };
  }

  const sc = window.SCENE = {
    explain: true, fps: FPS, duration: 1,
    async prepare() {
      await load('scenes/musicvideo/song.js');
      await window.AP.load();
      await load('scenes/musicvideo/figure.js');
      await load('scenes/musicvideo/pair.js');
      await load('scenes/musicvideo/crowd.js');
      await load('scenes/musicvideo/perform.js');
      await window.FIGURE.load();
      await window.FIGURE.loadPairs();
      const F = window.FIGURE, T = window.AP.T;
      const j = T.bars.findIndex((x) => x >= START - 0.02);
      const t0 = T.bars[j], beat0 = beatIndexAt(T, t0);
      const built = DEMO.build(F, { beat0, downbeat: T.downbeat_phase, spb: T.beat_period });
      const beatT = (k) => (k < T.beats.length ? T.beats[k] : T.beats[T.beats.length - 1] + (k - T.beats.length + 1) * T.beat_period);
      const people = built.tracks.map((Tr, k) => Tr.person(LOOKS[k % LOOKS.length]));
      PROG = { built, people, beat0 };
      sc.duration = Math.round((beatT(built.to) - START) * FPS) / FPS;
    },
    draw(ctx, t, frame) {
      const AP = window.AP, F = window.FIGURE, kit = K(), ft = START + t;
      const b = AP.context(ft, AP.shotAt(ft), frame), bp = F.beatPos(b), built = PROG.built;
      const sp = built.spans.find((s) => bp < s.to) || built.spans[built.spans.length - 1], Tr = built.tracks[sp.k];
      const pal = [AP.PAL.hook1, AP.PAL.verse1 || AP.PAL.hook1, AP.PAL.hook2 || AP.PAL.hook1][sp.k % 3];
      const cam = F.stageCam(camAt(sp, bp));
      drawSet(ctx, F, pal, cam, b);
      const look = { rim: pal.hi, rimA: 0.95, shade: pal.deep, light: [-0.55, -0.83], shadowCol: '#0a0214' };
      if (DEBUG) debugFloor(ctx, cam, Tr, bp);
      F.drawCrowd(ctx, [PROG.people[sp.k]], b, cam, { look, items: [], lod: 120, debug: DEBUG });
      kit.field(ctx, { seed: 61, n: 30, t: b.t, x0: 0, y0: 0, w: W, h: H * 0.85, vx: 6, vy: -5, col: '#ffe2c4', alpha: 0.26, size: [0.7, 1.8], wobble: 12 });
      kit.vignette(ctx, 0.42);
      if (DEBUG) debugOver(ctx, F, cam, Tr, bp);
      caption(ctx, sp, Tr, bp);
      beatDots(ctx, b);
    },
    info() {
      const P = PROG;
      return { source: 'scenes/musicvideo-stress.js', total: sc.duration, test: { from: START },
        chains: P ? P.built.tracks.map((T, k) => ({ name: T.name, from: +(P.built.spans[k].from - P.beat0).toFixed(3), to: +(P.built.spans[k].to - P.beat0).toFixed(3),
          clips: T.timeline() })) : [] };
    },
  };
})();
