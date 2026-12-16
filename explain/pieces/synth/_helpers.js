/* Synth pack compatibility alias for the shared encyclopedia page kit.
   Design frame 1280 x 720; 16-second phase/p clock; numeric highlights. */
(function(){
  'use strict';
  const EX=window.EXPLAIN;
  if(EX.synthKit)throw Error('Synth helper collision');
  EX.synthKit=EX.pageKit.create({indexed:true});
})();
