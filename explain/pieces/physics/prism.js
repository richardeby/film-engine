/* EXPLAIN.prism.draw(ctx,V,o): three wavelengths traced through a 40-degree prism.
   library:[{nm:450,n:1.54},{nm:550,n:1.52},{nm:650,n:1.51}] is illustrative
   normal dispersion, not a measured glass. trace(n) applies Snell at BOTH faces.
   p,t,labels,highlight:'450'|'550'|'650',alpha. Horizontal incident white ray.
   Kit colours are symbolic; the separate wavelength key is not to scale.
   Only the built-in fixed geometry is supported (no arbitrary prism shape). */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.physics,C=F.C;
  const library=[{nm:450,n:1.54,color:C.blueLt},{nm:550,n:1.52,color:C.tealLt},{nm:650,n:1.51,color:C.coral}];
  const wedge=Math.PI/9,apex=[520,185],baseY=535,half=(baseY-apex[1])*Math.tan(wedge),entryY=370;
  const entry=[apex[0]-(entryY-apex[1])*Math.tan(wedge),entryY];
  function trace(index=1.52){
    const n=H.range(index,1.52,1.01,1.7),normalIn=wedge,inside=normalIn-Math.asin(Math.sin(normalIn)/n);
    // Right face x = apex.x + (y-apex.y)*tan(wedge).
    const length=(apex[0]+(entry[1]-apex[1])*Math.tan(wedge)-entry[0])/(Math.cos(inside)-Math.sin(inside)*Math.tan(wedge));
    const exit=[entry[0]+length*Math.cos(inside),entry[1]+length*Math.sin(inside)];
    const incidence=inside+wedge,ratio=n*Math.sin(incidence),tir=ratio>1;
    const angle=tir?null:-wedge+Math.asin(ratio);
    const end=tir?exit:[1120,exit[1]+(1120-exit[0])*Math.tan(angle)];
    return {n,entry:entry.slice(),exit,end,inside,incidence,angle,tir};
  }
  function draw(ctx,V,o={}){H.stage(ctx,V,o,()=>{
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'A prism separates wavelengths','Normal dispersion: shorter wavelengths bend more.',o)));
    H.scope(ctx, "prism", 'region', () => (H.part(ctx,o,0,4,520,390,()=>{
      ctx.beginPath();F.line(ctx,[apex,[apex[0]+half,baseY],[apex[0]-half,baseY]]);ctx.closePath();ctx.fillStyle=F.rgba(C.blue,0.32);H.leaf(ctx, "surface", 'mark', () => (ctx.fill()));ctx.strokeStyle=C.blueLt;ctx.lineWidth=3;H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      H.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[100,entryY],entry,C.text,window.EXPLAIN.parts.progress(H.p(o)))));
      library.forEach((a,i)=>{ return H.scope(ctx, "item-" + i, 'row', () => {const q=trace(a.n);H.leaf(ctx, "path", 'edge', () => (H.path(ctx,[q.entry,q.exit,q.end],H.color(o,String(a.nm),a.color),window.EXPLAIN.parts.progress(H.p(o,i+1,4)),3)));}); });
    })));
    H.reference(ctx, 'white light', 'label', () => (H.call(ctx,o,'white light',190,entryY,70,245,{color:C.text})));
    // A labelled fan inset avoids pretending the real angular separation is large.
    H.leaf(ctx, "Separated wavelengths", 'label', () => (H.text(ctx,'Separated wavelengths',815,190,o)));
    library.forEach((a,i)=>{ return H.scope(ctx, "item-" + i, 'row', () => {
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[850,230+i*70],[925,230+i*70]],a.color,5)));
      H.leaf(ctx, "text", 'label', () => (H.content(ctx,`${a.nm} nm`,950,242+i*70,o,{color:a.color})));
    }); });
    H.leaf(ctx, "Key (not to scale)", 'label', () => (H.text(ctx,'Key (not to scale)',815,460,o,{color:C.textDim})));
    H.leaf(ctx, "Illustrative glass indices • three sample rays • symbolic colours.", 'label', () => (H.note(ctx,'Illustrative glass indices • three sample rays • symbolic colours.',o)));
  });}
  H.register('prism',{draw,trace,library});
})();
