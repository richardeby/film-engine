/* scenes/dopamine-meter.js: DOPAMINE IS THE SURPRISE.
   A street fair at dusk ("a myth on the street"): string lights, striped tents, a high striker and a dopamine meter.
   The striker is the guess against the result: the glowing ring on its tower is what you EXPECT; the puck is what you
   GET. The meter (a needle gauge, zero at the top: warm to the right = burst, cool to the left = dip) shows dopamine.
   A person swings the hammer; every strike lands ON a beat on a sung word.
   v 'myth'  117.67-121.14 (lines 41-42), wide:
     "dopamine ain't pleasure"      a neon heart (the pleasure myth) glows over the meter, pulsing with the beat
     "that's a MYTH on the street"  it flickers, shorts out with a spray of sparks and swings dark on one chain
     "it's the BETTER than expected" the strike: the puck flies past the guess ring and rings the bell; the needle
                                    swings hard into the warm side and the meter bursts gold
     "it's the GUESS that you BEAT"  the guess ring flares on "guess"; on "beat" a second strike beats it again
   v 'error' 121.14-124.61 (lines 43-44), closer, lit from the other side:
     "get exactly what you FIGURED"  the strike on "figured": the puck stops exactly at the ring, no bell
     "and it BARELY MOVES at all"    the needle only trembles at zero
     "come up SHORT and it DIPS"     the strike on "short" falls below the ring; on "dips" the needle swings into the
                                    cool side and the meter dims blue
     "so you LEARN from the fall"   the guess ring slides down to where the puck got to (the prediction updates) as
                                    the puck falls
   Science: dopamine neurons signal reward prediction error: a burst when better than expected, little change when as
   expected, a dip when worse (Schultz, Dayan and Montague, 1997); it drives learning, not pleasure itself (Berridge). */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, GOLD = AP.SIGNAL;

  /* ---------------------------------------------------------------- story times */
  let C = null;
  const cues = (b) => C || (C = (() => {
    const B = b.T.beats, V = AP.v2c, near = (x) => B[Math.max(0, V.beatIdx(B, x + 0.217))];   // the grid beat nearest x
    const c = {
      pleasure: b.cue(41, 'pleasure'), myth: b.cue(41, 'myth'), better: b.cue(42, 'better'), guess: b.cue(42, 'guess'), beat: b.cue(42, 'beat'),
      figured: b.cue(43, 'figured'), barely: b.cue(43, 'barely'), short: b.cue(44, 'short'), dips: b.cue(44, 'dips'), learn: b.cue(44, 'learn'), fall: b.cue(44, 'fall'),
    };
    const G0 = 0.62;
    // strikes: [time, height the puck reaches (0..1, 1 = the bell), the guess at that moment]
    c.strikes = [
      { T: near(c.better), h: 1.0, kind: 'better' },
      { T: near(c.beat), h: 1.0, kind: 'better' },
      { T: near(c.figured), h: G0, kind: 'expected' },
      { T: near(c.short), h: 0.36, kind: 'worse' },
    ];
    c.G0 = G0; c.G1 = 0.44;
    return c;
  })());
  const RISE = 0.3, HOLD = 0.16, FALL = 0.42;
  /* the puck's height at t (0 = rest at the base) */
  const puck = (t, c) => {
    let h = 0;
    for (const s of c.strikes) {
      const a = t - s.T; if (a < 0 || a > RISE + HOLD + FALL) continue;
      if (a < RISE) h = s.h * (1 - Math.pow(1 - a / RISE, 2));
      else if (a < RISE + HOLD) h = s.h;
      else h = s.h * (1 - Math.pow((a - RISE - HOLD) / FALL, 2));
    }
    return Math.max(0, h);
  };
  /* the guess (expectation): it learns from the short one, sliding down to what happened */
  const guess = (t, c) => K.lerp(c.G0, c.G1, K.ease.inOut(K.seg(t, c.learn - 0.1, c.fall + 0.1)));
  /* dopamine (the needle): + burst for better, ~0 for as expected, - dip for worse; it reacts as the puck tops out */
  const dopa = (t, c) => {
    let v = 0;
    for (const s of c.strikes) {
      const a = t - (s.T + RISE * 0.9);
      if (a < 0) continue;
      if (s.kind === 'better') v += 1.0 * (1 - Math.exp(-a / 0.05)) * Math.exp(-a / 0.3);
      if (s.kind === 'worse') { const at = Math.max(0, t - (c.dips - 0.12)); v -= 0.62 * (1 - Math.exp(-at / 0.08)) * Math.exp(-Math.max(0, at - 0.45) / 0.45) * (t > c.dips - 0.12 ? 1 : 0); }
    }
    return K.clamp(v, -1, 1.2);
  };

  /* ---------------------------------------------------------------- layouts: wide for the myth, closer for the error */
  const LAY = {
    myth: { tower: { x: 520, base: 446, top: 92, w: 56 }, gauge: { x: 930, y: 352, r: 150 }, heart: { x: 930, y: 118 }, person: { x: 350, y: 448, s: 1.28 }, key: -1 },
    error: { tower: { x: 470, base: 452, top: 70, w: 66 }, gauge: { x: 930, y: 372, r: 186 }, heart: null, person: { x: 336, y: 456, s: 1.42 }, key: 1 },
  };

  /* ---------------------------------------------------------------- the fair at dusk */
  function fair(ctx, b, L) {
    const t = b.t;
    ctx.fillStyle = K.lin(ctx, 0, 0, 0, H, [[0, '#1a0b2e'], [0.45, '#4a1c45'], [0.72, '#a8434a'], [1, '#2a0e28']]); ctx.fillRect(0, 0, W, H);
    // striped tents at both sides (far layer)
    const tent = (cx, base, w, h, a, z) => {
      for (let k = 0; k < 8; k++) {
        const x0 = cx - w / 2 + k * w / 8, x1 = x0 + w / 8;
        ctx.fillStyle = k % 2 ? a : z;
        K.poly(ctx, [[cx, base - h], [x0, base - h * 0.35], [x0, base], [x1, base], [x1, base - h * 0.35]]); ctx.fill();
      }
      ctx.fillStyle = 'rgba(20,4,24,0.35)'; ctx.fillRect(cx - w / 2, base - h * 0.35, w, h * 0.35);
      ctx.fillStyle = '#ffd34d'; ctx.beginPath(); ctx.arc(cx, base - h - 6, 6, 0, K.TAU); ctx.fill();
    };
    const sh = L.key * t * 2;
    tent(150 + sh * 0.2, 470, 330, 250, '#8a2a4a', '#d8a08a');
    tent(1150 + sh * 0.2, 470, 300, 230, '#6a2a6a', '#e0a890');
    // the ground: a lit midway
    ctx.fillStyle = K.lin(ctx, 0, 450, 0, H, [[0, '#4a1a3a'], [1, '#1c0a1e']]); ctx.fillRect(0, 450, W, H - 450);
    // the key light: from the left (myth) or the right (error)
    K.glow(ctx, L.key < 0 ? 160 : 1120, 120, 640, '#ff8a5a', 0.28 + 0.1 * b.hit);
    // string lights: two swags of bulbs, twinkling on the beat
    for (const [x0, y0, x1, y1, sag, seed] of [[-20, 40, 700, 70, 70, 1], [600, 60, 1300, 30, 80, 2]]) {
      const pts = []; for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([K.lerp(x0, x1, u), K.lerp(y0, y1, u) + sag * 4 * u * (1 - u) + 3 * Math.sin(t * 1.3 + u * 6 + seed)]); }
      ctx.strokeStyle = '#1c0a1e'; ctx.lineWidth = 2; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke();
      pts.forEach((p, i) => {
        if (i % 2) return;
        const col = ['#ffd34d', '#ff6f8a', '#7fd8ff', '#ff9a3d'][(i / 2 + seed) % 4];
        const tw = 0.6 + 0.4 * Math.sin(t * 3 + i) + 0.5 * b.beat.kick * (K.hash(i + seed * 50, b.beat.i) < 0.5 ? 1 : 0);
        K.glow(ctx, p[0], p[1] + 8, 26, col, 0.35 * tw);
        K.ball(ctx, p[0], p[1] + 8, 6, col, '#ffffff');
      });
    }
  }

  /* ---------------------------------------------------------------- the striker tower: guess ring, puck, bell */
  function tower(ctx, b, c, L) {
    const t = b.t, T = L.tower, hgt = T.base - T.top - 70;
    const yAt = (h) => T.base - 40 - h * hgt;
    // the board
    ctx.save(); ctx.shadowColor = 'rgba(10,0,20,0.5)'; ctx.shadowBlur = 20;
    K.rr(ctx, T.x - T.w / 2, T.top + 30, T.w, T.base - T.top - 30, 14); ctx.fillStyle = K.lin(ctx, T.x - T.w / 2, 0, T.x + T.w / 2, 0, [[0, '#6a2a4a'], [0.5, '#f0d0b0'], [1, '#8a3a50']]); ctx.fill();
    ctx.restore();
    // colour bands up the board, warm toward the top
    for (let k = 0; k < 10; k++) {
      const y0 = yAt(k / 10), y1 = yAt((k + 1) / 10);
      ctx.fillStyle = K.rgba(K.mixHex('#5fa0ff', '#ff5a5a', k / 9), 0.55);
      ctx.fillRect(T.x - T.w / 2 + 6, y1, T.w - 12, y0 - y1 - 3);
    }
    // the rail
    ctx.fillStyle = '#2a0e26'; K.rr(ctx, T.x - 5, T.top + 40, 10, T.base - T.top - 70, 5); ctx.fill();
    // the guess: a glowing ring round the tower (cool white-cyan); it flares on "guess"
    const g = guess(t, c), gy = yAt(g), flare = K.bump(t, c.guess + 0.1, 0.35);
    K.glow(ctx, T.x, gy, 70 + 60 * flare, '#7fd8ff', 0.5 + 0.4 * flare);
    ctx.save(); ctx.strokeStyle = '#bff0ff'; ctx.lineWidth = 6 + 3 * flare; ctx.shadowColor = '#7fd8ff'; ctx.shadowBlur = 14 + 16 * flare;
    ctx.beginPath(); ctx.ellipse(T.x, gy, T.w * 0.85, 11, 0, 0, K.TAU); ctx.stroke(); ctx.restore();
    // the bell
    const ring = c.strikes.reduce((m, s) => (s.h >= 1 ? Math.max(m, K.clamp(1 - (t - s.T - RISE) / 0.6) * (t >= s.T + RISE ? 1 : 0)) : m), 0);
    const by = T.top + 22, wob = 0.18 * ring * Math.sin(t * 60);
    ctx.save(); ctx.translate(T.x, by); ctx.rotate(wob);
    ctx.fillStyle = K.rad(ctx, -10, -10, 2, 46, [[0, '#fff6c8'], [0.5, '#ffd34d'], [1, '#c07a1a']]);
    ctx.beginPath(); ctx.moveTo(-34, 16); ctx.quadraticCurveTo(-34, -30, 0, -32); ctx.quadraticCurveTo(34, -30, 34, 16); ctx.closePath(); ctx.fill();
    ctx.restore();
    if (ring > 0) {
      K.glow(ctx, T.x, by, 160 * ring + 40, GOLD, 0.9 * ring);
      for (let k = 0; k < 3; k++) { const e = K.clamp((1 - ring) * 1.6 - k * 0.25); if (e <= 0 || e >= 1) continue; ctx.strokeStyle = K.rgba(GOLD, 0.8 * (1 - e)); ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(T.x, by, 40 + 90 * e, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); }
    }
    // the puck
    const ph = puck(t, c), py = yAt(ph);
    K.glow(ctx, T.x, py, 50, '#fff0c0', 0.5 + 0.4 * Math.min(1, ph * 2));
    K.rr(ctx, T.x - 20, py - 12, 40, 24, 10); ctx.fillStyle = K.lin(ctx, 0, py - 12, 0, py + 12, [[0, '#ffffff'], [1, '#ffc86a']]); ctx.fill();
    // the base pad and lever
    K.rr(ctx, T.x - 70, T.base - 18, 140, 26, 10); ctx.fillStyle = '#3a1630'; ctx.fill();
    K.rr(ctx, T.x - 46, T.base - 28, 92, 14, 7); ctx.fillStyle = '#ff6f61'; ctx.fill();
    return { padX: T.x - 6, padY: T.base - 28, yAt };
  }

  /* ---------------------------------------------------------------- the person and the hammer */
  function swingAngle(t, c, R, Hh) {
    // the arm's angle (radians, 0 = forward, + = down): rest (head on the ground), wind up overhead, strike on the beat
    // at rest the hammer head taps and the body bobs with the beat
    let phi = R - 0.07 * Math.abs(Math.sin(Math.PI * (t - 117.667) / 0.4343)), lean = 0.08 + 0.03 * Math.sin(t * 3.6);
    for (const s of c.strikes) {
      const a = t - s.T;
      if (a > -0.62 && a < 0) {
        const up = K.ease.inOut(K.seg(a, -0.62, -0.16)), down = K.ease.in(K.seg(a, -0.16, 0));
        phi = K.lerp(K.lerp(R, -2.3, up), Hh, down); lean = K.lerp(K.lerp(0.08, -0.12, up), 0.3, down);
      } else if (a >= 0 && a < 0.5) {
        const back = K.ease.inOut(K.seg(a, 0.12, 0.5));
        phi = K.lerp(Hh, R, back); lean = K.lerp(0.3, 0.08, back);
      }
    }
    return { phi, lean };
  }
  const SOLVED = {};
  function person(ctx, b, c, L, pad) {
    const t = b.t, P = L.person, s = P.s, V = AP.v2c;
    const ax = P.x, ay = P.y;
    // the hammer head's position for an arm angle and a lean (the same rig as below); solve the rest and hit angles
    const headAt = (ph, ln) => {
      const hp = [ax + 6 * s, ay - 92 * s + 4 * s * Math.max(0, ln)], an = -Math.PI / 2 + ln;
      const sh = [hp[0] + Math.cos(an) * 64 * s, hp[1] + Math.sin(an) * 64 * s];
      const hn = [sh[0] + Math.cos(ph) * 62 * s, sh[1] + Math.sin(ph) * 62 * s], lg = ph < 0 ? -0.35 : 0.28;
      return [hn[0] + Math.cos(ph + lg) * 118 * s, hn[1] + Math.sin(ph + lg) * 118 * s];
    };
    const solve = (tgt, ln) => { let best = 0, bd = 1e9; for (let ph = -0.3; ph <= 1.7; ph += 0.01) { const h = headAt(ph, ln), d = Math.hypot(h[0] - tgt[0], h[1] - tgt[1]); if (d < bd) { bd = d; best = ph; } } return best; };
    const key = b.opts.v || 'myth';
    SOLVED[key] = SOLVED[key] || { R: solve([ax + 150 * s, ay - 16 * s], 0.08), Hh: solve([pad.padX, pad.padY - 14], 0.3) };
    const { phi, lean } = swingAngle(t, c, SOLVED[key].R, SOLVED[key].Hh);
    const thigh = 50 * s, shin = 48 * s, torso = 64 * s;
    const hip = [ax + 6 * s, ay - 92 * s + 4 * s * Math.max(0, lean)];
    const ang = -Math.PI / 2 + lean, up = [Math.cos(ang), Math.sin(ang)], front = [-up[1], up[0]];
    const shoulder = V.add(hip, up, torso), head = V.add(V.add(shoulder, up, 22 * s), front, 6 * s);
    const arm = 62 * s, hand = [shoulder[0] + Math.cos(phi) * arm, shoulder[1] + Math.sin(phi) * arm];
    const lag = phi < 0 ? -0.35 : 0.28;
    const hl = 118 * s, hd = [hand[0] + Math.cos(phi + lag) * hl, hand[1] + Math.sin(phi + lag) * hl];
    const ankleN = [ax + 26 * s, ay], ankleF = [ax - 18 * s, ay - 2];
    const J = {
      hip, shoulder, head,
      ankleN, toeN: [ankleN[0] + 17 * s, ay + 1], kneeN: V.ik(hip, ankleN, thigh, shin, [1, 0]),
      ankleF, toeF: [ankleF[0] + 15 * s, ay - 1], kneeF: V.ik(hip, ankleF, thigh, shin, [1, 0]),
      handN: hand, elbowN: V.ik(shoulder, hand, 32 * s, 31 * s, [0, 1]),
      handF: [hand[0] - 3, hand[1] + 3], elbowF: V.ik(shoulder, [hand[0] - 3, hand[1] + 3], 32 * s, 31 * s, [0, 1]),
    };
    V.shadow(ctx, ax + 4, ay + 4, 60, 12, 0.5);
    const hammer = (g) => {
      g.save(); g.lineCap = 'round';
      g.strokeStyle = '#6a3a2a'; g.lineWidth = 9 * s / 1.3; g.beginPath(); g.moveTo(hand[0], hand[1]); g.lineTo(hd[0], hd[1]); g.stroke();
      g.strokeStyle = 'rgba(255,200,150,0.5)'; g.lineWidth = 2.5; g.beginPath(); g.moveTo(hand[0] + 2, hand[1] - 2); g.lineTo(hd[0] + 2, hd[1] - 2); g.stroke();
      g.translate(hd[0], hd[1]); g.rotate(phi + lag + Math.PI / 2);
      K.rr(g, -30 * s / 1.3, -17 * s / 1.3, 60 * s / 1.3, 34 * s / 1.3, 10); g.fillStyle = K.lin(g, 0, -17, 0, 17, [[0, '#ff8a6a'], [1, '#b8384a']]); g.fill();
      g.fillStyle = '#ffd06a'; g.fillRect(-30 * s / 1.3, -4, 8, 8); g.fillRect(22 * s / 1.3, -4, 8, 8);
      g.restore();
    };
    V.figure(ctx, J, { s, shirt: '#ff6f8a', pants: '#2b1d5c', skin: '#8a5a44', hair: '#1a0c14', shoe: '#f2e8ff', rim: L.key < 0 ? '#ffb46a' : '#9fdcff', rimDir: [L.key < 0 ? -0.6 : 0.8, -0.6], mid: hammer });
    // the impact: a shock on the pad when the hammer lands
    for (const st of c.strikes) {
      const a = t - st.T; if (a < 0 || a > 0.3) continue;
      const e = a / 0.3;
      K.glow(ctx, pad.padX, pad.padY, 90 * (1 - e) + 30, '#fff0c0', 0.9 * (1 - e));
      ctx.strokeStyle = K.rgba('#fff0c0', 1 - e); ctx.lineWidth = 3;
      for (let k = 0; k < 6; k++) { const an = Math.PI * (1.05 + k * 0.18); ctx.beginPath(); ctx.moveTo(pad.padX + Math.cos(an) * 30, pad.padY + Math.sin(an) * 18); ctx.lineTo(pad.padX + Math.cos(an) * (40 + 50 * e), pad.padY + Math.sin(an) * (24 + 30 * e)); ctx.stroke(); }
    }
  }

  /* ---------------------------------------------------------------- the dopamine meter */
  function gauge(ctx, b, c, L) {
    const t = b.t, G = L.gauge, d = dopa(t, c);
    const jitter = 0.02 * Math.sin(t * 23) + 0.015 * Math.sin(t * 37);
    const ang = -Math.PI / 2 + (d + jitter * (Math.abs(d) < 0.1 ? 1 : 0.3)) * 1.15;
    // the meter's light: gold when it bursts, blue when it dips
    const warm = Math.max(0, d), cool = Math.max(0, -d);
    K.glow(ctx, G.x, G.y - G.r * 0.4, G.r * 1.9, warm > cool ? GOLD : '#5fa8ff', 0.25 + 0.6 * Math.max(warm, cool * 1.2) + 0.1 * b.hit);
    // the case
    ctx.save(); ctx.shadowColor = 'rgba(10,0,20,0.55)'; ctx.shadowBlur = 26;
    ctx.beginPath(); ctx.arc(G.x, G.y, G.r + 22, Math.PI, 0); ctx.lineTo(G.x + G.r + 22, G.y + 34); ctx.lineTo(G.x - G.r - 22, G.y + 34); ctx.closePath();
    ctx.fillStyle = K.lin(ctx, 0, G.y - G.r, 0, G.y + 34, [[0, '#3a1a4e'], [1, '#1c0a26']]); ctx.fill(); ctx.restore();
    ctx.strokeStyle = K.rgba('#ffd0a0', 0.5); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(G.x, G.y, G.r + 22, Math.PI, 0); ctx.stroke();
    // the dial: cool on the left (dip), warm on the right (burst), a bright notch at zero
    const seg = 40;
    for (let k = 0; k < seg; k++) {
      const a0 = Math.PI + k / seg * Math.PI, a1 = Math.PI + (k + 1) / seg * Math.PI, u = k / (seg - 1);
      const col = u < 0.5 ? K.mixHex('#3f7fff', '#4a3a6a', u * 2) : K.mixHex('#4a3a6a', '#ffb347', (u - 0.5) * 2);
      const lit = u < 0.5 ? cool * (1 - u * 2) : warm * (u - 0.5) * 2;
      ctx.strokeStyle = K.mix(col, '#ffffff', Math.min(0.6, lit * 0.6)); ctx.lineWidth = 26;
      ctx.beginPath(); ctx.arc(G.x, G.y, G.r - 18, a0, a1 + 0.004); ctx.stroke();
    }
    for (let k = 0; k <= 10; k++) {
      const a = Math.PI + k / 10 * Math.PI, r0 = G.r - 40, r1 = G.r - (k === 5 ? 56 : 48);
      ctx.strokeStyle = k === 5 ? '#ffffff' : 'rgba(255,255,255,0.45)'; ctx.lineWidth = k === 5 ? 4 : 2;
      ctx.beginPath(); ctx.moveTo(G.x + Math.cos(a) * r0, G.y + Math.sin(a) * r0); ctx.lineTo(G.x + Math.cos(a) * r1, G.y + Math.sin(a) * r1); ctx.stroke();
    }
    // the needle
    const nx = G.x + Math.cos(ang) * (G.r - 30), ny = G.y + Math.sin(ang) * (G.r - 30);
    ctx.save(); ctx.shadowColor = warm > 0.2 ? GOLD : 'rgba(0,0,0,0.5)'; ctx.shadowBlur = warm > 0.2 ? 20 : 8;
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(G.x - Math.cos(ang) * 18, G.y - Math.sin(ang) * 18); ctx.lineTo(nx, ny); ctx.stroke(); ctx.restore();
    K.ball(ctx, G.x, G.y, 16, '#ff6f61', '#ffe0d0');
    // a burst throws gold sparks out of the meter
    for (const s of c.strikes) {
      if (s.kind !== 'better') continue;
      const a = t - (s.T + RISE * 0.9); if (a < 0 || a > 0.9) continue;
      const e = a / 0.9;
      for (let i = 0; i < 22; i++) {
        const id = Math.round(s.T * 10) * 40 + i, an = Math.PI * (1.05 + 0.9 * K.hash(id, 1)), v = (G.r + 60) * (0.6 + 0.6 * K.hash(id, 2));
        K.dot(ctx, G.x + Math.cos(an) * v * K.ease.out(e), G.y + Math.sin(an) * v * K.ease.out(e) + 120 * e * e, 7 * (1 - e) + 2, i % 2 ? GOLD : '#fff2c0', 1 - e);
      }
    }
  }

  /* ---------------------------------------------------------------- the pleasure myth: a neon heart that shorts out */
  function heart(ctx, b, c, L) {
    if (!L.heart) return;
    const t = b.t, { x, y } = L.heart;
    const dead = t >= c.myth + 0.32;
    let on = 1;
    if (t >= c.myth && !dead) on = K.hash(Math.floor((t - c.myth) * 40), 9) < 0.5 ? 1 : 0.12;
    if (dead) on = 0;
    const throb = 1 + 0.06 * b.beat.kick + 0.12 * K.bump(t, c.pleasure + 0.05, 0.2);
    const swing = dead ? 0.5 * (1 - Math.exp(-(t - c.myth - 0.32) / 0.3)) + 0.08 * Math.sin((t - c.myth) * 6) * Math.exp(-(t - c.myth - 0.32) / 0.8) : 0;
    // the chains it hangs by (one lets go)
    ctx.strokeStyle = '#2a1020'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x - 60, 20); ctx.lineTo(x - 50, y - 50); ctx.stroke();
    if (!dead) { ctx.beginPath(); ctx.moveTo(x + 60, 20); ctx.lineTo(x + 50, y - 50); ctx.stroke(); }
    ctx.save(); ctx.translate(x - 50, y - 50); ctx.rotate(swing); ctx.translate(50, 50); ctx.scale(throb, throb);
    const path = () => { ctx.beginPath(); ctx.moveTo(0, 38); ctx.bezierCurveTo(-70, -8, -40, -66, 0, -26); ctx.bezierCurveTo(40, -66, 70, -8, 0, 38); };
    ctx.lineJoin = 'round';
    if (on > 0.5) { K.glow(ctx, 0, 0, 120, '#ff3fa4', 0.7 * on); ctx.shadowColor = '#ff3fa4'; ctx.shadowBlur = 26; }
    ctx.strokeStyle = on > 0.5 ? '#ff7ac4' : '#5a3a52'; ctx.lineWidth = 9; path(); ctx.stroke();
    ctx.shadowBlur = 0;
    if (on > 0.5) { ctx.strokeStyle = '#ffe0f2'; ctx.lineWidth = 3; path(); ctx.stroke(); }
    ctx.restore();
    // the short: a spray of sparks
    const a = t - c.myth;
    if (a >= 0 && a < 0.7) for (let i = 0; i < 16; i++) {
      const an = K.TAU * K.hash(i, 21), v = 60 + 120 * K.hash(i, 22), e = a / 0.7;
      K.dot(ctx, x + Math.cos(an) * v * e, y + Math.sin(an) * v * e + 160 * e * e, 5, i % 2 ? '#ff7ac4' : '#fff0f8', 1 - e);
    }
  }

  /* ---------------------------------------------------------------- the scene */
  AP.scenes['dopamine-meter'] = {
    draw(ctx, b) {
      const c = cues(b), L = LAY[b.opts.v === 'error' ? 'error' : 'myth'];
      fair(ctx, b, L);
      const pad = tower(ctx, b, c, L);
      person(ctx, b, c, L, pad);
      gauge(ctx, b, c, L);
      heart(ctx, b, c, L);
      K.field(ctx, { seed: 41, n: 22, t: b.t, x0: 0, y0: 60, w: W, h: 400, vx: 4, vy: -5, col: '#ffe0b0', alpha: 0.45, size: [0.7, 1.8], wobble: 12 });
      // the dip cools the whole midway a little
      const dip = Math.max(0, -dopa(b.t, c));
      if (dip > 0.02) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.fillStyle = K.rgba('#7f9fff', 0.25 * dip); ctx.fillRect(0, 0, W, H); ctx.restore(); }
      K.vignette(ctx, 0.5);
    },
  };
})();
