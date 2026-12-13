/* EXPLAIN.earthLayers.draw(ctx,V,{p,t,labels,highlight,alpha,mode:'structure'|'temperature'})
   V maps 1280x720 design pixels; omit V for identity. Common states: _helpers.js.
   Highlights: crust, mantle, outerCore, innerCore. anchor(name,V) for leaders.
   Radial section: core radii proportional; crust exaggerated to 12 px.
   Depths are from surface; temperature ranges are approximate, not a geotherm. */
(function () {
  'use strict';
  
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit,Q=EX.parts, H=EX.earthKit, C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const A={crust:[220,200],mantle:[535,250],outerCore:[468,380],innerCore:[365,400]};
  const rows=[
    ['crust','Crust','~5–70 km thick','Base: ~200–1,000 °C',C.tealLt],
    ['mantle','Mantle · mostly solid','Base at ~2,900 km','~500–4,000 °C',C.teal],
    ['outerCore','Outer core · liquid','Base at ~5,150 km','~4,000–6,000 °C',C.blue],
    ['innerCore','Inner core · solid','Centre at ~6,371 km','~5,000–6,000 °C',C.amber]
  ];
  function draw(ctx,V,o={}) {
    o=K.state({...o,p:pr(o.p || bd(o.p))}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    const thermal=o.mode==='temperature', x=365,y=375,r=235;
    K.scope(ctx,O.heading,() => (H.title(ctx,o,thermal?'Earth’s interior · approximate temperatures':'Earth’s layers · radial cutaway')));
    const radii=[r,r-12,r*(6371-2900)/6371,r*(6371-5150)/6371];
    rows.forEach((row,i)=>K.scope(ctx,{id:row[0],kind:'row',naming:'legacy'},() => (H.part(ctx,o,i,4,x,y,()=>{
      Q.enabled(ctx)&&i<radii.length-1 ? (()=>{
        ctx.beginPath();ctx.arc(x,y,radii[i],0,F.TAU);ctx.moveTo(x+radii[i+1],y);ctx.arc(x,y,radii[i+1],0,F.TAU);
        ctx.fillStyle=H.color(o,row[0],row[4]);ctx.fill('evenodd');
      })() : H.disk(ctx,x,y,radii[i],H.color(o,row[0],row[4]));
      if(i===3) F.glow(ctx,x,y,76,C.amber,0.2+0.03*Math.sin(o.t*1.5));
    }))));
    K.scope(ctx,{...O.region,id:"mantle"},() => (H.part(ctx,o,2,3,x,y,()=>{
      // Short ticks on the cut surface; no fictitious flowing liquid mantle.
      for(let i=0;i<18;i++) { K.scope(ctx,{...O.region,id:"detail-" + i},() => {
        const a=i*F.TAU/18,rr=176;
        H.line(ctx,[[x+Math.cos(a)*rr,y+Math.sin(a)*rr],
          [x+Math.cos(a)*(rr+13),y+Math.sin(a)*(rr+13)]],F.rgba(C.tealDk,0.55),3);
      }); }
    })));
    rows.forEach((row,i)=>K.scope(ctx,{id:row[0],kind:'row',naming:'legacy'},() => (H.call(ctx,o,row[0],row[1],A[row[0]][0],A[row[0]][1],720,160+i*132,
      {sub:row[thermal?3:2],color:K.hot(o.highlight,{id:row[0],arrays:'map'})?C.coral:row[4]}))));
    K.scope(ctx,O.note,() => (H.note(ctx,o,thermal?'Estimates vary with depth and location; colours are symbolic.':'Depths from surface; crust enlarged for visibility.')));
    });
  }
  K.register('earthLayers',{draw:draw,anchor:(name,V)=>F.pt(A[name]||[365,375],H.view(V)),
    depthsKm:{mantleBase:2900,outerCoreBase:5150,centre:6371}});
})();
