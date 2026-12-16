/* Encyclopedia page glue: 1280 x 720 design coordinates, a 16-second clock
   from phase or p, scoped highlights and FLAT Night lab text. No background,
   retained state or motion mechanism. See docs/page-kit/API.md. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,K=EX.kit,F=window.FLAT,C=F.C;
  // Separate facades keep pack customizations local. Only these two legacy
  // policies differ: numeric part indices and painting at zero alpha.
  const create=({indexed=false,skipTransparent=true}={})=>{
    const H={DURATION:16};
    H.state=options=>{
      const o=K.state(options,{labels:'boolean'});
      o.clock=H.DURATION*F.clamp(K.number(options.phase,{fallback:K.number(options.p,{fallback:1})}));
      return o;
    };
    H.draw=(ctx,V,options,paint)=>{
      const o=H.state(options);
      if(skipTransparent&&!o.alpha)return;
      return K.view(ctx,{view:V,alpha:o.alpha},()=>paint(o));
    };
    H.part=(ctx,o,id,kind,paint,index=indexed?0:undefined)=>K.scope(ctx,{id,kind},()=>{
      const hot=K.hot(o.highlight,{id,index,arrays:'map'});
      return paint(hot?C.coral:null);
    });
    H.text=(ctx,text,x,y,extra={})=>K.text(ctx,{text,x,y,size:36,weight:500,color:C.text,align:'left',enter:'direct',...extra});
    H.title=(ctx,o,title)=>o.labels&&H.part(ctx,o,'title','title',hot=>H.text(ctx,title,64,72,{size:44,color:hot||C.text}));
    H.stage=(ctx,o,text,x=64,y=124,align='left')=>o.labels&&H.part(ctx,o,'stage','label',hot=>H.text(ctx,text,x,y,{color:hot||C.amber,align}));
    H.note=(ctx,o,text,y=694)=>o.labels&&H.part(ctx,o,'note','label',hot=>H.text(ctx,text,64,y,{color:hot||C.textDim}));
    H.mix=(a,b,p)=>EX.motion.mixColor(a,b,F.clamp(p));
    H.sub=(p,i,n)=>F.smooth(F.seg(p,i/n,(i+1)/n));
    return H;
  };
  if(EX.pageKit)throw Error('Page kit collision');
  EX.pageKit={...create(),create};
})();
