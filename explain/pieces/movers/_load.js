/* Movers loader helper: parser-blocking scripts from FIGURE.MOVE_FILES and PAIR_FILES.
   Lists remain the single source of truth. No scene, AP framework or drawing side effects. */
(function () {
  'use strict';
  const F=window.FIGURE;
  function write(src) { document.write('<script src="'+src+'" onerror="(window.MISSING_MODULES=window.MISSING_MODULES||[]).push(\''+src+'\')"><\/script>'); }
  if(!F.loaded)for(const file of F.MOVE_FILES)write(F.BASE+'moves/'+file);
  if(!F.pairsLoaded)for(const file of F.PAIR_FILES)write(F.BASE+'pairs/'+file);
  write('explain/pieces/movers/_ready.js');
})();
