/* EXPLAIN.moonPhases.draw(ctx,V,{p=1,t=0,labels=true,highlight,phase,period=12}).
   phase: normalized lunation, 0=new, .25=first quarter, .5=full, .75=last.
   Omit phase to animate with t/period. highlight: a phase name or 'Moon'.
   Top view is from north of the orbital plane, sunlight from the right.
   Earth-view disk is north-up (waxing right); sizes/orbit/speed not to scale. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, H = EX.astro, C = F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const names = ['New Moon','Waxing crescent','First quarter','Waxing gibbous','Full Moon','Waning gibbous','Last quarter','Waning crescent'];
  const words = names.map(n => n.split(' '));
  const phaseAt = (o = {}) => F.mod(K.number(o.phase,{fallback:K.number(o.t) / Math.max(.1,K.number(o.period,{fallback:12}))}),1);
  const illuminated = u => (1 - Math.cos(u * F.TAU)) / 2;
  function draw(ctx,V,o = {}) {
    const s=H.begin(ctx,V,{...o,p:1,t:16}); if(!s)return;
    const clock=K.number(o.t,{min:0,max:16});
    // not yet in EXPLAIN.motion: the lunar viewing-angle model is phaseAt.
    // Two lunations, with a calm lead-in and final hold at the old end pose.
    const phase = time => phaseAt({...o,t:16}) + 2*F.smooth(F.seg(time,1.2,14.5));
    const u=F.mod(phase(clock),1), a=u*F.TAU, idx=Math.floor(F.mod(u+.0625,1)*8);
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Moon phases: one light source, two views','Sunlight illuminates half the Moon; our viewing angle changes.')));
    H.reference(ctx, "above-view-title", 'label', () => (H.text(ctx,s,'From above',56,178))); H.reference(ctx, "Earth-view-title", 'label', () => (H.text(ctx,s,'From Earth',990,178,pr(s.p || bd(s.p)),{align:'center'})));
    for(let j=0;j<3;j++) H.scope(ctx, "ray-" + j, 'region', () => (F.arrow(ctx,[[575,275+j*60],[490,275+j*60]],F.ease.out(pr(s.p || bd(s.p))),{color:C.amber,width:2,alpha:.3})));
    H.reference(ctx, "Sun", 'region', () => (H.sun(ctx,625,335,34,K.progress(s.p || bd(s.p),{...O.progress,n:3}),s.t)));
    H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[625,377],[625,402]],lx:625,ly:454,text:'Sun',color:C.amber,side:'left'})));
    H.reference(ctx, "orbit", 'region', () => (H.ellipse(ctx,315,335,125,125,C.blueLt,2,.55*F.ease.out(pr(s.p || bd(s.p))))));
    H.reference(ctx, "Earth", 'region', () => (H.planet(ctx,315,335,31,C.blue,K.progress(s.p || bd(s.p),{...O.progress,i:1,n:3}),'earth',[1,0])));
    H.reference(ctx, "Earth", 'label', () => (H.text(ctx,s,'Earth',315,414,pr(s.p || bd(s.p)),{align:'center'})));
    for(let i=0;i<8;i++) { H.scope(ctx, "detail-" + i, 'region', () => {
      const angle=i*F.TAU/8, x=315+125*Math.cos(angle),y=335-125*Math.sin(angle),p=K.progress(s.p || bd(s.p),{...O.progress,i:i,n:8});
      // Every Moon in the overhead view has its RIGHT half illuminated.
      H.reference(ctx, "orbit-Moon", 'region', () => (H.phase(ctx,x,y,14,.25,p)));
    }); }
    const mx=315+125*Math.cos(a),my=335-125*Math.sin(a);
    H.reference(ctx, "Moon", 'region', () => (H.phase(ctx,mx,my,22,.25,pr(s.p || bd(s.p))))); H.reference(ctx, 'Moon', 'region', () => (H.highlight(ctx,mx,my,K.hot(typeof s.highlight==='object'&&!Array.isArray(s.highlight)?{['Moon']:+!!s.highlight?.['Moon']}:s.highlight,{id:'Moon'})?29:22,pr(s.p || bd(s.p)),s.t)));
    H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,[[486,292],[472,258],[447,224]],F.ease.out(pr(s.p || bd(s.p))),{color:C.tealLt,width:3})));
    H.reference(ctx, "Earth-view", 'region', () => (H.phase(ctx,990,310,90,u,K.progress(s.p || bd(s.p),{...O.progress,i:2,n:3}))));
    H.reference(ctx, "Earth-view", 'label', () => (H.text(ctx,s,names[idx],990,448,pr(s.p || bd(s.p)),{align:'center',color:C.tealLt})));
    H.reference(ctx, "Earth-view", 'label', () => (H.content(ctx,s,Math.round(illuminated(u)*100)+'% of disk lit',990,501,pr(s.p || bd(s.p)),{align:'center'})));
    words.forEach((w,i)=> { return H.scope(ctx, names[i], 'region', () => {
      const x=115+i*150,p=K.progress(s.p || bd(s.p),{...O.progress,i:i,n:8}); H.reference(ctx, "phase-swatch", 'region', () => (H.phase(ctx,x,546,21,i/8,p)));
      if(i===idx || K.hot(typeof s.highlight==='object'&&!Array.isArray(s.highlight)?{[names[i]]:+!!s.highlight?.[names[i]]}:s.highlight,{id:names[i]})) H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,x,546,21,p,s.t)));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,w[0],x,603,p,{size:36,align:'center'}))); H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,w[1],x,644,p,{size:36,align:'center'})));
    }); });
    H.leaf(ctx, "Not to scale. North up. Phases are not eclipses.", 'label', () => (H.text(ctx,s,'Not to scale. North up. Phases are not eclipses.',56,696,pr(s.p || bd(s.p)),{color:C.textDim})));
    if(!Number.isFinite(o.phase)) EX.motion.mover(ctx,clock,{
      start:1.2,end:14.5,position:time=>{
        const angle=phase(time)*F.TAU;
        return [315+125*Math.cos(angle),335-125*Math.sin(angle)];
      }
    });
    H.end(ctx);
  }
  K.register('moonPhases',{draw,names,phaseAt,illuminated});
})();
