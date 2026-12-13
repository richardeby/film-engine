/* EXPLAIN.derivative.draw(ctx,V,{p,t,labels,highlight,alpha,kind:'quadratic',
   at:1,u,h}). kind uses functionGraph.library. u moves h from 1.6 to 0;
   explicit h in [-2,2] overrides u. h=0 uses the analytic derivative.
   highlight:'secant'|'tangent'. Function domain is respected; invalid points
   produce an explanatory label rather than drawing nonfinite coordinates. */
(function () {
  'use strict'; const F=FLAT,C=F.C,H=EXPLAIN.math,M=EXPLAIN.motion,K=EXPLAIN.kit;
  function measure(o={}) {
    const lib=EXPLAIN.functionGraph.library,k=Object.prototype.hasOwnProperty.call(lib,o.kind)?lib[o.kind]:lib.quadratic;
    const x=H.limit(o.at,1,-2,2),u=H.limit(o.u,0,0,1),h=H.limit(o.h,1.6*(1-u),-2,2);
    const y=k.f(x), y2=k.f(x+h), slope=h===0?k.d(x):(y2-y)/h;
    return {k,x,h,y,y2,slope,tangent:k.d(x),valid:[y,y2,slope].every(Number.isFinite)};
  }
  function draw(ctx,V,o={}) {
    const s=H.begin(ctx,V,{...o,p:1,t:16});if(!s)return;
    const time=H.limit(o.u,H.num(o.t,0)/16,0,1)*16,steps=[0,.5,.875,1];
    let u=0;
    for(let i=0;i<3;i++)u+=(steps[i+1]-steps[i])*F.smooth(F.seg(time,1.2+i*4.4,3.8+i*4.4));
    const d=measure(Object.assign({},o,{u}));
    const g=H.plot({x:135,y:195,w:700,h:365,xmin:-1,xmax:3,ymin:-1,ymax:8});
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Derivative: secant becomes tangent',d.k.formula)));
    window.EXPLAIN.parts.leaf(ctx, "axes", 'axis', () => (H.axes(ctx,s,g,[-1,0,1,2,3],[0,2,4,6,8],{x:'x'})));window.EXPLAIN.parts.fragment(ctx, "curve", 'region', null, () => (H.curve(ctx,s,g,d.k.f)));
    if(d.valid){
      H.clip(ctx,g,()=>{
        const tangentPts=[g.xmin,g.xmax].map(x=>[g.X(x),g.Y(d.y+d.tangent*(x-d.x))]);
        window.EXPLAIN.parts.fragment(ctx, "tangent", 'region', null, () => (H.line(ctx,tangentPts,window.EXPLAIN.parts.hot(null, s.highlight==='tangent')?C.coral:C.blueLt,2,window.EXPLAIN.parts.progress(s.p),0.65)));
        window.EXPLAIN.parts.fragment(ctx, "secant", 'region', null, () => (H.line(ctx,[g.xmin,g.xmax].map(x=>[g.X(x),g.Y(d.y+d.slope*(x-d.x))]),d.h===0||window.EXPLAIN.parts.hot(null, s.highlight==='secant')?C.coral:C.amber,4,window.EXPLAIN.parts.progress(s.p))));
        if(d.h!==0)window.EXPLAIN.parts.fragment(ctx, "secant", 'region', null, () => (H.line(ctx,[[g.X(d.x),g.Y(d.y)],[g.X(d.x+d.h),g.Y(d.y)],[g.X(d.x+d.h),g.Y(d.y2)]],C.coral,2,window.EXPLAIN.parts.progress(s.p))));
        window.EXPLAIN.parts.fragment(ctx, "secant", 'region', null, () => (H.dot(ctx,g.X(d.x),g.Y(d.y),C.coral,s)));window.EXPLAIN.parts.fragment(ctx, "secant", 'region', null, () => (H.dot(ctx,g.X(d.x),g.Y(d.y),C.amber,s)));
      });
      window.EXPLAIN.parts.fragment(ctx, "secant", 'region', null, () => (H.text(ctx,s,d.h===0?'Tangent':'Secant',925,215,{color:d.h===0?C.coral:C.amber,size:42})));
      window.EXPLAIN.parts.fragment(ctx, "secant", 'region', null, () => (H.text(ctx,s,'h = '+H.fmt(d.h,3),925,285)));
      window.EXPLAIN.parts.fragment(ctx, "secant", 'region', null, () => (H.text(ctx,s,'Slope ≈ '+H.fmt(d.slope,3),925,350)));
      window.EXPLAIN.parts.fragment(ctx, "tangent", 'region', null, () => (H.text(ctx,s,'Limit at x = '+H.fmt(d.x),925,455)));
      window.EXPLAIN.parts.fragment(ctx, "tangent", 'region', null, () => (H.text(ctx,s,"f′(x) ≈ "+H.fmt(d.tangent,3),925,515,{color:C.blueLt})));
    for(let i=0;i<3;i++){
        const start=1.2+i*4.4,finish=measure({...o,u:steps[i+1]});
        M.mover(ctx,time,{start,end:start+2.6,position:t=>{
          const point=measure({...o,u:F.lerp(steps[i],steps[i+1],F.smooth(F.seg(t,start,start+2.6)))});
          return [g.X(point.x+point.h),g.Y(point.y2)];
        }});
        M.mover(ctx,time,{start:start+2.6,end:start+3.5,path:[[g.X(finish.x+finish.h),g.Y(finish.y2)],[860,390],[1050,390]],label:H.fmt(finish.slope,3)});
        M.arrival(ctx,F.seg(time,start+3.5,start+3.8),[915,310,290,55]);
      }
    }else window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,s,'Point outside domain',860,300)));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,s,d.h===0?'At h = 0, use the derivative limit; do not divide by zero.':'Secant slope = [f(x + h) − f(x)] / h. Blue line: tangent.')));ctx.restore();
  }
  H.register('derivative',{draw,measure});
})();
