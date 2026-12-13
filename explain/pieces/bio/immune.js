/* EXPLAIN.immune.draw(ctx,V,{p=1,t=0,alpha=1,labels=true,highlight,
   bind:0..1,engulf:0..1}). Defaults: bind=clamp(t/3), engulf=clamp((t-3)/5).
   One generic enveloped virus, antibodies attaching by arm tips, then a
   phagocyte surrounds the coated particle and seals a phagosome. engulf>0
   implies fully bound antibodies. No claim that all viruses have this shape.
   Highlights: virus,proteins,antibodies,phagocyte,phagosome.
   model(o), virus(ctx,x,y,r,o), antibody(ctx,x,y,angle,scale,o) are reusable. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, B=EX.bio, C=F.C,K=EX.kit;
  function model(o={}) {
    const t=B.number(o.t,0), engulf=K.unit(o.engulf,F.clamp((t-3)/5));
    return {engulf,bind:engulf>0?1:K.unit(o.bind,F.clamp(t/3)),
      vx:F.lerp(205,15,F.smooth(F.seg(engulf,0.2,0.85))),closed:engulf>=0.88};
  }
  function virus(ctx,x,y,r,o={}) {
    EX.parts.semantic(ctx,"virus",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,y,r,r,B.color(o,'virus',C.blue),C.blueLt,3)))));
    window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,y,r*0.77,r*0.77,null,F.rgba(C.blueLt,0.45),2)));
    const genome=[];
    for(let i=0;i<17;i++) genome.push([x-r*0.5+i*r/16,y+Math.sin(i*1.7)*r*0.34]);
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,genome,C.tealLt,3,true)));
    for(let i=0;i<10;i++) { const _partToken4 = window.EXPLAIN.parts.begin(ctx, String('proteins'), 'group'); try {
      const a=i/10*F.TAU;
      EX.parts.semantic(ctx,"proteins",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x+Math.cos(a)*r,y+Math.sin(a)*r],[x+Math.cos(a)*(r+15),y+Math.sin(a)*(r+15)]],B.color(o,'proteins',C.tealLt),5)))));
      EX.parts.semantic(ctx,"proteins",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x+Math.cos(a)*(r+17),y+Math.sin(a)*(r+17),7,7,B.color(o,'proteins',C.tealLt))))));
    } finally { window.EXPLAIN.parts.end(_partToken4); } }
  }
  // Local antibody: stem points down; the two antigen-binding arm tips point up.
  function antibody(ctx,x,y,angle,scale=1,o={}) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(angle); ctx.scale(scale,scale);
    const color=B.color(o,'antibodies',C.amber);
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[0,29],[0,0],[-18,-25]],color,7)));
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[0,0],[18,-25]],color,7)));
    window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,-18,-25,4,4,C.amberCore))); window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,18,-25,4,4,C.amberCore)));
    ctx.restore();
  }
  function draw(ctx,V,o) {
    o=B.state(o); if (!window.EXPLAIN.parts.build(o.p) ||!o.alpha) return; const m=model(o);
    const e=m.engulf, vx=m.vx;
    B.begin(ctx,V,o);
    window.EXPLAIN.parts.items(ctx, String('phagocyte'), 'region', 0, () => (B.part(ctx,o,0,5,-175,0,()=>{
      // One continuous boundary grows two pseudopods; closure leaves a vesicle.
      if(m.closed) EX.parts.semantic(ctx,"phagocyte",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,-110,0,302,205,C.tealDk,B.color(o,'phagocyte',C.tealLt),5)))));
      else {
        const reach=F.lerp(10,vx+112,F.smooth(F.seg(e,0,0.8)));
        const gap=F.lerp(145,12,F.smooth(F.seg(e,0.25,0.88)));
        EX.parts.semantic(ctx,"phagocyte",()=>(window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (B.shape(ctx,[[-410,0],[-360,-155],[-185,-205],[-20,-168],[reach,-gap],
          [reach-20,-gap-28],[-40,-101],[-3,0],[-40,101],[reach-20,gap+28],
          [reach,gap],[-20,168],[-185,205],[-360,155]],C.tealDk,B.color(o,'phagocyte',C.tealLt),5)))));
      }
      window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (B.shape(ctx,[[-285,-58],[-205,-85],[-145,-32],[-174,21],[-249,57],[-305,22]],C.blue,C.blueLt,3)));
      for(let i=0;i<9;i++) window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,-340+(i%3)*55,70+Math.floor(i/3)*25,5,5,C.teal)));
    })));
    window.EXPLAIN.parts.items(ctx, "virus", 'region', 1, () => (B.part(ctx,o,1,5,vx,0,()=>virus(ctx,vx,0,54,o))));
    for(let i=0;i<5;i++) window.EXPLAIN.parts.items(ctx, "antibodies", 'region', i, () => (B.part(ctx,o,i,5,vx,0,()=>{
      const a=(i*2)/10*F.TAU, radius=F.lerp(185,71,F.ease.inOut(m.bind));
      // A single Fab tip, not the Fc stem, is exactly on its spike when bound.
      const tipX=vx+Math.cos(a)*radius, tipY=Math.sin(a)*radius;
      const rotation=a-Math.PI/2, cs=Math.cos(rotation), sn=Math.sin(rotation);
      const cx=tipX-(-18*cs+25*sn), cy=tipY-(-18*sn-25*cs);
      antibody(ctx,cx,cy,rotation,1,o);
    })));
    if(m.closed) window.EXPLAIN.parts.items(ctx, String('phagosome'), 'region', 4, () => (B.part(ctx,o,4,5,vx,0,()=>EX.parts.semantic(ctx,"phagosome",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,vx,0,138,138,null,B.color(o,'phagosome',C.blueLt),4))))))));
    if(o.labels!==false) window.EXPLAIN.parts.leaf(ctx, "label-c-text", 'label', () => (B.text(ctx,m.closed?'Particle enclosed in a phagosome':e>0?'Pseudopods surround the particle':'Antibodies bind surface antigens',0,269,C.text,36)));
    ctx.restore();
    const ar=F.lerp(185,71,F.ease.inOut(m.bind));
    const ax=vx+Math.cos(Math.PI*0.4)*ar+33.806,ay=Math.sin(Math.PI*0.4)*ar+45.795;
    B.labels(ctx,V,o,[['phagocyte','Phagocyte',m.closed?-185:-185,m.closed?-199:-205,-590,-245,'right','white blood cell'],
      ['virus','Virus',vx+51.4,16.7,590,35],
      ['antibodies','Antibodies',ax,ay,590,173,'left',null,[[ax+20,ay+45]]],
      ...(m.closed?[['phagosome','Phagosome',vx-97.6,97.6,-590,173,'right',null,[[-160,145],[-350,160]]]]:
        [['proteins','Surface proteins',vx+57.4,-41.7,590,-205,'left',null,[[vx+110,-110],[vx+110,-180]]]])]);
  }
  K.register('immune',{draw,model,virus,antibody});
})();
