/* EXPLAIN.muscle.draw(ctx,V,{p=1,t=0,alpha=1,labels=true,highlight,
   contraction:0..1,cycle:0..1}). contraction sets sarcomere length; if omitted
   it rises once over t=0..6 s. cycle controls an illustrative cross-bridge
   cycle (default mod(t*0.7,1)), not force or energy stoichiometry.
   model(o): Z-disc positions, constant actin/myosin lengths and overlap.
   Highlights: actin,myosin,heads,zDiscs,overlap. Skeletal-muscle schematic:
   one sarcomere, two thin filaments and two rows of unsynchronised heads. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, B=EX.bio, C=F.C,K=EX.kit;
  function model(o={}) {
    const contraction=K.unit(o.contraction,F.clamp(B.number(o.t,0)/6));
    const half=F.lerp(380,285,contraction), actinLength=235, myosinLength=390;
    return {contraction,half,actinLength,myosinLength,overlap:myosinLength/2-(half-actinLength),
      cycle:K.unit(o.cycle,F.mod(B.number(o.t,0)*0.7,1))};
  }
  function draw(ctx,V,o) {
    o=B.state(o); if (!window.EXPLAIN.parts.build(o.p) ||!o.alpha) return; const m=model(o);
    B.begin(ctx,V,o);
    window.EXPLAIN.parts.items(ctx, String('zDiscs'), 'region', 0, () => (B.part(ctx,o,0,5,0,0,()=>{
      EX.parts.semantic(ctx,"zDiscs",()=>(window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,-m.half-15,-155,30,310,B.color(o,'zDiscs',C.blue),C.blueLt,10)))));
      EX.parts.semantic(ctx,"zDiscs",()=>(window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,m.half-15,-155,30,310,B.color(o,'zDiscs',C.blue),C.blueLt,10)))));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[0,-135],[0,135]],F.rgba(C.blueLt,0.4),2)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-m.half,-191],[-m.half,-212],[m.half,-212],[m.half,-191]],C.textDim,3)));
      if(o.labels!==false) window.EXPLAIN.parts.leaf(ctx, "label-one-sarcomere-z-disc-to-z-disc", 'label', () => (B.text(ctx,'One sarcomere: Z disc to Z disc',0,-237,C.text,36)));
    })));
    window.EXPLAIN.parts.items(ctx, String('myosin'), 'region', 1, () => (B.part(ctx,o,1,5,0,0,()=>{
      EX.parts.semantic(ctx,"myosin",()=>(window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,-195,-24,390,48,B.color(o,'myosin',C.blue),C.blueLt,22)))));
      for(const side of [-1,1]) for(const y of [-95,95]) { const _partToken9 = window.EXPLAIN.parts.begin(ctx, String('actin'), 'group'); try {
        const start=side*m.half, end=side*(m.half-m.actinLength);
        EX.parts.semantic(ctx,"actin",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[start,y],[end,y]],B.color(o,'actin',C.teal),10)))));
        for(let i=0;i<=23;i++) { const _partToken12 = window.EXPLAIN.parts.begin(ctx, String('actin'), 'group'); try {
          const x=F.lerp(start,end,i/23);
          EX.parts.semantic(ctx,"actin",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,y+Math.sin(i*Math.PI*0.75)*4,6,6,B.color(o,'actin',C.tealLt))))));
        } finally { window.EXPLAIN.parts.end(_partToken12); } }
      } finally { window.EXPLAIN.parts.end(_partToken9); } }
    })));
    window.EXPLAIN.parts.items(ctx, String('heads'), 'region', 2, () => (B.part(ctx,o,2,5,0,0,()=>{
      for(const side of [-1,1]) for(const row of [-1,1]) for(let j=0;j<7;j++) { const _partToken16 = window.EXPLAIN.parts.begin(ctx, String('heads'), 'group'); try {
        const x=side*(48+j*22), cycle=F.mod(m.cycle+j*0.13+(row+1)*0.11,1);
        const overlaps=Math.abs(x)>=m.half-m.actinLength+15;
        const attached=overlaps && cycle<0.55;
        const stroke=F.smooth(F.seg(cycle,0.08,0.5));
        // A power stroke moves an attached tip toward the M line on BOTH sides.
        const tipX=x+side*F.lerp(15,-15,stroke), tipY=row*(attached?89:62);
        EX.parts.semantic(ctx,"heads",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x,row*22],[x+side*6,row*44],[tipX,tipY]],B.color(o,'heads',attached?C.amber:C.blueLt),5)))));
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,tipX,tipY,8,5,attached?C.amber:C.blueLt,null,3,-side*row*0.4)));
        if(attached) window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (F.glow(ctx,tipX,tipY,15,C.amber,0.08)));
      } finally { window.EXPLAIN.parts.end(_partToken16); } }
    })));
    window.EXPLAIN.parts.items(ctx, String('overlap'), 'region', 3, () => (B.part(ctx,o,3,5,0,150,()=>{
      for(const side of [-1,1]) { const _partToken22 = window.EXPLAIN.parts.begin(ctx, String('overlap'), 'group'); try {
        const x=side*(m.half-m.actinLength);
        EX.parts.semantic(ctx,"overlap",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x,149],[side*195,149]],B.color(o,'overlap',C.coral),6)))));
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,[[side*(m.half-40),-140],[side*(m.half-120),-140]],1,{color:C.amber,width:4})));
      } finally { window.EXPLAIN.parts.end(_partToken22); } }
      if(o.labels!==false) window.EXPLAIN.parts.leaf(ctx, "label-filaments-keep-their-length-overlap-increases", 'label', () => (B.text(ctx,'Filaments keep their length; overlap increases',0,271,C.text,36)));
    })));
    ctx.restore();
    const headX=48+F.lerp(15,-15,F.smooth(F.seg(F.mod(m.cycle+0.22,1),0.08,0.5)));
    B.labels(ctx,V,o,[['zDiscs','Z discs',-m.half-15,0,-590,-20],
      ['actin','Actin (thin)',-m.half+210,-101,-590,-177,'right',null,[[-m.half+210,-166]]],
      ['myosin','Myosin',10,-24,590,-177,'left','(thick)',[[10,-166]]],
      ['heads','Myosin heads',headX-8,62,590,190,'left',null,[[20,62],[20,204]]],
      ['overlap','Overlap',-195,149,-590,181,'right',null,[[-m.half-25,180]]]]);
  }
  K.register('muscle',{draw,model});
})();
