/* ============================================================================
   COSTUME: work-vest  -  the working look (v2's T4 carrier / T1 runner):
   a knee tunic, a dark vest over a pale long-sleeved shirt, a belt and a head
   wrap with a tail. The vest opening is a costume part (a strip of shirt down
   the front, only where the chest faces the camera).
   ========================================================================== */
(function () {
  'use strict';
  const V = SE.FIG.V;
  LIB.registerCostume('work-vest', {
    label: 'Work vest',
    about: 'Knee tunic, dark vest over a pale shirt, belt, head wrap with a tail.',
    look: { top: '#4a3a2e', sleeve: '#c8b89a', sleeves: 'long', skirt: 'tunic', skirtCol: '#5a3e32', belt: '#2a201c', hairStyle: 'wrap', wrap: '#c4b494', tail: true },
    catalog: { set: 'shore-dawn' },
    parts(F) {
      const { S, B, look, pr, H, cam, col, rimC, ox, oy, ra } = F;
      const toCam = V.norm(V.sub([cam.x, cam.y, cam.z], S.chest));
      const front = V.dot(S.fc.F, toCam);
      if (front < 0.05) return [];
      const top = V.madd(V.madd(S.chest, S.fc.U, 0.03 * H), S.fc.F, B.tChestB * 0.95);
      const midP = V.madd(V.vlerp(S.waist, S.chest, 0.5), S.fc.F, B.tChestB * 1.02);
      const bot = V.madd(S.waist, S.fw.F, B.tWaistB * 0.98);
      const pts = [top, midP, bot].map(pr);
      const ws = [0.032 * H * pts[0][3], 0.018 * H * pts[1][3], 0.008 * H * pts[2][3]];
      const poly = F.chaikin(F.ribbon(pts, ws, 0.6, 0.6), 1);
      return [{ d: pts[1][2] - 0.004, kind: 'vest-opening', draw(ctx) { ctx.globalAlpha = Math.min(1, front * 3); SE.Paint.rim(ctx, F.pathOf([poly]), col(look.sleeve), rimC, ox, oy, ra * 0.5); ctx.globalAlpha = 1; } }];
    },
  });
})();
