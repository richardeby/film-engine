/* AI and work compatibility alias for the shared encyclopedia page kit.
   Design frame 1280 x 720; 16-second phase/p clock; named highlights. */
(function(){
  'use strict';
  const E=window.EXPLAIN,H=E.pageKit.create(),state=H.state,part=H.part,stage=H.stage,note=H.note;
  H.state=(input={})=>state(input);
  H.part=(c,o,id,kind,paint)=>part(c,o,id,kind,paint);
  H.stage=(c,o,text)=>stage(c,o,text);
  H.note=(c,o,text)=>note(c,o,text);
  if(E.aiworkKit)throw Error('AI and work helper collision');
  E.aiworkKit=H;
})();
