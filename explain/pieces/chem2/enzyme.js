/* EXPLAIN.enzyme.draw(ctx,V,{model:'lockKey'|'inducedFit',bind:0..1,
   p,t,labels,highlight:'site'|'substrate',alpha}). bind defaults to t/4 clamped.
   Both are explicitly simplified binding models. The induced-fit pocket
   closes as binding proceeds. No substrate conversion or real protein shape. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  function draw(ctx,V,raw={}){H.panel(ctx,V,{...raw,p:1,t:16},o=>{
    const clock=K.number(raw.t,{min:0,max:16});
    const fit=o.model!=='lockKey',b=F.smooth(K.unit(o.bind,F.seg(clock,2,8))),closure=F.smooth(K.unit(o.bind,F.seg(clock,8,13))),wide=fit?F.lerp(115,72,closure):72;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,fit?'Enzymes · induced fit':'Enzymes · lock-and-key model',o)));
    const cx=640,cy=405;
    H.scope(ctx, "enzyme", 'region', () => (H.pop(ctx,cx,cy,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),()=>{
      // One continuous enzyme silhouette with a real open notch on its top edge.
      ctx.fillStyle=C.teal;ctx.beginPath();ctx.moveTo(cx-wide-30,cy-125);
      ctx.bezierCurveTo(cx-285,cy-175,cx-335,cy+110,cx-190,cy+160);
      ctx.bezierCurveTo(cx-90,cy+212,cx+200,cy+188,cx+260,cy+65);
      ctx.bezierCurveTo(cx+315,cy-60,cx+220,cy-180,cx+wide+30,cy-125);
      ctx.lineTo(cx+wide,cy-125);ctx.lineTo(cx+wide-12,cy-28);
      ctx.quadraticCurveTo(cx,cy+17,cx-wide+12,cy-28);ctx.lineTo(cx-wide,cy-125);ctx.closePath();H.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
      H.reference(ctx, 'site', 'edge', () => (H.line(ctx,[[cx-wide,cy-125],[cx-wide+12,cy-28],[cx,cy-6],[cx+wide-12,cy-28],[cx+wide,cy-125]],1,H.hot(o,'site')?C.coral:C.tealLt,5)));
      // Decorative folds inside the cartoon protein (no residue or atom claim).
      for(let k=0;k<5;k++){ H.scope(ctx, "detail-" + k, 'region', () => {H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[cx-180+k*75,cy+55],[cx-170+k*75,cy+95+4*Math.sin(o.t+k)],[cx-140+k*75,cy+110]],1,F.rgba(C.tealDk,0.55),5)));}); }
    })));
    const sy=F.lerp(160,330,b);
    H.scope(ctx, "substrate", 'region', () => (H.pop(ctx,cx,sy,window.EXPLAIN.parts.progress(H.part(o,1,3)),()=>{
      ctx.fillStyle=H.hot(o,'substrate')?C.coral:C.blue;ctx.beginPath();ctx.moveTo(cx-59,sy-47);ctx.lineTo(cx+59,sy-47);ctx.lineTo(cx+54,sy+39);ctx.quadraticCurveTo(cx,sy+74,cx-54,sy+39);ctx.closePath();H.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[cx-38,sy-27],[cx+35,sy-27]],1,C.blueLt,3)));
    })));
    H.reference(ctx, 'substrate', 'label', () => (H.call(ctx,o,640,sy-20,875,155,'substrate',undefined,'right','substrate')));
    H.reference(ctx, 'site', 'label', () => (H.call(ctx,o,640+wide-10,355,100,265,'active site',undefined,'right','site')));
    H.reference(ctx, "enzyme", 'label', () => (H.call(ctx,o,840,470,925,515,fit?'shape adjusts':'fixed pocket')));
    EX.motion.mover(ctx,clock,{start:2,end:8,position:sample=>[640,F.lerp(160,330,F.smooth(F.seg(sample,2,8)))+52]});
    EX.motion.arrival(ctx,F.seg(clock,8,9),{x:640,y:390,r:28});
    EX.motion.arrival(ctx,F.seg(clock,13,14),{x:640,y:330,r:75});
    H.leaf(ctx, "note", 'label', () => (H.note(ctx,fit?'Simplified model: binding changes enzyme conformation.':'Simplified model: a pre-shaped, complementary active site.',o,630)));
    H.leaf(ctx, "Cartoon shapes; no molecular scale or reaction mechanism.", 'label', () => (H.note(ctx,'Cartoon shapes; no molecular scale or reaction mechanism.',o)));
  });}K.register('enzyme',{draw});
})();
