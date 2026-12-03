/* EXPLAIN.seasons.draw(ctx,V,{p=1,t=0,labels=true,highlight,
     mode:'orbit'|'sunlight',phase,period=20}). phase=0 June, .25 September,
     .5 December, .75 March; omit for t/period. The axis stays parallel to itself.
   Orbit mode: circular orbit shown obliquely. Sunlight mode: solstice noon at
   45 degrees N, with radial surface normals and incident sunlight. Fixed 23.4
   degree obliquity; precession/eccentricity omitted. Geometry is reusable. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.astro,C=F.C;
  const tilt=23.4*Math.PI/180, north=[-Math.sin(tilt),-Math.cos(tilt)];
  const months=['June','September','December','March'];
  const phaseAt=(o={})=>F.mod(H.num(o.phase,H.num(o.t,0)/Math.max(.1,H.num(o.period,20))),1);
  const noonAltitude=(latitude,declination)=>90-Math.abs(latitude-declination);
  function globe(ctx,x,y,r,p,lightSide) { return H.scope(ctx, "Earth", 'region', () => {
    H.reference(ctx, "Earth", 'region', () => (H.planet(ctx,x,y,r,C.blue,p,'earth',lightSide===undefined?undefined:[lightSide,0])));
    if(p<=0)return;
    if(lightSide!==undefined) {
      ctx.save(); ctx.globalAlpha*=F.ease.out(p);
      ctx.beginPath();ctx.arc(x,y,r,0,F.TAU);ctx.clip();
      ctx.fillStyle=F.rgba(C.ink,.42);
      H.leaf(ctx, "surface", 'mark', () => (ctx.fillRect(lightSide<0?x:x-r,y-r,r,2*r))); ctx.restore();
    }
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-north[0]*r*1.35,y-north[1]*r*1.35],[x+north[0]*r*1.35,y+north[1]*r*1.35]],C.tealLt,3,F.ease.out(p))));
    H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x-north[1]*r,y+north[0]*r],[x+north[1]*r,y-north[0]*r]],C.blueLt,2,.65*F.ease.out(p))));
  }); }
  function orbit(ctx,s,o) {
    const u=phaseAt(o),cx=350,cy=363,rx=220,ry=135;
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Seasons come from axial tilt','The axis keeps its direction as Earth goes around the Sun.')));
    H.leaf(ctx, "ellipse", 'region', () => (H.ellipse(ctx,cx,cy,rx,ry,C.blueLt,2,.5*F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)))))); H.reference(ctx, "Sun", 'region', () => (H.sun(ctx,cx,cy,36,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t)));
    months.forEach((m,i)=>{ return H.scope(ctx, i ? "December" : "June", 'region', () => {
      const a=i*F.TAU/4,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a),p=window.EXPLAIN.parts.progress(H.part(s,i,4));
      globe(ctx,x,y,33,p);
      if(i===0)H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[x+37,y+20],[630,430]],lx:630,ly:485,text:m,size:36,p})));
      if(i===1)H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,m,x,590,p,{size:36,align:'center'})));
      if(i===2)H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[x,y-41],[x,246]],lx:56,ly:218,text:m,size:40,p})));
      if(i===3)H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,m,x,174,p,{size:36,align:'center'})));
      if(H.active(s,m))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,x,y,37,p,s.t)));
    }); });
    const a=u*F.TAU,x=cx+rx*Math.cos(a),y=cy+ry*Math.sin(a);
    globe(ctx,x,y,33,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)));H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,x,y,38,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),s.t)));
    ctx.save();ctx.setLineDash([5,5]);H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[570,cy],[570,cy-67]],C.blueLt,2,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))))));ctx.restore();
    ctx.strokeStyle=F.rgba(C.coral,F.ease.out(window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p))));ctx.lineWidth=3;ctx.beginPath();
    ctx.arc(570,cy,53,-Math.PI/2-tilt,-Math.PI/2);H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
    // Axial vector is exactly the same for all four Earths, independent of u.
    H.reference(ctx, "callout", 'label', () => (H.callout(ctx,s,{route:[[570,310],[645,310],[685,208],[706,208]],lx:730,ly:195,text:'23.4° tilt',sub:'From the orbit normal'})));
    H.leaf(ctx, "June solstice", 'label', () => (H.text(ctx,s,'June solstice',730,343,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.coral})));
    H.leaf(ctx, "North: summer", 'label', () => (H.text(ctx,s,'North: summer',730,391))); H.leaf(ctx, "South: winter", 'label', () => (H.text(ctx,s,'South: winter',730,438)));
    H.leaf(ctx, "December: reversed", 'label', () => (H.text(ctx,s,'December: reversed',730,514,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.tealLt})));
    H.leaf(ctx, "Same distance; tilt changes Sun height and daylight.", 'label', () => (H.text(ctx,s,'Same distance; tilt changes Sun height and daylight.',56,640)));
    H.leaf(ctx, "Not to scale. Earth is nearest the Sun in January.", 'label', () => (H.text(ctx,s,'Not to scale. Earth is nearest the Sun in January.',56,687,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.textDim})));
  }
  function sunlight(ctx,s) {
    H.leaf(ctx, "title", 'title', () => (H.title(ctx,s,'Same latitude, different sunlight angle','Solstice noon at 45° N; axis direction stays fixed.')));
    [0,1].forEach(i=>{ return H.scope(ctx, i ? "December" : "June", 'region', () => {
      const x=i?945:330,y=350,r=100,p=window.EXPLAIN.parts.progress(H.part(s,i,2)),side=i?1:-1;
      const eq=[side*Math.cos(tilt),-side*Math.sin(tilt)];
      const q=[(north[0]+eq[0])/Math.SQRT2,(north[1]+eq[1])/Math.SQRT2];
      const hit=[x+r*q[0],y+r*q[1]],normal=[hit[0]+q[0]*68,hit[1]+q[1]*68];
      H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,i?'December: winter':'June: summer',x,180,p,{align:'center',color:i?C.blueLt:C.coral})));
      globe(ctx,x,y,r,p,side);
      H.leaf(ctx, "N", 'label', () => (H.content(ctx,s,'N',x+north[0]*145-22,y+north[1]*145+4,p,{size:32,align:'center',color:C.tealLt})));
      // Three parallel rays at a single latitude neighbourhood, striking the disk.
      for(let j=-1;j<=1;j++) { H.scope(ctx, "ray-" + j, 'region', () => {
        const yy=hit[1]+j*5,dx=Math.sqrt(Math.max(0,r*r-(yy-y)*(yy-y))),xx=x+side*dx;
        H.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,[[xx+side*130,yy],[xx+side*5,yy]],F.ease.out(p),{color:C.amber,width:3,head:8})));
      }); }
      H.leaf(ctx, "line", 'edge', () => (H.line(ctx,[hit,normal],C.coral,3,F.ease.out(p))));
      // Arc between the outward surface normal and the direction toward the Sun.
      const an=Math.atan2(q[1],q[0]),sunAngle=side<0?-Math.PI:0;
      ctx.strokeStyle=F.rgba(C.coral,F.ease.out(p));ctx.lineWidth=3;ctx.beginPath();
      ctx.arc(hit[0],hit[1],28,Math.min(an,sunAngle),Math.max(an,sunAngle));H.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));
      H.leaf(ctx, "text", 'label', () => (H.content(ctx,s,i?'21.6° Sun height':'68.4° Sun height',x,535,p,{size:44,align:'center'})));
      H.leaf(ctx, "text", 'label', () => (H.text(ctx,s,i?'More oblique sunlight':'More direct sunlight',x,587,p,{size:40,align:'center',color:C.textDim})));
      if(H.active(s,i?'December':'June'))H.leaf(ctx, "highlight", 'region', () => (H.highlight(ctx,x,y,r,p,s.t)));
    }); });
    H.leaf(ctx, "Coral arcs measure from the surface normal.", 'label', () => (H.text(ctx,s,'Coral arcs measure from the surface normal.',56,642)));
    H.leaf(ctx, "Not to scale; opposite seasons in the Southern Hemisphere.", 'label', () => (H.text(ctx,s,'Not to scale; opposite seasons in the Southern Hemisphere.',56,692,window.EXPLAIN.parts.progress(s.p || window.EXPLAIN.parts.build(s.p)),{color:C.textDim})));
  }
  function draw(ctx,V,o={}) {
    const s=H.begin(ctx,V,o);if(!s)return;
    if(o.mode==='sunlight')sunlight(ctx,s);else orbit(ctx,s,o);
    H.end(ctx);
  }
  EX.seasons={draw,north,tilt,phaseAt,noonAltitude};EX.parts.attach(EX.seasons, "seasons"); EX.pieces.seasons = EX.seasons;
})();
