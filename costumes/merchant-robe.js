/* ============================================================================
   COSTUME: merchant-robe  -  an ankle-length robe of good cloth, open down the
   front over an under-robe, a trimmed opening and cuffs, a wide sash, a soft cap
   or a turban. A merchant, a scholar, an elder.
   Painted: form in three values, folds hanging from the sash to the hem, the
   front band and hem band in the trim colour, wide cuffs, a hat.
   look options: top (robe), skirtCol (robe skirt), under (under-robe at the neck),
   trim (front band, hem, cuffs), belt (sash), hat ('cap' | 'turban' | 'brim' | null),
   hatCol, hatBand, legs, feet.
   Variants: wine    { top: '#6a1e2e', trim: '#d8b060', hat: 'cap', hatCol: '#2a1e2a' }
             indigo  { top: '#26305e', trim: '#c8a86a', hat: 'turban', hatCol: '#e0d4b8' }
             saffron { top: '#b8782a', trim: '#5a2a1e', hat: 'turban', hatCol: '#7a2a24' }
             elder   { top: '#4a4040', trim: '#8a7a6a', hat: 'cap', hatCol: '#3a3232' }
   Uses costumes/_cloth.js and costumes/_period.js.
   ========================================================================== */
(function () {
  'use strict';
  LIB.registerCostume('merchant-robe', {
    label: 'Merchant robe',
    about: 'Ankle-length robe with a trimmed front opening, wide cuffs, a sash, and a cap or turban.',
    deps: { costumes: ['_cloth', '_period'] },
    look: { top: '#6a1e2e', skirt: 'robe', legs: '#3a2a2a', feet: '#2a1e1a', belt: '#c8a050', trim: '#d8b060', under: '#d8cba8', hat: 'cap', hatCol: '#2a1e2a', hatBand: null, rimK: 0.8, sleeves: 'long', hairStyle: 'short', hair: '#2a2020' },
    variants: { wine: { top: '#6a1e2e', trim: '#d8b060', hat: 'cap', hatCol: '#2a1e2a' }, indigo: { top: '#26305e', trim: '#c8a86a', hat: 'turban', hatCol: '#e0d4b8' }, saffron: { top: '#b8782a', trim: '#5a2a1e', hat: 'turban', hatCol: '#7a2a24' }, elder: { top: '#4a4040', trim: '#8a7a6a', hat: 'cap', hatCol: '#3a3232' } },
    body(B) { B.tWaistA *= 1.1; B.tWaistB *= 1.08; B.tHipA *= 1.08; B.wArm *= 1.12; B.wElbow *= 1.18; B.wWrist *= 1.3; },
    motion: { move: { arms: 0.75 } },
    catalog: { set: 'walled-market' },
    parts(F) {
      const PK = LIB.costumes._period.kit(F), look = F.look;
      const out = PK.body({ top: look.top, skirt: look.skirtCol || look.top, legs: look.legs, belt: look.belt, beltK: 1, hem: look.trim, cuff: look.trim, cuffW: 1.3 });
      out.push(PK.frontBand(look.trim, 0.024));
      out.push(PK.neckline(look.under, 'v'));
      if (look.hat) out.push(PK.hat(look.hat, look.hatCol, { band: look.hatBand }));
      return out;
    },
  });
})();
