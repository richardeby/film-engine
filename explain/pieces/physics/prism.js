/* EXPLAIN.prism.draw(ctx,V,o): three wavelengths traced through a 40-degree prism.
   library:[{nm:450,n:1.54},{nm:550,n:1.52},{nm:650,n:1.51}] is illustrative
   normal dispersion, not a measured glass. trace(n) applies Snell at BOTH faces.
   p,t,labels,highlight:'450'|'550'|'650',alpha. Horizontal incident white ray.
   Kit colours are symbolic; the separate wavelength key is not to scale.
   Only the built-in fixed geometry is supported (no arbitrary prism shape). */
(function(){
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const library=[{nm:450,n:1.54,color:C.blueLt},{nm:550,n:1.52,color:C.tealLt},{nm:650,n:1.51,color:C.coral}];
  const wedge=Math.PI/9,apex=[520,185],baseY=535,half=(baseY-apex[1])*Math.tan(wedge),entryY=370;
  const entry=[apex[0]-(entryY-apex[1])*Math.tan(wedge),entryY];
  function trace(index=1.52){
    const n=K.number(index,O.n29),normalIn=wedge,inside=normalIn-Math.asin(Math.sin(normalIn)/n);
    // Right face x = apex.x + (y-apex.y)*tan(wedge).
    const length=(apex[0]+(entry[1]-apex[1])*Math.tan(wedge)-entry[0])/(Math.cos(inside)-Math.sin(inside)*Math.tan(wedge));
    const exit=[entry[0]+length*Math.cos(inside),entry[1]+length*Math.sin(inside)];
    const incidence=inside+wedge,ratio=n*Math.sin(incidence),tir=ratio>1;
    const angle=tir?null:-wedge+Math.asin(ratio);
    const end=tir?exit:[1120,exit[1]+(1120-exit[0])*Math.tan(angle)];
    return {n,entry:entry.slice(),exit,end,inside,incidence,angle,tir};
  }
  function draw(ctx,V,o={}){o=K.state(o);K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    K.scope(ctx,O.heading,() => (H.title(ctx,'A prism separates wavelengths','Normal dispersion: shorter wavelengths bend more.',o)));
    K.scope(ctx,{...O.region,id:"prism"},() => (H.part(ctx,o,0,4,520,390,()=>{
      ctx.beginPath();F.line(ctx,[apex,[apex[0]+half,baseY],[apex[0]-half,baseY]]);ctx.closePath();ctx.fillStyle=F.rgba(C.blue,0.32);ctx.fill();ctx.strokeStyle=C.blueLt;ctx.lineWidth=3;ctx.stroke();
      H.arrow(ctx,[100,entryY],entry,C.text,K.progress(pr(o.p || bd(o.p)),{spread:.45}));
      library.forEach((a,i)=>{ return K.scope(ctx,{id:"item-" + i,kind:'row',naming:'legacy'},() => {const q=trace(a.n);H.path(ctx,[q.entry,q.exit,q.end],H.color(o,String(a.nm),a.color),K.progress(pr(o.p || bd(o.p)),{i:i+1,n:4,spread:.45}),3);}); });
    })));
    K.scope(ctx,{...O.ref,id:'white light'},() => (H.call(ctx,o,'white light',190,entryY,70,245,{color:C.text})));
    // A labelled fan inset avoids pretending the real angular separation is large.
    K.scope(ctx,{...O.label,id:"Separated wavelengths"},() => (H.text(ctx,'Separated wavelengths',815,190,o)));
    library.forEach((a,i)=>{ return K.scope(ctx,{id:"item-" + i,kind:'row',naming:'legacy'},() => {
      H.line(ctx,[[850,230+i*70],[925,230+i*70]],a.color,5);
      K.scope(ctx,O.text,() => (H.content(ctx,`${a.nm} nm`,950,242+i*70,o,{color:a.color})));
    }); });
    K.scope(ctx,{...O.label,id:"Key (not to scale)"},() => (H.text(ctx,'Key (not to scale)',815,460,o,{color:C.textDim})));
    K.scope(ctx,{...O.label,id:"Illustrative glass indices • three sample rays • symbolic colours."},() => (H.note(ctx,'Illustrative glass indices • three sample rays • symbolic colours.',o)));
  });}
  K.register('prism',{draw,trace,library});
})();
