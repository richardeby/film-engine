/* ============================================================================
   COSTUME: mail-surcoat  -  a mail hauberk with a coif, under a knee-length
   surcoat in the bearer's colours with a device on the chest, a sword belt,
   mail chausses and leather shoes; a helmet over the coif.
   Painted: mail as rows of small rings (dark arcs, lit tops) on the arms, legs
   and coif, the surcoat in three values with hanging folds, the device on
   whichever side of the chest faces the camera, a polished helmet with a hard
   highlight. The face stays open under the helmet.
   look options: mail (steel), surcoat (cloth), dev (device colour), devKind
   ('cross' | 'chevron' | 'pale' | 'bend' | 'saltire' | null), belt, feet,
   helm ('nasal' | 'kettle' | 'sallet' | null), helmCol, coif (true/false).
   Variants (pass as look): red     { surcoat: '#8a1e22', dev: '#e0c070', devKind: 'chevron' }
                            blue    { surcoat: '#2a3a6a', dev: '#e8dcc0', devKind: 'cross' }
                            green   { surcoat: '#3e5230', dev: '#d8c890', devKind: 'pale', helm: 'kettle' }
                            plain   { surcoat: '#a89878', devKind: null, helm: 'kettle' }
   Uses costumes/_cloth.js, _period.js and _armour.js.
   ========================================================================== */
(function () {
  'use strict';
  LIB.registerCostume('mail-surcoat', {
    label: 'Mail and surcoat',
    about: 'Mail hauberk and coif under a surcoat with a device, mail chausses, a helmet with the face open.',
    deps: { costumes: ['_cloth', '_period', '_armour'] },
    look: { mail: '#7c7e86', surcoat: '#8a1e22', dev: '#e0c070', devKind: 'chevron', belt: '#3a2618', feet: '#2e221a', helm: 'nasal', helmCol: '#8e9098', coif: true,
      skirt: 'tunic', sleeves: 'long', hairStyle: 'short', hair: '#2a1e18', rimK: 0.85 },
    variants: { red: { surcoat: '#8a1e22', dev: '#e0c070', devKind: 'chevron' }, blue: { surcoat: '#2a3a6a', dev: '#e8dcc0', devKind: 'cross' }, green: { surcoat: '#3e5230', dev: '#d8c890', devKind: 'pale', helm: 'kettle' }, plain: { surcoat: '#a89878', devKind: null, helm: 'kettle' } },
    build: { bulk: 1.06, shoulders: 1.05 },
    /* the core paints top / skirtCol / sleeve / legs: point them at the surcoat and the mail, at actor creation
       (body(B, o) runs before the actor's look is merged, so this stays deterministic) */
    body(B, o) {
      B.tChestA *= 1.05; B.tWaistA *= 1.06; B.wArm *= 1.06; B.wThigh *= 1.04;
      const L = Object.assign({}, LIB.costume('mail-surcoat').look, o.look || {});
      o.look = Object.assign({}, o.look || {}, { top: L.surcoat, skirtCol: L.surcoat, sleeve: L.mail, legs: L.mail });
    },
    motion: { move: { arms: 0.75 } },
    catalog: { set: 'battlefield' },
    parts(F) {
      const look = F.look;
      const AK = LIB.costumes._armour.kit(F), PK = AK.PK, K = AK.K;
      const out = PK.body({ top: look.surcoat, skirt: look.surcoat, legs: look.mail, sleeves: look.mail, belt: look.belt, beltK: 1, hem: null });
      for (let i = 0; i < 2; i++) {
        const lg = K.limb('leg', i), am = K.limb('arm', i);
        out.push(K.part(lg, lg.d - 0.0006, (ctx) => AK.mail(ctx, lg, look.mail)));
        out.push(K.part(am, am.d - 0.0006, (ctx) => AK.mail(ctx, am, look.mail)));
      }
      if (look.devKind) out.push(AK.device(look.devKind, look.dev));
      if (look.coif) {
        out.push(PK.hoodShell(look.mail));
        out.push(PK.drape({ col: look.mail, front: 0.04, back: 0.12, width: 0.92 }));
      }
      if (look.helm) for (const p of AK.helm(look.helm, look.helmCol)) out.push(p);
      return out;
    },
  });
})();
