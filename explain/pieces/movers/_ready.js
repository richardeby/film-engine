/* Movers loader completion helper. Runs after the dynamically listed move and pair scripts. */
(function () {
  'use strict';
  const F=window.FIGURE, missing=window.MISSING_MODULES||[];
  F.missing=F.MOVE_FILES.filter(f=>missing.includes(F.BASE+'moves/'+f));
  F.missingPairs=F.PAIR_FILES.filter(f=>missing.includes(F.BASE+'pairs/'+f));
  F.loaded=!F.missing.length;
  F.pairsLoaded=!F.missingPairs.length;
})();
