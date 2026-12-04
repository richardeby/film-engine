/* scenes/spike-train.js: SAME SIZE, MORE TIMES (rate coding).
   Verse 1, lines 17-18 (shot 56.83-60.31):
     17 "all or nothin', every spike is the same size,"           a gold trace writes the neuron's output, scrolling
                                                                    left from a pen beside a big speaker. One spike on
                                                                    every beat, each touching the same gold ceiling; small
                                                                    inputs between them rise a little and fall back
                                                                    (nothing). ON "same size" every spike's peak lights on
                                                                    the ceiling at once.
     18 "turn the volume up, it don't grow, it fires more times," the volume knob turns up (the input's ribbon swells
                                                                    under the trace). ON "grow" a light sweeps the ceiling:
                                                                    no spike is taller. The spikes come on the eighths,
                                                                    then the sixteenths (more times). The speaker thumps
                                                                    once per spike, every thump the same size.
   Fact: all-or-none; a stronger input means more spikes, not bigger ones (rate coding). The spikes sit on the beat grid.
   Setting: a stage in the membrane plum: the speaker the spikes play through, light beams that flash with each spike.
   No text. The lyric zone (bottom left) holds only the dim floor. */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, TAU = Math.PI * 2, GOLD = AP.SIGNAL;
  const onFrame = (s) => Math.round(s * 24) / 24;
  const X0 = 52, PEN = 860, Y_REST = 392, Y_PEAK = 150, SPEED = 300;            // trace geometry (px, px/s)
  const SPK = { x: 1090, y: 262, R: 164 };                                       // the speaker cone
  const KNOB = { x: 1150, y: 590, R: 62 };

  /* ---------------------------------------------------------------- story times and the spike list (constants) */
  let C = null;
  const cues = (b) => C || (C = (() => {
    const c = {
      all: onFrame(b.cue(17, 'all')), same: onFrame(b.cue(17, 'same')), size: onFrame(b.cue(17, 'size')),
      turn: onFrame(b.cue(18, 'turn')), up: onFrame(b.cue(18, 'up')), grow: onFrame(b.cue(18, 'grow')),
      fires: onFrame(b.cue(18, 'fires')), more: onFrame(b.cue(18, 'more')),
    };
    const B = b.T.beats, bar0 = b.T.bars.find((x) => x > 56.7), bar1 = b.T.bars.find((x) => x > bar0 + 0.5);
    const P = b.T.beat_period, half = b.T.bars.find((x) => x > bar1 + 0.5);
    // bar 1: a spike on each beat. Bar 2: eighths while the knob turns, sixteenths from its third beat (fires more times)
    c.spikes = [];
    for (const x of B) if (x >= bar0 - 0.01 && x < bar1 - 0.01) c.spikes.push(x);
    const mid = bar1 + 2 * P;
    for (let x = bar1; x < mid - 0.01; x += P / 2) c.spikes.push(x);
    for (let x = mid; x < half + 0.3; x += P / 4) c.spikes.push(x);
    c.spikes = c.spikes.map(onFrame);
    // inputs too small to fire: little bumps on the off-beats of bar 1 (and a few before the shot)
    c.bumps = [];
    for (let x = bar0 - 3 * P; x < bar1 - 0.01; x += P) c.bumps.push({ t: x + P / 2, h: 0.1 + 0.08 * K.hash(Math.round(x * 100), 7) });
    c.bar0 = bar0; c.bar1 = bar1;
    return c;
  })());

  /* the voltage at time s, 0 = rest, 1 = the ceiling (every spike reaches exactly 1) */
  function volts(s, c) {
    let v = 0.012 * Math.sin(s * 37) + 0.008 * Math.sin(s * 91);
    // only the latest spike shapes the trace (the cell is refractory until it has reset)
    let i = c.spikes.length - 1;
    while (i >= 0 && c.spikes[i] > s) i--;
    if (i >= 0) {
      const d = s - c.spikes[i];
      if (d < 0.014) v = K.ease.inOut(d / 0.014);
      else if (d < 0.044) v = 1 - 1.18 * K.ease.inOut((d - 0.014) / 0.03);
      else v += -0.18 * Math.exp(-(d - 0.044) / 0.035);
    }
    for (const bp of c.bumps) {
      const d = s - bp.t;
      if (d > -0.06 && d < 0.12) v += bp.h * Math.exp(-Math.pow((d - 0.02) / 0.035, 2));
    }
    return v;
  }
  const Y = (v) => Y_REST + (Y_PEAK - Y_REST) * v;

  /* the knob: 0..1, turned up on "turn the volume up", all the way by "grow" */
  const knob = (t, c) => 0.22 + 0.4 * K.ease.inOut(K.seg(t, c.turn, c.up + 0.12)) + 0.38 * K.ease.inOut(K.seg(t, c.up + 0.2, c.fires - 0.05));

  /* ---------------------------------------------------------------- the stage */
  function drawStage(ctx, b, c, pump) {
    const t = b.t;
    K.sky(ctx, b.pal);
    // back wall: tall soft panels (acoustic foam as big rounded slabs), lit from the speaker side
    for (let i = 0; i < 9; i++) {
      const x = -40 + i * 150 + 10 * Math.sin(t * 0.3 + i), w = 120;
      ctx.fillStyle = K.lin(ctx, x, 0, x + w, 0, [[0, '#3b1254'], [1, '#2c0c40']]);
      K.rr(ctx, x, 30 + 14 * (i % 2), w, 470, 26); ctx.fill();
      ctx.fillStyle = K.rgba('#ff8fc8', 0.06 + 0.05 * pump);
      K.rr(ctx, x + 6, 36 + 14 * (i % 2), 10, 450, 5); ctx.fill();
    }
    // the floor
    ctx.fillStyle = K.lin(ctx, 0, 470, 0, H, [[0, '#2a0a3c'], [1, '#14031e']]); ctx.fillRect(0, 470, W, 250);
    ctx.fillStyle = K.lin(ctx, 0, 466, 0, 482, [[0, 'rgba(255,150,210,0.3)'], [1, 'rgba(255,150,210,0)']]); ctx.fillRect(0, 466, W, 16);
    // light beams from the rig: magenta, teal, orange; they flash with each spike (all flashes the same size)
    const beams = [[260, '#ff4fa8', 0.35], [620, '#2fd2c4', -0.15], [930, '#ff8a3d', 0.22]];
    ctx.save(); ctx.globalCompositeOperation = 'screen';
    beams.forEach(([bx, col, lean], i) => {
      const sw = lean + 0.12 * Math.sin(t * 0.7 + i * 2.1);
      const a = 0.07 + 0.16 * pump;
      const x1 = bx + Math.sin(sw) * 560;
      ctx.fillStyle = K.lin(ctx, bx, 0, x1, 520, [[0, K.rgba(col, a * 1.6)], [1, K.rgba(col, 0)]]);
      ctx.beginPath(); ctx.moveTo(bx - 14, -10); ctx.lineTo(bx + 14, -10); ctx.lineTo(x1 + 110, 520); ctx.lineTo(x1 - 110, 520); ctx.closePath(); ctx.fill();
    });
    ctx.restore();
    // haze drifting through the beams
    K.field(ctx, { seed: 23, n: 40, t, w: W, h: 460, vx: 10, vy: -4, col: '#ffd0e4', alpha: 0.4, size: [1, 2.6], wobble: 14 });
  }

  /* the speaker: surround, cone, dust cap; it pushes out by the same amount on every spike */
  function drawSpeaker(ctx, b, c, pump, rings) {
    const { x, y, R } = SPK, t = b.t;
    // the sound rings, one per spike, all the same strength
    ctx.save();
    for (const r0 of rings) {
      const age = t - r0;
      if (age < 0 || age > 0.75) continue;
      ctx.strokeStyle = K.rgba('#ffb3d1', 0.45 * (1 - age / 0.75)); ctx.lineWidth = 4 - 3 * age;
      ctx.beginPath(); ctx.arc(x, y, R * 1.02 + 420 * age, 0, TAU); ctx.stroke();
    }
    ctx.restore();
    // cabinet
    ctx.save(); ctx.shadowColor = 'rgba(8,0,16,0.6)'; ctx.shadowBlur = 40; ctx.shadowOffsetY = 14;
    K.rr(ctx, x - R - 42, y - R - 52, 2 * R + 84, 2 * R + 140, 38);
    ctx.fillStyle = K.lin(ctx, 0, y - R - 52, 0, y + R + 88, [[0, '#4a1766'], [1, '#2a0b3d']]); ctx.fill();
    ctx.restore();
    K.rr(ctx, x - R - 42, y - R - 52, 2 * R + 84, 2 * R + 140, 38); ctx.strokeStyle = K.rgba('#ff9ccf', 0.35 + 0.2 * b.hit); ctx.lineWidth = 3; ctx.stroke();
    // the tweeter above the woofer? no: a small port below it (a dark rounded slot)
    K.rr(ctx, x - 70, y + R + 32, 140, 26, 13); ctx.fillStyle = '#16041f'; ctx.fill();
    const s = 1 + 0.05 * pump;
    // surround (the rubber ring)
    ctx.fillStyle = K.rad(ctx, x - 30, y - 40, 10, R, [[0, '#5d2a7a'], [1, '#1d0628']]);
    ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
    ctx.strokeStyle = K.rgba('#ffb3d1', 0.4); ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, R * 0.93, Math.PI * 1.05, Math.PI * 1.6); ctx.stroke();
    // cone (pushes out = gets a little bigger and brighter)
    ctx.fillStyle = K.rad(ctx, x - 20 * s, y - 26 * s, 6, R * 0.82 * s, [[0, '#9a3fa0'], [0.6, '#5a1f74'], [1, '#2a0b3d']]);
    ctx.beginPath(); ctx.arc(x, y, R * 0.8 * s, 0, TAU); ctx.fill();
    for (let k = 1; k <= 3; k++) { ctx.strokeStyle = K.rgba('#ff9ccf', 0.12 + 0.1 * pump); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, R * (0.8 - 0.14 * k) * s, 0, TAU); ctx.stroke(); }
    // dust cap, glowing gold on each spike
    const capR = R * 0.26 * s;
    ctx.fillStyle = K.rad(ctx, x - capR * 0.3, y - capR * 0.35, 1, capR, [[0, K.mix('#ff8fd0', '#fff3c4', pump)], [1, K.mix('#b0309a', GOLD, pump)]]);
    ctx.beginPath(); ctx.arc(x, y, capR, 0, TAU); ctx.fill();
    K.glow(ctx, x, y, R * 0.7, GOLD, 0.45 * pump);
  }

  function drawKnob(ctx, b, v, turning) {
    const { x, y, R } = KNOB, a0 = Math.PI * 0.75, sweep = Math.PI * 1.5;
    // LED arc: 13 segments, lit up to the knob's value (teal -> gold -> orange)
    for (let i = 0; i < 13; i++) {
      const u = i / 12, a = a0 + sweep * u, on = u <= v + 1e-6;
      const col = u < 0.5 ? K.mixHex('#2fd2c4', '#ffd34d', u * 2) : K.mixHex('#ffd34d', '#ff8a3d', (u - 0.5) * 2);
      const px = x + Math.cos(a) * (R + 22), py = y + Math.sin(a) * (R + 22);
      if (on) K.dot(ctx, px, py, 13, col, 0.6);
      ctx.fillStyle = on ? col : 'rgba(255,255,255,0.12)';
      ctx.beginPath(); ctx.arc(px, py, 5, 0, TAU); ctx.fill();
    }
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.55)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 8;
    ctx.fillStyle = K.rad(ctx, x - R * 0.3, y - R * 0.4, 4, R * 1.1, [[0, '#b06ad0'], [1, '#3a1052']]);
    ctx.beginPath(); ctx.arc(x, y, R, 0, TAU); ctx.fill();
    ctx.restore();
    // grip ridges and the pointer
    const ang = a0 + sweep * v;
    for (let i = 0; i < 24; i++) {
      const a = ang + (i / 24) * TAU;
      ctx.strokeStyle = 'rgba(255,200,230,0.18)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * R * 0.86, y + Math.sin(a) * R * 0.86); ctx.lineTo(x + Math.cos(a) * R * 0.98, y + Math.sin(a) * R * 0.98); ctx.stroke();
    }
    ctx.fillStyle = K.rad(ctx, x - 10, y - 12, 2, R * 0.72, [[0, '#e3a0f5'], [0.6, '#9a4cc0'], [1, '#5a1f7a']]);
    ctx.beginPath(); ctx.arc(x, y, R * 0.72, 0, TAU); ctx.fill();
    ctx.strokeStyle = K.mix('#ffd0e4', GOLD, v); ctx.lineWidth = 7; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x + Math.cos(ang) * R * 0.2, y + Math.sin(ang) * R * 0.2); ctx.lineTo(x + Math.cos(ang) * R * 0.66, y + Math.sin(ang) * R * 0.66); ctx.stroke();
    if (turning > 0.02) K.glow(ctx, x, y, R * 2.2, '#ff8a3d', 0.3 * turning);
  }

  AP.scenes['spike-train'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t;
      // the latest spike (for the speaker and the beams): same pump on every one
      let last = -1e9;
      for (const sk of c.spikes) if (sk <= t + 1e-6) last = sk;
      const pump = Math.exp(-(t - last) / 0.07);
      drawStage(ctx, b, c, pump);
      drawSpeaker(ctx, b, c, pump, c.spikes.filter((sk) => sk <= t && sk > t - 0.8));

      // ---------------------------------------------------------- the input: a warm ribbon that swells with the knob
      const v = knob(t, c);
      ctx.save(); ctx.globalCompositeOperation = 'screen';
      for (let layer = 0; layer < 2; layer++) {
        ctx.beginPath();
        for (let x = X0; x <= PEN; x += 6) {
          const s = t - (PEN - x) / SPEED, vs = knob(s, c);
          const yy = 438 + (6 + 22 * vs) * Math.sin(s * TAU * 2.3 + layer * 1.7) * (0.6 + 0.4 * Math.sin(s * 5.1 + layer));
          x === X0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy);
        }
        ctx.strokeStyle = K.rgba(layer ? '#ff8a3d' : '#ff5d8f', 0.28 + 0.3 * v); ctx.lineWidth = 3 + 5 * v; ctx.stroke();
      }
      ctx.restore();

      // ---------------------------------------------------------- the ceiling every spike reaches, and the rest line
      const sameF = K.bump(t, c.same + 0.08, 0.35), growF = K.seg(t, c.grow - 0.05, c.grow + 0.5);
      ctx.save();
      ctx.setLineDash([12, 9]); ctx.lineDashOffset = t * 40;
      ctx.strokeStyle = K.rgba(GOLD, 0.55 + 0.4 * sameF); ctx.lineWidth = 2.5 + 2 * sameF;
      if (sameF > 0.05) { ctx.shadowColor = '#ffb020'; ctx.shadowBlur = 18 * sameF; }
      ctx.beginPath(); ctx.moveTo(X0, Y_PEAK); ctx.lineTo(PEN + 20, Y_PEAK); ctx.stroke();
      ctx.restore();
      ctx.strokeStyle = 'rgba(255,220,240,0.2)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(X0, Y_REST); ctx.lineTo(PEN, Y_REST); ctx.stroke();
      // "it don't grow": a light sweeps along the ceiling, left to right
      if (growF > 0 && growF < 1) {
        const gx = K.lerp(X0, PEN, K.ease.out(growF));
        K.glow(ctx, gx, Y_PEAK, 70, GOLD, 0.8 * (1 - growF));
        K.dot(ctx, gx, Y_PEAK, 12, '#fff6d6', 1 - growF);
      }

      // ---------------------------------------------------------- the trace (scrolling left from the pen)
      const pts = [];
      for (let x = X0; x <= PEN; x += 1.5) pts.push([x, Y(volts(t - (PEN - x) / SPEED, c))]);
      const fade = (x) => K.smooth(K.seg(x, X0, X0 + 140));
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.strokeStyle = K.lin(ctx, X0, 0, PEN, 0, [[0, 'rgba(255,211,77,0)'], [0.18, 'rgba(255,211,77,0.85)'], [1, '#ffd34d']]);
      ctx.shadowColor = '#ff9a1f'; ctx.shadowBlur = 16; ctx.lineWidth = 5;
      ctx.beginPath(); pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke();
      ctx.shadowBlur = 0; ctx.strokeStyle = K.lin(ctx, X0, 0, PEN, 0, [[0, 'rgba(255,250,225,0)'], [0.18, 'rgba(255,250,225,0.7)'], [1, 'rgba(255,250,225,0.9)']]); ctx.lineWidth = 1.6; ctx.stroke();
      ctx.restore();
      // each spike's peak meets the ceiling: a mark there (all marks the same); on "same size" they all flare at once
      for (const sk of c.spikes) {
        const x = PEN - (t - sk - 0.014) * SPEED;
        if (sk > t || x < X0) continue;
        const age = t - sk, flare = Math.exp(-age / 0.18);
        K.dot(ctx, x, Y_PEAK, 10 + 14 * flare + 10 * sameF, GOLD, (0.4 + 0.6 * Math.max(flare, sameF)) * fade(x));
        K.dot(ctx, x, Y_PEAK, 4, '#ffffff', 0.9 * fade(x));
      }
      // the pen
      const vy = Y(volts(t, c));
      K.glow(ctx, PEN, vy, 60, GOLD, 0.35 + 0.4 * pump);
      K.dot(ctx, PEN, vy, 14, '#fff1b0', 1);
      // a lead from the pen to the speaker (the output plays through it)
      ctx.strokeStyle = K.rgba('#ff9ccf', 0.35); ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(PEN + 10, Y_REST); ctx.bezierCurveTo(PEN + 40, Y_REST, SPK.x - SPK.R - 70, SPK.y + 60, SPK.x - SPK.R - 42, SPK.y + 60); ctx.stroke();

      // ---------------------------------------------------------- the volume knob (turns on "turn the volume up")
      const turning = K.bump(t, (c.turn + c.fires) / 2, (c.fires - c.turn) / 2 + 0.15);
      K.vignette(ctx, 0.45);
      drawKnob(ctx, b, v, turning);
    },
  };
})();
