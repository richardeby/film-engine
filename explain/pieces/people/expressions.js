/* EXPLAIN.peopleExpressions.draw(ctx,cx,cy,radius,o) -> face centre.
   o: {expression:'neutral'|'happy'|'sad'|'surprised'|'angry'|'confused'|
     'thinking',character,view,facing,p:build,t,mouth:0..1,motion,alpha,
     highlight:0..1,labels,label,lx,ly,side,skin,hair}.
   Close-up face piece; the identical expressions also work on every body.
   Labels name drawing conventions, not reliable diagnoses of emotion. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.peopleHelpers,C=F.C;
  function draw(ctx,x,y,r,o={}) {
    x=H.num(x); y=H.num(y); r=F.clamp(H.num(r,60),1,500);
    const p=window.EXPLAIN.parts.build(H.unit(o.p)),a=H.unit(o.alpha),expression=H.pick(o.expression,H.expressions,'neutral');
    if(p<=0||a<=0) return [x,y];
    ctx.save(); ctx.globalAlpha*=a*F.ease.out(p); ctx.translate(x,y); const e=0.86+0.14*F.ease.back(p);
    ctx.scale(e*(o.facing===-1?-1:1),e);
    H.face(ctx,0,0,r,Object.assign({},o,{expression}));
    if(H.unit(o.highlight,0)>0) { ctx.strokeStyle=F.rgba(C.coral,H.unit(o.highlight,0)); ctx.lineWidth=3; ctx.beginPath(); ctx.arc(0,0,r*1.35,0,F.TAU); window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (ctx.stroke())); }
    ctx.restore();
    window.EXPLAIN.parts.link(ctx, "label", 'label', "face", () => (H.label(ctx,o.label||expression[0].toUpperCase()+expression.slice(1),[x,y+r*1.2],o)));
    return [x,y];
  }
  H.register('peopleExpressions',{draw,names:H.expressions});
})();
