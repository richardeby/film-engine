/* EXPLAIN.peopleInteractions.draw(ctx,x,feetY,height,o) -> {left,right,item}.
   x is midpoint. o: {kind:'handover'|'argument'|'working'|'teaching',
     left:id|descriptor,right:id|descriptor,p:build,t,u:action 0..1 (otherwise
     clamped t/3),highlight:0..1,labels,label,lx,ly,side,alpha,motion}.
   Handover follows approach -> both touch -> receiver holds; one persistent
   item, screen anchors returned for inspection. Working shares a desk;
   teaching uses a three-node symbolic board, no scientific claim encoded.
   People are staged front/three-quarter; these are bounded vignettes, not
   general contact/grip solvers. Turn-taking is illustrative, with no audio. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.peopleHelpers,C=F.C;
  const names=Object.freeze(['handover','argument','working','teaching']);
  const titles={handover:'Handing over',argument:'Disagreement',working:'Working together',teaching:'Teaching'};
  function draw(ctx,x,y,size,o={}) {
    x=H.num(x); y=H.num(y); size=F.clamp(H.num(size,300),1,2000);
    const kind=H.pick(o.kind,names,'handover'),s=size/240,p=window.EXPLAIN.parts.build(H.unit(o.p)),t=H.num(o.t),u=H.unit(o.u,H.unit(t/3)),alpha=H.unit(o.alpha);
    const separation=kind==='teaching'?145:kind==='working'?62:86;
    let lo={character:o.left||'ari',view:'threeQuarter',facing:1},ro={character:o.right||'jo',view:'threeQuarter',facing:-1};
    let item=null;
    if(kind==='handover') {
      // Native hands are chosen to meet a fixed screen-space box edge.
      const itemX=F.lerp(-37,37,F.ease.inOut(F.seg(u,0.1,0.9))), yy=-134;
      const lx=(itemX-10+separation)/0.84,rx=(separation-itemX-10)/0.84;
      const reach=F.ease.inOut(F.seg(u,0.05,0.4)),release=F.ease.inOut(F.seg(u,0.65,1));
      lo.hands={R:[F.lerp(lx,33,release),F.lerp(yy,-111,release)]};
      ro.hands={R:[F.lerp(33,rx,reach),F.lerp(-111,yy,reach)]};
      // Before approach, donor retains contact; during overlap both touch.
      item={x:x+itemX*s,y:y+yy*s,leftContact:u<=0.65,rightContact:u>=0.4};
    } else if(kind==='argument') {
      lo.pose='pointing'; ro.pose='presenting'; lo.expression='angry'; ro.expression='confused';
      lo.mouth=F.mod(t,3)<1.5?0.4:0; ro.mouth=F.mod(t,3)<1.5?0:0.4;
    } else if(kind==='working') {
      lo.pose='sitting'; ro.pose='sitting'; lo.expression='thinking'; ro.expression='happy';
      lo.hands={R:[62,-111]}; ro.hands={R:[62,-111]};
      window.EXPLAIN.parts.part(ctx, "left-chair", 'group', () => (H.chair(ctx,x-separation*s,y,s,o))); window.EXPLAIN.parts.part(ctx, "right-chair", 'group', () => (H.chair(ctx,x+separation*s,y,s,o)));
    } else { lo.pose='pointing'; lo.expression='happy'; ro.pose='standing'; }
    const shared={p,t,alpha,motion:o.motion,highlight:o.highlight};
    if(kind==='teaching') {
      if(p>0&&alpha>0) {const _scopeA2714 = window.EXPLAIN.parts.begin(ctx, "board", 'group', undefined); try {

        ctx.save(); ctx.globalAlpha*=alpha*F.ease.out(p); ctx.translate(x,y); ctx.scale(s,s);
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,-58,-224,116,90,7,C.blue))); window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,-53,-219,106,80,4,C.navy)));
        window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[-28,-176],[0,-197],[30,-164]],C.tealLt,2.5)));
        [[-28,-176],[0,-197],[30,-164]].forEach((q,i)=>window.EXPLAIN.parts.part(ctx, "28-176-0-197-30-164" + '-' + (i + 1), 'group', () => (H.ellipse(ctx,q[0],q[1],7,7,i===1?C.coral:C.teal))));
        window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[0,-134],[0,-25]],C.blueLt,4))); window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[-28,-24],[28,-24]],C.blueLt,4))); ctx.restore();
      
} finally { window.EXPLAIN.parts.end(_scopeA2714); }
}
      lo.target=[x-28*s,y-176*s];
    }
    const left=window.EXPLAIN.parts.part(ctx, "left-person", 'region', () => (H.person(ctx,x-separation*s,y,size,Object.assign({},shared,lo))));
    const right=window.EXPLAIN.parts.part(ctx, "right-person", 'region', () => (H.person(ctx,x+separation*s,y,size,Object.assign({},shared,ro))));
    if(kind==='working') H.desk(ctx,x,y,s*1.15,Object.assign({},o,{p:window.EXPLAIN.parts.progress(F.stagger(p,1,2,0.2))}));
    if(item&&p>0&&alpha>0) {const _scopeA3512 = window.EXPLAIN.parts.begin(ctx, "parcel", 'group', undefined); try {

      ctx.save(); ctx.globalAlpha*=alpha*F.ease.out(p); ctx.translate(item.x,item.y); ctx.scale(s,s);
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,-10,-16,20,20,3,C.amber))); window.EXPLAIN.parts.leaf(ctx, "surface", 'edge', () => (H.stroke(ctx,[[0,-16],[0,4]],C.amberCore,2))); ctx.restore();
    
} finally { window.EXPLAIN.parts.end(_scopeA3512); }
}
    if(alpha>0) window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,o.label||titles[kind],[x,y],o)));
    return {left,right,item};
  }
  H.register('peopleInteractions',{draw,names});
})();
