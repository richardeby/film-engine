/* ============================================================================
   COSTUME: peasant-tunic  -  a knee-length wool tunic over hose, a leather belt,
   boots; the everyday dress of a town or village (craftsman, porter, farmer).
   Painted: form in three values on the tunic, sleeves and hose, gathered folds
   under the belt, folds hanging to the hem and a hem band, a round neckline,
   boot tops.
   look options: top (tunic), skirtCol (tunic skirt, defaults to top), legs (hose),
   feet (shoes), boots (boot tops, or null), belt, hem (hem band, or null),
   neck (neckline: skin or a shirt colour), sleeves ('long' | 'short').
   Variants (pass as look): russet  { top: '#8a4a2e', legs: '#4a3a30' }
                            blue    { top: '#3a4e72', legs: '#5a4a3a', hem: '#c8b890' }
                            green   { top: '#4e5e36', legs: '#3a3028', belt: '#2a1e16' }
                            undyed  { top: '#b8a888', legs: '#6a5a48', hem: null }
   Uses costumes/_cloth.js and costumes/_period.js.
   ========================================================================== */
(function () {
  'use strict';
  LIB.registerCostume('peasant-tunic', {
    label: 'Peasant tunic',
    about: 'Knee-length wool tunic over hose, leather belt, boots; folds gathered under the belt, a hem band.',
    deps: { costumes: ['_cloth', '_period'] },
    look: { top: '#8a4a2e', skirt: 'tunic', legs: '#4a3a30', feet: '#2e221a', boots: '#3a2a1e', belt: '#3a2618', hem: '#5a2e1e', neck: null, rimK: 0.8, sleeves: 'long', hairStyle: 'short', hair: '#2a1e18' },
    variants: { russet: { top: '#8a4a2e', legs: '#4a3a30' }, blue: { top: '#3a4e72', legs: '#5a4a3a', hem: '#c8b890' }, green: { top: '#4e5e36', legs: '#3a3028', belt: '#2a1e16' }, undyed: { top: '#b8a888', legs: '#6a5a48', hem: null } },
    body(B) { B.tWaistA *= 1.04; B.tHipA *= 1.05; },
    catalog: { set: 'walled-market' },
    parts(F) {
      const PK = LIB.costumes._period.kit(F), look = F.look;
      const out = PK.body({ top: look.top, skirt: look.skirtCol || look.top, legs: look.legs, boots: look.boots, belt: look.belt, beltK: 1, hem: look.hem, cuff: look.hem || null });
      out.push(PK.neckline(look.neck || look.skin, 'round'));
      return out;
    },
  });
})();
