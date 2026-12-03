/* EXPLAIN.moonPhases.draw(ctx,V,{p=1,t=0,labels=true,highlight,phase,period=12}).
   phase: normalized lunation, 0=new, .25=first quarter, .5=full, .75=last.
   Omit phase to animate with t/period. highlight: a phase name or 'Moon'.
   Top view is from north of the orbital plane, sunlight from the right.
   Earth-view disk is north-up (waxing right); sizes/orbit/speed not to scale. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.astro, C = F.C;
  const names = ['New Moon','Waxing crescent','First quarter','Waxing gibbous','Full Moon','Waning gibbous','Last quarter','Waning crescent'];
  const words = names.map(n => n.split(' '));
  const phaseAt = (o = {}) => F.mod(H.num(o.phase, H.num(o.t,0) / Math.max(.1,H.num(o.period,12))),1);
  const illuminated = u => (1 - Math.cos(u * F.TAU)) / 2;
  function draw(ctx,V,o = {}) {
    const s=H.begin(ctx,V,o); if(!s)return;
    const u=phaseAt(o), a=u*F.TAU, idx=Math.floor(F.mod(u+.0625,1)*8);
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Moon phases: one light source, two views','Sunlight illuminates half the Moon; our viewing angle changes.')));
    H.reference(ctx, "above-view-title", 'label', () => (H.text(ctx,s,'From above',56,178))); H.reference(ctx, "Earth-view-title", 'label', () => (H.text(ctx,s,'From Earth',990,178,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{align:'center'})));
    for(let j=0;j<3;j++) H.scope(ctx, "ray-" + j, 'region', () => (F.arrow(ctx,[[575,275+j*60],[490,275+j*60]],F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))),{color:C.amber,width:2,alpha:.3})));
    H.reference(ctx, "Sun", 'region', () => (H.sun(ctx,625,335,34,window.EXPLAIN.parts.progress(H.part(s,0,3)),s.t)));
    H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[625,377],[625,402]],lx:625,ly:454,text:'Sun',color:C.amber,side:'left'})));
    H.reference(ctx, "orbit", 'region', () => (H.ellipse(ctx,315,335,125,125,C.blueLt,2,.55*F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    H.reference(ctx, "Earth", 'region', () => (H.planet(ctx,315,335,31,C.blue,window.EXPLAIN.parts.progress(H.part(s,1,3)),'earth',[1,0])));
    H.reference(ctx, "Earth", 'label', () => (H.text(ctx,s,'Earth',315,414,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{align:'center'})));
    for(let i=0;i<8;i++) { H.scope(ctx, "detail-" + i, 'region', () => {
      const angle=i*F.TAU/8, x=315+125*Math.cos(angle),y=335-125*Math.sin(angle),p=window.EXPLAIN.parts.progress(H.part(s,i,8));
      // Every Moon in the overhead view has its RIGHT half illuminated.
      H.reference(ctx, "orbit-Moon", 'region', () => (H.phase(ctx,x,y,14,.25,p)));
    }); }
    const mx=315+125*Math.cos(a),my=335-125*Math.sin(a);
    H.reference(ctx, "Moon", 'region', () => (H.phase(ctx,mx,my,22,.25,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))); H.reference(ctx, 'Moon', 'region', () => (H.highlight(ctx,mx,my,H.active(s,'Moon')?29:22,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t)));
    H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,[[486,292],[472,258],[447,224]],F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))),{color:C.tealLt,width:3})));
    H.reference(ctx, "Earth-view", 'region', () => (H.phase(ctx,990,310,90,u,window.EXPLAIN.parts.progress(H.part(s,2,3)))));
    H.reference(ctx, "Earth-view", 'label', () => (H.text(ctx,s,names[idx],990,448,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{align:'center',color:C.tealLt})));
    H.reference(ctx, "Earth-view", 'label', () => (H.content(ctx,s,Math.round(illuminated(u)*100)+'% of disk lit',990,501,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{align:'center'})));
    words.forEach((w,i)=> { return H.scope(ctx, names[i], 'region', () => {
      const x=115+i*150,p=window.EXPLAIN.parts.progress(H.part(s,i,8)); H.reference(ctx, "phase-swatch", 'region', () => (H.phase(ctx,x,546,21,i/8,p)));
      if(i===idx || H.active(s,names[i])) H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,x,546,21,p,s.t)));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,w[0],x,603,p,{size:36,align:'center'}))); H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,w[1],x,644,p,{size:36,align:'center'})));
    }); });
    H.leaf(ctx, "Not to scale. North up. Phases are not eclipses.", 'label', () => (H.text(ctx,s,'Not to scale. North up. Phases are not eclipses.',56,696,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.textDim})));
    H.end(ctx);
  }
  EX.moonPhases={draw,names,phaseAt,illuminated}; EX.parts.attach(EX.moonPhases, "moonPhases"); EX.pieces.moonPhases = EX.moonPhases;
})();
