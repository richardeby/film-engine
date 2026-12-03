/* EXPLAIN.peopleRoles.draw(ctx,x,feetY,height,o) -> anchors.
   o: {role:'scientist'|'doctor'|'soldier'|'spy'|'teacher'|'construction'|
     'astronaut'|'pilot'|'programmer',character,view,facing,pose,expression,
     p:build,t,highlight,labels,label,lx,ly,side,alpha,motion}.
   Any cast member can take any role. Clothes/props are generic symbols,
   with no national insignia, rank, logos, protected emblems or weapon.
   Programmer includes desk/laptop. Teacher includes a book. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.peopleHelpers,C=F.C;
  const names=Object.freeze(['scientist','doctor','soldier','spy','teacher','construction','astronaut','pilot','programmer']);
  const titles={scientist:'Scientist',doctor:'Doctor',soldier:'Soldier',spy:'Spy',teacher:'Teacher',construction:'Construction',astronaut:'Astronaut',pilot:'Pilot',programmer:'Programmer'};
  function draw(ctx,x,y,size,o={}) {
    const role=H.pick(o.role,names,'scientist'),p=window.EXPLAIN.parts.build(H.unit(o.p)),s=H.num(size,240)/240;
    const opts=Object.assign({},o,{role});
    if(role==='programmer') { opts.pose='sitting'; H.chair(ctx,x,y,s,o); }
    if(role==='teacher'&&!o.pose) { opts.pose='presenting'; opts.hands={L:[-42,-129],R:[50,-158]}; }
    const a=H.person(ctx,x,y,size,opts);
    if(role==='programmer') H.desk(ctx,x,y,s,Object.assign({},o,{p:window.EXPLAIN.parts.progress(F.stagger(p,1,2,0.2))}));
    if(role==='teacher' && p>0 && H.unit(o.alpha)>0) {const _scopeA1455 = window.EXPLAIN.parts.begin(ctx, "book", 'group', undefined, "person/far-arm/hand"); try {

      const h=a.L;
      ctx.save(); ctx.globalAlpha*=H.unit(o.alpha)*F.ease.out(window.EXPLAIN.parts.progress(F.stagger(p,1,2,0.2))); ctx.translate(h[0],h[1]-6*s); ctx.scale(s,s);
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,-15,-22,30,24,2,C.blue))); window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[0,-21],[0,0]],C.textDim,1.5)));
      for(let i=0;i<3;i++) window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[-11,-17+i*5],[-3,-17+i*5]],C.textDim,1)));
      ctx.restore();
    
} finally { window.EXPLAIN.parts.end(_scopeA1455); }
}
    if(H.unit(o.alpha)>0) window.EXPLAIN.parts.link(ctx, "label", 'label', "person", () => (H.label(ctx,o.label||titles[role],a.feet,o)));
    return a;
  }
  H.register('peopleRoles',{draw,names});
})();
