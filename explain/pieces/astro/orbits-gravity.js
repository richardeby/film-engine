/* EXPLAIN.orbitsGravity.draw(ctx,V,{p=1,t=0,labels=true,highlight,
     mode:'kepler'|'well',eccentricity=.65,period=12,phase,interval=1/12,depth=1}).
   Kepler: exact eccentric anomaly solved from uniform mean anomaly, focus-Sun,
   two equal-time sectors near periapsis/apoapsis (not equal angular wedges).
   phase is orbital time fraction. e clamped 0..0.85, interval .02.. .2 of period.
   well: softened illustrative grid, explicitly an analogy, not a GR solution.
   Highlight: 'near','far','Sun','mass','grid'. V maps local 1280x720 px. */
(function () {
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.astro,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function geometry(o={}) {
    const e=F.clamp(K.number(o.eccentricity,{fallback:.65}),0,.85),a=Math.min(300,220/Math.sqrt(1-e*e)),b=a*Math.sqrt(1-e*e),cx=425,cy=367;
    const at=M=>{const E=H.kepler(M,e);return [cx+a*Math.cos(E),cy-b*Math.sin(E)];};
    const interval=F.clamp(K.number(o.interval,{fallback:1/12}),.02,.2);
    const sector=mid=>{const pts=[[cx+a*e,cy]];for(let i=0;i<=96;i++)pts.push(at(mid+F.TAU*interval*(i/96-.5)));return pts;};
    return {a,b,e,cx,cy,focus:[cx+a*e,cy],at,interval,sector,area:Math.PI*a*b*interval};
  }
  function kepler(ctx,s,o) {
    const g=geometry(o),{cx,cy,a,b,focus}=g;
    const clock=K.number(o.t,{min:0,max:16});
    // not yet in EXPLAIN.motion: uniform mean anomaly and the exact Kepler
    // solver determine position and swept sectors, not polyline easing.
    const initial=16/Math.max(.1,K.number(o.period,{fallback:12}));
    const turns=time=>K.number(o.phase,{fallback:initial+2*F.seg(time,1.2,14.5)});
    const swept=mid=>{
      const current=turns(clock),half=g.interval/2,centre=mid/F.TAU;
      const lap=Math.ceil(initial-centre+half),begin=lap+centre-half;
      return F.seg(current,begin,begin+g.interval);
    };
    const sector=mid=>{
      const progress=swept(mid),pts=[focus];
      for(let i=0;i<=96;i++)pts.push(g.at(mid+F.TAU*g.interval*(progress*i/96-.5)));
      return pts;
    };
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Kepler: equal areas in equal times',g.e===0?'Circle: constant speed and equal areas in equal times.':'An orbiting body speeds up near the Sun and slows farther away.')));
    H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx,cx,cy,a,b,C.blueLt,2,.6*F.ease.out(pr(s.p || bd(s.p))))));
    H.leaf(ctx, "poly", 'region', () => {
      H.poly(ctx,g.sector(0),C.coral,.12);
      H.poly(ctx,sector(0),C.coral,.30*F.ease.out(K.progress(s.p || bd(s.p),{...O.progress,i:1,n:3})));
    });
    H.leaf(ctx, "poly", 'region', () => {
      H.poly(ctx,g.sector(Math.PI),C.teal,.12);
      H.poly(ctx,sector(Math.PI),C.teal,.49*F.ease.out(K.progress(s.p || bd(s.p),{...O.progress,i:2,n:3})));
    });
    [0,Math.PI].forEach((mid,i)=>{ return H.scope(ctx, i ? "far" : "near", 'region', () => {
      const col=i?C.tealLt:C.coral;
      for(const sign of [-1,1]){ H.scope(ctx, "particle-" + sign, 'region', () => {const q=g.at(mid+sign*Math.PI*g.interval);H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[focus,q],col,2,F.ease.out(pr(s.p || bd(s.p))))));H.leaf(ctx, "circle", 'region', () => (H.circle(ctx,q[0],q[1],5,col,F.ease.out(pr(s.p || bd(s.p))))));}); }
      if(K.hot(typeof s.highlight==='object'&&!Array.isArray(s.highlight)?{[i?'far':'near']:+!!s.highlight?.[i?'far':'near']}:s.highlight,{id:i?'far':'near'})){const q=g.at(mid);H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,q[0],q[1],15,pr(s.p || bd(s.p)),s.t)));}
    }); });
    H.reference(ctx, "Sun", 'region', () => (H.sun(ctx,focus[0],focus[1],23,pr(s.p || bd(s.p)),s.t)));
    const u=turns(clock),q=g.at(u*F.TAU);
    H.reference(ctx, "Earth", 'region', () => (H.planet(ctx,q[0],q[1],12,C.blueLt,pr(s.p || bd(s.p)),'',[focus[0]-q[0],focus[1]-q[1]])));
    H.leaf(ctx, "arrow", 'mark', () => (K.path(ctx,{points:[focus,q],stroke:C.amber,width:2,alpha:.5})));
    if(!Number.isFinite(o.phase))EX.motion.mover(ctx,clock,{start:1.2,end:14.5,position:time=>g.at(turns(time)*F.TAU)});
    const timeLabel=(100*g.interval).toFixed(2)+'% of one period';
    H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[g.at(0)[0]+18,cy],[775,cy],[775,233],[810,233]],lx:830,ly:219,text:g.e===0?'First interval':'Near Sun: faster',sub:timeLabel,color:C.coral})));
    H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[g.at(Math.PI)[0]-18,cy],[95,cy],[95,620],[785,620],[785,458],[810,458]],lx:830,ly:444,text:g.e===0?'Second interval':'Farther: slower',sub:timeLabel,color:C.tealLt})));
    H.leaf(ctx, "Same time", 'label', () => (H.text(ctx,s,'Same time',910,580)));H.leaf(ctx, "Same swept area", 'label', () => (H.text(ctx,s,'Same swept area',910,624,pr(s.p || bd(s.p)),{color:C.tealLt})));
    if(K.hot(typeof s.highlight==='object'&&!Array.isArray(s.highlight)?{['Sun']:+!!s.highlight?.['Sun']}:s.highlight,{id:'Sun'}))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,focus[0],focus[1],25,pr(s.p || bd(s.p)),s.t)));
    H.leaf(ctx, "Ideal two-body ellipse; body sizes and display time are not to scale.", 'label', () => (H.text(ctx,s,'Ideal two-body ellipse; body sizes and display time are not to scale.',56,692,pr(s.p || bd(s.p)),{color:C.textDim})));
  }
  function well(ctx,s,o) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'A gravity-well sheet: an ANALOGY','The dip is a visual metaphor for gravitational potential.')));
    const depth=F.clamp(K.number(o.depth,{fallback:1}),.4,1.3),project=(x,y)=>[420+x*75,295+y*34+145*depth/Math.sqrt(x*x+y*y+.65)];
    for(let i=0;i<=16;i++) { H.scope(ctx, "grid-line-" + i, 'region', () => {
      const v=-4+i*.5,p=K.progress(s.p || bd(s.p),{...O.progress,i:i,n:17}),row=[],col=[];
      for(let j=0;j<=80;j++){const u=-4+j*.1;row.push(project(u,v));col.push(project(v,u));}
      H.reference(ctx, 'grid', 'edge', () => (H.line(ctx,F.sub(F.poly(row),0,F.ease.out(p)),K.hot(typeof s.highlight==='object'&&!Array.isArray(s.highlight)?{['grid']:+!!s.highlight?.['grid']}:s.highlight,{id:'grid'})?C.coral:C.tealLt,1.5,.48)));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,F.sub(F.poly(col),0,F.ease.out(p)),C.blueLt,1.5,.4)));
    }); }
    const c=project(0,0);H.reference(ctx, "Earth", 'region', () => (H.planet(ctx,c[0],c[1]-27,29,C.blue,pr(s.p || bd(s.p)))));
    if(K.hot(typeof s.highlight==='object'&&!Array.isArray(s.highlight)?{['mass']:+!!s.highlight?.['mass']}:s.highlight,{id:'mass'}))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,c[0],c[1]-27,31,pr(s.p || bd(s.p)),s.t)));
    H.leaf(ctx, "key", 'label', () => (H.key(ctx,s,{x:830,y:210,text:'Mass',sub:'Symbolic sheet',color:C.coral})));
    H.leaf(ctx, "Potential analogy", 'label', () => (H.text(ctx,s,'Potential analogy',854,314,pr(s.p || bd(s.p)),{size:40,color:C.textDim})));
    // Time animates an emphasis ring only; no rolling marble or false orbital law.
    H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx,c[0],c[1],45+2*Math.sin(s.t),12,C.coral,2,.5*F.ease.out(pr(s.p || bd(s.p))))));
    H.leaf(ctx, "Not a literal surface or a downward force.", 'label', () => (H.text(ctx,s,'Not a literal surface or a downward force.',56,600,pr(s.p || bd(s.p)),{size:36})));
    H.leaf(ctx, "Real gravity acts in three spatial dimensions.", 'label', () => (H.text(ctx,s,'Real gravity acts in three spatial dimensions.',56,646,pr(s.p || bd(s.p)),{size:36,color:C.tealLt})));
    H.leaf(ctx, "The sheet is not a model of spacetime geometry.", 'label', () => (H.text(ctx,s,'The sheet is not a model of spacetime geometry.',56,692,pr(s.p || bd(s.p)),{color:C.textDim})));
  }
  function draw(ctx,V,o={}){const s=H.begin(ctx,V,{...o,p:1,t:16});if(!s)return;if(o.mode==='well')well(ctx,s,o);else kepler(ctx,s,o);H.end(ctx);}
  K.register('orbitsGravity',{draw,geometry});
})();
