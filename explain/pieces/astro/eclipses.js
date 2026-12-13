/* EXPLAIN.eclipses.draw(ctx,V,{p=1,t=0,labels=true,highlight,
     kind:'solar'|'lunar',lunarOffset=0}). Highlight: 'umbra','penumbra',
     'Sun','Earth','Moon'. lunarOffset is vertical px, clamped to +/-140.
   Exact sphere common tangents in a central plane; deliberately nonphysical
   sizes/distances for visibility. Solar example is total on the central track;
   lunar example is total at offset=0. Not an eclipse prediction tool. */
(function () {
  'use strict';
  
  const F=window.FLAT,EX=window.EXPLAIN,K=EX.kit,Q=EX.parts,H=EX.astro,C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function geometry(o={}) {
    const lunar=o.kind==='lunar',sx=150,bx=620,R=80,r=lunar?60:36,tx=970;
    return {lunar,sx,bx,R,r,tx,cy:365,targetR:lunar?24:67,
      offset:lunar?F.clamp(K.number(o.lunarOffset),-140,140):0,
      at:x=>H.shadow(R,r,bx-sx,x-bx)};
  }
  function draw(ctx,V,o={}) {
    const s=H.begin(ctx,V,{...o,p:1,t:16});if(!s)return;
    const clock=K.number(o.t,{min:0,max:16});
    const arrivals=[3.5,7.7,11.9];
    const coverage=arrivals.reduce((sum,at)=>sum+F.smooth(F.seg(clock,at,at+1.1)),0)/3;
    const g=geometry(o),{lunar,sx,bx,R,r,tx,cy}=g,end=1135,q0=g.at(bx),qe=g.at(end);
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,lunar?'Lunar eclipse: Earth blocks sunlight':'Solar eclipse: the Moon blocks sunlight','Alignment near an orbital node is required.')));
    // A reserved right caption column keeps all typography outside the cones.
    // Uniform view transform only: source/blocker/shadow geometry is unchanged.
    ctx.save();ctx.translate(30,110);ctx.scale(.7,.7);
    const p=F.ease.out(K.progress(s.p || bd(s.p),{...O.progress,i:1,n:4}));
    H.reference(ctx, "penumbra", 'region', () => (H.poly(ctx,[[bx,cy-q0.penumbra],[end,cy-qe.penumbra],[end,cy+qe.penumbra],[bx,cy+q0.penumbra]],C.blue,.22*p)));
    const ux=Math.min(end,bx+q0.tip),ue=Math.max(0,g.at(ux).umbra);
    H.reference(ctx, "umbra", 'region', () => (H.poly(ctx,[[bx,cy-q0.umbra],[ux,cy-ue],[ux,cy+ue],[bx,cy+q0.umbra]],C.ink,.93*p)));
    // Boundaries begin at the actual tangent points on the finite solar disk.
    const ae=(R-r)/(bx-sx),ap=(R+r)/(bx-sx);
    for(const sign of [-1,1]) {
      const ey=Math.sqrt(1-ae*ae),py=Math.sqrt(1-ap*ap);
      H.reference(ctx, "umbra/boundary-" + sign, 'edge', () => (H.line(ctx,[[sx+R*ae,cy+sign*R*ey],[ux,cy+sign*ue]],C.amber,1.5,.58*p)));
      H.reference(ctx, "penumbra/boundary-" + sign, 'edge', () => (H.line(ctx,[[sx+R*ap,cy-sign*R*py],[end,cy+sign*qe.penumbra]],C.amber,1.5,.32*p)));
    }
    H.reference(ctx, "Sun", 'region', () => (H.sun(ctx,sx,cy,R,K.progress(s.p || bd(s.p),{...O.progress,n:4}),s.t)));
    H.reference(ctx, lunar ? "Earth" : "Moon", 'region', () => (H.planet(ctx,bx,cy,r,lunar?C.blue:C.blueLt,K.progress(s.p || bd(s.p),{...O.progress,i:1,n:4}),lunar?'earth':'',[sx-bx,0])));
    const targetY=cy+g.offset,tp=K.progress(s.p || bd(s.p),{...O.progress,i:2,n:4}),tr=g.targetR;
    H.scope(ctx,lunar?'Moon':'Earth','region',()=>{ H.reference(ctx, lunar ? "Moon" : "Earth", 'region', () => (H.planet(ctx,tx,targetY,tr,lunar?C.blueLt:C.blue,tp,lunar?'':'earth',[sx-tx,cy-targetY])));
    // Clip the physically computed shadow section onto the receiving body.
    ctx.save();ctx.beginPath();ctx.arc(tx,targetY,tr,0,F.TAU);ctx.clip();
    H.leaf(ctx, "poly", 'region', () => (H.poly(ctx,[[bx,cy-q0.penumbra],[end,cy-qe.penumbra],[end,cy+qe.penumbra],[bx,cy+q0.penumbra]],C.ink,.3*F.ease.out(tp))));
    H.leaf(ctx, "poly", 'region', () => {
      // not yet in EXPLAIN.kit: reveal the receiving body's computed umbra
      // section as successive blocked light samples establish its coverage.
      ctx.save();
      if(coverage<1){ctx.beginPath();ctx.rect(tx-tr,targetY-tr,(Math.min(tx+tr,ux)-(tx-tr))*coverage,2*tr);ctx.clip();}
      H.poly(ctx,[[bx,cy-q0.umbra],[ux,cy-ue],[ux,cy+ue],[bx,cy+q0.umbra]],C.ink,.85*F.ease.out(tp));
      ctx.restore();
    });ctx.restore(); });
    // Small light packets only travel on the unobstructed incoming segment.
    for(let i=0;i<3;i++) { H.scope(ctx, "particle-" + i, 'region', () => {
      const at=arrivals[i],yy=cy+(i-1)*22;
      // Light stops at the blocker: never send a photon through the shadow.
      const hit=bx-Math.sqrt(r*r-(yy-cy)**2);
      ctx.save();ctx.scale(1/.7,1/.7);
      EX.motion.mover(ctx,clock,{start:at-2.1,end:at,path:[[(sx+R+10)*.7,yy*.7],[hit*.7,yy*.7]]});
      EX.motion.arrival(ctx,F.seg(clock,at,at+.4),{x:bx*.7,y:cy*.7,r:(r+8)*.7});
      ctx.restore();
    }); }
    const ua=[790,365],pa=[1085,cy+g.at(1085).penumbra*.75];
    for(const [name,x,y,rad] of [['Sun',sx,cy,R],[lunar?'Earth':'Moon',bx,cy,r],[lunar?'Moon':'Earth',tx,targetY,tr],['umbra',ua[0],ua[1],10],['penumbra',pa[0],pa[1],10]]) { H.scope(ctx, name, 'region', () => {
      if(K.hot(typeof s.highlight==='object'&&!Array.isArray(s.highlight)?{[name]:+!!s.highlight?.[name]}:s.highlight,{id:name}))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,x,y,rad,pr(s.p || bd(s.p)),s.t)));
    }); }
    H.leaf(ctx, "circle", 'region', () => (H.circle(ctx,pa[0],pa[1],5,C.blueLt,F.ease.out(pr(s.p || bd(s.p))))));
    ctx.restore();
    H.reference(ctx, "Sun", 'label', () => (H.text(ctx,s,'Sun',30+.7*sx,199,pr(s.p || bd(s.p)),{size:42,align:'center',color:C.amber})));
    H.reference(ctx, lunar ? "Earth" : "Moon", 'label', () => (H.text(ctx,s,lunar?'Earth':'Moon',30+.7*bx,199,pr(s.p || bd(s.p)),{size:42,align:'center'})));
    H.reference(ctx, lunar ? "Moon" : "Earth", 'label', () => (H.text(ctx,s,lunar?'Moon':'Earth',30+.7*tx,199,pr(s.p || bd(s.p)),{size:42,align:'center'})));
    H.reference(ctx, "umbra", 'label', () => (H.key(ctx,s,{x:881,y:300,text:'Umbra',sub:'Sun fully hidden',color:C.coral})));
    H.reference(ctx, "penumbra", 'label', () => (H.key(ctx,s,{x:881,y:463,text:'Penumbra',sub:'Sun partly hidden',color:C.blueLt})));
    H.leaf(ctx, "Central section of the shadow cones", 'label', () => (H.text(ctx,s,'Central section of the shadow cones',56,619)));
    H.leaf(ctx, "Sizes and distances are NOT TO SCALE.", 'label', () => (H.text(ctx,s,'Sizes and distances are NOT TO SCALE.',56,687,pr(s.p || bd(s.p)),{color:C.textDim})));
    H.end(ctx);
  }
  K.register('eclipses',{draw,geometry});
})();
