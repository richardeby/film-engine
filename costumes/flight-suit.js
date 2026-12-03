/* ============================================================================
   COSTUME: flight-suit  -  a one-piece crew jumpsuit: collar, zip, chest name
   patch, mission patch on the shoulder, belt, cuffs and boots. Painted like the
   space suit (costumes/_cloth.js): a backlit form in three values on every limb
   and the torso, folds gathered at the elbows, knees and the belted waist.
   look options: top/legs (suit colour), patch (the shoulder patch), name (the
   chest tape), collar, belt, feet (boots), hair, hairStyle, skin.
   ========================================================================== */
(function () {
  'use strict';
  const { clamp, lerp, mix, css } = SE;
  const V = SE.FIG.V;
  const TAU = Math.PI * 2;
  LIB.registerCostume('flight-suit', {
    label: 'Flight suit',
    about: 'Crew jumpsuit: collar, zip, chest tape, shoulder patch, belt, cuffs, boots; painted folds at the joints and the waist.',
    deps: { costumes: ['_cloth'] },
    look: { top: '#46586a', legs: '#46586a', feet: '#24242a', sleeves: 'long', belt: '#26262c', hairStyle: 'short', hair: '#2a1e18', skirt: null, patch: '#c8743a', name: '#d8d2c0', collar: '#3a4856', rimK: 1.0 },
    body(B) { B.wThigh *= 1.08; B.wKnee *= 1.06; B.wCalf *= 1.06; B.wArm *= 1.1; B.wElbow *= 1.06; B.tWaistA *= 1.05; B.tHipA *= 1.03; B.tChestB *= 1.04; },
    motion: { springHz: 3.4, move: { arms: 0.85 } },
    catalog: { set: 'station-corridor' },
    parts(F) {
      const K = LIB.costumes._cloth.kit(F);
      const { S, B, look, pr, H, kC, L } = F;
      const out = [];
      const fc = S.fc;
      const tor = K.torso();
      const front = pr(V.madd(S.chest, fc.F, 0.1 * H))[2] < pr(S.chest)[2];
      out.push(K.part(tor, tor.d - 0.0004, (ctx) => {
        K.form(ctx, tor, look.top, { darkA: 0.75 });
        K.creases(ctx, tor, 1, 2, look.top, { spacing: 0.3, len: 0.8, sag: 0.16, darkA: 0.5, litA: 0.3, shift: 0.25 });
        K.ring(ctx, tor, 3.55, 3.95, look.collar, { k: 0.9, rim: 0.5, wk: 1.0 });
        if (front) {
          // the zip from the collar to the belt, and the name tape on the left chest
          const a = pr(V.madd(V.madd(S.chest, fc.U, 0.035 * H), fc.F, B.tShB * 0.98)), b = pr(V.madd(S.waist, S.fw.F, B.tWaistB * 0.98));
          ctx.strokeStyle = css(L.shade(look.top, 0.55)); ctx.globalAlpha = 0.8; ctx.lineWidth = Math.max(0.7, 0.005 * H * kC);
          ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
          const c = V.madd(V.madd(V.madd(S.chest, fc.F, B.tChestB * 1.0), fc.R, -0.055 * H), fc.U, 0.01 * H);
          const q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => pr(V.madd(V.madd(c, fc.R, u * 0.03 * H), fc.U, v * 0.012 * H)));
          ctx.globalAlpha = 0.9; ctx.fillStyle = css(mix(L.shade(look.name, 1.1), L.rim, 0.1));
          ctx.beginPath(); q.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]))); ctx.closePath(); ctx.fill();
          ctx.globalAlpha = 1;
        }
      }));
      for (let i = 0; i < 2; i++) {
        const lg = K.limb('leg', i);
        out.push(K.part(lg, lg.d - 0.0004, (ctx) => {
          K.form(ctx, lg, look.legs, { darkA: 0.75 });
          K.creases(ctx, lg, 2, 2, look.legs, { spacing: 0.55, sag: 0.25, darkA: 0.5, litA: 0.32 });
          K.creases(ctx, lg, 0, 2, look.legs, { spacing: 0.4, shift: 0.8, len: 0.6, sag: 0.22, darkA: 0.38, litA: 0.25 });
          K.ring(ctx, lg, 3.62, 3.82, look.feet, { k: 0.95, rim: 0.4, wk: 1.08 });   // the boot top
        }));
        const am = K.limb('arm', i);
        out.push(K.part(am, am.d - 0.0004, (ctx) => {
          K.form(ctx, am, look.top, { darkA: 0.75 });
          K.creases(ctx, am, 2, 2, look.top, { spacing: 0.55, sag: 0.25, darkA: 0.5, litA: 0.3 });
          K.ring(ctx, am, 2.8, 2.97, look.collar, { k: 0.9, rim: 0.4, wk: 1.02 });     // the cuff
          // the mission patch on the upper arm
          const p = am.pts[0], q = am.pts[1], w = am.ws[0];
          const cx = lerp(p[0], q[0], 0.55), cy = lerp(p[1], q[1], 0.55);
          ctx.fillStyle = css(mix(L.shade(look.patch, 1.15), L.rim, 0.12)); ctx.globalAlpha = 0.95;
          ctx.beginPath(); ctx.ellipse(cx, cy, w * 0.42, w * 0.5, Math.atan2(q[1] - p[1], q[0] - p[0]), 0, TAU); ctx.fill();
          ctx.globalAlpha = 1;
        }));
      }
      return out;
    },
  });
})();
