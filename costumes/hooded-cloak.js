/* ============================================================================
   COSTUME: hooded-cloak  -  a heavy wool cloak from the shoulders to the calves
   with a deep hood up, over a tunic and hose. A traveller, a pilgrim, a watcher.
   Painted: the cloak (the core cape chains, so it swings and lags) with form;
   the hood's crown behind the head, peaked at the back, framing the face; a cowl
   over the shoulders; the tunic underneath with a belt.
   look options: cloak (cloak and hood colour; also pass cape and hood with the
   same colour when recolouring, the core reads those two), top (tunic), legs,
   feet, belt.
   Variants: brown { cloak: '#4a3628', cape: '#4a3628', hood: '#4a3628' }
             grey  { cloak: '#55545a', cape: '#55545a', hood: '#55545a' }
             green { cloak: '#2e3a2a', cape: '#2e3a2a', hood: '#2e3a2a' }
             black { cloak: '#1e1c22', cape: '#1e1c22', hood: '#1e1c22', top: '#4a3a3a' }
   Uses costumes/_cloth.js and costumes/_period.js.
   ========================================================================== */
(function () {
  'use strict';
  LIB.registerCostume('hooded-cloak', {
    label: 'Hooded cloak',
    about: 'Heavy wool cloak with a deep hood up, over a tunic and hose; the cloak swings and lags behind the walk.',
    deps: { costumes: ['_cloth', '_period'] },
    look: { cloak: '#4a3628', cape: '#4a3628', hood: '#4a3628', top: '#6a5a44', skirt: 'tunic', legs: '#3a3028', feet: '#241a14', belt: '#2a1c14', rimK: 0.8, sleeves: 'long', hairStyle: 'short', hair: '#2a1e18' },
    variants: { brown: { cloak: '#4a3628', cape: '#4a3628', hood: '#4a3628' }, grey: { cloak: '#55545a', cape: '#55545a', hood: '#55545a' }, green: { cloak: '#2e3a2a', cape: '#2e3a2a', hood: '#2e3a2a' }, black: { cloak: '#1e1c22', cape: '#1e1c22', hood: '#1e1c22', top: '#4a3a3a' } },
    body(B) { B.tShA *= 1.06; B.tChestB *= 1.06; },
    catalog: { set: 'walled-market' },
    parts(F) {
      const PK = LIB.costumes._period.kit(F), look = F.look, K = PK.K;
      const cloak = look.cloak || look.cape;
      const out = PK.body({ top: look.top, skirt: look.top, legs: look.legs, belt: look.belt, beltK: 1 });
      const cp = PK.capeShape();
      if (cp) {
        /* the cloak with body: the core cape is two chains, a sliver in profile, so paint a full
           cloak over it along their centre line, at least a body's width, cut at the calf */
        const n = cp.pts.length, a = cp.pts[0], z = cp.pts[n - 1];
        const cut = (u) => { const f = u * (n - 1), i = Math.min(Math.floor(f), n - 2), t = f - i; return [cp.pts[i][0] + (cp.pts[i + 1][0] - cp.pts[i][0]) * t, cp.pts[i][1] + (cp.pts[i + 1][1] - cp.pts[i][1]) * t, cp.pts[i][2], cp.pts[i][3]]; };
        const pts = [0, 0.3, 0.6, 0.86].map(cut);
        const minW = 0.13 * F.H * F.kC;
        const ws = pts.map((p, j) => Math.max(cp.ws[Math.min(j, n - 1)] * (1 + 0.12 * j), minW * (0.8 + 0.18 * j)));
        const poly = F.chaikin(F.ribbon(pts, ws, 0.6, 0.25), 2);
        const dC = (pts[1][2] + pts[2][2] + pts[3][2]) / 3 + 0.01;   // its own depth: behind the body from the front, over it from the back
        const shape = { pts, ws, poly, d: dC, seed: 53 };
        out.push({ d: dC - 0.0002, kind: 'cloak', draw(ctx) { SE.Paint.rim(ctx, F.pathOf([poly]), F.col(cloak, 0.9), F.rimC, F.ox, F.oy, F.ra * 0.85); } });
        out.push(K.part(shape, dC - 0.0004, (ctx) => { K.form(ctx, shape, cloak, { darkA: 0.7, lightA: 0.15, light: 1.05 }); PK.hangFolds(ctx, shape, cloak, 3, { seed: 7 }); }));
        void a; void z;
      }
      out.push(PK.drape({ col: cloak, front: 0.45, width: 1.35 }));
      out.push(PK.hoodShell(look.hood || cloak));
      return out;
    },
  });
})();
