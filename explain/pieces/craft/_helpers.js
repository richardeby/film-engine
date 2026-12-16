/* Craft pack compatibility alias for the shared encyclopedia page kit.
   Design frame 1280 x 720; 16-second phase/p clock; numeric highlights. */
(function(){
  'use strict';
  const EX=window.EXPLAIN;
  if(EX.craftKit)throw Error('Craft helper collision');
  EX.craftKit=EX.pageKit.create({indexed:true});
})();
