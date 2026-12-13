/* [astro2] EXPLAIN.expansion.draw(ctx,V,{p,t,alpha,labels,title,
     mode:'hubble'|'analogy', H0:70, scaleFactor:2, highlight:'law'|'space'|'wave'}).
   H0 in km/s/Mpc is illustrative, not a precision measurement.
   scaleFactor is a_observed/a_emitted (1..2); if omitted, t drives 1..2 in 6 s.
   .speed(distanceMpc,H0); .redshift(scaleFactor) = a_obs/a_emit - 1.
   Raisins stay the same size; the dough and inter-raisin distances expand.
   Wavelength ratios are geometric, not an animation-speed or Doppler claim. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, A = EX.astro2;
  const {progress:pr,build:bd}=Q;
  const O=A.optionsData;
  const speed = (d, h = 70) => K.number(d,O.n4) * K.number(h,O.n7);
  const redshift = (a = 2) => K.number(a,O.n8) - 1;
  function hubble(ctx, s) {
    const h = K.number(s.H0,O.n7), vmax = h * 200;
    K.scope(ctx,O.heading,() => (A.title(ctx, s, 'The expanding universe: Hubble’s law', 'Recession speed grows with distance')));
    const xy = K.scope(ctx,{...O.ref,id:"chart"},() => (A.chart(ctx, s, {x: 175, y: 220, w: 560, h: 320, xmax: 200, ymax: vmax * 1.1,
      xTicks: [0, 100, 200], yTicks: [0, h * 100, vmax], xLabel: 'Distance (Mpc)', yLabel: 'Recession speed (km/s)',
      series: [{id:"hubble-law",points: [[0, 0], [200, vmax]], color: K.hot(s.highlight,{id:'law',arrays:'map'}) ? C.coral : C.tealLt}]})));
    [50, 100, 150, 200].forEach((d, i) => { return K.scope(ctx,{...O.region,id:"distance-" + d + "-Mpc"},() => {
      const q = xy(d, speed(d, h)); K.scope(ctx,{...O.region,id:"galaxy"},() => (A.pop(ctx, q[0], q[1], K.progress(s.p || bd(s.p),{...O.progress,i:i,n:4}), () => K.marker(ctx,{...O.disk,x:q[0],y:q[1],rx:7,ry:7,fill:C.amber,part:O.ellipse}))));
    }); });
    K.scope(ctx,{...O.ref,id:"v = H₀ × d"},() => (A.callout(ctx, s, 'v = H₀ × d', 'Nearby Hubble flow', ...xy(150, speed(150, h)), 830, 268)));
    K.scope(ctx,{...O.ref,id:"Farther → faster"},() => (A.callout(ctx, s, 'Farther → faster', 'Ideal trend', ...xy(80, speed(80, h)), 830, 455, {color: C.amber, i: 1, n: 2})));
    K.scope(ctx,{...O.label,id:"note"},() => (A.note(ctx, s, `H₀ = ${h} km/s/Mpc is illustrative; local motions omitted.`)));
  }
  const raisins = [[-0.34, -0.27], [0.12, -0.35], [0.34, 0.1], [-0.2, 0.3], [-0.05, 0.04]];
  function bread(ctx, x, y, factor, s, i) { return K.scope(ctx,{...O.region,id:i ? "after" : "before"},() => {
    K.scope(ctx,{...O.region,id:"bread"},() => (A.pop(ctx, x, y, K.progress(s.p || bd(s.p),{...O.progress,i:i,n:2}), () => {
      K.box(ctx,{x:x - 88 * factor,y:y - 57 * factor,w:Math.max(0,176 * factor),h:Math.max(0,114 * factor),fill:F.rgba(C.teal, 0.26),radius:22,isolate:false,width:3,stroke:C.tealLt,part:O.box});
      raisins.forEach((q, j) => { return K.scope(ctx,{...O.region,id:'space'},() => {
        const px = x + q[0] * 170 * factor, py = y + q[1] * 110 * factor;
        K.marker(ctx,{...O.disk,x:px,y:py,rx:8,ry:7,fill:C.blueLt,part:O.ellipse});
        K.marker(ctx,{...O.disk,x:px - 2,y:py - 2,rx:2,ry:2,fill:C.text,part:O.ellipse});
        if (j === 4 && K.hot(s.highlight,{id:'space',arrays:'map'})) K.marker(ctx,{...O.disk,x:px,y:py,rx:13,ry:13,fill:null,stroke:C.coral,width:2,part:O.ellipse});
      }); });
    })));
  }); }
  function analogy(ctx, s) {
    // Three causal updates: space grows, its scale-factor value travels to the
    // observed light, then that wavelength grows. The emitted sample is fixed.
    // not yet in EXPLAIN.motion: cosmological scale-factor/wavelength schedule.
    const target=K.number(s.scaleFactor,{fallback:2,min:1,max:2});
    const rounds=[1.2,5.4,9.6];
    const space=rounds.reduce((sum,start)=>sum+F.smooth(F.seg(s.clock,start+1.2,start+2)),0)/3;
    const light=rounds.reduce((sum,start)=>sum+F.smooth(F.seg(s.clock,start+3,start+3.8)),0)/3;
    const a=F.lerp(1,target,space),wave=F.lerp(1,target,light);
    K.scope(ctx,O.heading,() => (A.title(ctx, s, 'Expansion stretches light', 'Raisin-bread analogy: galaxies are the raisins')));
    bread(ctx, 190, 300, 1, s, 0); bread(ctx, 600, 300, a, s, 1);
    K.scope(ctx,O.arrow,() => (F.arrow(ctx, [[310, 300], [385, 300]], pr(s.p || bd(s.p)), {color: C.tealLt})));
    K.scope(ctx,{...O.ref,id:'space'},() => (A.callout(ctx, s, 'Space expands', 'Bound galaxies do not', 600 + 88 * a, 300, 875, 225, {color: K.hot(s.highlight,{id:'space',arrays:'map'}) ? C.coral : C.tealLt})));
    K.scope(ctx,{...O.label,id:"Emitted light"},() => (A.text(ctx, s, 'Emitted light', 80, 475)));
    K.scope(ctx,{...O.label,id:"Observed light"},() => (A.text(ctx, s, 'Observed light', 700, 475)));
    for (let k = 0; k < 2; k++) { K.scope(ctx,{...O.region,id:"detail-" + k},() => {
      const x0 = k ? 700 : 80, lambda = 60 * (k ? wave : 1), pts = [];
      for (let j = 0; j <= 220; j++) {
        const x = j * 2;
        pts.push([x0 + x, 529 + 22 * Math.sin(F.TAU * (x - s.t * 10) / lambda)]);
      }
      K.scope(ctx,{...O.route,id:'wave'},() => (A.line(ctx, pts, k ? C.coral : C.blueLt, 4 + K.hot(s.highlight,{id:'wave',arrays:'map'}), K.progress(s.p || bd(s.p),{...O.progress,i:k,n:2}))));
      // Wavelength rulers measure one complete cycle on each waveform.
      A.line(ctx, [[x0 + 15, 571], [x0 + 15 + lambda, 571]], C.amber, 3, pr(s.p || bd(s.p)));
      for (const x of [x0 + 15, x0 + 15 + lambda]) K.scope(ctx,{...O.region,id:"detail-" + x},() => (A.line(ctx, [[x, 564], [x, 578]], C.amber, 3, pr(s.p || bd(s.p)))));
    }); }
    K.scope(ctx,O.text,() => (A.text(ctx, s, `λobs / λemit = aobs / aemit = 1 + z = ${wave.toFixed(2)}`, 80, 630, {size: 38})));
    rounds.forEach((start,i)=>{
      EX.motion.mover(ctx,s.clock,{start,end:start+1.2,path:[[278,300],[600,300]]});
      EX.motion.arrival(ctx,F.seg(s.clock,start+1.2,start+1.6),{x:600,y:300,r:48});
      EX.motion.mover(ctx,s.clock,{start:start+2,end:start+3,path:[[600,300],[600,529],[920,529]],
        label:s.labels?(1+(target-1)*(i+1)/3).toFixed(2):undefined,size:36});
      EX.motion.arrival(ctx,F.seg(s.clock,start+3,start+3.4),{x:920,y:529,r:28});
    });
    K.scope(ctx,{...O.label,id:"Analogy: bread has an edge; the universe need not."},() => (A.note(ctx, s, 'Analogy: bread has an edge; the universe need not.')));
  }
  function draw(ctx, V, o = {}) { const s=K.state({...o,p:pr(o.p || bd(o.p)),t:K.number(o.t,O.n2)},{labels:'boolean'});
    if(s.mode === 'analogy'){s.clock=K.number(o.t,{min:0,max:16});s.p=1;s.t=16;}
    K.view(ctx,{view:V,scaleMax:100,alpha:s.alpha*F.ease.out(pr(s.p || bd(s.p))),
      skip:pr(s.p || bd(s.p))<=0||s.alpha<=0},()=>{s.mode === 'analogy' ? analogy(ctx, s) : hubble(ctx, s);}); }
  K.register('expansion',{draw, speed, redshift});
})();
