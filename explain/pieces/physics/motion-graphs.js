/* EXPLAIN.motionGraphs.draw(ctx,V,o). Position polynomial and exact derivatives.
   coefficients:[x0,v0,a0/2,jerk/6,...] (SI; up to degree 5), duration:4 s.
   sample(o,t)->{x,v,a}; p,t,labels,highlight:'position'|'velocity'|'acceleration'.
   Full curves plus a cursor at clamped t; axes independently auto-scaled.
   Supports arbitrary finite polynomial coefficients, not noisy sampled data. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.physics,C=F.C;
  function coefficients(o) {return Array.isArray(o.coefficients)&&o.coefficients.length
    ?o.coefficients.slice(0,6).map(x=>H.range(x,0,-10000,10000)):[0,0,1];}
  const derivative=c=>c.slice(1).map((v,i)=>v*(i+1));
  const evalPoly=(c,t)=>c.reduceRight((v,a)=>v*t+a,0);
  function sample(o={},t=H.time(o)) {
    const c=coefficients(o),d=derivative(c);t=H.num(t);
    return {x:evalPoly(c,t),v:evalPoly(d,t),a:evalPoly(derivative(d),t)};
  }
  function draw(ctx,V,o={}) { H.stage(ctx,V,o,()=>{
    const duration=H.range(o.duration,4,0.1,60),t=F.clamp(H.time(o),0,duration),s=sample(o,t);
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,'Position, velocity, acceleration',`One trajectory • cursor at t = ${H.fmt(t)} s`,o)));
    [['x','position','m',C.tealLt],['v','velocity','m/s',C.amber],['a','acceleration','m/s²',C.coral]].forEach(([key,name,unit,col],i)=>{ return H.scope(ctx, key, 'region', () => {
      const top=170+i*154;
      H.scope(ctx, "plot", 'region', () => (H.part(ctx,o,i,3,480,top+50,()=>{
        const data=H.samples(u=>[u,sample(o,u)[key]],0,duration);
        const vals=data.map(q=>q[1]);let lo=Math.min(0,...vals),hi=Math.max(0,...vals);
        if(hi-lo<1e-8){lo-=1;hi+=1;}else{const pad=(hi-lo)*0.12;lo-=pad;hi+=pad;}
        const map=H.leaf(ctx, "chart", 'region', () => (H.plot(ctx,[205,top,575,98],data,[0,duration],[lo,hi],H.color(o,name,col),window.EXPLAIN.parts.progress(H.p(o,i,3)))));
        const q=map([t,s[key]]);H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[q[0],top],[q[0],top+98]],C.textDim,2,[4,7])));H.leaf(ctx, "dot", 'region', () => (H.dot(ctx,...q,8,col)));
        H.leaf(ctx, "text", 'label', () => (H.content(ctx,`${key} (${unit})`,56,top+38,o,{color:col})));
        H.leaf(ctx, "text", 'label', () => (H.content(ctx,H.fmt(hi),185,top+7,o,{align:'right',size:36})));
        H.leaf(ctx, "text", 'label', () => (H.content(ctx,H.fmt(lo),185,top+104,o,{align:'right',size:36})));
        H.leaf(ctx, "text", 'label', () => (H.text(ctx,`${H.fmt(s[key])} ${unit}`,850,top+32,o,{color:col})));
        H.leaf(ctx, "text", 'label', () => (H.content(ctx,['Position x','v = dx/dt','a = dv/dt'][i],850,top+84,o)));
      })));
    }); });
    H.leaf(ctx, "0", 'label', () => (H.content(ctx,'0',205,620,o)));H.leaf(ctx, "text", 'label', () => (H.content(ctx,`${H.fmt(duration)} s`,780,620,o,{align:'right'})));
    H.leaf(ctx, "Each vertical scale is independent; slopes relate x, v and a.", 'label', () => (H.note(ctx,'Each vertical scale is independent; slopes relate x, v and a.',o)));
  }); }
  H.register('motionGraphs',{draw,sample,coefficients});
})();
