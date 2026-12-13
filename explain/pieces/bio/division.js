/* EXPLAIN.division.draw(ctx,V,{p=1,t=0,alpha=1,labels=true,highlight,
   progress:0..1,stage:'prophase'|'metaphase'|'anaphase'|'telophase'|'cytokinesis',
   stageProgress:0..1}). Explicit stage overrides progress, which overrides t/12.
   Animal-cell mitosis, 4 illustrative chromosomes (not the human count).
   model(o) returns chromosome counts and positions. DNA replication has already
   occurred. Late prophase includes the separate prometaphase transition.
   Highlights: chromosomes,spindle,nucleus,membrane. All five stages available. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, B=EX.bio, C=F.C,K=EX.kit;
  const stages=['prophase','metaphase','anaphase','telophase','cytokinesis'];
  const edges=[0,0.22,0.4,0.65,0.82,1];
  function model(o={}) {
    const si=stages.indexOf(o.stage);
    const q=si>=0?F.lerp(edges[si],edges[si+1],K.unit(o.stageProgress,0.5)):
      K.unit(o.progress,F.clamp(B.number(o.t,0)/12));
    let index=si>=0?si:edges.slice(1).findIndex(e=>q<e); if(index<0) index=4;
    const align=F.smooth(F.seg(q,0.08,0.22)), split=F.smooth(F.seg(q,0.4,0.65));
    const start=[[-80,-85],[70,-60],[-60,65],[80,85]];
    const chromosomes=start.map((xy,i)=>({x:F.lerp(xy[0],0,align),y:F.lerp(xy[1],-114+i*76,align),
      left:-155*split,right:155*split,length:i%2?25:34}));
    return {q,stage:stages[index],split,chromosomes,furrow:F.smooth(F.seg(q,0.82,1)),
      envelope:1-F.seg(q,0.03,0.16),daughterEnvelope:F.seg(q,0.66,0.8),
      spindle:F.seg(q,0.07,0.19)*(1-F.seg(q,0.66,0.8)),
      chromosomeCount:split>0?8:4,chromatids:8,perDaughter:q>=0.65?4:null};
  }
  function draw(ctx,V,o) {
    o=B.state(o); if (!window.EXPLAIN.parts.build(o.p) ||!o.alpha) return; const m=model(o);
    B.begin(ctx,V,o);
    window.EXPLAIN.parts.items(ctx, String('membrane'), 'region', 0, () => (B.part(ctx,o,0,5,0,0,()=>{
      if(m.furrow>=0.99) {
        for(const x of [-155,155]) EX.parts.semantic(ctx,"membrane",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,0,142,201,C.navy,B.color(o,'membrane',C.tealLt),5)))));
      } else {
        const neck=198*(1-m.furrow)+8*m.furrow;
        EX.parts.semantic(ctx,"membrane",()=>(window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (B.shape(ctx,[[-295,0],[-255,-140],[-150,-205],[0,-neck],[150,-205],[255,-140],
          [295,0],[255,140],[150,205],[0,neck],[-150,205],[-255,140]],C.navy,B.color(o,'membrane',C.tealLt),5)))));
      }
    })));
    window.EXPLAIN.parts.items(ctx, String('nucleus'), 'region', 1, () => (B.part(ctx,o,1,5,0,0,()=>{
      if(m.envelope>0) EX.parts.semantic(ctx,"nucleus",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,0,0,155,155,null,F.rgba(B.color(o,'nucleus',C.blueLt),m.envelope),4)))));
      for(const x of [-235,235]) { const _partToken6 = window.EXPLAIN.parts.begin(ctx, x<0?'left-pole':'right-pole', 'group'); try {
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,0,10,10,C.tealLt)));
        for(let j=0;j<9;j++) { const _partToken9 = window.EXPLAIN.parts.begin(ctx, 'spindle-fiber-' + j, 'group'); try {
          const a=j/9*F.TAU;
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x+Math.cos(a)*15,Math.sin(a)*15],[x+Math.cos(a)*27,Math.sin(a)*27]],F.rgba(C.tealLt,0.6),2)));
        } finally { window.EXPLAIN.parts.end(_partToken9); } }
      } finally { window.EXPLAIN.parts.end(_partToken6); } }
      if(m.spindle>0) for(const ch of m.chromosomes) for(const side of [-1,1]) { const _partToken12 = window.EXPLAIN.parts.begin(ctx, String('spindle'), 'group'); try {
        const xx=ch.x+side*(5+155*m.split);
        EX.parts.semantic(ctx,"spindle",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[side*235,0],[side*120,ch.y*0.65],[xx,ch.y]],F.rgba(B.color(o,'spindle',C.blueLt),m.spindle*0.72),2,true)))));
      } finally { window.EXPLAIN.parts.end(_partToken12); } }
    })));
    m.chromosomes.forEach((ch,i)=>window.EXPLAIN.parts.items(ctx, String('chromosomes'), 'region', i+1, () => (B.part(ctx,o,i+1,5,ch.x,ch.y,()=>{
      for(const side of [-1,1]) { const _partToken16 = window.EXPLAIN.parts.begin(ctx, String('chromosomes'), 'group'); try {
        const xx=ch.x+side*(4+155*m.split), len=ch.length*(1-0.35*m.daughterEnvelope);
        const col=B.color(o,'chromosomes',i%2?C.blueLt:C.tealLt);
        // Sister centromeres lead toward opposite poles; chromosome arms trail.
        const arm=-side*18;
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[xx+arm,ch.y-len],[xx,ch.y],[xx+arm,ch.y+len]],col,8,true)));
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,xx,ch.y,4.5,4.5,C.coral)));
      } finally { window.EXPLAIN.parts.end(_partToken16); } }
    }))));
    if(m.daughterEnvelope>0) window.EXPLAIN.parts.items(ctx, String('nucleus'), 'region', 4, () => (B.part(ctx,o,4,5,0,0,()=>{
      for(const x of [-155,155]) { const _partToken21 = window.EXPLAIN.parts.begin(ctx, String('nucleus'), 'group'); try {
        EX.parts.semantic(ctx,"nucleus",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,0,70,158,null,F.rgba(B.color(o,'nucleus',C.blueLt),m.daughterEnvelope),4)))));
        // Longer, thin wavy marks cue decondensation, without removing DNA.
        for(let i=0;i<4;i++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x-25,-112+i*74],[x+8,-122+i*74],[x+30,-104+i*74]],F.rgba(C.blueLt,0.5*m.daughterEnvelope),2,true)));
      } finally { window.EXPLAIN.parts.end(_partToken21); } }
    })));
    if(o.labels!==false) window.EXPLAIN.parts.leaf(ctx, "label-c-text", 'label', () => (B.text(ctx,m.stage[0].toUpperCase()+m.stage.slice(1),0,263,C.text,40)));
    ctx.restore();
    const cx=m.chromosomes[0].x+14-155*m.split,cy=m.chromosomes[0].y-m.chromosomes[0].length*(1-0.35*m.daughterEnvelope);
    const specs=[['chromosomes',m.split>0?'Daughter chromosomes':'Sister chromatids',cx,cy,-590,-185,'right',null,[[cx,-176]]],
      ['membrane',m.furrow>0?'Cleavage furrow':'Cell membrane',m.furrow>0?0:-295,m.furrow>0?-198*(1-m.furrow):0,-590,185]];
    if(m.spindle>0) specs.push(['spindle','Spindle fibres',150,-65,590,-185]);
    else specs.push(['nucleus',m.daughterEnvelope>0?'New nuclei':'Nuclear envelope',m.daughterEnvelope>0?220:150,0,590,-185]);
    B.labels(ctx,V,o,specs);
  }
  K.register('division',{draw,model,stages});
})();
