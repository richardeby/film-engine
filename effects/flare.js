/* flare: a parachute flare drifting down and swinging, burning magnesium-white with a smoke trail,
   lighting everything under it (kind 'para'); or a red hand flare on the ground with red smoke
   (kind 'hand').
   FX.make('flare', { kind: 'para' | 'hand', at: [x, y, z] (where it is at start), start, dur,
     fall: 0.9 (m/s), drift: [0.6, 0], color, intensity, light: { k, r }, seed }) */
(function () {
  'use strict';
  const { FX } = window, P = FX.P, { css, clamp, lerp, smooth } = SE;
  const H = (c) => SE.hex(c);
  FX.define('flare', function (o) {
    const hand = o.kind === 'hand', I = o.intensity;
    const col = H(o.color || (hand ? '#ff4a3a' : '#fff0e8'));
    const L = FX.light(o, hand ? { color: o.color || '#ff3a2a', k: 1.1, r: 2.2 } : { color: o.color || '#ffe8dc', k: 4.2, r: 55 });
    const fall = o.fall || 0.9, drift = o.drift || [0.6, 0];
    const at = (t) => { const a = Math.max(0, t - o.start); if (hand) return o.at; return [o.at[0] + drift[0] * a + 0.4 * Math.sin(a * 1.3), Math.max(0.3, o.at[1] - fall * a), o.at[2] + drift[1] * a]; };
    const on = (t) => t >= o.start && t <= o.start + o.dur;
    const fl = (t) => 0.85 + 0.15 * SE.noise1(t * 14 + o.seed) * (hand ? 1.6 : 1);
    const smoke = hand ? FX.make('smoke', { kind: 'column', at: [o.at[0], 0.2, o.at[2]], start: o.start, dur: o.dur, body: '#c86a70', rise: 1.0, size: 0.1, grow: 0.3, life: 5, alpha: 0.55, rate: 4, seed: o.seed, warm: 0.5 }) : null;
    return {
      lights(t, C, out) { if (!on(t) || !L) return; out.push({ p: at(t), c: FX.lin(L.color, L.k * I * fl(t) * smooth(o.start, o.start + 0.3, t)), r: L.r }); },
      items(t, C, out) {
        if (smoke) smoke.items(t, C, out);
        if (!on(t)) return;
        const cam = C.cam, st = C.st, p = at(t), a = t - o.start;
        out.push({
          x: p[0], z: p[2], layer: o.layer || (p[2] > (C.set ? C.set.z0 : 15) ? 'mid' : 'near'), reflect: true,
          draw(ctx, mirror) {
            const q = cam.pk(p[0], p[1], p[2], mirror);
            if (!hand) {
              // the smoke trail it leaves hanging above it
              ctx.strokeStyle = css(SE.mix(st.shade('#b0aabb', 1.4), col, 0.15), 0.4); ctx.lineCap = 'round';
              ctx.lineWidth = Math.max(1, 0.25 * q[3]);
              ctx.beginPath();
              for (let i = 0; i <= 12; i++) { const b = Math.max(0, a - i * 0.35), pp = at(o.start + b), qq = cam.p(pp[0] + 0.15 * i * Math.sin(i * 0.9), pp[1] + i * 0.05, pp[2], mirror); if (i) ctx.lineTo(qq[0], qq[1]); else ctx.moveTo(qq[0], qq[1]); }
              ctx.stroke();
              // the canopy above it
              const c = cam.pk(p[0], p[1] + 1.4, p[2], mirror);
              ctx.fillStyle = css(st.shade('#d0c8c0', 1.6), 0.9); ctx.beginPath(); ctx.ellipse(c[0], c[1], 0.7 * c[3], 0.35 * c[3], 0, Math.PI, 0); ctx.fill();
              ctx.strokeStyle = css(st.shade('#d0c8c0', 1.2), 0.6); ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(c[0] - 0.7 * c[3], c[1]); ctx.lineTo(q[0], q[1]); ctx.moveTo(c[0] + 0.7 * c[3], c[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
            } else {
              ctx.fillStyle = css(st.shade('#5a2a22', 0.8)); P.streak(ctx, q[0] - 0.12 * q[3], q[1] + 0.01 * q[3], q[0], q[1], 0.03 * q[3], 0.03 * q[3]);
              ctx.fillStyle = css(H('#ff8a70')); ctx.beginPath(); P.path(ctx, P.tongue(q[0], q[1], 0.04 * q[3], 0.14 * q[3] * fl(t), 0.03 * q[3], o.seed, t * 6, 6)); ctx.fill();
            }
            ctx.fillStyle = css(SE.mix(col, H('#ffffff'), 0.6)); ctx.beginPath(); ctx.arc(q[0], q[1], Math.max(1.5, 0.08 * q[3]), 0, Math.PI * 2); ctx.fill();
          },
          emit(ctx, mirror) {
            const q = cam.pk(p[0], p[1], p[2], mirror), f = fl(t);
            P.glow(ctx, q[0], q[1], Math.max(14, (hand ? 0.9 : 5) * q[3]) * f, col, (hand ? 0.35 : 0.55) * I * f);
            P.glow(ctx, q[0], q[1], Math.max(4, (hand ? 0.25 : 0.6) * q[3]), H('#ffffff'), 0.95 * I);
          },
        });
      },
    };
  });
})();
