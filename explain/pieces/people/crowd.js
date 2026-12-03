/* EXPLAIN.peopleCrowd.draw(ctx,x,y,o) -> {count,selected,total,selectedTotal}.
   x,y = upper left of grid. o: {count:0..200,columns:1..20,highlight:count
   OR array of zero-based indices,unit:integer 1..1e12,unitLabel:'people',
   cellW:>=20,cellH:>=35,p:build,t,alpha,labels:true|false,labelX,labelY,
   selectedLabelY,legendY}. Each complete figure represents exactly unit.
   Counts are integers: omitted/nonfinite counts default to 40; clamped 0..200.
   Highlights are discrete whole figures; no partially filled person implies
   fractional data. Palette and silhouettes carry no demographic information.
   .summary(o) uses the same normalization as the drawing. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.peopleHelpers,C=F.C;
  function summary(o={}) {
    const count=Math.floor(F.clamp(H.num(o.count,40),0,200)),unit=Math.floor(F.clamp(H.num(o.unit,1),1,1e12));
    const indices=Array.isArray(o.highlight)?[...new Set(o.highlight.filter(v=>Number.isInteger(v)&&v>=0&&v<count))]:Array.from({length:Math.floor(F.clamp(H.num(o.highlight),0,count))},(_,i)=>i);
    return {count,selected:indices.length,total:count*unit,selectedTotal:indices.length*unit,indices,unit};
  }
  function icon(ctx,x,y,s,color,p) {p=window.EXPLAIN.parts.progress(p);
    if(p<=0) return;
    ctx.save(); ctx.globalAlpha*=F.ease.out(p); ctx.translate(x,y); const e=F.ease.back(p,1.15); ctx.scale(s*(0.85+0.15*e),s*(0.85+0.15*e));
    window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,0,-30,5.5,5.5,color))); window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,-7,-23,14,18,5,color)));
    window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[-4,-7],[-4,4]],color,4.5))); window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[4,-7],[4,4]],color,4.5)));
    window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[-7,-19],[-10,-7]],color,3.5))); window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[7,-19],[10,-7]],color,3.5))); ctx.restore();
  }
  function draw(ctx,x,y,o={}) {
    const data=summary(o),p=window.EXPLAIN.parts.build(H.unit(o.p)),alpha=H.unit(o.alpha),cols=Math.floor(F.clamp(H.num(o.columns,10),1,20));
    const cw=F.clamp(H.num(o.cellW,68),20,300),ch=F.clamp(H.num(o.cellH,92),35,400),scale=Math.min(cw/30,ch/48);
    x=H.num(x); y=H.num(y);
    if(p<=0||alpha<=0) return data;
    ctx.save(); ctx.globalAlpha*=alpha;
    for(let i=0;i<data.count;i++) window.EXPLAIN.parts.part(ctx, 'figure-' + (i + 1), 'group', () => (icon(ctx,x+(i%cols+0.5)*cw,y+(Math.floor(i/cols)+0.79)*ch,scale,data.indices.includes(i)?C.coral:C.teal,window.EXPLAIN.parts.progress(F.stagger(p,i,data.count,0.55)))));
    if(o.labels!==false) {
      const lx=H.num(o.labelX,x),ly=H.num(o.labelY,y+Math.ceil(data.count/cols)*ch+55),lp=F.seg(p,0.45,1);
      const n=v=>v.toLocaleString('en-US',{maximumFractionDigits:6}), noun=typeof o.unitLabel==='string'?o.unitLabel:'people';
      const a=data.count?[x+cw/2,y+ch*0.38]:[x,y];
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,`1 figure = ${n(data.unit)} ${noun}`,a,{p:lp,t:o.t,lx,ly,side:'right',labelSize:36})));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (F.label(ctx,`${data.selected} of ${data.count} figures highlighted`,lx,H.num(o.selectedLabelY,ly+76),lp,{size:36,color:C.text})));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (F.label(ctx,`${n(data.selectedTotal)} of ${n(data.total)} ${noun}`,lx,H.num(o.legendY,ly+126),lp,{size:36,color:C.textDim})));
    }
    ctx.restore(); return data;
  }
  H.register('peopleCrowd',{draw,summary});
})();
