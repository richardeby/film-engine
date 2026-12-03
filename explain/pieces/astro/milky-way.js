/* EXPLAIN.milkyWay.draw(ctx,V,{p=1,t=0,labels=true,highlight,
     view:'face'|'edge'}). Highlight: 'Sun','bar','disk'. Schematic barred spiral;
   face view uses 225 px / 50,000 ly for radius, including the Sun at 26,000 ly.
   Arm paths are illustrative, not a surveyed map. Edge view exaggerates disk
   thickness and projects the Sun onto a chosen radial cross-section. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.astro,C=F.C;
  const radiusLY=50000,sunRadiusLY=26000;
  function draw(ctx,V,o={}) {
    const s=H.begin(ctx,V,o);if(!s)return;
    const edge=o.view==='edge',cx=367,cy=365,r=225,sunR=r*sunRadiusLY/radiusLY;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Our galaxy: the Milky Way',edge?'Edge view: disk thickness is exaggerated.':'Face view: a schematic barred spiral, not a surveyed map.')));
    H.leaf(ctx, "starfield", 'region', () => (H.starfield(ctx,[70,152,560,440],window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t,513,95)));
    let sun;
    if(edge) {
      // Smooth flattened light distribution, with a central stellar bulge.
      ctx.save();ctx.translate(cx,cy);ctx.scale(1,.18);
      H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,0,0,r*1.12,C.blue,.55*F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));ctx.restore();
      for(let j=12;j>=0;j--) { H.scope(ctx, "disk/glow-ring-" + j, 'region', () => {
        ctx.fillStyle=F.rgba(C.blue,.025*F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))));ctx.beginPath();ctx.ellipse(cx,cy,r+j*3,14+j*2.2,0,0,F.TAU);H.leaf(ctx, "disk", 'mark', () => (ctx.fill()));
      }); }
      H.reference(ctx, "disk", 'edge', () => (H.line(ctx,[[cx-r,cy],[cx+r,cy]],C.tealLt,8,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)))*.7)));
      H.scope(ctx, "bulge", 'region', () => (H.pop(ctx,cx,cy,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),()=>{
        H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,0,0,82,C.blueLt,.35)));
        const g=ctx.createRadialGradient(-8,-10,2,0,0,55);g.addColorStop(0,F.rgba(C.amberCore,.85));g.addColorStop(.55,F.rgba(C.blueLt,.55));g.addColorStop(1,F.rgba(C.blue,0));
        ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(0,0,55,43,0,0,F.TAU);H.leaf(ctx, "disk", 'mark', () => (ctx.fill()));
      })));
      // Dust absorbs the disk light; keep the lane inside the stellar profile.
      ctx.save();ctx.beginPath();ctx.ellipse(cx,cy,r,24,0,0,F.TAU);ctx.clip();
      H.reference(ctx, "disk/dust", 'edge', () => (H.line(ctx,[[cx-r,cy+5],[cx-80,cy+10],[cx+40,cy+6],[cx+r,cy+10]],C.ink,7,.6*F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));ctx.restore();
      const rng=F.rng(170);
      for(let i=0;i<95;i++) { H.scope(ctx, "halo/star-" + i, 'region', () => {const a=rng()*F.TAU,d=Math.sqrt(rng());H.leaf(ctx, "circle", 'region', () => (H.circle(ctx,cx+Math.cos(a)*r*d,cy+Math.sin(a)*120*d,1.2,C.blueLt,.35*F.ease.out(window.EXPLAIN.parts.progress(H.part(s,i,95))))));}); }
      sun=[cx+sunR,cy];
      H.reference(ctx, "disk", 'label', () => (H.key(ctx,s,{x:730,y:450,text:'Stellar disk',sub:'Stars, gas and dust',color:C.tealLt})));
      H.leaf(ctx, "Diffuse dots: stellar halo", 'label', () => (H.text(ctx,s,'Diffuse dots: stellar halo',60,574,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.textDim})));
    } else {
      const rng=F.rng(113);
      const disk=ctx.createRadialGradient(cx,cy,0,cx,cy,r);
      disk.addColorStop(0,F.rgba(C.blueLt,.38));disk.addColorStop(.23,F.rgba(C.teal,.23));
      disk.addColorStop(.65,F.rgba(C.blue,.13));disk.addColorStop(1,F.rgba(C.blue,0));
      ctx.save();ctx.globalAlpha*=F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)));ctx.fillStyle=disk;ctx.beginPath();ctx.arc(cx,cy,r,0,F.TAU);H.leaf(ctx, "disk", 'mark', () => (ctx.fill()));ctx.restore();
      H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx,cx,cy,r,r,C.blueLt,1,.15*F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
      for(let arm=0;arm<4;arm++) { H.scope(ctx, "disk/arm-" + arm, 'region', () => {
        const pts=[],p=window.EXPLAIN.parts.progress(H.part(s,arm,4));
        for(let j=0;j<=100;j++) {
          const u=j/100,rad=52*Math.exp(1.45*u),a=arm*Math.PI/2-.4+u*5.3;
          pts.push([cx+rad*Math.cos(a),cy+rad*Math.sin(a)]);
        }
        const path=F.poly(pts),sub=F.sub(path,0,F.ease.out(p));
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx,sub,arm%2?C.blue:C.teal,30,.12)));H.leaf(ctx, "line", 'edge', () => (H.line(ctx,sub,arm%2?C.blue:C.teal,15,.46)));H.leaf(ctx, "line", 'edge', () => (H.line(ctx,sub,C.blueLt,3,.45)));
        const dust=pts.map(q=>[cx+(q[0]-cx)*.957,cy+(q[1]-cy)*.957]);
        H.leaf(ctx, "line", 'edge', () => (H.line(ctx,F.sub(F.poly(dust),0,F.ease.out(p)),C.ink,5,.55)));
        for(let j=0;j<75;j++) { H.scope(ctx, "particle-" + j, 'region', () => {
          const k=Math.floor(rng()*100),q=pts[k],a=rng()*F.TAU,d=rng()*14;
          H.leaf(ctx, "circle", 'region', () => (H.circle(ctx,q[0]+Math.cos(a)*d,q[1]+Math.sin(a)*d,.8+rng()*1.6,C.blueLt,F.ease.out(p)*(.35+.12*Math.sin(s.t*.7+j)))));
        }); }
      }); }
      H.scope(ctx, "bar", 'region', () => (H.pop(ctx,cx,cy,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),()=>{
        H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,0,0,82,C.blueLt,.3)));ctx.rotate(-.4);
        const bar=ctx.createLinearGradient(0,-20,0,20);bar.addColorStop(0,C.teal);bar.addColorStop(.42,C.tealLt);bar.addColorStop(1,C.tealDk);
        ctx.fillStyle=bar;ctx.beginPath();F.rrect(ctx,-59,-17,118,34,17);H.leaf(ctx, "disk", 'mark', () => (ctx.fill()));
        H.leaf(ctx, "radiant", 'region', () => (H.radiant(ctx,0,0,17,C.blueLt,1,s.t)));
      })));
      const a=.65;sun=[cx+sunR*Math.cos(a),cy+sunR*Math.sin(a)];
      const spur=[];for(let i=0;i<=20;i++){const an=.43+i*.022;spur.push([cx+sunR*Math.cos(an),cy+sunR*Math.sin(an)]);}
      H.reference(ctx, "local-spur", 'edge', () => (H.line(ctx,spur,C.tealLt,4,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
      H.reference(ctx, "bar", 'label', () => (H.key(ctx,s,{x:730,y:445,text:'Central bar',sub:'Elongated star pattern',color:C.tealLt})));
      if(H.active(s,'bar'))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,cx,cy,65,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t)));
    }
    H.reference(ctx, "Sun", 'region', () => (H.circle(ctx,sun[0],sun[1],5,C.amber,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    if(H.active(s,'Sun'))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,sun[0],sun[1],5,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t)));
    H.reference(ctx, "Sun", 'label', () => (H.key(ctx,s,{x:730,y:217,text:'Sun',sub:'~26,000 light-years out',color:C.amber})));
    if(H.active(s,'disk'))H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx,cx,cy,r,edge?45:r,C.coral,3,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    H.reference(ctx, "diameter", 'edge', () => (H.line(ctx,[[cx-r,631],[cx+r,631]],C.tealLt,3,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    for(const x of [cx-r,cx+r])H.scope(ctx, "detail-" + x, 'region', () => (H.line(ctx,[[x,622],[x,640]],C.tealLt,3,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));
    H.leaf(ctx, "~100,000 light-years across the stellar disk", 'label', () => (H.text(ctx,s,'~100,000 light-years across the stellar disk',56,690,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.textDim})));
    H.end(ctx);
  }
  EX.milkyWay={draw,radiusLY,sunRadiusLY};EX.parts.attach(EX.milkyWay, "milkyWay"); EX.pieces.milkyWay = EX.milkyWay;
})();
