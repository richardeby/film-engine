/* AI and work: shared state, ownership and typography for a 16-second page.
   Design coordinates 1280 x 720. The shared motion kit owns all motion.
   p=0 is the opening system; p=1 is its completed result. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,C=window.FLAT.C,H={DURATION:16};
  H.state=(input={})=>{const o=K.state(input,{labels:'boolean'});o.clock=16*K.number(input.phase,{fallback:o.p,min:0,max:1});return o;};
  H.draw=(c,V,input,paint)=>{const o=H.state(input);if(o.alpha)return K.view(c,{view:V,alpha:o.alpha},()=>paint(o));};
  H.part=(c,o,id,kind,paint)=>K.scope(c,{id,kind},()=>paint(K.hot(o.highlight,{id,arrays:'map'})?C.coral:null));
  H.text=(c,text,x,y,style={})=>K.text(c,{text,x,y,size:36,weight:500,color:C.text,enter:'direct',...style});
  H.title=(c,o,text)=>o.labels&&H.part(c,o,'title','title',hot=>H.text(c,text,64,72,{size:44,color:hot||C.text}));
  H.stage=(c,o,text)=>o.labels&&H.part(c,o,'stage','label',hot=>H.text(c,text,64,124,{color:hot||C.amber}));
  H.note=(c,o,text)=>o.labels&&H.part(c,o,'note','label',hot=>H.text(c,text,64,694,{color:hot||C.textDim}));
  if(E.aiworkKit)throw Error('AI and work helper collision');
  E.aiworkKit=H;
})();
