/* ============================================================================
   PROP: shield  -  a heater shield (flat top, curved sides to a point) or a round
   shield with a boss; a painted field and device, an iron or leather rim; the
   wooden back with straps when it turns away.
   Local frame: held, the grip (the inner strap) is the origin; the face turns
   toward the body's outside by `face` (radians from straight ahead).
   Options: kind 'heater' | 'round', w, h, field, dev, devKind 'chevron' | 'cross' | 'bend' | 'pale' | 'none',
            rim, face, side (-1 left hand, +1 right), placed (lying face up, propped).
   Held: FILM.hold('shield', {hand: 0}). Placed: {prop:'shield', x, z, yaw}.
   ========================================================================== */
(function () {
  'use strict';
  const { css, mix } = SE;
  const TAU = Math.PI * 2;
  const add = (a, b, k) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];
  function frameOf(P, o) {
    if (P.held) {
      const f = o.face, s = o.side;
      const n = [s * Math.sin(f), 0, Math.cos(f)];
      const u = [n[2], 0, -n[0]];
      return { c: add([0, 0.06, 0], n, 0.08), u, v: [0, 1, 0], n };
    }
    return { c: [0, 0.14, 0], u: [1, 0, 0], v: [0, 0.3, 0.95], n: [0, 0.95, -0.3] };
  }
  /* the outline in shield coordinates (s across, t up), metres */
  function outline(o) {
    const pts = [], w = o.w / 2, h = o.h;
    if (o.kind === 'round') { for (let i = 0; i < 26; i++) { const a = i / 26 * TAU; pts.push([Math.cos(a) * w, Math.sin(a) * w]); } return pts; }
    const top = h * 0.42, sh = h * 0.04, pt = -h * 0.58;
    for (let i = 0; i <= 6; i++) { const s = -w + 2 * w * i / 6; pts.push([s, top + 0.02 * (1 - Math.pow(s / w, 2))]); }
    for (let i = 0; i <= 8; i++) { const u = i / 8, a = [w, sh], b = [w * 0.86, -h * 0.36], c = [0, pt]; pts.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]]); }
    for (let i = 7; i >= 0; i--) { const u = i / 8, a = [-w, sh], b = [-w * 0.86, -h * 0.36], c = [0, pt]; pts.push([(1 - u) * (1 - u) * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]]); }
    return pts;
  }
  LIB.registerProp('shield', {
    label: 'Shield',
    about: 'A heater or round shield with a painted field, a device and a rim; carried on the arm or lying on the ground.',
    defaults: { kind: 'heater', w: 0.6, h: 0.76, field: '#8a1e22', dev: '#e0c070', devKind: 'chevron', rim: '#3e342c', face: 0.85, side: -1, seed: 1 },
    center: [0, 0.05, 0.08],
    grip: [0, 0, 0],
    draw(P, o) {
      const ctx = P.ctx, st = P.st, Fr = frameOf(P, o);
      const S = (s, t, lift) => add(add(add(Fr.c, Fr.u, s), Fr.v, t), Fr.n, (lift || 0) + 0.035 * (1 - Math.pow(s / (o.w / 2), 2)));   // a slight bulge
      const ol = outline(o).map((q) => S(q[0], q[1]));
      const path = P.path(ol);
      // which side faces the camera
      const wc = P.w(Fr.c[0], Fr.c[1], Fr.c[2]), wn = P.w(Fr.c[0] + Fr.n[0], Fr.c[1] + Fr.n[1], Fr.c[2] + Fr.n[2]);
      const nW = [wn[0] - wc[0], wn[1] - wc[1], wn[2] - wc[2]], vc = [P.cam.x - wc[0], P.cam.y - wc[1], P.cam.z - wc[2]];
      const front = nW[0] * vc[0] + nW[1] * vc[1] + nW[2] * vc[2] > 0;
      if (!front) {
        P.fill(path, '#4a3626', 0.85, 0.8);
        P.line(S(-o.w * 0.3, 0.05, -0.04), S(o.w * 0.3, 0.12, -0.04), 0.025, P.shade('#2a1e16', 0.8));
        P.line(S(-o.w * 0.25, -0.12, -0.04), S(o.w * 0.25, -0.05, -0.04), 0.025, P.shade('#2a1e16', 0.8));
        return;
      }
      P.fill(path, o.field, 1.0, 1.0);
      ctx.save(); path(ctx); ctx.clip();
      // the curve of the face: a shade plane away from the light, the sky on the upper part
      const lx = P.light.lx >= 0 ? 1 : -1;
      ctx.globalAlpha = 0.4; ctx.fillStyle = css(st.shade(o.field, 0.6));
      P.path([S(0, o.h, 0.05), S(-lx * o.w, o.h, 0.05), S(-lx * o.w, -o.h, 0.05), S(0, -o.h, 0.05)])(ctx); ctx.fill();
      ctx.globalAlpha = 0.22; ctx.fillStyle = css(mix(st.shade(o.field, 1.5), st.pal.upper || st.pal.rim, 0.25));
      P.path([S(-o.w, o.h * 0.5, 0.05), S(o.w, o.h * 0.5, 0.05), S(o.w, o.h * 0.15, 0.05), S(-o.w, o.h * 0.15, 0.05)])(ctx); ctx.fill();
      ctx.globalAlpha = 1;
      // the device
      const dc = css(mix(st.shade(o.dev, 1.05), SE.hex(o.dev), 0.3)), w = o.w / 2, h = o.h;
      ctx.fillStyle = dc;
      if (o.devKind === 'chevron') { P.path([S(-w * 1.1, -h * 0.28), S(0, h * 0.12), S(w * 1.1, -h * 0.28), S(w * 1.1, -h * 0.08), S(0, h * 0.32), S(-w * 1.1, -h * 0.08)])(ctx); ctx.fill(); }
      else if (o.devKind === 'cross') { P.path([S(-0.06, h), S(0.06, h), S(0.06, -h), S(-0.06, -h)])(ctx); ctx.fill(); P.path([S(-w * 1.1, 0.16), S(w * 1.1, 0.16), S(w * 1.1, 0.04), S(-w * 1.1, 0.04)])(ctx); ctx.fill(); }
      else if (o.devKind === 'bend') { P.path([S(-w * 1.2, h * 0.5), S(-w * 0.8, h * 0.6), S(w * 1.2, -h * 0.4), S(w * 0.8, -h * 0.5)])(ctx); ctx.fill(); }
      else if (o.devKind === 'pale') { P.path([S(-0.09, h), S(0.09, h), S(0.09, -h), S(-0.09, -h)])(ctx); ctx.fill(); }
      // wear: scuffs and a cut or two
      ctx.strokeStyle = css(st.shade(o.field, 0.45), 0.6); ctx.lineWidth = Math.max(0.6, 0.006 * P.k);
      for (const q of [[-0.1, 0.18, 0.12, 0.1], [0.06, -0.1, 0.16, -0.16]]) { const a = P.p(...S(q[0], q[1])), b = P.p(...S(q[2], q[3])); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      ctx.restore();
      if (o.kind === 'round') { const b = P.p(...S(0, 0, 0.04)); P.fill((c) => { c.beginPath(); c.arc(b[0], b[1], 0.07 * b[3], 0, TAU); }, '#6a6a70', 1.1, 1.0); }
      // the rim band
      const q = ol.map((p) => P.p(p[0], p[1], p[2]));
      ctx.strokeStyle = P.shade(o.rim, 0.9); ctx.lineWidth = Math.max(0.8, 0.022 * P.k); ctx.lineJoin = 'round';
      ctx.beginPath(); q.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.closePath(); ctx.stroke();
      ctx.globalAlpha = P.rimA * 0.8; ctx.strokeStyle = P.rimC; ctx.lineWidth = Math.max(0.6, 0.008 * P.k);
      const ox = P.light.lx * P.rw * 0.6, oy = -P.light.ly * P.rw * 0.6;
      ctx.beginPath(); q.forEach((s, i) => (i ? ctx.lineTo(s[0] + ox, s[1] + oy) : ctx.moveTo(s[0] + ox, s[1] + oy))); ctx.stroke(); ctx.globalAlpha = 1;
    },
    shadow(G, o) { const w = o.w / 2; G.hull([[-w, 0.02, -o.h * 0.4], [w, 0.02, -o.h * 0.4], [w, 0.3, o.h * 0.4], [-w, 0.3, o.h * 0.4]]); },
    catalog: { set: 'battlefield', at: { x: 0.2, z: 5.2 }, o: { yaw: 0.3 }, cam: { x: 0.3, y: 0.9, z: 2.6, yaw: 0.0, F: 900, py: 250 } },
  });
})();
