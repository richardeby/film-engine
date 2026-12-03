/* ============================================================================
   COSTUME: shawl-robe  -  a look from the original beach film: an
   indigo robe with a linen shawl over both shoulders whose ends hang down the
   front and swing with the hem lag. The shawl is a costume part (a draped
   ribbon), the robe is the core robe primitive.
   ========================================================================== */
(function () {
  'use strict';
  const V = SE.FIG.V;
  LIB.registerCostume('shawl-robe', {
    label: 'Shawl robe',
    about: 'Indigo robe with a linen shawl over both shoulders, ends hanging down the front.',
    look: { top: '#2e3a66', skirt: 'robe', skirtCol: '#263258', sleeves: 'long', belt: null, hairStyle: 'bun', shawl: '#d8ccb0' },
    catalog: { set: 'shore-dawn' },
    parts(F) {
      const { S, B, look, pr, H, col, rimC, ox, oy, ra } = F;
      const fc = S.fc;
      const lag = V.sub(S.hem, S.hemRest);
      const sw = V.mul(lag, 0.45);
      const up = (p, k) => V.madd(p, fc.U, k * H);
      const fwd = (p, k) => V.madd(p, fc.F, k * H);
      const neckB = fwd(up(S.neck, 0.0), -0.045);
      const shL = fwd(up(S.shL, 0.022), -0.005), shR = fwd(up(S.shR, 0.022), -0.005);
      const endL = V.add(fwd(up(S.shL, -0.24), 0.065), sw), endR = V.add(fwd(up(S.shR, -0.25), 0.065), sw);
      const midL = V.add(fwd(up(S.shL, -0.1), 0.07), V.mul(sw, 0.4)), midR = V.add(fwd(up(S.shR, -0.1), 0.07), V.mul(sw, 0.4));
      const drape = [endL, midL, shL, neckB, shR, midR, endR].map(pr);
      const ws = drape.map((p, j) => (j === 3 ? 0.03 : j === 0 || j === 6 ? 0.026 : 0.042) * H * p[3]);
      const poly = F.chaikin(F.ribbon(drape, ws, 0.8, 0.8), 2);
      const d = Math.min(pr(S.chest)[2], (drape[1][2] + drape[5][2]) / 2) - 0.006;
      return [{ d, kind: 'shawl', draw(ctx) { SE.Paint.rim(ctx, F.pathOf([poly]), col(look.shawl, 0.7), rimC, ox, oy, ra); } }];
    },
  });
})();
