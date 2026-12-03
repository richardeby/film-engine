/* ============================================================================
   COSTUME: evening  -  evening wear: a dinner suit (tuxedo) or a long gown.
   One costume, the garment is a look option (all colours are parameters):
     garment   'tux' (default) | 'gown'
     top       the jacket (tux) or the bodice and the gown (gown)
     shirt     the dress shirt's front (tux);  tie  the bow tie (tux)
     lapel     the satin lapels (tux; defaults to a sheen of the jacket)
     legs      trousers (tux; the gown hides them);  feet  shoes
     sash      a sash or a necklace (gown; null for none)
   The gown is the figure core's long 'robe' skirt in the gown colour, sleeveless, with the
   hem lag the robe already has; the tux paints the shirt front, the lapels and the bow tie
   on the chest when it faces the lens. Flat fills up close, like the other outfits: keep it in
   wide and medium shots.
   ========================================================================== */
(function () {
  'use strict';
  const V = SE.FIG.V;
  LIB.registerCostume('evening', {
    label: 'Evening wear',
    about: 'A dinner suit with shirt front, satin lapels and bow tie, or a long sleeveless gown with a sash. Colours are parameters.',
    look: { garment: 'tux', top: '#16161c', shirt: '#e8e4da', tie: '#0c0c10', lapel: null, legs: '#141418', feet: '#0e0e10',
      skin: '#7a4c34', hair: '#141012', hairStyle: 'short', sleeves: 'long', skirt: null, belt: null, sash: null },
    resolveLook(look) { return look; },
    body(B) { B.tChestB *= 1.04; B.tShA *= 1.05; },
    catalog: { set: 'casino-hall', looks: [
      { garment: 'tux' },
      { garment: 'gown', top: '#8a1a2a', skirt: 'robe', skirtCol: '#8a1a2a', sleeves: 'none', hairStyle: 'bun', hair: '#2a1810', sash: '#e8c870' },
      { garment: 'tux', top: '#e8e2d4', lapel: '#d8d2c4', legs: '#141418' },
      { garment: 'gown', top: '#1a3a5a', skirt: 'robe', skirtCol: '#1a3a5a', sleeves: 'none', hairStyle: 'long', hair: '#c8a060', sash: null },
    ] },
    parts(F) {
      const { S, look, pr, H, col, rimC, ox, oy, ra, pathOf } = F;
      const out = [];
      const fc = S.fc;
      const camP = [F.cam.x, F.cam.y, F.cam.z];
      const facing = V.dot(fc.F, V.norm(V.sub(camP, S.chest)));
      if (facing < 0.1) return out;
      const d0 = pr(S.chest)[2] - 0.02;
      const P = (p) => pr(p);
      const fr = (base, up, rt, fw) => V.madd(V.madd(V.madd(base, fc.U, up * H), fc.R, rt * H), fc.F, fw * H);
      if ((look.garment || 'tux') === 'tux') {
        // the shirt front: a V from the collar to the jacket's button
        const nk = S.neck, ch = S.chest;
        const top = fr(nk, -0.012, 0, 0.045), bl = fr(nk, -0.01, -0.03, 0.04), br = fr(nk, -0.01, 0.03, 0.04);
        const btn = fr(ch, -0.11, 0, 0.07);
        const poly = [bl, br, btn].map(P);
        out.push({ d: d0, draw(ctx) { SE.Paint.rim(ctx, pathOf([poly]), col(look.shirt, 1.25), rimC, ox, oy, ra * 0.6); } });
        // the lapels: satin, a little lighter than the jacket, framing the V
        const lc = look.lapel || SE.mix(SE.hex(look.top), [0.6, 0.6, 0.65], 0.12);
        for (const s of [-1, 1]) {
          const a = fr(nk, -0.005, s * 0.034, 0.042), b = fr(nk, -0.03, s * 0.075, 0.04), c = fr(ch, -0.1, s * 0.012, 0.072);
          const lp = [a, b, c].map(P);
          out.push({ d: d0 - 0.002, draw(ctx) { SE.Paint.rim(ctx, pathOf([lp]), col(lc, 1.05), rimC, ox, oy, ra); } });
        }
        // the bow tie
        const kn = fr(nk, -0.016, 0, 0.052);
        const tie = [fr(kn, 0.008, -0.03, 0), fr(kn, -0.008, -0.03, 0), fr(kn, 0, 0, 0), fr(kn, 0.008, 0.03, 0), fr(kn, -0.008, 0.03, 0), fr(kn, 0, 0, 0)].map(P);
        out.push({ d: d0 - 0.004, draw(ctx) { ctx.fillStyle = col(look.tie, 1); ctx.beginPath(); ctx.moveTo(tie[0][0], tie[0][1]); ctx.lineTo(tie[1][0], tie[1][1]); ctx.lineTo(tie[2][0], tie[2][1]); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.moveTo(tie[3][0], tie[3][1]); ctx.lineTo(tie[4][0], tie[4][1]); ctx.lineTo(tie[5][0], tie[5][1]); ctx.closePath(); ctx.fill(); } });
      } else if (look.sash) {
        // a necklace on the gown: a bright arc at the collarbone
        const nk = S.neck;
        const pts = [];
        for (let i = 0; i <= 8; i++) { const u = (i / 8 - 0.5) * 2; pts.push(P(fr(nk, -0.02 - 0.03 * (1 - u * u), u * 0.045, 0.04))); }
        out.push({ d: d0 - 0.003, draw(ctx) { ctx.strokeStyle = SE.css(SE.mix(SE.hex(look.sash), SE.hex('#ffffff'), 0.2)); ctx.lineWidth = Math.max(0.8, 0.006 * pts[4][3]); ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.stroke(); } });
      }
      return out;
    },
  });
})();
