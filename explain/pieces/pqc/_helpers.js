/* PQC drawing glue. Design frame 1280 x 720; 16 seconds from p.
   Shared kit owns state, scopes and text; shared motion owns the comparison.
   Pure, seekable, no background or retained frame state. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,F=window.FLAT,C=F.C,H={};
  H.draw=(c,V,options,paint)=>{
    const o=K.state(options,{labels:'boolean'});
    o.clock=16*K.number(options.phase,{fallback:o.p,min:0,max:1});
    return K.view(c,{view:V,alpha:o.alpha},()=>paint(o));
  };
  H.part=(c,o,id,kind,paint)=>K.scope(c,{id,kind},()=>paint(K.hot(o.highlight,{id,arrays:'map'})?C.coral:null));
  H.text=(c,text,x,y,extra={})=>K.text(c,{text,x,y,size:36,weight:500,color:C.text,enter:'direct',...extra});
  H.title=(c,o)=>o.labels&&H.part(c,o,'title','title',h=>H.text(c,'What is post-quantum cryptography?',64,72,{size:44,color:h||C.text}));
  H.stage=(c,o,text)=>o.labels&&H.part(c,o,'stage','label',h=>H.text(c,text,64,124,{color:h||C.amber}));
  H.note=(c,o,text='Schematic locks; example traffic')=>o.labels&&H.part(c,o,'note','label',h=>H.text(c,text,64,694,{color:h||C.textDim}));
  H.compare=(c,o,options)=>E.motion.comparison(c,o.clock,options);
  if(E.pqcKit)throw Error('PQC helper collision');
  E.pqcKit=H;
})();
