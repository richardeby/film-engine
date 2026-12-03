/* ============================================================================
   PROP: umbrella  -  an open umbrella, held overhead (or stood on its tip).
   Held: FILM.hold('umbrella', { hand: 1 }); the shaft rises straight up from the
   hand, so give the holder a raised forearm (see CITY.md: a walk with
   post: STREET_UMBRELLA_ARM, or MOVES segments with that post hook).
   Options: col (canopy), r (canopy radius, m), shaft (hand to canopy top, m),
   dome (how deep the canopy is), wet (sheen 0..1).
   The canopy is a hull of its rib tips and the dome (rim-lit gouache), the
   underside (seen from below) is darker with the ribs radiating from the
   runner, and the wet top catches a lighter band.
   ========================================================================== */
(function () {
  'use strict';
  const TAU = Math.PI * 2;
  LIB.registerProp('umbrella', {
    label: 'Umbrella', about: 'An open umbrella held overhead: canopy, ribs, shaft, crook handle, wet sheen.',
    defaults: { col: '#2a2a36', r: 0.5, shaft: 0.84, dome: 0.2, wet: 1, ribs: 8 },
    center: [0, 0.7, 0],
    grip: [0, 0.02, 0],
    draw(P, o) {
      const ctx = P.ctx, n = o.ribs, top = o.shaft, tipY = top - o.dome;
      const tips = [], mids = [];
      for (let i = 0; i < n; i++) {
        const a = (i + 0.5) / n * TAU;
        tips.push([Math.cos(a) * o.r, tipY, Math.sin(a) * o.r]);
        mids.push([Math.cos(a) * o.r * 0.6, top - o.dome * 0.28, Math.sin(a) * o.r * 0.6]);
      }
      const S = (q) => P.p(q[0], q[1], q[2]);
      const all = tips.concat(mids, [[0, top + 0.02, 0]]).map(S);
      const hull = FILM.hull(all.map((s) => [s[0], s[1]]));
      const hullPath = (c) => { c.beginPath(); hull.forEach((s, i) => (i ? c.lineTo(s[0], s[1]) : c.moveTo(s[0], s[1]))); c.closePath(); };
      // the shaft and the crook handle (behind the canopy's underside, in front of the hand)
      P.line([0, -0.05, 0], [0, top, 0], 0.016, P.shade('#1a1a20', 0.8));
      { const a = P.p(0, -0.05, 0), b = P.p(0.06, -0.12, 0); ctx.strokeStyle = P.shade('#2a1e18', 0.9); ctx.lineWidth = Math.max(0.8, 0.02 * a[3]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0], b[1] + 0.02 * a[3], b[0], b[1]); ctx.stroke(); }
      // the canopy
      P.fill(hullPath, o.col, 0.95, 1);
      // the underside: the polygon of rib tips, darker, with the ribs (seen when the lens is below the rim)
      const camY = P.cam.y, rimW = P.w(0, tipY, 0)[1];
      if (camY < rimW) {
        const tp = tips.map(S);
        const run = S([0, top - o.dome * 0.9, 0]);
        ctx.save(); hullPath(ctx); ctx.clip();
        ctx.fillStyle = P.shade(o.col, 0.55); ctx.beginPath(); tp.forEach((s, i) => (i ? ctx.lineTo(s[0], s[1]) : ctx.moveTo(s[0], s[1]))); ctx.closePath(); ctx.fill();
        ctx.strokeStyle = P.shade('#141418', 0.8); ctx.globalAlpha = 0.7; ctx.lineWidth = Math.max(0.6, 0.008 * run[3]);
        for (const s of tp) { ctx.beginPath(); ctx.moveTo(run[0], run[1]); ctx.lineTo(s[0], s[1]); ctx.stroke(); }
        ctx.restore(); ctx.globalAlpha = 1;
      }
      // wet sheen: a lighter band along the top of the dome, the sky and the street's glow in it
      if (o.wet > 0) {
        const a = S([0, top + 0.02, 0]);
        ctx.save(); hullPath(ctx); ctx.clip();
        const g = ctx.createLinearGradient(0, a[1], 0, a[1] + o.dome * 1.6 * a[3]);
        g.addColorStop(0, SE.css(P.st.pal.upper, 0.45 * o.wet)); g.addColorStop(1, SE.css(P.st.pal.upper, 0));
        ctx.fillStyle = g; ctx.fillRect(a[0] - o.r * 2 * a[3], a[1] - 4, o.r * 4 * a[3], o.dome * 2 * a[3] + 8);
        ctx.restore();
      }
      // the tip ferrule
      { const a = S([0, top + 0.02, 0]), b = S([0, top + 0.1, 0]); ctx.strokeStyle = P.shade('#1a1a20', 0.8); ctx.lineWidth = Math.max(0.7, 0.012 * a[3]); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
    },
    catalog: { set: 'neon-street', at: { x: 0, z: 10.4 }, o: {}, cam: { x: 0, y: 1.5, z: 5.5, yaw: 0, F: 1300, py: 330 },
      held: { costume: 'street', hand: 1, th: -Math.PI / 2 + 0.5, perf: () => [{ type: 'hold', t: 0, dur: 4, sway: 0.3, pose: { rFlex: 0.42, rElb: 1.95, rAbd: 0.2, rTw: 0.25 } }] } },
  });
})();
