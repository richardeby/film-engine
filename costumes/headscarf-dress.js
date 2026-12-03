/* ============================================================================
   COSTUME: headscarf-dress  -  a long dress with a girdle, a headscarf wrapped
   over the hair whose ends fall over the shoulders. A market woman, a mother,
   a pilgrim.
   Painted: form and hanging folds on the dress, a hem band, the scarf (the core
   head wrap plus a drape over the shoulders), the girdle.
   look options: top (dress), skirtCol, scarf (the drape; pass wrap with the same
   colour when recolouring, the core paints the head wrap from it), hem, belt
   (girdle), legs, feet.
   Variants: madder { top: '#8a3a30', scarf: '#e0d2b0', wrap: '#e0d2b0' }
             woad   { top: '#34506e', scarf: '#d8c8a0', wrap: '#d8c8a0' }
             olive  { top: '#5e5a34', scarf: '#c8a870', wrap: '#c8a870' }
             linen  { top: '#c8b898', scarf: '#6a3a2a', wrap: '#6a3a2a' }
   Uses costumes/_cloth.js and costumes/_period.js.
   ========================================================================== */
(function () {
  'use strict';
  LIB.registerCostume('headscarf-dress', {
    label: 'Headscarf and dress',
    about: 'Long dress with a girdle, a headscarf over the hair with its ends over the shoulders, a hem band.',
    deps: { costumes: ['_cloth', '_period'] },
    look: { top: '#8a3a30', skirt: 'robe', scarf: '#e0d2b0', wrap: '#e0d2b0', hem: '#4a2a22', belt: '#c8b088', legs: '#5a3a30', feet: '#2a1e1a', rimK: 0.8, sleeves: 'long', hairStyle: 'wrap', hair: '#2a1e18' },
    variants: { madder: { top: '#8a3a30', scarf: '#e0d2b0', wrap: '#e0d2b0' }, woad: { top: '#34506e', scarf: '#d8c8a0', wrap: '#d8c8a0' }, olive: { top: '#5e5a34', scarf: '#c8a870', wrap: '#c8a870' }, linen: { top: '#c8b898', scarf: '#6a3a2a', wrap: '#6a3a2a' } },
    build: { height: 1.64, shoulders: 0.94 },
    body(B) { B.tWaistA *= 0.95; },
    catalog: { set: 'walled-market' },
    parts(F) {
      const PK = LIB.costumes._period.kit(F), look = F.look;
      const out = PK.body({ top: look.top, skirt: look.skirtCol || look.top, legs: look.legs, belt: look.belt, hem: look.hem });
      out.push(PK.drape({ col: look.scarf || look.wrap, front: 0.55, width: 1.1 }));
      return out;
    },
  });
})();
