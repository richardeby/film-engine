/* ============================================================================
   COSTUME: long-robe  -  the long robe (v2's robe look: T5's sitter, the
   crowd's robes): ankle-length robe with a lagging hem, long sleeves, a sash
   belt, a head wrap tail or long hair. Pure look preset over the core garment
   primitives (skirt: 'robe', sleeves, belt, hairStyle), so it renders exactly
   like v2 figures with the same look.
   ========================================================================== */
(function () {
  'use strict';
  LIB.registerCostume('long-robe', {
    label: 'Long robe',
    about: 'Ankle-length robe with a lagging hem, long sleeves, a sash belt and long hair.',
    look: { top: '#3e6a66', skirt: 'robe', skirtCol: '#2e4a52', sleeves: 'long', belt: '#c8b89a', hairStyle: 'long', wrap: '#c4b494' },
    catalog: { set: 'shore-dawn' },
  });
})();
