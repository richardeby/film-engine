/* PQC compatibility alias for the shared encyclopedia page kit.
   Keep this page's title, note and comparison adapter local to the pack. */
(function(){
  'use strict';
  const E=window.EXPLAIN,H=E.pageKit.create({skipTransparent:false}),part=H.part,title=H.title,stage=H.stage,note=H.note;
  H.part=(c,o,id,kind,paint)=>part(c,o,id,kind,paint);
  H.title=(c,o)=>title(c,o,'What is post-quantum cryptography?');
  H.stage=(c,o,text)=>stage(c,o,text);
  H.note=(c,o,text='Schematic locks; example traffic')=>note(c,o,text);
  H.compare=(c,o,options)=>E.motion.comparison(c,o.clock,options);
  if(E.pqcKit)throw Error('PQC helper collision');
  E.pqcKit=H;
})();
