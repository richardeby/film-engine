/* EXPLAIN.sizeComparison.draw(ctx,V,{species:'brachiosaurus',length,p,t,
   labels,alpha,highlight:'dinosaur'|'human'|'bus'})
   Common isotropic metres-to-pixels scale, shared ground, no perspective.
   length optionally selects another estimated dinosaur length (metres).
   human(ctx,x,ground,pxPerM) and bus(...) reusable reference glyphs.
   Adult reference is 1.75 m tall; selected city bus is 12 m long / 3.2 m high.
   Build uses fade/rise without independent scale overshoot: comparisons stay
   to scale throughout. At p=1 all feet/wheels share ground. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,H=E.dinoHelpers,C=F.C,K=E.kit;
  function human(ctx,x,y,s){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,0.25,-1.63,0.12,0.12,C.coral)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0.25,-1.48],[0.25,-0.77]],C.coral,0.25)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0.18,-0.82],[0.12,-0.04]],C.coral,0.08)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0.32,-0.82],[0.40,-0.04]],C.coral,0.08)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0.18,-1.38],[0.04,-0.88]],C.coral,0.07)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0.32,-1.38],[0.46,-0.88]],C.coral,0.07)));
    ctx.restore();
  }
  function bus(ctx,x,y,s){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,0,-3.2,12,2.8,C.blue,0.25)));
    for(let i=0;i<7;i++)window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,0.35+i*1.35,-2.8,1.1,1.05,C.navy,0.08)));
    window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,10.35,-2.7,1.1,2.15,C.navy,0.07)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[10.9,-2.7],[10.9,-0.55]],C.blueLt,0.04)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0.3,-1.45],[9.9,-1.45]],C.tealLt,0.07)));
    for(const q of [2,9.7]){window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,q,-0.45,0.45,0.45,C.ink)));window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,q,-0.45,0.19,0.19,C.blueLt)));}
    window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,11.85,-1.1,0.15,0.3,C.amberCore,0.02)));ctx.restore();
  }
  function layout(id,length){
    const d=Object.prototype.hasOwnProperty.call(E.dinosaur.library,id)?E.dinosaur.library[id]:null;if(!d)return null;
    const L=Number.isFinite(length)&&length>0?length:d.length;
    const height=d.height/d.length*L;
    const s=Math.min(1000/(L+12+0.5),350/height);
    const dx=90,hx=dx+L*s+50,bx=hx+0.5*s+50;
    return {length:L,s,dx,hx,bx,ground:560,height};
  }
  function draw(ctx,V,o={}){
    const id=o.species||'brachiosaurus',d=E.dinosaur.library[id],a=layout(id,o.length);
    if(!a||!H.begin(ctx,V,o))return;
    const p=H.progress(o),t=H.time(o),small=a.length<4;
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'One scale · dinosaur, human, bus','Chosen adult estimate; sizes varied between individuals.',o)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[65,560],[1215,560]],F.rgba(C.blueLt,0.5),2)));
    window.EXPLAIN.parts.part(ctx, "dinosaur", 'group', () => (E.dinosaur.draw(ctx,{ox:a.dx,oy:a.ground,s:a.length*a.s/1000},{species:id,p,t,labels:false,scaleBuild:false,highlight:H.hi(o,'dinosaur')?id:null})));
    window.EXPLAIN.parts.part(ctx, "human", 'group', () => (H.pop(ctx,a.hx,a.ground,window.EXPLAIN.parts.progress(F.stagger(p,1,3)),()=>human(ctx,0,0,a.s),false)));
    window.EXPLAIN.parts.part(ctx, "bus", 'group', () => (H.pop(ctx,a.bx,a.ground,window.EXPLAIN.parts.progress(F.stagger(p,2,3)),()=>bus(ctx,0,0,a.s),false)));
    window.EXPLAIN.parts.link(ctx, "emphasis", 'mark', "bus", () => (H.emphasis(ctx,a.bx-6,560-3.2*a.s-6,12*a.s+12,3.2*a.s+12,H.hi(o,'bus'),t)));
    window.EXPLAIN.parts.link(ctx, "emphasis", 'mark', "human", () => (H.emphasis(ctx,a.hx-6,560-1.75*a.s-6,0.5*a.s+12,1.75*a.s+12,H.hi(o,'human'),t)));
    {
      if (o.labels!==false) window.EXPLAIN.parts.link(ctx, "label", 'label', "dinosaur", () => (H.label(ctx,d.name,70,small?435:170,p)));
      if (o.labels!==false) window.EXPLAIN.parts.link(ctx, "label", 'label', "dinosaur", () => (H.label(ctx,'≈ '+a.length+' m long',70,small?479:214,p,{color:C.textDim})));
      const hx=a.hx+0.25*a.s;
      if (o.labels!==false) window.EXPLAIN.parts.link(ctx, "label", 'label', "human", () => (H.label(ctx,'Adult human',small?hx:800,small?270:380,p,{align:small?'center':'left'})));
      if (o.labels!==false) window.EXPLAIN.parts.link(ctx, "label", 'label', "human", () => (H.label(ctx,'1.75 m tall',small?hx:800,small?314:424,p,{align:small?'center':'left',color:C.textDim})));
      if (o.labels!==false) window.EXPLAIN.parts.link(ctx, "leader", 'label', "human", () => (H.leader(ctx,[[hx,560-1.75*a.s-7],[hx,small?333:442]],p,C.coral)));
      if (o.labels!==false) window.EXPLAIN.parts.link(ctx, "label", 'label', "bus", () => (H.label(ctx,'City bus',1200,small?250:370,p,{align:'right'})));
      if (o.labels!==false) window.EXPLAIN.parts.link(ctx, "label", 'label', "bus", () => (H.label(ctx,'12 m long',1200,small?294:414,p,{align:'right',color:C.textDim})));
      const tick= a.s<40?5:2, max=Math.floor(1100/a.s/tick)*tick;
      for(let m=0;m<=max;m+=tick){const _scopeA3601 = window.EXPLAIN.parts.begin(ctx, 'metres-' + m, 'axis', undefined); try {
const x=90+m*a.s;window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x,604],[x,617]],C.blueLt,2)));window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,String(m),x,653,p,{align:'center'})));
} finally { window.EXPLAIN.parts.end(_scopeA3601); }
}
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[90,610],[90+max*a.s,610]],C.blueLt,2)));
      window.EXPLAIN.parts.leaf(ctx, "label-metres-silhouettes-simplified-no-perspective", 'label', () => (H.label(ctx,o.labels===false ? 'Metres' : 'Metres · silhouettes simplified; no perspective',60,692,p,{color:C.textDim})));
    }
    ctx.restore();
  }
  K.register('sizeComparison',{draw,layout,human,bus});
})();
