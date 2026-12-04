/* scenes/ltp-synapse.js: LONG-TERM POTENTIATION.
   Shot 105.50-108.98. Inside one synapse at dusk: the warm presynaptic bouton above, the cool postsynaptic spine below.
     34 (tail) "...keep strengthenin' the chain"           beats 0-2: the SAME gold input arrives on each beat; three
                                                          vesicles release glutamate; the spine answers small
     35 "long-term potentiation, the synapse gets strong"  on "potentiation" a practice volley (four inputs a beat): the
                                                          spine floods with calcium, new receptors slide up into its
                                                          membrane, the spine head swells ("gets strong")
     36 "same signal, bigger answer..."                   beats 5-7: the identical input now gets a bigger answer: the
                                                          spine glows brighter and wider, and the trace shows it
   The glass panel (top left) writes both rows live: gold input spikes, all the same height; coral responses, small
   before the volley, big after. On "same signal" the input spikes light together; on "bigger answer" the two response
   heights are marked with an arrow between them. No words but the skeleton's.
   Science (Bliss and Lomo, 1973): after repeated strong activation, the same input gets a bigger response; one way it
   is expressed is more AMPA receptors in the spine's membrane (and a bigger spine head). */
(function () {
  'use strict';
  const AP = window.AP, K = AP.kit;
  const W = 1280, H = 720, GOLD = AP.SIGNAL;

  /* ---------------------------------------------------------------- story times */
  let C = null;
  const cues = (b) => C || (C = (() => {
    const B = b.T.beats, V = AP.v2c;
    const i0 = V.beatIdx(B, b.T.sections.find((s) => s.id === 'verse2').start + 0.02) + 16;   // verse bar 4 = this shot
    const c = {
      shot0: B[i0], pot: b.cue(35, 'potentiation'), syn: b.cue(35, 'synapse'), strong: b.cue(35, 'strong'),
      same: b.cue(36, 'same'), bigger: b.cue(36, 'bigger'), answer: b.cue(36, 'answer'),
    };
    c.tests = [B[i0], B[i0 + 1], B[i0 + 2], B[i0 + 5], B[i0 + 6], B[i0 + 7]];
    const q = (B[i0 + 4] - B[i0 + 3]) / 4;
    c.volley = []; for (let k = 0; k < 6; k++) c.volley.push(B[i0 + 3] + k * q);
    c.pulses = c.tests.concat(c.volley).sort((a, z) => a - z);
    c.vA = c.volley[0]; c.vZ = c.volley[5] + 0.15;
    c.win = [c.shot0 - 0.3, c.shot0 + 3.62];   // the trace's time window
    return c;
  })());
  /* the synapse's strength: 1 before the volley, 2.5 after it */
  const strength = (t, c) => 1 + 1.5 * K.smooth(K.seg(t, c.vA + 0.05, c.vZ + 0.25));
  const EPSP_N = Math.exp(-0.055 / 0.16) - Math.exp(-0.055 / 0.025);
  const epsp = (x) => (x <= 0 ? 0 : (Math.exp(-x / 0.16) - Math.exp(-x / 0.025)) / EPSP_N);
  const response = (t, c) => { let r = 0; for (const T of c.pulses) { const x = t - T - 0.06; if (x > 0 && x < 1.5) r += strength(T + 0.05, c) * epsp(x); } return r; };
  const spike = (t, c) => { let v = 0; for (const T of c.pulses) { const x = (t - T - 0.012) / 0.011; if (x > -4 && x < 4) v += Math.exp(-x * x); } return Math.min(1, v); };

  /* ---------------------------------------------------------------- the setting: the space between the cells */
  function space(ctx, b) {
    ctx.fillStyle = K.lin(ctx, 0, 0, W, H, [[0, '#2a0e3e'], [0.5, '#45174e'], [1, '#1c0a2e']]); ctx.fillRect(0, 0, W, H);
    // far neurites crossing, out of focus (0.2x drift)
    const d = b.t * 4;
    ctx.lineCap = 'round';
    [[[-60, 560], [420, 380], [760, 520], 70, '#5a1f5e'], [[300, -40], [520, 200], [640, 460], 50, '#3d1655'], [[1340, 80], [1180, 330], [1320, 560], 60, '#4d1a58']].forEach(([a, m, z, w, col], i) => {
      ctx.strokeStyle = col; ctx.lineWidth = w; ctx.globalAlpha = 0.7;
      ctx.beginPath(); ctx.moveTo(a[0] + d * 0.2, a[1]); ctx.quadraticCurveTo(m[0] + d * 0.2, m[1] + 8 * Math.sin(b.t * 0.7 + i), z[0] + d * 0.2, z[1]); ctx.stroke();
      ctx.globalAlpha = 1;
    });
    // bokeh in the dusk colours
    for (let i = 0; i < 14; i++) {
      const x = K.fract(K.hash(i, 3) + b.t * 0.004 * (1 + K.hash(i, 4))) * (W + 200) - 100, y = K.hash(i, 5) * H;
      K.glow(ctx, x, y, 40 + 50 * K.hash(i, 6), i % 3 ? '#a8434a' : '#7a3aa8', 0.18 + 0.08 * b.hit);
    }
  }

  /* ---------------------------------------------------------------- the synapse */
  const SX = 905;
  function bouton(ctx, b, c) {
    const t = b.t;
    // the axon comes down from above; each input is the same gold spark
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(SX - 62, -40); ctx.bezierCurveTo(SX - 66, 40, SX - 170, 70, SX - 172, 160);
      ctx.bezierCurveTo(SX - 174, 232, SX - 90, 262, SX, 262); ctx.bezierCurveTo(SX + 90, 262, SX + 174, 232, SX + 172, 160);
      ctx.bezierCurveTo(SX + 170, 70, SX + 58, 40, SX + 54, -40); ctx.closePath();
    };
    ctx.save(); ctx.translate(5, 4); body(); ctx.fillStyle = 'rgba(12,2,20,0.35)'; ctx.fill(); ctx.restore();
    body(); ctx.fillStyle = K.lin(ctx, 0, 0, 0, 262, [[0, '#7a2462'], [0.6, '#b8436e'], [1, '#d85a6e']]); ctx.fill();
    ctx.save(); body(); ctx.clip();
    ctx.strokeStyle = 'rgba(255,170,190,0.55)'; ctx.lineWidth = 10; body(); ctx.stroke();
    // inside: the vesicle cloud, jiggling
    for (let i = 0; i < 18; i++) {
      const hx = SX + (K.hash(i, 1) - 0.5) * 250, hy = 150 + K.hash(i, 2) * 80 - Math.abs(K.hash(i, 1) - 0.5) * 60;
      const jx = 3 * K.noise(t * 1.3 + i * 3, 2), jy = 3 * K.noise(t * 1.1 + i * 5, 3);
      K.ball(ctx, hx + jx, hy + jy, 12 + 4 * K.hash(i, 4), '#ffd9a8', '#fff8ec', '#7a2462');
    }
    ctx.restore();
    ctx.strokeStyle = '#ff9ab8'; ctx.lineWidth = 3.5; body(); ctx.stroke();
    // the spark: down the axon into the bouton, the same size every time
    for (const T of c.pulses) {
      const a = t - (T - 0.2); if (a < 0 || a > 0.32) continue;
      const u = K.ease.in(a / 0.2);
      if (a < 0.2) { const y = K.lerp(-30, 200, u); K.glow(ctx, SX - 4, y, 60, GOLD, 0.8); K.dot(ctx, SX - 4, y, 16, '#fff6d0', 1); }
      else { const e = (a - 0.2) / 0.12; K.glow(ctx, SX, 230, 130, GOLD, 0.7 * (1 - e)); }
    }
  }
  /* glutamate release: three vesicles fuse at the active zone on each input; the puff crosses the cleft */
  function release(ctx, b, c, rec) {
    const t = b.t;
    c.pulses.forEach((T, k) => {
      const a = t - T; if (a < -0.05 || a > 0.4) return;
      for (let j = 0; j < 3; j++) {
        const x = SX + (j - 1) * 64 + (K.hash(k, j) - 0.5) * 20;
        if (a < 0.03) K.ball(ctx, x, 244, 12, '#ffd9a8', '#fff8ec', '#7a2462');
        else if (a < 0.1) { const e = (a - 0.03) / 0.07; ctx.fillStyle = K.rgba('#ffd9a8', 1 - e); ctx.beginPath(); ctx.ellipse(x, 254, 12 + 8 * e, 10 * (1 - e) + 2, 0, 0, K.TAU); ctx.fill(); }
        for (let p = 0; p < 6; p++) {
          const id = k * 40 + j * 7 + p, e = K.clamp((a - 0.03) / 0.14);
          if (e <= 0) continue;
          const tgt = rec[Math.floor(K.hash(id, 4) * rec.length)];
          const px = K.lerp(x + (K.hash(id, 1) - 0.5) * 16, tgt.x + (K.hash(id, 2) - 0.5) * 10, e), py = K.lerp(262, tgt.y - 6, e);
          K.dot(ctx, px, py, 7, b.pal.warm, (1 - K.seg(a, 0.22, 0.4)) * 0.95);
        }
      }
    });
  }
  function spine(ctx, b, c) {
    const t = b.t, grow = K.smooth(K.seg(t, c.vA + 0.1, c.strong + 0.1));
    const R = response(t, c), Rn = Math.min(1.6, R / 2.5);
    const rx = 150 * (1 + 0.1 * grow), ry = 72 * (1 + 0.14 * grow), cy = 300 + ry;
    // the dendrite shaft (under the words: calm, dark) and the spine's neck
    ctx.fillStyle = K.lin(ctx, 0, 520, 0, 640, [[0, '#4a2e8a'], [1, '#21143e']]);
    ctx.beginPath(); ctx.moveTo(470, 640); ctx.bezierCurveTo(620, 520, 1100, 540, 1340, 510); ctx.lineTo(1340, 720); ctx.lineTo(470, 720); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(SX - 46, cy + 20); ctx.bezierCurveTo(SX - 40, cy + 90, SX - 60, 500, SX - 90, 560); ctx.lineTo(SX + 90, 560);
    ctx.bezierCurveTo(SX + 60, 500, SX + 40, cy + 90, SX + 46, cy + 20); ctx.closePath();
    ctx.fillStyle = K.lin(ctx, 0, cy, 0, 560, [[0, '#5a3aa8'], [1, '#3a2470']]); ctx.fill();
    // the response runs down the neck as a wave of light
    for (const T of c.pulses) {
      const a = t - T - 0.08; if (a < 0 || a > 0.6) continue;
      const amp = strength(T + 0.05, c) / 2.5, y = K.lerp(cy + 30, 560, K.ease.out(a / 0.6));
      K.glow(ctx, SX, y, 70 + 50 * amp, '#ff7a5a', 0.5 * amp * (1 - a / 0.6));
    }
    // the head
    ctx.save(); ctx.shadowColor = 'rgba(10,0,30,0.5)'; ctx.shadowBlur = 20;
    ctx.fillStyle = K.rad(ctx, SX - 40, cy - 30, 10, rx * 1.1, [[0, '#7a5ad0'], [0.6, '#5a3aa8'], [1, '#3a2270']]);
    ctx.beginPath(); ctx.ellipse(SX, cy, rx, ry, 0, 0, K.TAU); ctx.fill(); ctx.restore();
    // the answer: the head lights from inside, brighter and wider for a bigger response
    if (Rn > 0.02) {
      ctx.save(); ctx.beginPath(); ctx.ellipse(SX, cy, rx, ry, 0, 0, K.TAU); ctx.clip();
      ctx.globalCompositeOperation = 'screen';
      ctx.fillStyle = K.rad(ctx, SX, cy - 20, 0, rx * (0.55 + 0.55 * Rn), [[0, K.rgba('#ffd34d', Math.min(1, 0.95 * Rn))], [0.4, K.rgba('#ff7a5a', Math.min(1, 0.7 * Rn))], [1, 'rgba(255,90,90,0)']]);
      ctx.fillRect(SX - rx, cy - ry, 2 * rx, 2 * ry);
      ctx.restore();
      K.glow(ctx, SX, cy - 10, 120 + 190 * Rn, '#ff7a5a', 0.55 * Rn);
    }
    // calcium floods in during the volley (the trigger)
    const ca = K.bump(t, (c.vA + c.vZ) / 2, (c.vZ - c.vA) / 2 + 0.15);
    if (ca > 0.02) for (let i = 0; i < 22; i++) {
      const u = K.fract(t * 1.6 + K.hash(i, 9)), x = SX + (K.hash(i, 10) - 0.5) * rx * 1.4, y = cy - ry * 0.7 + u * ry * 1.3;
      K.dot(ctx, x, y, 6, '#ffd6f4', ca * Math.sin(Math.PI * u));
    }
    ctx.strokeStyle = K.rgba('#9fc8ff', 0.7 + 0.3 * b.hit); ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(SX, cy, rx, ry, 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    // the receptors in its top membrane: four at first, four more slide up during the volley
    const rec = [];
    const slots = [-0.62, -0.2, 0.2, 0.62, -0.41, 0.0, 0.41, 0.8];
    slots.forEach((f, i) => {
      const fresh = i >= 4, ins = fresh ? K.ease.out(K.seg(t, c.vA + 0.1 + (i - 4) * 0.1, c.vA + 0.4 + (i - 4) * 0.1)) : 1;
      if (ins <= 0) return;
      const x = SX + f * rx * 0.86, ym = cy - ry * Math.sqrt(Math.max(0, 1 - Math.pow(f * 0.86, 2)));
      const y = ym + (1 - ins) * 46;
      rec.push({ x, y: ym });
      const bound = Math.min(1, R / 2);
      ctx.save(); ctx.translate(x, y); ctx.globalAlpha = 0.3 + 0.7 * ins;
      K.rr(ctx, -9, -13, 18, 26, 6); ctx.fillStyle = K.mix('#7fd8ff', '#ffd34d', bound); ctx.fill();
      ctx.fillStyle = '#2a1650'; K.rr(ctx, -2.5, -11, 5, 22, 2.5); ctx.fill();
      if (fresh && ins < 1) K.glow(ctx, 0, 0, 30, '#7fd8ff', 0.8 * (1 - ins));
      ctx.restore();
    });
    return rec;
  }

  /* ---------------------------------------------------------------- the trace panel: input vs answer, written live */
  function panel(ctx, b, c) {
    const t = b.t, px = 52, py = 46, pw = 470, ph = 300 + 4 * Math.sin(t * 1.3);
    ctx.save(); ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; K.rr(ctx, px, py, pw, ph, 20); ctx.fillStyle = 'rgba(26,8,44,0.88)'; ctx.fill(); ctx.restore();
    K.rr(ctx, px, py, pw, ph, 20); ctx.strokeStyle = K.rgba('#ffdcf0', 0.25 + 0.2 * b.hit); ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = K.lin(ctx, 0, py, 0, py + 60, [[0, 'rgba(255,255,255,0.07)'], [1, 'rgba(255,255,255,0)']]); K.rr(ctx, px + 2, py + 2, pw - 4, 58, 18); ctx.fill();
    const gx = px + 66, gw = pw - 92, X = (s) => gx + (s - c.win[0]) / (c.win[1] - c.win[0]) * gw;
    const yI = py + 108, yR = py + 262;
    const YR = (r) => yR - 120 * Math.tanh(r * 40 / 120);
    // row icons (shapes, no words): a gold spike for the input, a glowing spine head for the answer
    K.trace(ctx, [[px + 22, yI], [px + 32, yI], [px + 37, yI - 34], [px + 42, yI], [px + 52, yI]], { col: GOLD, glow: '#ffb020', blur: 10, width: 4 });
    ctx.fillStyle = '#5a3aa8'; ctx.beginPath(); ctx.ellipse(px + 37, yR - 12, 15, 9, 0, 0, K.TAU); ctx.fill();
    K.glow(ctx, px + 37, yR - 14, 22, '#ff7a5a', 0.9); ctx.fillStyle = '#5a3aa8'; ctx.fillRect(px + 33, yR - 6, 8, 10);
    // baselines
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 1.5;
    [yI, yR].forEach((y) => { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx + gw, y); ctx.stroke(); });
    // the practice volley's span, softly marked
    ctx.fillStyle = 'rgba(255,214,244,' + (0.08 + 0.1 * K.bump(t, c.vA + 0.2, 0.6)) + ')';
    if (t > c.vA) ctx.fillRect(X(c.vA - 0.04), py + 52, X(Math.min(t, c.vZ)) - X(c.vA - 0.04), ph - 70);
    const tEnd = Math.min(t, c.win[1]);
    const I = [], Rr = [];
    for (let s = c.win[0]; s <= tEnd; s += 0.006) { I.push([X(s), yI - 52 * spike(s, c)]); Rr.push([X(s), YR(response(s, c))]); }
    if (I.length > 1) {
      K.trace(ctx, I, { col: GOLD, glow: '#ffb020', blur: 12, width: 3.5 });
      ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.shadowColor = '#ff6a3d'; ctx.shadowBlur = 14; ctx.lineWidth = 4.5;
      ctx.strokeStyle = K.lin(ctx, gx, 0, gx + gw, 0, [[0, '#ff9a6a'], [1, '#ff5d8f']]);
      ctx.beginPath(); Rr.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); ctx.restore();
      K.dot(ctx, I[I.length - 1][0], I[I.length - 1][1], 12 + 6 * b.beat.kick, '#fff1b0', 0.95);
      K.dot(ctx, Rr[Rr.length - 1][0], Rr[Rr.length - 1][1], 12 + 6 * b.beat.kick, '#ffd0c0', 0.95);
    }
    // "same signal": the six single inputs light together, all one height
    const sameA = K.seg(t, c.same - 0.05, c.same + 0.1) * (1 - K.seg(t, c.answer + 0.5, c.answer + 0.9));
    if (sameA > 0.02) for (const T of c.tests) { if (T > t) continue; const x = X(T + 0.012); K.glow(ctx, x, yI - 46, 34, GOLD, 0.9 * sameA); }
    // "bigger answer": dashed guides at the answer before and after, an arrow between them
    const big = K.seg(t, c.bigger - 0.08, c.bigger + 0.12);
    if (big > 0.02) {
      const before = YR(1), after = YR(2.5);
      ctx.save(); ctx.globalAlpha = big; ctx.setLineDash([7, 6]); ctx.strokeStyle = 'rgba(255,220,200,0.6)'; ctx.lineWidth = 2;
      [before, after].forEach((y) => { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx + gw, y); ctx.stroke(); });
      ctx.setLineDash([]);
      const ax = gx + gw - 14;
      K.trace(ctx, [[ax, before - 2], [ax, after + 10]], { col: '#ffd34d', glow: '#ffb020', blur: 10, width: 5 });
      ctx.fillStyle = '#ffd34d'; K.poly(ctx, [[ax - 11, after + 14], [ax + 11, after + 14], [ax, after - 4]]); ctx.fill();
      ctx.restore();
    }
  }

  /* ---------------------------------------------------------------- the scene */
  AP.scenes['ltp-synapse'] = {
    draw(ctx, b) {
      const c = cues(b), t = b.t;
      space(ctx, b);
      K.field(ctx, { seed: 35, n: 34, t, vx: -6, vy: -10, col: '#ffc8e0', alpha: 0.35, size: [0.7, 2], wobble: 12 });
      const rec = spine(ctx, b, c);
      bouton(ctx, b, c);
      release(ctx, b, c, rec);
      K.vignette(ctx, 0.5);
      panel(ctx, b, c);
    },
  };
})();
