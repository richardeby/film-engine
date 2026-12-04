/* scenes/surprise-lesson.js: THE ERROR IS THE LESSON.
   Shot 124.61-128.09. An archery range as night falls, under floodlights. An archer looses an arrow on every other
   beat (the shot opens at full draw); each arrow lands closer to the centre.
     45 "so surprise is the teacher and the error's the lesson,"
                         every hit draws its error: a dashed line from the arrow to the centre, lit by the surprise
                         (cool for a miss worse than the guess, gold for one better than it). The error then flies up
                         into the sky and becomes a star: a data point, its height how close the shot was
     46 "every miss is the data, every rep is progression."
                         the stars connect into a line that rises shot by shot (the fourth arrow is loosed on "rep");
                         on "progression" the line shoots on upward in gold
   The sky is the chart; nothing is written. Science: learning runs on prediction errors (Schultz, Dayan and Montague,
   1997): the miss is the information the next attempt uses. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, GOLD = AP.SIGNAL;

  /* ---------------------------------------------------------------- story times and the four shots */
  let C = null;
  const TGT = { x: 1062, y: 300, r: 92 };
  const cues = (b) => C || (C = (() => {
    const B = b.T.beats, V = AP.v2c;
    const i0 = V.beatIdx(B, b.T.sections.find((s) => s.id === 'verse2').start + 0.02) + 60;   // verse bar 15 = this shot
    const c = { shot0: B[i0], surprise: b.cue(45, 'surprise'), lesson: b.cue(45, 'lesson'), data: b.cue(46, 'data'), rep: b.cue(46, 'rep'), prog: b.cue(46, 'progression') };
    // [release time, hit offset from the centre (in target radii), surprise: -1 dip / 0 flat / +1 burst]
    c.shots = [
      { T: B[i0], off: [-0.72, 0.5], rpe: -1 },
      { T: B[i0 + 2], off: [0.5, -0.36], rpe: 0 },
      { T: B[i0 + 4], off: [-0.2, 0.18], rpe: 1 },
      { T: B[i0 + 6], off: [0.04, -0.03], rpe: 1 },
    ];
    c.shots.forEach((s, k) => {
      s.land = s.T + FLY; s.star = s.land + 0.3;
      s.acc = 1 - Math.hypot(s.off[0], s.off[1]);
      s.sx = 470 + k * 132; s.sy = 200 - s.acc * 130;
    });
    return c;
  })());
  const FLY = 0.2;

  /* ---------------------------------------------------------------- the range at nightfall */
  function range(ctx, b, c) {
    const t = b.t;
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, 430, [[0, '#120828'], [0.5, '#2e1240'], [0.85, '#7a2a4a'], [1, '#c8504f']]); ctx.fillRect(0, 0, W, 430);
    // faint far stars (the real ones), twinkling
    for (let i = 0; i < 40; i++) {
      const x = K.hash(i, 61) * W, y = K.hash(i, 62) * 300;
      K.dot(ctx, x, y, 1.6 + 1.2 * K.hash(i, 63), '#fff0e0', 0.25 + 0.2 * Math.sin(t * (1 + K.hash(i, 64) * 2) + i));
    }
    // distant tree line (0.2x)
    ctx.fillStyle = '#2a0e30'; ctx.beginPath(); ctx.moveTo(0, 430);
    for (let x = 0; x <= W; x += 18) ctx.lineTo(x, 392 - 26 * Math.abs(Math.sin(x * 0.021 + 1)) - 10 * K.noise(x * 0.05 + t * 0.1, 4));
    ctx.lineTo(W, 430); ctx.closePath(); ctx.fill();
    // the field
    ctx.fillStyle = K.lin(ctx, 0, 410, 0, H, [[0, '#3a1a3a'], [0.4, '#2a1030'], [1, '#160818']]); ctx.fillRect(0, 410, W, H - 410);
    // floodlights: poles and lamps; the light breathes with the beat
    for (const [x, side] of [[640, 1], [1220, -1]]) {
      ctx.fillStyle = '#1c0a22'; ctx.fillRect(x - 5, 120, 10, 300);
      K.rr(ctx, x - 34, 104, 68, 26, 8); ctx.fillStyle = '#2a1430'; ctx.fill();
      const br = 0.7 + 0.25 * b.hit + 0.15 * b.beat.kick;
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = K.lin(ctx, 0, 120, 0, 430, [[0, K.rgba('#ffe8c0', 0.3 * br)], [1, 'rgba(255,220,170,0)']]);
      K.poly(ctx, [[x - 28, 124], [x + 28, 124], [x + 160 * side + 120, 430], [x + 160 * side - 200, 430]]); ctx.fill();
      ctx.restore();
      for (let k = 0; k < 3; k++) K.dot(ctx, x - 20 + k * 20, 117, 9, '#fff4d8', br);
      K.glow(ctx, x, 117, 90, '#ffd8a0', 0.5 * br);
    }
  }

  /* ---------------------------------------------------------------- the target */
  const RINGS = ['#f3e6d0', '#5a3a7a', '#4fa8ff', '#ff5a6a', '#ffd34d'];
  function target(ctx, b, c) {
    const t = b.t, { x, y, r } = TGT;
    // stand
    ctx.strokeStyle = '#4a2430'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 60, 440); ctx.lineTo(x - 10, y); ctx.moveTo(x + 60, 440); ctx.lineTo(x + 10, y); ctx.moveTo(x + 4, 450); ctx.lineTo(x + 30, y + 40); ctx.stroke();
    V_shadow(ctx, x, 446, 110, 14);
    // the face, rings out to in
    ctx.save(); ctx.shadowColor = 'rgba(10,0,20,0.5)'; ctx.shadowBlur = 22; ctx.fillStyle = '#e8d8c0'; ctx.beginPath(); ctx.arc(x, y, r + 8, 0, K.TAU); ctx.fill(); ctx.restore();
    RINGS.forEach((col, k) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r * (1 - k * 0.19), 0, K.TAU); ctx.fill(); });
    ctx.strokeStyle = 'rgba(40,10,40,0.35)'; ctx.lineWidth = 1.5;
    for (let k = 1; k < 10; k++) { ctx.beginPath(); ctx.arc(x, y, r * k / 10, 0, K.TAU); ctx.stroke(); }
    // the centre glows with each burst
    const burst = c.shots.reduce((m, s) => (s.rpe > 0 && t >= s.land ? Math.max(m, Math.exp(-(t - s.land) / 0.35)) : m), 0);
    K.glow(ctx, x, y, 60 + 90 * burst, GOLD, 0.3 + 0.6 * burst);
  }
  const V_shadow = (ctx, x, y, rx, ry) => AP.v2c.shadow(ctx, x, y, rx, ry, 0.5);
  const hitPt = (s) => [TGT.x + s.off[0] * TGT.r, TGT.y + s.off[1] * TGT.r];

  /* ---------------------------------------------------------------- the archer */
  const ARCH = { x: 196, y: 452, s: 1.32 };
  function archer(ctx, b, c) {
    const t = b.t, V = AP.v2c, s = ARCH.s, ax = ARCH.x, ay = ARCH.y;
    const hip = [ax, ay - 94 * s], up = [0.02, -1], front = [1, 0.02];
    const shoulder = V.add(hip, up, 64 * s), head = V.add(V.add(shoulder, up, 22 * s), front, 6 * s);
    // the next release and the phase of this draw
    let k = c.shots.findIndex((x) => x.T >= t - 1e-6);
    const T1 = k >= 0 ? c.shots[k].T : c.shots[3].T + 0.87, T0 = k > 0 ? c.shots[k - 1].T : T1 - 0.87;
    const u = K.clamp((t - T0) / (T1 - T0));
    const bowHand = V.add(V.add(shoulder, front, 78 * s), up, 4 * s);
    const anchor = V.add(V.add(head, front, 4 * s), up, -14 * s);
    const nock = V.add(bowHand, front, -24 * s);
    // draw: follow-through, back to the string, draw to the anchor, hold, loose ON the beat
    let hand, drawn;
    if (t < c.shots[0].T) { hand = anchor; drawn = 1; }
    else if (u < 0.18) { hand = V.add(anchor, front, -10 * s * Math.sin(Math.PI * u / 0.18)); drawn = 0; }
    else if (u < 0.45) { hand = V.lerp2(anchor, nock, K.ease.inOut((u - 0.18) / 0.27)); drawn = 0; }
    else if (u < 0.92) { const e = K.ease.inOut((u - 0.45) / 0.47); hand = V.lerp2(nock, anchor, e); drawn = e; }
    else { hand = anchor; drawn = 1; }
    const ankleN = [ax + 22 * s, ay], ankleF = [ax - 24 * s, ay - 2];
    const J = {
      hip, shoulder, head,
      ankleN, toeN: [ankleN[0] + 16 * s, ay + 1], kneeN: V.ik(hip, ankleN, 50 * s, 48 * s, [1, 0]),
      ankleF, toeF: [ankleF[0] + 15 * s, ay - 1], kneeF: V.ik(hip, ankleF, 50 * s, 48 * s, [1, 0]),
      handF: bowHand, elbowF: V.ik(shoulder, bowHand, 40 * s, 39 * s, [0, 1]),
      handN: hand, elbowN: V.ik(shoulder, hand, 34 * s, 32 * s, [-0.4, -0.2]),
    };
    V.shadow(ctx, ax, ay + 4, 60, 12, 0.5);
    // the bow (recurve) and string; the arrow on the string while drawing
    const top = V.add(V.add(bowHand, up, 78 * s), front, -14 * s), bot = V.add(V.add(bowHand, up, -78 * s), front, -14 * s);
    const bow = (g) => {
      g.save(); g.lineCap = 'round';
      g.strokeStyle = '#ffd34d'; g.lineWidth = 1.6;
      g.beginPath(); g.moveTo(top[0], top[1]); g.lineTo(hand[0] * drawn + nock[0] * (1 - drawn), hand[1] * drawn + nock[1] * (1 - drawn)); g.lineTo(bot[0], bot[1]); g.stroke();
      g.strokeStyle = '#ff6f61'; g.lineWidth = 7;
      g.beginPath(); g.moveTo(top[0], top[1]); g.quadraticCurveTo(bowHand[0] + 50 * s, bowHand[1], bot[0], bot[1]); g.stroke();
      g.strokeStyle = 'rgba(255,220,200,0.7)'; g.lineWidth = 2;
      g.beginPath(); g.moveTo(top[0] + 2, top[1]); g.quadraticCurveTo(bowHand[0] + 50 * s, bowHand[1] - 2, bot[0] + 2, bot[1]); g.stroke();
      if (drawn > 0.05 || t < c.shots[0].T) {
        const tail = hand, tipX = tail[0] + 128 * s;
        g.strokeStyle = '#f0e0c8'; g.lineWidth = 3.5; g.beginPath(); g.moveTo(tail[0], tail[1]); g.lineTo(tipX, tail[1]); g.stroke();
        g.fillStyle = '#c8d0e0'; K.poly(g, [[tipX + 12, tail[1]], [tipX, tail[1] - 5], [tipX, tail[1] + 5]]); g.fill();
        g.fillStyle = '#7fd8ff'; K.poly(g, [[tail[0], tail[1]], [tail[0] + 16, tail[1] - 8], [tail[0] + 22, tail[1]], [tail[0] + 16, tail[1] + 8]]); g.fill();
      }
      g.restore();
    };
    V.figure(ctx, J, { s, shirt: '#3f7fff', pants: '#2b1d5c', skin: '#e0a680', hair: '#5a2a1a', shoe: '#f2e8ff', rim: '#ffd8a0', rimDir: [1, -0.4], behind: bow });
    return { bowHand };
  }

  /* ---------------------------------------------------------------- arrows, errors, stars */
  function flights(ctx, b, c, A) {
    const t = b.t;
    c.shots.forEach((s, k) => {
      const hp = hitPt(s), a = t - s.T;
      if (a < 0) return;
      const from = [A.bowHand[0] + 60, A.bowHand[1]];
      const ang = Math.atan2(hp[1] - from[1], hp[0] - from[0]);
      if (a < FLY) {
        // in flight, with a streak
        const e = a / FLY, x = K.lerp(from[0], hp[0], e), y = K.lerp(from[1], hp[1], e) - 26 * Math.sin(Math.PI * e);
        K.trace(ctx, [[x - Math.cos(ang) * 120, y - Math.sin(ang) * 120], [x, y]], { col: '#fff0d0', glow: '#ffd8a0', blur: 12, width: 3, alpha: 0.6 });
        arrow(ctx, x, y, ang, 1);
        return;
      }
      // stuck in the target, with a little quiver on landing
      const wob = 0.12 * Math.exp(-(t - s.land) / 0.15) * Math.sin((t - s.land) * 60);
      arrow(ctx, hp[0], hp[1], ang + wob, 0.65);
      // the error: a dashed line to the centre, coloured by the surprise
      const col = s.rpe < 0 ? '#5fa8ff' : s.rpe > 0 ? GOLD : '#e8e0f0';
      const show = K.seg(t, s.land, s.land + 0.08) * (1 - 0.6 * K.seg(t, s.star, s.star + 0.3));
      ctx.save(); ctx.globalAlpha = show; ctx.setLineDash([8, 6]); ctx.lineDashOffset = -t * 30;
      ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.shadowColor = col; ctx.shadowBlur = 12;
      ctx.beginPath(); ctx.moveTo(hp[0], hp[1]); ctx.lineTo(TGT.x, TGT.y); ctx.stroke(); ctx.restore();
      // the surprise at the moment it lands: a dip (cool, shrinking ring), flat (a small blink), a burst (gold rays)
      const f = t - s.land;
      if (f < 0.45) {
        const e = f / 0.45;
        if (s.rpe < 0) { ctx.strokeStyle = K.rgba('#5fa8ff', 1 - e); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(hp[0], hp[1], 46 * (1 - e) + 6, 0, K.TAU); ctx.stroke(); }
        else if (s.rpe === 0) K.dot(ctx, hp[0], hp[1], 16, '#ffffff', 0.7 * (1 - e));
        else for (let i = 0; i < 10; i++) { const an = i / 10 * K.TAU; K.trace(ctx, [[hp[0] + Math.cos(an) * 14, hp[1] + Math.sin(an) * 14], [hp[0] + Math.cos(an) * (20 + 50 * e), hp[1] + Math.sin(an) * (20 + 50 * e)]], { col: GOLD, width: 3, alpha: 1 - e }); }
      }
      // the error flies up into the sky and becomes a star
      const g = K.seg(t, s.land + 0.12, s.star);
      if (g > 0 && g < 1) {
        const e = K.ease.inOut(g), x = K.lerp(hp[0], s.sx, e), y = K.lerp(hp[1], s.sy, e) - 90 * Math.sin(Math.PI * e);
        K.glow(ctx, x, y, 40, col, 0.8); K.dot(ctx, x, y, 10, '#ffffff', 1);
      }
    });
  }
  function arrow(ctx, x, y, ang, len) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.strokeStyle = '#f0e0c8'; ctx.lineWidth = 3.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(-150 * len, 0); ctx.lineTo(0, 0); ctx.stroke();
    ctx.fillStyle = '#7fd8ff'; K.poly(ctx, [[-150 * len, 0], [-134 * len, -8], [-128 * len, 0], [-134 * len, 8]]); ctx.fill();
    ctx.restore();
  }
  /* the sky is the chart: one star per shot (higher = closer), joined into a rising line */
  function stars(ctx, b, c) {
    const t = b.t;
    // faint guides
    ctx.strokeStyle = 'rgba(255,220,240,0.05)'; ctx.lineWidth = 1.5;
    for (let k = 0; k < 4; k++) { const y = 200 - k * 43; ctx.beginPath(); ctx.moveTo(440, y); ctx.lineTo(900, y); ctx.stroke(); }
    const pts = [];
    c.shots.forEach((s) => { if (t >= s.star) pts.push([s.sx, s.sy, s]); });
    // the line grows to each new star
    if (pts.length > 1) {
      const line = pts.map(([x, y]) => [x, y]);
      const last = pts[pts.length - 1][2], prev = pts[pts.length - 2];
      const grow = K.ease.out(K.seg(t, last.star, last.star + 0.25));
      line[line.length - 1] = [K.lerp(prev[0], last.sx, grow), K.lerp(prev[1], last.sy, grow)];
      K.trace(ctx, line, { col: '#ffcf5a', glow: '#ffb347', blur: 18, width: 5, core: '#fff6d8' });
    }
    pts.forEach(([x, y, s]) => {
      const age = t - s.star, pop = 1 + 0.8 * Math.exp(-age / 0.12);
      const col = s.rpe < 0 ? '#7fb8ff' : s.rpe > 0 ? GOLD : '#f0e8ff';
      K.glow(ctx, x, y, (36 + 10 * b.beat.kick) * pop, col, 0.75);
      ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.6); ctx.scale(pop, pop);
      ctx.fillStyle = '#ffffff'; ctx.beginPath();
      for (let i = 0; i < 8; i++) { const r = i % 2 ? 4 : 12, an = i / 8 * K.TAU; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); }
      ctx.closePath(); ctx.fill(); ctx.restore();
    });
    // "progression": the line shoots on upward in gold
    const go = K.seg(t, c.prog, c.prog + 0.45);
    if (go > 0 && pts.length) {
      const [x, y] = pts[pts.length - 1], e = K.ease.out(go), tip = [x + 200 * e, y - 34 * e];
      K.trace(ctx, [[x, y], tip], { col: GOLD, glow: '#ffb020', blur: 26, width: 7, core: '#ffffff' });
      ctx.save(); ctx.translate(tip[0], tip[1]); ctx.rotate(Math.atan2(-34, 200)); ctx.fillStyle = GOLD;
      K.poly(ctx, [[16, 0], [-8, -12], [-8, 12]]); ctx.fill(); ctx.restore();
      K.glow(ctx, tip[0], tip[1], 80, GOLD, 0.8);
    }
  }

  /* ---------------------------------------------------------------- the scene */
  AP.scenes['surprise-lesson'] = {
    draw(ctx, b) {
      const c = cues(b);
      range(ctx, b, c);
      stars(ctx, b, c);
      target(ctx, b, c);
      const A = archer(ctx, b, c);
      flights(ctx, b, c, A);
      K.field(ctx, { seed: 45, n: 24, t: b.t, x0: 0, y0: 120, w: W, h: 330, vx: 6, vy: -4, col: '#ffe8c0', alpha: 0.45, size: [0.7, 1.8], wobble: 14 });
      K.vignette(ctx, 0.5);
    },
  };
})();
