/* EXPLAIN.motionGraphs.draw(ctx,V,o). Position polynomial and exact derivatives.
   coefficients:[x0,v0,a0/2,jerk/6,...] (SI; up to degree 5), duration:4 s.
   sample(o,t)->{x,v,a}; p,t,labels,highlight:'position'|'velocity'|'acceleration'.
   Full curves plus a cursor at clamped t; axes independently auto-scaled.
   Supports arbitrary finite polynomial coefficients, not noisy sampled data. */
(function () {
  'use strict';
  
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit,Q=EX.parts, H=EX.physics,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function coefficients(o) {return Array.isArray(o.coefficients)&&o.coefficients.length
    ?o.coefficients.slice(0,6).map(x=>K.number(x,O.n23)):[0,0,1];}
  const derivative=c=>c.slice(1).map((v,i)=>v*(i+1));
  const evalPoly=(c,t)=>c.reduceRight((v,a)=>v*t+a,0);
  function sample(o={},t=K.number(o.t)) {
    const c=coefficients(o),d=derivative(c);t=K.number(t);
    return {x:evalPoly(c,t),v:evalPoly(d,t),a:evalPoly(derivative(d),t)};
  }
  function draw(ctx,V,o={}) {o=K.state(o); K.view(ctx,{view:V,scaleMax:100,alpha:o.alpha,
      skip:bd(pr(o.p))<=0||o.alpha<=0},()=>{
    const duration=K.number(o.duration,O.n24),t=F.clamp(K.number(o.t),0,duration),s=sample(o,t);
    K.scope(ctx,O.heading,() => (H.title(ctx,'Position, velocity, acceleration',`One trajectory • cursor at t = ${H.fmt(t)} s`,o)));
    [['x','position','m',C.tealLt],['v','velocity','m/s',C.amber],['a','acceleration','m/s²',C.coral]].forEach(([key,name,unit,col],i)=>{ return K.scope(ctx,{...O.region,id:key},() => {
      const top=170+i*154;
      K.scope(ctx,{...O.region,id:"plot"},() => (H.part(ctx,o,i,3,480,top+50,()=>{
        const data=H.samples(u=>[u,sample(o,u)[key]],0,duration);
        const vals=data.map(q=>q[1]);let lo=Math.min(0,...vals),hi=Math.max(0,...vals);
        if(hi-lo<1e-8){lo-=1;hi+=1;}else{const pad=(hi-lo)*0.12;lo-=pad;hi+=pad;}
        const map=H.plot(ctx,[205,top,575,98],data,[0,duration],[lo,hi],H.color(o,name,col),K.progress(pr(o.p || bd(o.p)),{i:i,n:3,spread:.45}));
        const q=map([t,s[key]]);H.line(ctx,[[q[0],top],[q[0],top+98]],C.textDim,2,[4,7]);H.dot(ctx,(q)[0],(q)[1],8,col);
        K.scope(ctx,O.text,() => (H.content(ctx,`${key} (${unit})`,56,top+38,o,{color:col})));
        K.scope(ctx,O.text,() => (H.content(ctx,H.fmt(hi),185,top+7,o,{align:'right',size:36})));
        K.scope(ctx,O.text,() => (H.content(ctx,H.fmt(lo),185,top+104,o,{align:'right',size:36})));
        K.scope(ctx,O.text,() => (H.text(ctx,`${H.fmt(s[key])} ${unit}`,850,top+32,o,{color:col})));
        K.scope(ctx,O.text,() => (H.content(ctx,['Position x','v = dx/dt','a = dv/dt'][i],850,top+84,o)));
      })));
    }); });
    K.scope(ctx,{...O.label,id:"0"},() => (H.content(ctx,'0',205,620,o)));K.scope(ctx,O.text,() => (H.content(ctx,`${H.fmt(duration)} s`,780,620,o,{align:'right'})));
    K.scope(ctx,{...O.label,id:"Each vertical scale is independent; slopes relate x, v and a."},() => (H.note(ctx,'Each vertical scale is independent; slopes relate x, v and a.',o)));
  }); }
  K.register('motionGraphs',{draw,sample,coefficients});
})();
