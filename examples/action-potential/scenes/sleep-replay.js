/* scenes/sleep-replay.js: THE NIGHT SAVES THE DAY (OR DOESN'T).
   The bedroom, arranged so the lyrics (bottom left) sit on the floor:
   the bed on the right under the window, the day on a film strip rising out of the sleeper's head, and above the room
   the cortex as a big soft brain where the day gets filed (the dream bubble's shape).
   v 'rewind' (187.14-190.62; lines 65-66):
     65 "go to sleep, it hits rewind and plays your day back,"   the lamp goes out; the strip spools back on "rewind",
                                                                 then plays the day forward, fast, on "plays"
     66 "deep sleep ships it to the cortex, files it in the stack," slow waves roll through the room ("deep sleep"); the
                                                                 frames sail off the strip into the cortex and land in
                                                                 stacks, one per beat (sleep replays and moves the day's
                                                                 memories to the cortex: Diekelmann and Born 2010)
   v 'skip' (190.62-194.08; lines 67-68), closer, lit cold from a laptop instead of the moon:
     67 "skip the sleep, skip the save, that's a day you can lose,"  sitting up, awake; the strip tears and the frames
                                                                 crumble before they reach the cortex, which stays empty
     68 "cram it all night long, then you blank when it's due,"  the night races past the window and the books pile up
                                                                 on the beat; on "blank" the frames go white, empty, as
                                                                 dawn comes up (Yoo et al. 2007: sleep loss hurts learning)
   Shared helpers come from AP.pkgD (amygdala-alarm.js, seahorse-writer.js). */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit, TAU = Math.PI * 2, W = 1280, H = 720;

  let C = null;
  const onF = (s) => Math.round(s * 24) / 24;
  const cues = (b) => C || (C = (() => {
    const c = {
      sleep: onF(b.cue(65, 'sleep')), rewind: onF(b.cue(65, 'rewind')), plays: onF(b.cue(65, 'plays')), back: onF(b.cue(65, 'back')),
      deep: onF(b.cue(66, 'deep')), ships: onF(b.cue(66, 'ships')), cortex: onF(b.cue(66, 'cortex')), files: onF(b.cue(66, 'files')), stack: onF(b.cue(66, 'stack')),
      skip: onF(b.cue(67, 'skip')), save: onF(b.cue(67, 'save')), lose: onF(b.cue(67, 'lose')),
      cram: onF(b.cue(68, 'cram')), night: onF(b.cue(68, 'night')), blank: onF(b.cue(68, 'blank')), due: onF(b.cue(68, 'due')),
    };
    // frames land in the cortex's stacks on every beat and half beat from "ships" to the end of the shot
    c.lands = [];
    const B = b.T.beats.filter((x) => x >= c.ships - 0.05 && x < 190.6);
    B.forEach((x) => { c.lands.push(onF(x)); if (x + 0.217 < 190.6) c.lands.push(onF(x + 0.217)); });
    // books land on the bed on the beats while cramming
    c.books = b.T.beats.filter((x) => x >= c.cram - 0.1 && x < 194.08).map(onF);
    return c;
  })());

  /* the strip's path: out of the head, up and over to the cortex (a quadratic curve) */
  const P0 = [1066, 400], P1 = [1010, 70], P2 = [600, 150];
  const at = (u) => [(1 - u) ** 2 * P0[0] + 2 * (1 - u) * u * P1[0] + u * u * P2[0], (1 - u) ** 2 * P0[1] + 2 * (1 - u) * u * P1[1] + u * u * P2[1]];
  const tan = (u) => Math.atan2(2 * (1 - u) * (P1[1] - P0[1]) + 2 * u * (P2[1] - P1[1]), 2 * (1 - u) * (P1[0] - P0[0]) + 2 * u * (P2[0] - P1[0]));
  const CORTEX = [318, 196], CS = 2.05;     // the cortex brain: centre and scale (brain units -> px)
  const STACKS = [[206, 200], [318, 172], [430, 206]];

  /* the strip's flow (in strip lengths): playing slowly, spooling back on "rewind", then playing fast */
  const flow = (t, c) => {
    const a = 0.14 * (Math.min(t, c.rewind) - 187.0);
    if (t <= c.rewind) return a;
    const rw = -1.8 * (Math.min(t, c.plays) - c.rewind);
    if (t <= c.plays) return a + rw;
    return a + rw + 0.95 * (t - c.plays);
  };

  /* ---------- the room */
  function room(ctx, b, c, o) {
    const t = b.t;
    // back wall and floor
    ctx.fillStyle = K.lin(ctx, 0, 0, W, 0, [[0, '#3e2672'], [0.6, '#5a3893'], [1, '#7f58bd']]); ctx.fillRect(-60, -60, W + 120, 680);
    ctx.fillStyle = 'rgba(255,240,255,0.05)';
    for (let y = 30; y < 600; y += 46) for (let x = (y / 46) % 2 ? 0 : 23; x < W; x += 46) { ctx.beginPath(); ctx.arc(x, y, 3, 0, TAU); ctx.fill(); }
    ctx.fillStyle = K.lin(ctx, 0, 590, 0, H, [[0, '#3c2558'], [1, '#241436']]); ctx.fillRect(-60, 590, W + 120, H - 530);
    ctx.fillStyle = 'rgba(0,0,0,0.25)'; ctx.fillRect(-60, 584, W + 120, 8);
    // the window: night city, crescent moon (it races across the sky in 'skip'), curtains
    const wx = 840, wy = 40, ww = 360, wh = 270;
    ctx.save(); K.rr(ctx, wx, wy, ww, wh, 8); ctx.clip();
    const dawn = o.dawn || 0;
    ctx.fillStyle = K.lin(ctx, 0, wy, 0, wy + wh, [[0, K.mix('#0f1f4f', '#6a6ad0', dawn)], [1, K.mix('#3157a8', '#ffb3a0', dawn)]]); ctx.fillRect(wx, wy, ww, wh);
    for (let i = 0; i < 24; i++) K.dot(ctx, wx + K.hash(i, 91) * ww, wy + K.hash(i, 92) * wh * 0.55, 1.4 + K.hash(i, 93) * 1.6, '#ffffff', (1 - dawn) * (0.5 + 0.4 * Math.sin(t * 2.4 + i)));
    const ma = o.moonA === undefined ? 0.3 : o.moonA;
    const mx = wx + ww * (0.15 + 0.7 * ma), my = wy + 150 - 110 * Math.sin(Math.PI * ma);
    ctx.fillStyle = K.rgba('#fff1c9', 1 - dawn * 0.7); ctx.beginPath(); ctx.arc(mx, my, 26, 0, TAU); ctx.fill();
    ctx.fillStyle = K.mix('#1a2b62', '#8a7ad8', dawn); ctx.beginPath(); ctx.arc(mx + 12, my - 9, 23, 0, TAU); ctx.fill();
    D().skyline(ctx, { x0: wx - 10, x1: wx + ww + 10, base: wy + wh, hMin: 50, hMax: 150, col: K.mix('#1b2350', '#4a3a7a', dawn), seed: 21, t, lit: '#ffd27a', litA: 0.85 * (1 - 0.6 * dawn), winA: 0.3 });
    ctx.restore();
    ctx.strokeStyle = '#2b1c4a'; ctx.lineWidth = 14; K.rr(ctx, wx, wy, ww, wh, 8); ctx.stroke();
    ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(wx + ww / 2, wy); ctx.lineTo(wx + ww / 2, wy + wh); ctx.moveTo(wx, wy + wh / 2); ctx.lineTo(wx + ww, wy + wh / 2); ctx.stroke();
    for (const [x0, sg] of [[wx - 58, 1], [wx + ww - 4, -1]]) {
      const sway = 4 * Math.sin(t * 0.8 + x0);
      ctx.fillStyle = K.lin(ctx, x0, 0, x0 + 62, 0, [[0, '#a8456c'], [0.5, '#d9688f'], [1, '#a8456c']]);
      ctx.beginPath(); ctx.moveTo(x0, wy - 26); ctx.lineTo(x0 + 62, wy - 26); ctx.quadraticCurveTo(x0 + 62 + sway * sg, wy + wh * 0.6, x0 + 58 + sway, wy + wh + 100); ctx.lineTo(x0 + 4 + sway, wy + wh + 100); ctx.quadraticCurveTo(x0 + sway * sg, wy + wh * 0.6, x0, wy - 26); ctx.fill();
    }
    // moonlight on the wall
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = K.rad(ctx, wx + ww / 2, wy + wh / 2, 20, 520, [[0, K.rgba('#7fa8ff', 0.28 * (1 - dawn) + 0.2 * dawn)], [1, 'rgba(127,168,255,0)']]); ctx.fillRect(wx - 520, wy - 300, ww + 1040, 900);
    ctx.restore();
    // the bed: headboard, mattress, pillow
    ctx.fillStyle = '#3b2a66'; K.rr(ctx, 1176, 330, 70, 290, 18); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.08)'; K.rr(ctx, 1186, 344, 12, 260, 6); ctx.fill();
    ctx.fillStyle = '#2a1c4c'; K.rr(ctx, 600, 540, 640, 70, 14); ctx.fill();
    ctx.fillStyle = '#f1e8f6'; K.rr(ctx, 610, 500, 600, 64, 16); ctx.fill();
    ctx.fillStyle = '#fff6ef'; ctx.beginPath(); ctx.ellipse(1112, 480, 72, 26, -0.08, 0, TAU); ctx.fill();
    // a shelf lamp on the headboard
    const lamp = o.lamp || 0;
    ctx.fillStyle = '#6b4a2e'; ctx.fillRect(1206, 302, 8, 30);
    ctx.fillStyle = K.mix('#8a6a9a', '#ffd08a', lamp); K.poly(ctx, [[1188, 262], [1232, 262], [1242, 304], [1178, 304]]); ctx.fill();
    if (lamp > 0.01) K.glow(ctx, 1210, 300, 380, '#ffbe6e', 0.6 * lamp);
  }
  const D = () => AP.pkgD;

  /* the sleeper lying on the back under the blanket (breathing slowly) */
  function sleeper(ctx, b, deep) {
    const t = b.t, br = Math.sin(TAU * t / (deep > 0.5 ? 4.2 : 3.2));
    // body under the blanket
    ctx.fillStyle = K.lin(ctx, 0, 450, 0, 600, [[0, '#ff96aa'], [1, '#e2607f']]);
    ctx.beginPath(); ctx.moveTo(1060, 500); ctx.bezierCurveTo(980, 452 - 5 * br, 820, 450, 700, 478); ctx.bezierCurveTo(640, 492, 612, 530, 606, 600);
    ctx.lineTo(1190, 600); ctx.bezierCurveTo(1190, 560, 1120, 520, 1060, 500); ctx.fill();
    ctx.strokeStyle = 'rgba(160,40,80,0.35)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(760, 500); ctx.quadraticCurveTo(820, 540, 800, 592); ctx.moveTo(900, 480); ctx.quadraticCurveTo(960, 530, 940, 596); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.18)'; ctx.beginPath(); ctx.ellipse(900, 470 - 4 * br, 120, 10, -0.05, 0, TAU); ctx.fill();
    // head on the pillow, hair, an ear: no face
    ctx.fillStyle = '#d8a07c'; ctx.beginPath(); ctx.arc(1092, 452, 36, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2a1c1c'; ctx.beginPath(); ctx.arc(1100, 448, 37, Math.PI * 1.55, Math.PI * 0.62); ctx.fill();
    ctx.fillStyle = '#c48a68'; ctx.beginPath(); ctx.ellipse(1088, 456, 7, 9, 0, 0, TAU); ctx.fill();
  }
  /* sitting up, awake, with the laptop on the knees (cramming) */
  function crammer(ctx, b, c) {
    const t = b.t, type = 1.5 * Math.sin(t * 22), nod = 3 * Math.sin(t * 1.3);
    ctx.fillStyle = K.lin(ctx, 0, 450, 0, 600, [[0, '#ff96aa'], [1, '#e2607f']]);   // the blanket over the legs, thrown back
    ctx.beginPath(); ctx.moveTo(1150, 540); ctx.bezierCurveTo(1000, 470, 860, 520, 700, 520); ctx.bezierCurveTo(640, 524, 612, 556, 606, 600); ctx.lineTo(1190, 600); ctx.fill();
    // the torso against the headboard
    ctx.fillStyle = K.lin(ctx, 1060, 0, 1160, 0, [[0, '#5a7ad8'], [1, '#3c55a8']]);
    ctx.beginPath(); D().spline(ctx, [[1080, 548], [1068, 470], [1084, 404], [1128, 392], [1160, 420], [1166, 500], [1158, 552]], true); ctx.fill();
    // the laptop on the knees, its cold light
    ctx.save(); ctx.translate(990, 500);
    ctx.fillStyle = '#c9c4d8'; K.poly(ctx, [[-56, 8], [44, 8], [52, 18], [-62, 18]]); ctx.fill();
    ctx.fillStyle = '#3b3f5e'; ctx.beginPath(); ctx.moveTo(-50, 8); ctx.lineTo(-62, -58); ctx.lineTo(28, -66); ctx.lineTo(40, 8); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#cfefff'; ctx.beginPath(); ctx.moveTo(-44, 2); ctx.lineTo(-54, -52); ctx.lineTo(24, -59); ctx.lineTo(34, 2); ctx.closePath(); ctx.fill();
    ctx.restore();
    K.glow(ctx, 1000, 470, 260, '#9fe0ff', 0.55 + 0.1 * Math.sin(t * 9));
    // arms to the keys, typing
    ctx.strokeStyle = '#4a66c0'; ctx.lineCap = 'round'; ctx.lineWidth = 24;
    D().line(ctx, [[1120, 430], [1090, 488], [1040 + type, 502]]); ctx.stroke();
    ctx.fillStyle = '#d8a07c'; ctx.beginPath(); ctx.arc(1036 + type, 503, 11, 0, TAU); ctx.fill();
    // the head, tipped toward the screen
    ctx.save(); ctx.translate(1118, 360 + nod); ctx.rotate(-0.15);
    ctx.fillStyle = '#d8a07c'; ctx.beginPath(); ctx.arc(0, 0, 36, 0, TAU); ctx.fill();
    ctx.fillStyle = '#2a1c1c'; ctx.beginPath(); ctx.arc(6, -4, 37, Math.PI * 1.1, Math.PI * 0.2); ctx.fill();
    ctx.restore();
    // the screen's cold light on the face side
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = K.rad(ctx, 1060, 380, 0, 120, [[0, 'rgba(160,230,255,0.4)'], [1, 'rgba(160,230,255,0)']]); ctx.fillRect(940, 260, 240, 240);
    ctx.restore();
  }

  /* the cortex above the room: a big soft brain, the stacks where the day is filed */
  function cortex(ctx, b, c, o) {
    const t = b.t, A = o.alpha;
    ctx.save(); ctx.translate(CORTEX[0], CORTEX[1] + 4 * Math.sin(t * 0.9)); ctx.scale(CS, CS);
    ctx.globalAlpha = A;
    D().brain(ctx, { t, alpha: 0.55, cortexOnly: true, top: '#f3b8f0', mid: '#c999e6', bot: '#9a72d8', sulcus: '#7a52b8', edge: '#ffe8ff', stem: '#9a72d8', cere: '#b48ae0', lit: { col: '#fff1c9', a: 0.25 * (o.lit || 0) } });
    ctx.restore();
    K.glow(ctx, CORTEX[0], CORTEX[1], 300, '#b07cff', 0.35 * A);
    // the thought-dots from the sleeper's head up to the cortex
    for (let k = 0; k < 4; k++) {
      const p = [K.lerp(1040, 640, (k + 1) / 5), K.lerp(370, 300, (k + 1) / 5) - 60 * Math.sin(Math.PI * (k + 1) / 5)];
      ctx.fillStyle = K.rgba('#f3e8ff', 0.5 * A); ctx.beginPath(); ctx.arc(p[0], p[1] + 3 * Math.sin(t * 2 + k), 5 + 3 * k, 0, TAU); ctx.fill();
    }
  }
  /* a stack of filed cards (n of them) at p */
  function stack(ctx, b, p, n, blank) {
    for (let k = 0; k < n; k++) {
      ctx.save(); ctx.translate(p[0] + 3 * Math.sin(k * 2.3), p[1] - k * 12); ctx.rotate(0.05 * Math.sin(k * 1.7)); ctx.scale(0.5, 0.5);
      if (blank) { ctx.fillStyle = '#ffffff'; K.rr(ctx, -54, -38, 108, 76, 12); ctx.fill(); }
      else D().card(ctx, k + Math.floor(p[0]), b.t);
      ctx.restore();
    }
  }

  /* the film strip and its frames. o: {flow, broken 0..1, blank 0..1, alpha} */
  function strip(ctx, b, c, o) {
    const t = b.t;
    ctx.save();
    ctx.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
    ctx.shadowColor = 'rgba(255,200,110,0.7)'; ctx.shadowBlur = 24;
    ctx.strokeStyle = '#1c1330'; ctx.lineWidth = 92; ctx.lineCap = 'butt';
    const end = 1 - 0.25 * (o.broken || 0);
    ctx.beginPath(); ctx.moveTo(...at(0.04)); for (let u = 0.06; u <= end + 1e-6; u += 0.02) ctx.lineTo(...at(u)); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.globalAlpha = o.alpha === undefined ? 1 : o.alpha;
    // sprocket holes, moving with the flow
    const fl = o.flow;
    for (let k = 0; k < 40; k++) {
      const u = K.fract(k / 40 + fl * 0.5) * end;
      if (u < 0.05) continue;
      const [x, y] = at(u), a = tan(u);
      ctx.save(); ctx.translate(x, y); ctx.rotate(a); ctx.fillStyle = 'rgba(255,240,220,0.85)'; ctx.fillRect(-4, -42, 8, 7); ctx.fillRect(-4, 35, 8, 7); ctx.restore();
    }
    // the frames: the day's pictures riding the strip
    for (let k = 0; k < 4; k++) {
      const ph = k / 4 + fl * 0.5, u = K.fract(ph) * end, id = Math.floor(ph) * 4 + k;
      if (u < 0.08 || u > end - 0.03) continue;
      const [x, y] = at(u);
      ctx.save(); ctx.translate(x, y);
      const fade = K.seg(u, 0.08, 0.16) * (1 - K.seg(u, end - 0.1, end - 0.03));
      ctx.globalAlpha *= fade;
      if (o.blank > 0.01) {
        D().card(ctx, ((id % 6) + 6) % 6, t);
        ctx.fillStyle = K.rgba('#ffffff', o.blank); K.rr(ctx, -54, -38, 108, 76, 12); ctx.fill();
      } else D().card(ctx, ((id % 6) + 6) % 6, t, '#ffd36b');
      ctx.restore();
    }
    ctx.restore();
  }

  AP.scenes['sleep-replay'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t, skip = b.opts.v === 'skip';
      if (!skip) {
        // ---------------------------------------------------------------- rewind: asleep, the day saved
        const lamp = 1 - K.smooth(K.seg(t, c.sleep - 0.1, c.sleep + 0.35));
        const deep = K.smooth(K.seg(t, c.deep - 0.1, c.deep + 0.6));
        room(ctx, b, c, { lamp, moonA: 0.3 + 0.02 * (t - 187) });
        // deep sleep: big slow waves rolling through the room (the slow oscillation), behind everything else
        if (deep > 0.01) {
          ctx.save(); ctx.globalCompositeOperation = 'screen';
          for (let k = 0; k < 3; k++) {
            ctx.strokeStyle = K.rgba(k === 1 ? '#b07cff' : '#7fd3ff', 0.16 * deep); ctx.lineWidth = 34 - k * 8;
            ctx.beginPath();
            for (let x = -40; x <= W + 40; x += 20) { const y = 360 + k * 60 + 70 * Math.sin(x / 210 - (t - c.deep) * 2.2 + k * 1.3); x === -40 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
            ctx.stroke();
          }
          ctx.restore();
        }
        cortex(ctx, b, c, { alpha: 0.75 + 0.25 * deep, lit: deep });
        sleeper(ctx, b, deep);
        const fl = flow(t, c);
        strip(ctx, b, c, { flow: fl, alpha: K.smooth(K.seg(t, 187.14, 187.5)) * 0.4 + 0.6 });
        // rewind: the symbol by the head while it spools back
        const rw = K.bump(t, (c.rewind + c.plays) / 2, (c.plays - c.rewind) / 2 + 0.15);
        if (rw > 0.01) {
          const [x, y] = at(0.13);
          ctx.save(); ctx.globalAlpha = rw; ctx.shadowColor = 'rgba(255,200,80,0.95)'; ctx.shadowBlur = 22; ctx.fillStyle = '#ffd36b';
          for (const dx of [0, 26]) { K.poly(ctx, [[x + 10 + dx, y - 20], [x - 16 + dx, y], [x + 10 + dx, y + 20]]); ctx.fill(); }
          ctx.restore();
        }
        // play: a bright play head as it runs forward
        const pl = K.smooth(K.seg(t, c.plays, c.plays + 0.2)) * (1 - deep * 0.5);
        if (pl > 0.01) { const [x, y] = at(0.13); ctx.save(); ctx.globalAlpha = pl; ctx.fillStyle = '#ffd36b'; ctx.shadowColor = 'rgba(255,200,80,0.95)'; ctx.shadowBlur = 22; K.poly(ctx, [[x - 12, y - 20], [x + 16, y], [x - 12, y + 20]]); ctx.fill(); ctx.restore(); }
        // shipping: frames sail off the strip's end into the cortex and land in the stacks, one per beat
        const counts = [0, 0, 0];
        c.lands.forEach((lt, i) => {
          const si = i % 3, dt = t - (lt - 0.45);
          if (dt < 0) return;
          if (dt >= 0.45) { counts[si]++; return; }
          const u = dt / 0.45, from = at(0.97), to = [STACKS[si][0], STACKS[si][1] - (2 + counts[si]) * 12];
          const x = K.lerp(from[0], to[0], K.ease.inOut(u)), y = K.lerp(from[1], to[1], u) - 70 * Math.sin(Math.PI * u);
          ctx.save(); ctx.translate(x, y); ctx.rotate(0.4 * (1 - u)); ctx.scale(K.lerp(0.75, 0.5, u), K.lerp(0.75, 0.5, u));
          D().card(ctx, i, t, '#ffd36b'); ctx.restore();
        });
        STACKS.forEach((p, i) => stack(ctx, b, p, 2 + counts[i], false));   // two earlier days already filed in each
        // a pulse where each frame lands
        c.lands.forEach((lt, i) => { const a = K.bump(t, lt + 0.03, 0.18); if (a > 0.01) K.glow(ctx, STACKS[i % 3][0], STACKS[i % 3][1] - 40, 90, '#ffd36b', 0.6 * a); });
        K.field(ctx, { seed: 87, n: 34, t, vx: -6, vy: -10, col: '#fff1c9', alpha: 0.35, size: [0.8, 2.2], wobble: 16 });
        K.vignette(ctx, 0.5, W, H, '20,8,50');
      } else {
        // ---------------------------------------------------------------- skip: awake, cramming, the day lost
        const z = 1.16, F = [880, 330], P = [820, 330];
        ctx.save(); ctx.translate(P[0], P[1]); ctx.scale(z, z); ctx.translate(-F[0], -F[1]);
        const race = K.seg(t, c.cram - 0.2, c.due);                          // the night races past the window
        const dawn = K.smooth(K.seg(t, c.blank - 0.5, c.due + 0.1));
        room(ctx, b, c, { lamp: 0, moonA: 0.35 + 0.6 * K.ease.inOut(race), dawn });
        cortex(ctx, b, c, { alpha: 0.5 - 0.25 * K.smooth(K.seg(t, c.save, c.lose)), lit: 0 });
        STACKS.forEach((p) => { ctx.strokeStyle = 'rgba(243,232,255,0.35)'; ctx.lineWidth = 2; ctx.setLineDash([6, 6]); K.rr(ctx, p[0] - 20, p[1] - 14, 40, 28, 5); ctx.stroke(); ctx.setLineDash([]); });   // empty slots
        crammer(ctx, b, c);
        // the books, one more on every beat of "cram it all night long"
        const n = c.books.filter((x) => x <= t).length;
        for (let k = 0; k < n; k++) {
          const land = K.ease.back(K.clamp((t - c.books[k]) / 0.18));
          const col = ['#ffd36b', '#7fd3ff', '#ff7a8a', '#b07cff', '#5fcf7a'][k % 5];
          ctx.save(); ctx.translate(1120 + 6 * Math.sin(k * 2.1), 300 - k * 17 - 30 * (1 - land)); ctx.rotate(0.06 * Math.sin(k * 1.9));
          ctx.fillStyle = col; K.rr(ctx, -46, -8, 92, 17, 3); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(-40, -4, 80, 3);
          ctx.restore();
        }
        // the torn strip: frames crumble before they reach the cortex
        const broken = K.smooth(K.seg(t, c.skip, c.save + 0.3));
        const blank = K.smooth(K.seg(t, c.blank - 0.05, c.blank + 0.25));
        strip(ctx, b, c, { flow: 0.25 * (t - 190.6), broken, blank, alpha: 0.95 - 0.3 * blank });
        // the crumbs: dust falling off where the strip tore
        if (broken > 0.01) {
          const e = at(1 - 0.25 * broken);
          // the torn end: a ragged edge, and the frames that reach it break into falling pieces
          for (let k = 0; k < 70; k++) {
            const u = K.fract(t * 0.5 + K.hash(k, 13)), x = e[0] - 50 + 100 * K.hash(k, 14) - 60 * u, y = e[1] - 20 + 340 * u * u + 20 * K.hash(k, 15);
            const col = ['#ffd36b', '#fff3dc', '#7fd3ff', '#ff7a8a'][k % 4], sz = 4 + 8 * K.hash(k, 16) * (1 - 0.5 * u);
            ctx.save(); ctx.translate(x, y); ctx.rotate(u * 6 + k);
            ctx.fillStyle = K.rgba(col, 0.85 * broken * (1 - u)); ctx.fillRect(-sz / 2, -sz / 2, sz, sz * 0.7);
            ctx.restore();
          }
        }
        // the blank: a soft white flash on the word, then the cold of dawn
        const fl = K.bump(t, c.blank + 0.05, 0.22);
        if (fl > 0.01) { ctx.fillStyle = K.rgba('#ffffff', 0.35 * fl); ctx.fillRect(-200, -200, W + 400, H + 400); }
        ctx.restore();
        K.vignette(ctx, 0.5, W, H, '20,8,50');
      }
    },
  };
})();
