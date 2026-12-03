/* EXPLAIN.orbitsGravity.draw(ctx,V,{p=1,t=0,labels=true,highlight,
     mode:'kepler'|'well',eccentricity=.65,period=12,phase,interval=1/12,depth=1}).
   Kepler: exact eccentric anomaly solved from uniform mean anomaly, focus-Sun,
   two equal-time sectors near periapsis/apoapsis (not equal angular wedges).
   phase is orbital time fraction. e clamped 0..0.85, interval .02.. .2 of period.
   well: softened illustrative grid, explicitly an analogy, not a GR solution.
   Highlight: 'near','far','Sun','mass','grid'. V maps local 1280x720 px. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.astro,C=F.C;
  function geometry(o={}) {
    const e=F.clamp(H.num(o.eccentricity,.65),0,.85),a=Math.min(300,220/Math.sqrt(1-e*e)),b=a*Math.sqrt(1-e*e),cx=425,cy=367;
    const at=M=>{const E=H.kepler(M,e);return [cx+a*Math.cos(E),cy-b*Math.sin(E)];};
    const interval=F.clamp(H.num(o.interval,1/12),.02,.2);
    const sector=mid=>{const pts=[[cx+a*e,cy]];for(let i=0;i<=96;i++)pts.push(at(mid+F.TAU*interval*(i/96-.5)));return pts;};
    return {a,b,e,cx,cy,focus:[cx+a*e,cy],at,interval,sector,area:Math.PI*a*b*interval};
  }
  function kepler(ctx,s,o) {
    const g=geometry(o),{cx,cy,a,b,focus}=g;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Kepler: equal areas in equal times',g.e===0?'Circle: constant speed and equal areas in equal times.':'An orbiting body speeds up near the Sun and slows farther away.')));
    H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx,cx,cy,a,b,C.blueLt,2,.6*F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,g.sector(0),C.coral,.38*F.ease.out(window.EXPLAIN.parts.progress(H.part(s,1,3))))));
    H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,g.sector(Math.PI),C.teal,.55*F.ease.out(window.EXPLAIN.parts.progress(H.part(s,2,3))))));
    [0,Math.PI].forEach((mid,i)=>{ return H.scope(ctx, i ? "far" : "near", 'region', () => {
      const col=i?C.tealLt:C.coral;
      for(const sign of [-1,1]){ H.scope(ctx, "particle-" + sign, 'region', () => {const q=g.at(mid+sign*Math.PI*g.interval);H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[focus,q],col,2,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));H.leaf(ctx, "circle", 'region', () => (H.circle(ctx,q[0],q[1],5,col,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));}); }
      if(H.active(s,i?'far':'near')){const q=g.at(mid);H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,q[0],q[1],15,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t)));}
    }); });
    H.reference(ctx, "Sun", 'region', () => (H.sun(ctx,focus[0],focus[1],23,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t)));
    const u=H.num(o.phase,s.t/Math.max(.1,H.num(o.period,12))),q=g.at(u*F.TAU);
    H.reference(ctx, "Earth", 'region', () => (H.planet(ctx,q[0],q[1],12,C.blueLt,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),'',[focus[0]-q[0],focus[1]-q[1]])));
    const arc=[];for(let i=0;i<=12;i++)arc.push(g.at(u*F.TAU-.16+i*.16/12));
    H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,arc,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))),{color:C.amber,width:3,head:8})));
    const timeLabel=(100*g.interval).toFixed(2)+'% of one period';
    H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[g.at(0)[0]+18,cy],[775,cy],[775,233],[810,233]],lx:830,ly:219,text:g.e===0?'First interval':'Near Sun: faster',sub:timeLabel,color:C.coral})));
    H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[g.at(Math.PI)[0]-18,cy],[95,cy],[95,620],[785,620],[785,458],[810,458]],lx:830,ly:444,text:g.e===0?'Second interval':'Farther: slower',sub:timeLabel,color:C.tealLt})));
    H.leaf(ctx, "Same time", 'label', () => (H.text(ctx,s,'Same time',910,580)));H.leaf(ctx, "Same swept area", 'label', () => (H.text(ctx,s,'Same swept area',910,624,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.tealLt})));
    if(H.active(s,'Sun'))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,focus[0],focus[1],25,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t)));
    H.leaf(ctx, "Ideal two-body ellipse; body sizes and display time are not to scale.", 'label', () => (H.text(ctx,s,'Ideal two-body ellipse; body sizes and display time are not to scale.',56,692,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.textDim})));
  }
  function well(ctx,s,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'A gravity-well sheet: an ANALOGY','The dip is a visual metaphor for gravitational potential.')));
    const depth=F.clamp(H.num(o.depth,1),.4,1.3),project=(x,y)=>[420+x*75,295+y*34+145*depth/Math.sqrt(x*x+y*y+.65)];
    for(let i=0;i<=16;i++) { H.scope(ctx, "grid-line-" + i, 'region', () => {
      const v=-4+i*.5,p=window.EXPLAIN.parts.progress(H.part(s,i,17)),row=[],col=[];
      for(let j=0;j<=80;j++){const u=-4+j*.1;row.push(project(u,v));col.push(project(v,u));}
      H.reference(ctx, 'grid', 'edge', () => (H.line(ctx,F.sub(F.poly(row),0,F.ease.out(p)),H.active(s,'grid')?C.coral:C.tealLt,1.5,.48)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,F.sub(F.poly(col),0,F.ease.out(p)),C.blueLt,1.5,.4)));
    }); }
    const c=project(0,0);H.reference(ctx, "Earth", 'region', () => (H.planet(ctx,c[0],c[1]-27,29,C.blue,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)))));
    if(H.active(s,'mass'))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,c[0],c[1]-27,31,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t)));
    H.leaf(ctx, "key", 'label', () => (H.key(ctx,s,{x:830,y:210,text:'Mass',sub:'Symbolic sheet',color:C.coral})));
    H.leaf(ctx, "Potential analogy", 'label', () => (H.text(ctx,s,'Potential analogy',854,314,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{size:40,color:C.textDim})));
    // Time animates an emphasis ring only; no rolling marble or false orbital law.
    H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx,c[0],c[1],45+2*Math.sin(s.t),12,C.coral,2,.5*F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    H.leaf(ctx, "Not a literal surface or a downward force.", 'label', () => (H.text(ctx,s,'Not a literal surface or a downward force.',56,600,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{size:36})));
    H.leaf(ctx, "Real gravity acts in three spatial dimensions.", 'label', () => (H.text(ctx,s,'Real gravity acts in three spatial dimensions.',56,646,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{size:36,color:C.tealLt})));
    H.leaf(ctx, "The sheet is not a model of spacetime geometry.", 'label', () => (H.text(ctx,s,'The sheet is not a model of spacetime geometry.',56,692,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.textDim})));
  }
  function draw(ctx,V,o={}){const s=H.begin(ctx,V,o);if(!s)return;if(o.mode==='well')well(ctx,s,o);else kepler(ctx,s,o);H.end(ctx);}
  EX.orbitsGravity={draw,geometry};EX.parts.attach(EX.orbitsGravity, "orbitsGravity"); EX.pieces.orbitsGravity = EX.orbitsGravity;
})();
