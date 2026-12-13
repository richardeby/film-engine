/* [astro2] EXPLAIN.rocket.draw(ctx,V,{p,t,alpha,labels,title,
     mode:'thrust'|'staging', phase:0..1, exhaustSpeed:3000, massRatio:4,
     highlight:'forces'|'equation'|'stage'}).
   exhaustSpeed (m/s); massRatio m0/mf (1..20); .deltaV(ve,ratio) is ideal m/s.
   Staging phase overrides clamped t/6 separation; spent stage is already empty.
   Thrust arrows are an equal/opposite interaction pair acting on different bodies.
   Geometry, plume animation and separation path are symbolic, not a flight sim. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, A = EX.astro2;
  const {progress:pr,build:bd}=Q;
  const O=A.optionsData;
  const deltaV = (ve = 3000, ratio = 4) => K.number(ve,O.n12) * Math.log(K.number(ratio,O.n13));
  function plume(ctx, x, y, length, t) { return K.scope(ctx,{...O.region,id:"exhaust"},() => {
    for (let j = 0; j < 18; j++) { K.scope(ctx,{...O.region,id:"ring-" + j},() => {
      const u = F.mod(t * 0.8 + j / 18, 1), px = x - u * length, py = y + Math.sin(j * 2.3) * u * 22;
      K.marker(ctx,{...O.marker2,x:px,y:py,rx:3 + 3 * (1 - u),ry:2 + 2 * (1 - u),fill:F.rgba(j % 3 ? C.amber : C.coral, 1 - u)});
    }); }
    F.glow(ctx, x - 16, y, 42, C.amber, 0.22);
  }); }
  function body(ctx, x, y, length, col, fuel, nose = true) { return K.scope(ctx,O.rocket,() => {
    K.box(ctx,{...O.box34,x,y:y - 39,w:Math.max(0,length),h:Math.max(0,78),fill:col});
    K.box(ctx,{...O.box34,x:x + 18,y:y - 23,w:Math.max(0,Math.max(0, (length - 40) * fuel)),h:Math.max(0,46),fill:F.rgba(C.amber, 0.55)});
    A.line(ctx, [[x + 16, y - 19], [x + length - 18, y - 19]], C.blueLt, 2);
    if (nose) {
      ctx.fillStyle = C.blueLt; ctx.beginPath(); ctx.moveTo(x + length - 3, y - 39);
      ctx.quadraticCurveTo(x + length + 65, y - 24, x + length + 72, y);
      ctx.quadraticCurveTo(x + length + 65, y + 24, x + length - 3, y + 39); ctx.closePath(); ctx.fill();
      K.marker(ctx,{...O.disk,x:x + length + 13,y,rx:13,ry:13,fill:C.navy,stroke:C.tealLt,width:2,part:O.ellipse});
    }
    ctx.fillStyle = C.tealDk; ctx.beginPath(); F.line(ctx, [[x, y - 23], [x - 24, y - 33], [x - 24, y + 33], [x, y + 23]]); ctx.closePath(); ctx.fill();
    for (let j = 0; j < 4; j++) K.marker(ctx,{...O.disk,x:x + 16 + j * (length - 30) / 3,y:y + 29,rx:2,ry:2,fill:C.blueLt,part:{...O.region,id:"ring-" + j}});
  }); }
  function thrust(ctx, s) {
    K.scope(ctx,O.heading,() => (A.title(ctx, s, 'Rockets: action and reaction', 'Equal, opposite forces act on different bodies')));
    // not yet in EXPLAIN.motion: three symbolic impulse/fuel updates. Exhaust
    // leaves first; the resulting forward displacement settles before the next.
    const rounds=[1.4,5.6,9.8];
    const spent=rounds.reduce((sum,start)=>sum+F.smooth(F.seg(s.clock,start,start+1.9)),0);
    const impulse=rounds.reduce((sum,start)=>sum+F.smooth(F.seg(s.clock,start+1.9,start+3.2)),0);
    const rocketX=333+24*impulse;
    A.pop(ctx, 485, 335, K.progress(s.p || bd(s.p),{...O.progress,n:3}), () => { K.scope(ctx,{...O.region,id:"exhaust"},() => (plume(ctx, 380, 335, 185, s.t))); K.scope(ctx,O.rocket,() => (body(ctx, rocketX, 335, 160, C.teal, 0.85-0.1*spent))); });
    const b = K.progress(s.p || bd(s.p),{...O.progress,i:1,n:3}), col = K.hot(s.highlight,{id:'forces',arrays:'map'}) ? C.coral : C.amber;
    K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[360, 280], [130, 280]], b, {color: col, width: 6})));
    K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[650, 280], [880, 280]], b, {color: col, width: 6})));
    rounds.forEach((start,i)=>{
      EX.motion.mover(ctx,s.clock,{start,end:start+1.9,path:[[309+24*i,335],[195,335]]});
      EX.motion.arrival(ctx,F.seg(s.clock,start+1.9,start+2.3),{x:rocketX+80,y:335,r:37});
    });
    K.scope(ctx,{...O.ref,id:"Force on exhaust"},() => (A.callout(ctx, s, 'Force on exhaust', '', 245, 280, 65, 193, {color: col})));
    K.scope(ctx,{...O.ref,id:"Force on rocket"},() => (A.callout(ctx, s, 'Force on rocket', '', 765, 280, 850, 193, {color: col, i: 1, n: 3})));
    K.scope(ctx,{...O.ref,id:'equation'},() => (A.text(ctx, s, 'Δv = ve ln(m₀ / mf)', 640, 481, {size: 44, align: 'center', color: K.hot(s.highlight,{id:'equation',arrays:'map'}) ? C.coral : C.text, i: 2, n: 3})));
    K.scope(ctx,{...O.label,id:"ve: exhaust speed"},() => (A.text(ctx, s, 've: exhaust speed', 65, 555)));
    K.scope(ctx,{...O.label,id:"m₀: initial mass"},() => (A.text(ctx, s, 'm₀: initial mass', 480, 555)));
    K.scope(ctx,{...O.label,id:"mf: final mass"},() => (A.text(ctx, s, 'mf: final mass', 885, 555)));
    K.scope(ctx,{...O.label,id:"The rocket carries propellant; no air to push against."},() => (A.note(ctx, s, 'The rocket carries propellant; no air to push against.', 638)));
    K.scope(ctx,{...O.label,id:"Ideal burn equation: no gravity or drag losses."},() => (A.note(ctx, s, 'Ideal burn equation: no gravity or drag losses.')));
  }
  function staging(ctx, s) {
    const q = A.phase(s), x1 = 285 - 60 * q, y1 = 334 + 82 * q, x2 = 465 + 230 * q, y2 = 334 - 35 * q;
    const ve = K.number(s.exhaustSpeed,O.n12), ratio = K.number(s.massRatio,O.n13);
    K.scope(ctx,O.heading,() => (A.title(ctx, s, 'Staging and the rocket equation', 'Dropping empty hardware helps the next stage')));
    K.scope(ctx,{...O.region,id:"lower-stage"},() => (A.pop(ctx, x1, y1, K.progress(s.p || bd(s.p),{...O.progress,n:3}), () => K.scope(ctx,O.rocket,() => (body(ctx, x1, y1, 180, C.blue, 0, false))))));
    K.scope(ctx,{...O.region,id:"upper-stage"},() => (A.pop(ctx, x2, y2, K.progress(s.p || bd(s.p),{...O.progress,i:1,n:3}), () => {
      if (q > 0.15) K.scope(ctx,{...O.region,id:"exhaust"},() => (plume(ctx, x2 - 25, y2, 120 * F.seg(q, 0.15, 0.7), s.t)));
      K.scope(ctx,O.rocket,() => (body(ctx, x2, y2, 125, K.hot(s.highlight,{id:'stage',arrays:'map'}) ? C.coral : C.teal, 0.6)));
    })));
    K.scope(ctx,{...O.ref,id:"Empty lower stage"},() => (A.callout(ctx, s, 'Empty lower stage', '', x1 + 70, y1, 65, 202, {color: C.blueLt})));
    K.scope(ctx,{...O.ref,id:"Upper stage"},() => (A.callout(ctx, s, 'Upper stage', 'Carries remaining fuel', x2 + 70, y2, 840, 202, {i: 1, n: 3})));
    K.scope(ctx,{...O.label,id:"Mass ratio 2 → Δv ≈ 0.69 ve"},() => (A.text(ctx, s, 'Mass ratio 2 → Δv ≈ 0.69 ve', 65, 543, {i: 2, n: 3})));
    K.scope(ctx,{...O.label,id:"Mass ratio 4 → Δv ≈ 1.39 ve"},() => (A.text(ctx, s, 'Mass ratio 4 → Δv ≈ 1.39 ve', 65, 591, {i: 2, n: 3})));
    K.scope(ctx,O.text,() => (A.text(ctx, s, `Example: ve = ${ve} m/s; ratio ${ratio} → ${Math.round(deltaV(ve, ratio))} m/s`, 65, 639, {size: 36, color: C.amber})));
    K.scope(ctx,{...O.label,id:"Ideal Δv; separation motion is schematic, not a trajectory."},() => (A.note(ctx, s, 'Ideal Δv; separation motion is schematic, not a trajectory.')));
  }
  function draw(ctx, V, o = {}) { const s=K.state({...o,p:pr(o.p || bd(o.p)),t:K.number(o.t,O.n2)},{labels:'boolean'});
    if(s.mode !== 'staging'){s.clock=K.number(o.t,{min:0,max:16});s.p=1;s.t=16;}
    K.view(ctx,{view:V,scaleMax:100,alpha:s.alpha*F.ease.out(pr(s.p || bd(s.p))),
      skip:pr(s.p || bd(s.p))<=0||s.alpha<=0},()=>{s.mode === 'staging' ? staging(ctx, s) : thrust(ctx, s);}); }
  K.register('rocket',{draw, deltaV});
})();
