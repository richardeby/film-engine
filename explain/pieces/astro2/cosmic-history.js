/* [astro2] EXPLAIN.cosmicHistory.draw(ctx,V,{p,t,alpha,labels,title,
     mode:'early'|'late', phase:0..1,
     highlight:'inflation'|'plasma'|'atoms'|'stars'|'galaxies'|'today'}).
   .events is the ordered six-entry library; .draw also takes events (1..3 objects
   {key,label,sub,kind}), heading, subtitle, note for other schematic timelines.
   Times are approximate. Equal visual spacing is explicitly NOT a time scale.
   Inflation is shown before the hot plasma era, as a proposed precursor. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, A = EX.astro2;
  const {progress:pr,build:bd}=Q;
  const O=A.optionsData;
  const events = [
    {key: 'inflation', label: 'Inflation', sub: 'Proposed early era', kind: 'inflation'},
    {key: 'plasma', label: 'Hot Big Bang', sub: 'Hot, dense plasma', kind: 'plasma'},
    {key: 'atoms', label: 'Neutral atoms', sub: '≈380,000 years', kind: 'atoms'},
    {key: 'stars', label: 'First stars', sub: '≈100–200 million yr', kind: 'stars'},
    {key: 'galaxies', label: 'Early galaxies', sub: 'In first billion yr', kind: 'galaxies'},
    {key: 'today', label: 'Today', sub: '≈13.8 billion yr', kind: 'today'}
  ];
  function icon(ctx, x, y, kind, s, i) { return K.scope(ctx,{...O.region,id:kind},() => {
    const R = F.rng(320 + i);
    K.box(ctx,{x:x - 155,y:y - 112,w:Math.max(0,310),h:Math.max(0,224),fill:F.rgba(C.navy, 0.6),radius:22,isolate:false,width:3,stroke:K.hot(s.highlight,{id:kind,arrays:'map'}) ? C.coral : C.tealDk});
    if (kind === 'inflation') {
      const spread = F.lerp(0.65, 1.15, A.phase(s));
      for (let j = -2; j <= 2; j++) { K.scope(ctx,{...O.region,id:"detail-" + j},() => {
        A.line(ctx, [[x - 110, y + j * 32 * spread], [x + 110, y + j * 32 * spread]], C.tealDk, 2);
        A.line(ctx, [[x + j * 45 * spread, y - 80], [x + j * 45 * spread, y + 80]], C.tealDk, 2);
      }); }
      for (const sg of [-1, 1]) F.arrow(ctx, [[x + sg * 24, y], [x + sg * 110, y]], 1, {color: C.tealLt});
    } else if (kind === 'plasma') {
      for (let j = 0; j < 40; j++) { K.scope(ctx,{...O.region,id:"ring-" + j},() => {
        const px = x - 125 + R() * 250, py = y - 85 + R() * 170;
        K.marker(ctx,{...O.marker2,x:px + Math.sin(s.t + j) * 3,y:py,rx:3 + j % 3,ry:3 + j % 3,fill:j % 2 ? C.amber : C.coral});
        if (j % 9 === 0) F.glow(ctx, px, py, 24, C.amber, 0.18);
      }); }
    } else if (kind === 'atoms') {
      // Symbolic neutral hydrogen; diffuse electron cloud, not a classical orbit.
      // not yet in EXPLAIN.kit: neutral-cloud illustration contracts on arrival.
      const cloud=F.lerp(1.35,1,F.smooth(F.seg(s.clock,10.6,12.1)));
      K.marker(ctx,{...O.disk,x:x - 28,y,rx:55*cloud,ry:55*cloud,fill:F.rgba(C.blue, 0.2),stroke:F.rgba(C.blueLt, 0.5),part:O.ellipse});
      K.marker(ctx,{...O.disk,x:x - 28,y,rx:11,ry:11,fill:C.coral,part:O.ellipse});
      for (let j = 0; j < 34; j++) { K.scope(ctx,{...O.region,id:"ring-" + j},() => {
        const a = R() * F.TAU, r = Math.sqrt(R()) * 49*cloud;
        K.marker(ctx,{...O.disk,x:x - 28 + Math.cos(a) * r,y:y + Math.sin(a) * r,rx:1.7,ry:1.7,fill:C.blueLt,part:O.ellipse});
      }); }
      for (let j = -1; j <= 1; j++) K.scope(ctx,{...O.region,id:"ray-" + j},() => (F.arrow(ctx, [[x + 45, y + j * 45], [x + 124, y + j * 45]], 1, {color: C.amber, width: 3})));
    } else if (kind === 'stars') {
      K.marker(ctx,{...O.disk,x,y,rx:112,ry:73,fill:F.rgba(C.teal, 0.17),part:O.ellipse});
      for (let j = 0; j < 18; j++) { K.scope(ctx,{...O.region,id:"ring-" + j},() => {
        const px = x - 100 + R() * 200, py = y - 60 + R() * 120;
        F.glow(ctx, px, py, 10 + j % 4 * 3, C.amber, 0.2 + 0.05 * Math.sin(s.t + j));
        K.marker(ctx,{...O.disk,x:px,y:py,rx:2.5,ry:2.5,fill:C.amberCore,part:O.ellipse});
      }); }
    } else if (kind === 'galaxies') {
      // Irregular clumps, not a claim that first galaxies were modern spirals.
      for (let j = 0; j < 5; j++) { K.scope(ctx,{...O.region,id:"ring-" + j},() => {
        const px = x + (R() - 0.5) * 185, py = y + (R() - 0.5) * 110;
        K.marker(ctx,{...O.disk,x:px,y:py,rx:30,ry:20,fill:F.rgba(C.teal, 0.35),part:O.ellipse});
        for (let k = 0; k < 10; k++) K.marker(ctx,{...O.disk,x:px + (R() - 0.5) * 40,y:py + (R() - 0.5) * 25,rx:2,ry:2,fill:C.amberCore,part:{...O.region,id:"ring-" + k}});
      }); }
    } else A.galaxy(ctx, x, y, 110, C.tealLt, s.t);
  }); }
  function draw(ctx, V, o = {}) {
    const s=K.state({...o,p:pr(o.p || bd(o.p)),t:K.number(o.t,O.n2)},{labels:'boolean'});
    // Keep the caller's phase override; the site's phase is its 16-second clock.
    s.clock=16*K.number(o.phase,{fallback:K.number(o.t)/16,min:0,max:1});s.p=1;s.t=16;
    s.phase=F.smooth(F.seg(s.clock,2.3,4.1));
    K.view(ctx,{view:V,scaleMax:100,alpha:s.alpha*F.ease.out(pr(s.p || bd(s.p))),
      skip:pr(s.p || bd(s.p))<=0||s.alpha<=0},()=>{
      const custom = Array.isArray(s.events) && s.events.length > 0;
      const ev = custom ? s.events.filter(e => e && typeof e.label === 'string').slice(0, 3) : events.slice(s.mode === 'late' ? 3 : 0, s.mode === 'late' ? 6 : 3);
      K.scope(ctx,O.heading,() => (A.title(ctx, s, s.heading || 'History of the universe', s.subtitle || (custom ? 'Schematic sequence' : s.mode === 'late' ? 'Approximate ages since the hot Big Bang' : 'Early hot state ≈13.8 billion years ago'))));
      K.scope(ctx,O.line,() => (A.line(ctx, [[100, 415], [1180, 415]], C.tealDk, 6, pr(s.p || bd(s.p)))));
      ev.forEach((e, i) => { return K.scope(ctx,{...O.region,id:e.key},() => {
        const x = ev.length === 1 ? 640 : 230 + i * 820 / (ev.length - 1), b = K.progress(s.p || bd(s.p),{...O.progress,i:i,n:ev.length});
        K.scope(ctx,{...O.region,id:"event-icon"},() => (A.pop(ctx, x, 292, b, () => icon(ctx, x, 292, e.kind || e.key, s, i))));
        K.scope(ctx,{...O.region,id:"timeline-marker"},() => (A.pop(ctx, x, 415, b, () => K.marker(ctx,{...O.disk,x,y:415,rx:9,ry:9,fill:K.hot(s.highlight,{id:e.key,arrays:'map'}) ? C.coral : C.tealLt}))));
        K.scope(ctx,O.callout,() => (A.nameCall(ctx, s, e.label, e.sub || '', x, 415, x - 160, 480, {i, n: ev.length})));
      }); });
      // A single itinerary visits each complete landmark. The plasma leg scatters;
      // after the neutral cloud settles, the same radiation can leave freely.
      // not yet in EXPLAIN.motion: authored landmark route and causal stage timing.
      const xs=ev.map((_,i)=>ev.length===1?640:230+i*820/(ev.length-1));
      for(let i=0;i<ev.length;i++){
        const x=xs[i],start=1.2+i*4.2,at=start+1.1;
        EX.motion.mover(ctx,s.clock,{start,end:at,path:[[i?xs[i-1]:100,415],[x,415]]});
        EX.motion.arrival(ctx,F.seg(s.clock,at,at+.4),{x:x-155,y:180,w:310,h:224});
        if(i===1)EX.motion.mover(ctx,s.clock,{start:at,end:start+3.8,
          path:[[x,415],[x-70,345],[x+60,260],[x-65,225],[x+35,335],[x,415]]});
        else if(i===ev.length-1){
          EX.motion.mover(ctx,s.clock,{start:at,end:at+1.5,path:[[x,415],[x-28,347]]});
          EX.motion.mover(ctx,s.clock,{start:at+1.5,end:14.7,path:[[x-28,347],[x+45,292],[x+124,292]]});
        }
      }
      K.scope(ctx,{...O.label,id:"Sequence schematic; spacing is not elapsed time."},() => (A.note(ctx, s, 'Sequence schematic; spacing is not elapsed time.', 638)));
      K.scope(ctx,{...O.label,id:"note"},() => (A.note(ctx, s, s.note || (custom ? 'Symbols are illustrative.' : s.mode === 'late' ? 'First-star timing is estimated; symbols are illustrative.' : 'Inflation is proposed; atoms let CMB light travel freely.'))));
    });
  }
  K.register('cosmicHistory',{draw, events});
})();
