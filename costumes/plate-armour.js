/* ============================================================================
   COSTUME: plate-armour  -  a plate harness: breastplate and fauld of lames,
   pauldrons, couters and poleyns, greaves and sabatons, over mail at the
   joints; a sallet with a dark visor slit and a lit lower edge (the face shows
   below it), or any helm from _armour. An optional sash in the bearer's colours.
   Painted: polished steel in three values plus a hard highlight streak down the
   light side of every plate, the sky on upper surfaces, warm rims.
   look options: steel, under (mail at the joints), sash (colour or null), helm
   ('sallet' | 'kettle' | 'nasal' | null), helmCol, feet.
   Variants (pass as look): bright   { steel: '#9a9ca6' }
                            blued    { steel: '#4a5266', helmCol: '#4a5266' }
                            blackened{ steel: '#3a3a40', helmCol: '#3a3a40', sash: '#8a1e22' }
                            captain  { steel: '#9a9ca6', sash: '#2a3a6a', helm: 'kettle' }
   Uses costumes/_cloth.js, _period.js and _armour.js.
   ========================================================================== */
(function () {
  'use strict';
  const V = SE.FIG.V;
  LIB.registerCostume('plate-armour', {
    label: 'Plate armour',
    about: 'A plate harness with pauldrons, a fauld of lames, couters and poleyns, greaves; a sallet with a visor slit, the face open below.',
    deps: { costumes: ['_cloth', '_period', '_armour'] },
    look: { steel: '#9a9ca6', under: '#6e7078', sash: null, helm: 'sallet', helmCol: null, feet: '#7a7c84',
      skirt: 'tunic', sleeves: 'long', hairStyle: 'short', hair: '#2a1e18', rimK: 0.95 },
    variants: { bright: { steel: '#9a9ca6' }, blued: { steel: '#4a5266', helmCol: '#4a5266' }, blackened: { steel: '#3a3a40', helmCol: '#3a3a40', sash: '#8a1e22' }, captain: { steel: '#9a9ca6', sash: '#2a3a6a', helm: 'kettle' } },
    build: { bulk: 1.1, shoulders: 1.08 },
    body(B, o) {
      B.tChestA *= 1.1; B.tChestB *= 1.08; B.tWaistA *= 1.02; B.wArm *= 1.12; B.wElbow *= 1.2; B.wKnee *= 1.18; B.wCalf *= 1.08; B.wThigh *= 1.06;
      const L = Object.assign({}, LIB.costume('plate-armour').look, o.look || {});
      o.look = Object.assign({}, o.look || {}, { top: L.steel, skirtCol: L.steel, sleeve: L.steel, legs: L.steel, feet: L.feet || L.steel });
    },
    motion: { move: { arms: 0.6 } },
    catalog: { set: 'battlefield' },
    parts(F) {
      const look = F.look, steel = look.steel, hc = look.helmCol || steel;
      const AK = LIB.costumes._armour.kit(F), K = AK.K, PK = AK.PK, H = F.H;
      const out = [];
      const tor = K.torso();
      out.push(K.part(tor, tor.d - 0.0004, (ctx) => {
        K.form(ctx, tor, steel, { darkA: 0.8, lightA: 0.3, light: 1.3, streaks: false });
        AK.shine(ctx, tor, steel, 1.0);
        // the plackart's edge across the belly and the waist lame
        K.ring(ctx, tor, 1.05, 1.16, steel, { k: 0.7, rim: 0.6, wk: 1.04 });
        if (look.sash) K.ring(ctx, tor, 0.9, 1.02, look.sash, { k: 0.9, rim: 0.4, wk: 1.1 });
      }));
      const sk = PK.skirtShape();
      if (sk) out.push(K.part(sk, sk.d - 0.0004, (ctx) => {
        K.form(ctx, sk, steel, { darkA: 0.75, lightA: 0.25, light: 1.25, streaks: false });
        // the fauld: overlapping lames
        for (const j of [[0.15, 0.5], [0.7, 1.05], [1.25, 1.6]]) K.ring(ctx, sk, j[0], j[1], steel, { k: 0.6, rim: 0.7, wk: 1.02 });
        AK.shine(ctx, sk, steel, 0.8);
      }));
      for (let i = 0; i < 2; i++) {
        const lg = K.limb('leg', i), am = K.limb('arm', i);
        out.push(K.part(lg, lg.d - 0.0004, (ctx) => {
          K.form(ctx, lg, steel, { lightA: 0.3, light: 1.3, streaks: false });
          AK.shine(ctx, lg, steel, 1.0);
          K.ring(ctx, lg, 1.75, 2.25, steel, { k: 1.15, rim: 0.9, wk: 1.25 });          // poleyn
          K.ring(ctx, lg, 1.55, 1.75, look.under, { k: 0.8, rim: 0.3, wk: 1.0 });       // mail at the knee
        }));
        out.push(K.part(am, am.d - 0.0004, (ctx) => {
          K.form(ctx, am, steel, { lightA: 0.3, light: 1.3, streaks: false });
          AK.shine(ctx, am, steel, 0.9);
          K.ring(ctx, am, 1.75, 2.2, steel, { k: 1.15, rim: 0.9, wk: 1.25 });           // couter
          K.ring(ctx, am, 2.6, 2.95, steel, { k: 0.8, rim: 0.6, wk: 1.2 });             // gauntlet cuff
        }));
      }
      for (const p of AK.pauldrons(steel)) out.push(p);
      // a gorget of mail at the neck
      const nk = F.pr(V.madd(F.S.neck, F.S.fc.U, -0.01 * H));
      out.push({ d: nk[2] - 0.009, kind: 'gorget', draw(ctx) { ctx.fillStyle = F.col(look.under, 0.85); ctx.beginPath(); ctx.ellipse(nk[0], nk[1], 0.05 * H * nk[3], 0.026 * H * nk[3], 0, 0, 7); ctx.fill(); } });
      if (look.helm) for (const p of AK.helm(look.helm, hc)) out.push(p);
      return out;
    },
  });
})();
