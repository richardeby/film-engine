/* scenes/seahorse-writer.js: THE SEAHORSE WRITES THE DAY.
   Verse 3 opens on the beat switch (the skeleton's zap cut at 183.67). The walker's glass head, big, in profile against
   a city at dusk; in the middle of the brain the hippocampus is a friendly seahorse (the Greek name) writing the day:
     63 "Seahorse in the middle, hippocampus, that's the writer,"   the seahorse glows in the middle of the brain; its
                                                                     snout scribbles; the ink ribbon pours out behind it
     64 "writes the whole day fast, then the night makes it tighter," moments of the day (sunrise, coffee, the bus, the
                                                                     laptop, the gym, dinner) stream in through the front
                                                                     of the head and are written fast; on "night" the sky
                                                                     turns to night and the loose ribbon pulls tight into
                                                                     a neat coil (sleep tightens the new memory)
   The camera is the skeleton's; the type carries the speed, so the setting holds and stays rich. Lyrics: bottom left.
   This file adds AP.pkgD.pic (the day's little pictures, shared with sleep-replay). */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit, TAU = Math.PI * 2, W = 1280, H = 720;
  const D = AP.pkgD = AP.pkgD || {};

  /* ---------- the day's moments: little flat pictures in a card, about 96 x 64, centred. No words, no logos. */
  D.pic = (c, kind, t = 0) => {
    c.save();
    K.rr(c, -48, -32, 96, 64, 9); c.clip();
    switch (kind % 6) {
      case 0: { // sunrise over the roofs
        c.fillStyle = K.lin(c, 0, -32, 0, 32, [[0, '#ffb26b'], [1, '#ff7a8a']]); c.fillRect(-48, -32, 96, 64);
        c.fillStyle = '#fff1c9'; c.beginPath(); c.arc(0, 10, 18, Math.PI, 0); c.fill();
        c.fillStyle = '#5a3893'; [[-48, 4, 26, 28], [-20, 12, 18, 20], [10, 6, 22, 26], [34, 14, 16, 18]].forEach(([x, y, w, h]) => c.fillRect(x, y, w, h));
        break;
      }
      case 1: { // a coffee cup, steaming
        c.fillStyle = '#7fd3ff'; c.fillRect(-48, -32, 96, 64);
        c.fillStyle = '#fff6ef'; K.rr(c, -16, -6, 30, 30, 6); c.fill();
        c.strokeStyle = '#fff6ef'; c.lineWidth = 5; c.beginPath(); c.arc(16, 8, 8, -1.2, 1.2); c.stroke();
        c.fillStyle = '#8a4f3a'; c.fillRect(-12, -3, 22, 5);
        c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2.5;
        for (let k = 0; k < 2; k++) { c.beginPath(); c.moveTo(-6 + k * 10, -10); c.bezierCurveTo(-12 + k * 10, -16 - 2 * Math.sin(t * 6 + k), 0 + k * 10, -20, -6 + k * 10, -28); c.stroke(); }
        break;
      }
      case 2: { // the bus on a street
        c.fillStyle = '#9fd8ff'; c.fillRect(-48, -32, 96, 64);
        c.fillStyle = '#3b3b4a'; c.fillRect(-48, 16, 96, 16);
        c.fillStyle = '#ff7a8a'; K.rr(c, -36, -16, 70, 32, 6); c.fill();
        c.fillStyle = '#e8f6ff'; for (let k = 0; k < 4; k++) c.fillRect(-30 + k * 16, -10, 11, 10);
        c.fillStyle = '#2a1a3a'; c.beginPath(); c.arc(-20, 17, 6, 0, TAU); c.arc(20, 17, 6, 0, TAU); c.fill();
        break;
      }
      case 3: { // the laptop at work
        c.fillStyle = '#b07cff'; c.fillRect(-48, -32, 96, 64);
        c.fillStyle = '#2a1a55'; K.rr(c, -26, -22, 52, 34, 4); c.fill();
        c.fillStyle = '#7fd3ff'; c.fillRect(-21, -17, 42, 24);
        c.strokeStyle = '#ffffff'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { c.beginPath(); c.moveTo(-16, -11 + k * 6); c.lineTo(-16 + 18 + 10 * K.hash(k, 4), -11 + k * 6); c.stroke(); }
        c.fillStyle = '#e8e0f6'; K.poly(c, [[-34, 14], [34, 14], [40, 22], [-40, 22]]); c.fill();
        break;
      }
      case 4: { // the gym: a barbell
        c.fillStyle = '#ffd36b'; c.fillRect(-48, -32, 96, 64);
        c.fillStyle = '#5a5f7a'; c.fillRect(-40, -3, 80, 6);
        c.fillStyle = '#e2607f'; K.rr(c, -36, -18, 10, 36, 3); c.fill(); K.rr(c, 26, -18, 10, 36, 3); c.fill();
        c.fillStyle = '#7a3a5a'; K.rr(c, -25, -12, 7, 24, 2); c.fill(); K.rr(c, 18, -12, 7, 24, 2); c.fill();
        break;
      }
      default: { // dinner: a plate
        c.fillStyle = '#2ca6a5'; c.fillRect(-48, -32, 96, 64);
        c.fillStyle = '#fff6ef'; c.beginPath(); c.ellipse(0, 4, 32, 20, 0, 0, TAU); c.fill();
        c.fillStyle = '#ff9a3d'; c.beginPath(); c.arc(-9, 2, 8, 0, TAU); c.fill();
        c.fillStyle = '#5fcf7a'; c.beginPath(); c.arc(8, 6, 7, 0, TAU); c.fill();
        c.fillStyle = '#e2607f'; c.beginPath(); c.arc(4, -4, 5, 0, TAU); c.fill();
      }
    }
    c.restore();
  };
  /* a card holding a picture: a light frame with a soft shadow */
  D.card = (c, kind, t, glow) => {
    c.save();
    if (glow) { c.shadowColor = glow; c.shadowBlur = 18; }
    c.fillStyle = '#fff3dc'; K.rr(c, -54, -38, 108, 76, 12); c.fill();
    c.restore();
    D.pic(c, kind, t);
  };

  let C = null;
  const onF = (s) => Math.round(s * 24) / 24;
  const cues = (b) => C || (C = {
    sea: onF(b.cue(63, 'seahorse')), middle: onF(b.cue(63, 'middle')), hippo: onF(b.cue(63, 'hippocampus')), writer: onF(b.cue(63, 'writer')),
    writes: onF(b.cue(64, 'writes')), day: onF(b.cue(64, 'day')), fast: onF(b.cue(64, 'fast')), night: onF(b.cue(64, 'night')), tighter: onF(b.cue(64, 'tighter')),
  });

  const HEAD = [905, 300], R = 262;

  AP.scenes['seahorse-writer'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t, pal = b.pal;
      const night = K.smooth(K.seg(t, c.night - 0.15, c.night + 0.45));
      const tight = K.ease.inOut(K.seg(t, c.night - 0.1, c.tighter - 0.06));
      const glowSea = K.smooth(K.seg(t, 183.67, c.middle)) ;
      // ---- the sky: dusk -> night
      ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, K.mix('#3a2470', '#1a1040', night)], [0.5, K.mix('#8a5ac0', '#3c2678', night)], [0.78, K.mix('#ff9a7a', '#6a48a8', night)], [1, K.mix('#ffc27a', '#7f58bd', night)]]);
      ctx.fillRect(-40, -40, W + 80, H + 80);
      // the sun going down (left), the moon and stars coming up
      const sunY = 360 + 150 * K.ease.in(K.seg(t, 183.67, c.night + 0.3));
      K.glow(ctx, 230, sunY, 340, '#ff9a4d', 0.7 * (1 - night));
      ctx.fillStyle = K.rad(ctx, 220, sunY - 12, 4, 62, [[0, K.rgba('#fff3c4', 1 - night)], [0.6, K.rgba('#ffd36b', 1 - night)], [1, K.rgba('#ff9a4d', 1 - night)]]); ctx.beginPath(); ctx.arc(230, sunY, 60, 0, TAU); ctx.fill();
      if (night > 0.01) {
        for (let i = 0; i < 60; i++) K.dot(ctx, K.hash(i, 71) * W, K.hash(i, 72) * 380, 1.2 + 1.8 * K.hash(i, 73), '#fff6e0', night * (0.45 + 0.45 * Math.sin(t * 3 + i)));
        const my = 150 - 40 * night;
        ctx.fillStyle = K.rgba('#fff1c9', night); ctx.beginPath(); ctx.arc(420, my, 34, 0, TAU); ctx.fill();
        ctx.fillStyle = K.mix('#3a2470', '#1a1040', night); ctx.beginPath(); ctx.arc(436, my - 10, 30, 0, TAU); ctx.fill();
        K.glow(ctx, 420, my, 140, '#c8b8ff', 0.35 * night);
      }
      // drifting dusk clouds (far layer)
      for (let k = 0; k < 4; k++) {
        const x = K.fract(K.hash(k, 81) + t * 0.006) * 1600 - 160, y = 80 + 140 * K.hash(k, 82);
        ctx.fillStyle = K.rgba(K.mixHex('#ffb6c8', '#5a3893', night), 0.35);
        ctx.beginPath(); ctx.ellipse(x, y, 120, 16, 0, 0, TAU); ctx.ellipse(x + 50, y - 12, 70, 14, 0, 0, TAU); ctx.fill();
      }
      // the city: two layers of flat roofs, windows lighting up as night falls
      D.skyline(ctx, { x0: -40, x1: W + 40, base: H, hMin: 150, hMax: 300, col: K.mix('#6a4aa0', '#2a1a55', night), seed: 63, t, lit: '#ffd36b', litA: 0.25 + 0.65 * night, winA: 0.18 + 0.2 * night });
      D.skyline(ctx, { x0: -60, x1: W + 60, base: H + 20, hMin: 60, hMax: 190, col: K.mix('#45307a', '#1c1040', night), seed: 64, t, lit: '#ffb26b', litA: 0.3 + 0.6 * night, winA: 0.2 + 0.25 * night });
      // the day's moments streaming in from the city to the front of the head (fast: the whole day)
      const eye = [HEAD[0] - R * 0.86, HEAD[1] + 10];
      const stream = 1 - K.smooth(K.seg(t, c.night, c.night + 0.4));
      for (let k = 0; k < 7; k++) {
        const u = K.fract((t - 183.67) * 0.85 + k / 7);
        const id = Math.floor((t - 183.67) * 0.85 + k / 7) * 7 + k;
        const sx = -60 + 320 * K.hash(id, 3), sy = 250 + 150 * K.hash(id, 4);
        const x = K.lerp(sx, eye[0], K.ease.in(u)), y = K.lerp(sy, eye[1], u) - 120 * Math.sin(Math.PI * u);
        const sc = 0.55 * (1 - 0.6 * u);
        ctx.save(); ctx.globalAlpha = stream * K.seg(u, 0, 0.1) * (1 - K.seg(u, 0.85, 1)); ctx.translate(x, y); ctx.rotate(0.3 * Math.sin(id + t)); ctx.scale(sc, sc);
        D.card(ctx, id % 6, t, '#ffd36b'); ctx.restore();
      }
      // ---- the head: the walker's glass head, facing left (toward the city), the brain inside, the seahorse writing
      ctx.save();
      ctx.fillStyle = K.lin(ctx, 700, 0, 1180, 0, [[0, '#6a40aa'], [1, '#4a2f86']]);
      ctx.beginPath(); D.spline(ctx, [[640, H + 40], [700, 660], [880, 628], [1060, 650], [1220, 700], [1260, H + 40]], true); ctx.fill();
      ctx.fillStyle = '#e0a582'; K.rr(ctx, HEAD[0] - 50, HEAD[1] + R - 40, 100, 120, 40); ctx.fill();
      ctx.restore();
      const s = R / 128;
      ctx.save(); ctx.translate(HEAD[0], HEAD[1]); ctx.scale(-1, 1); ctx.translate(-HEAD[0], -HEAD[1]);   // face left
      D.glassHead(ctx, HEAD, R, {
        t, alpha: 0.9, top: '#f6b6e6', mid: '#d590d8', bot: '#9a5ab4', sulcus: '#7a3a8e', edge: '#ffe6fa', stem: '#b064a0', cere: '#d47cbc',
        lit: { col: '#b07cff', a: 0.25 * night },
      }, {
        tint: '#fff2e0',
        rimLight: { col: night > 0.5 ? '#c8b8ff' : '#ffc27a', a: 0.5, a0: -0.6, a1: 0.9 },
        inside: (bc) => writer(bc, b, c, { glowSea, tight, night }),
      });
      ctx.restore();
      // a warm or moonlit wash over everything, and the vignette
      K.vignette(ctx, 0.45, W, H, '20,8,50');
    },
  };

  /* inside the brain (brain units, facing +x; the scene mirrors it to face left): the ribbon and the seahorse */
  function writer(c, b, cc, S) {
    const D2 = AP.pkgD, t = b.t;
    const sx = 4, sy = 2, ss = 0.92;            // the seahorse, enlarged, in the middle of the brain
    const wr = 1 - S.tight;                     // writing fast until the night tightens it
    // the ribbon: from the snout tip back over the brain, loose and waving while it writes, then pulled into a coil
    const snout = [sx + ss * 36, sy + ss * -34];
    const pts = [];
    const N = 70;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      // loose: a long wave sweeping back (to -x) and round the top
      const lx = snout[0] - 30 - 120 * u + 14 * Math.sin(u * 9 - t * 7) * (1 - u * 0.3);
      const ly = snout[1] - 18 + 70 * Math.sin(u * 3.4 + 0.6) - 40 * u + 10 * Math.cos(u * 11 - t * 6);
      // tight: a neat spiral at the back of the brain
      const a = u * TAU * 2.6, rr = 44 * (1 - 0.82 * u);
      const tx = -52 + rr * Math.cos(a + t * 0.6), ty = -18 + rr * 0.8 * Math.sin(a + t * 0.6);
      const k = K.ease.inOut(K.clamp(S.tight * 1.15 - u * 0.15));
      pts.push([K.lerp(lx, tx, k), K.lerp(ly, ty, k)]);
    }
    const shown = K.clamp((t - 183.7) / 1.0);
    const vis = pts.slice(0, Math.max(2, Math.round(N * shown)));
    K.trace(c, vis, { col: '#3a1a5a', width: 16, alpha: 0.5 });
    K.trace(c, vis, { col: '#ffe0a0', glow: '#ffd36b', blur: 14, width: 11, alpha: 0.95 });
    // the writing on the ribbon: quick scribbles while loose; neat even lines once tight
    for (let i = 2; i < vis.length - 1; i += 2) {
      const p = vis[i], q = vis[i + 1], ang = Math.atan2(q[1] - p[1], q[0] - p[0]);
      c.save(); c.translate(p[0], p[1]); c.rotate(ang);
      c.strokeStyle = K.mix('#8a3a6a', '#5a2a9a', S.tight); c.lineWidth = 1.6;
      c.beginPath();
      const j = 2.6 * wr * Math.sin(i * 1.7 + t * 30);
      c.moveTo(-3, -2.5 + j); c.lineTo(0, 2.5 - j); c.lineTo(3, -2.5 + j * 0.5);
      c.stroke();
      c.restore();
    }
    // a bright bead where the pen is writing
    K.dot(c, snout[0] - 2, snout[1] + 2, 16 + 6 * b.beat.kick, '#fff1c9', 0.9 * wr + 0.3);
    // the seahorse, glowing: lit as "seahorse", bright on "hippocampus"
    const hot = K.bump(t, cc.hippo + 0.15, 0.5);
    K.glow(c, sx, sy + 6, 110, '#ffd36b', 0.35 + 0.35 * S.glowSea + 0.3 * hot + 0.15 * b.hit);
    c.save(); c.translate(sx, sy + 3 * Math.sin(t * 2.2)); c.scale(ss, ss);
    D2.seahorse(c, { t, write: wr, body: ['#ffd36b', '#ff9a6b'], fin: '#7fd3ff', eye: '#2a1a55' });
    c.restore();
  }
})();
