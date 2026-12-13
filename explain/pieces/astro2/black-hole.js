/* [astro2] EXPLAIN.blackHole.draw(ctx,V,{p,t,alpha,labels,title,highlight,
     mode:'structure'|'tides', massSolar:10, phase:0..1}).
   highlight: horizon | photon | disk | radius | tides (string or strength map).
   Nonrotating, uncharged Schwarzschild model; face-on coordinate diagram,
   NOT an observed shadow or a ray-traced image. Tides are a deformation analogy.
   .radii(massSolar) -> {horizonKm,photonKm,iscoKm}; .tidalRatio(near,far).
   Local plate: 1280x720. phase overrides the clamped t/6 tidal deformation. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, A = EX.astro2;
  const {progress:pr,build:bd}=Q;
  const O=A.optionsData;
  function radii(massSolar = 10) {
    const r = 2.953339382 * K.number(massSolar,O.n0);
    return {horizonKm: r, photonKm: 1.5 * r, iscoKm: 3 * r};
  }
  const tidalRatio = (near, far) => {
    near = K.number(near,O.n1); far = K.number(far,{fallback:Math.max(near, 2),min:near,max:1e7});
    return Math.pow(far / near, 2); // Newtonian illustration only.
  };
  function structure(ctx, s) {
    const cx = 470, cy = 375, r = 52, mass = K.number(s.massSolar,O.n0), km = radii(mass).horizonKm;
    K.scope(ctx,O.heading,() => (A.title(ctx, s, 'Black holes: anatomy', `${mass} solar masses: Rs ≈ ${km < 1 ? km.toFixed(2) : km < 1000 ? Math.round(km) : km.toExponential(1)} km`)));
    K.scope(ctx,{...O.region,id:"disk"},() => (A.pop(ctx, cx, cy, K.progress(s.p || bd(s.p),{...O.progress,n:4}), () => {
      // The stable thin disk starts at the Schwarzschild ISCO, 3 Rs.
      for (let k = 0; k < 7; k++) { K.scope(ctx,{...O.region,id:"ring-" + k},() => {
        const rr = 3 * r + 3.5 + k * 9; // 7 px stroke: inner boundary is exactly 3 Rs.
        K.scope(ctx,{...O.ref,id:'disk'},() => (K.marker(ctx,{...O.disk,x:cx,y:cy,rx:rr,ry:rr,fill:null,stroke:F.rgba(C.amber, 0.23 + 0.12 * K.hot(s.highlight,{id:'disk',arrays:'map'})),width:7})));
        for (let j = 0; j < 9; j++) { K.scope(ctx,{...O.region,id:"ring-" + j},() => {
          const a = j / 9 * F.TAU + k * 0.6 + s.t * 0.24 * Math.pow(159.5 / rr, 1.5);
          const x = cx + rr * Math.cos(a), y = cy + rr * Math.sin(a);
          K.marker(ctx,{...O.marker2,x,y,rx:2 + k % 2,ry:2 + k % 2,fill:j % 3 ? C.amber : C.coral});
        }); }
      }); }
      F.glow(ctx, cx - 180, cy - 68, 48, C.amber, 0.18 + 0.12 * K.hot(s.highlight,{id:'disk',arrays:'map'}));
    })));
    K.scope(ctx,{...O.region,id:"photon"},() => (A.pop(ctx, cx, cy, K.progress(s.p || bd(s.p),{...O.progress,i:1,n:4}), () => {
      ctx.save(); ctx.setLineDash([8, 7]);
      K.scope(ctx,{...O.ref,id:'photon'},() => (K.marker(ctx,{...O.disk,x:cx,y:cy,rx:r * 1.5,ry:r * 1.5,fill:null,stroke:C.coral,width:3 + 3 * K.hot(s.highlight,{id:'photon',arrays:'map'})})));
      ctx.restore();
      // The former orbiting glow is replaced by the shared, unowned light mover.
    })));
    K.scope(ctx,{...O.region,id:"horizon"},() => (A.pop(ctx, cx, cy, K.progress(s.p || bd(s.p),{...O.progress,i:2,n:4}), () => {
      K.scope(ctx,{...O.ref,id:'horizon'},() => (K.marker(ctx,{...O.disk,x:cx,y:cy,rx:r,ry:r,fill:C.ink,stroke:K.hot(s.highlight,{id:'horizon',arrays:'map'}) ? C.coral : C.tealLt})));
      K.scope(ctx,{...O.route,id:'radius'},() => (A.line(ctx, [[cx, cy], [cx + r, cy]], K.hot(s.highlight,{id:'radius',arrays:'map'}) ? C.coral : C.tealLt, 3)));
      K.marker(ctx,{...O.disk,x:cx,y:cy,rx:3,ry:3,part:O.ellipse});
    })));
    // not yet in EXPLAIN.motion: Schwarzschild coordinate itinerary (schematic,
    // not a ray trace). One near-circular passage then inward crossing; no reset.
    const lightPath = Array.from({length:97},(_,i)=>{
      const u=i/96, angle=-Math.PI/2+u*F.TAU;
      return [cx+1.5*r*Math.cos(angle),cy+1.5*r*Math.sin(angle)];
    });
    EX.motion.mover(ctx,s.clock,{start:1.4,end:4,path:[[cx-170,cy-100],[cx-115,cy-100],lightPath[0]]});
    EX.motion.arrival(ctx,F.seg(s.clock,4,4.4),{x:cx,y:cy,r:1.5*r});
    EX.motion.mover(ctx,s.clock,{start:4,end:10.5,path:lightPath,ease:'linear'});
    EX.motion.mover(ctx,s.clock,{start:10.5,end:11.7,path:[lightPath.at(-1),[cx,cy-r]]});
    EX.motion.mover(ctx,s.clock,{start:11.7,end:14.3,sample:time=>({
      point:EX.motion.moverPoint([[cx,cy-r],[cx+12,cy-12]],F.smooth(F.seg(time,11.7,14.3))),
      scale:1-F.smooth(F.seg(time,12.8,14.3))
    })});
    EX.motion.arrival(ctx,F.seg(s.clock,11.7,12.3),{x:cx,y:cy,r});
    K.scope(ctx,{...O.ref,id:"Accretion disk"},() => (A.callout(ctx, s, 'Accretion disk', 'Hot orbiting gas', 294, 263, 56, 188, {color: C.amber, i: 0, n: 4})));
    K.scope(ctx,{...O.ref,id:"Event horizon"},() => (A.callout(ctx, s, 'Event horizon', 'No escape to outside', cx + 0.6 * r, cy - 0.8 * r, 820, 190, {i: 1, n: 4})));
    K.scope(ctx,{...O.ref,id:"Photon sphere"},() => (A.callout(ctx, s, 'Photon sphere', 'r = 1.5 Rs; unstable', cx + 78, cy, 820, 345, {color: C.coral, i: 2, n: 4})));
    K.scope(ctx,{...O.ref,id:"Schwarzschild radius"},() => (A.callout(ctx, s, 'Schwarzschild radius', 'Rs = 2GM / c²', cx + 26, cy, 820, 505, {i: 3, n: 4})));
    K.scope(ctx,{...O.label,id:"Nonrotating, uncharged model; coordinate radii."},() => (A.note(ctx, s, 'Nonrotating, uncharged model; coordinate radii.', 644)));
    K.scope(ctx,{...O.label,id:"Face-on schematic, not a camera image. Disk starts at 3 Rs."},() => (A.note(ctx, s, 'Face-on schematic, not a camera image. Disk starts at 3 Rs.')));
  }
  function tides(ctx, s) {
    const q = A.phase(s), x = F.lerp(470, 640, q), rx = 48 + q * 54, ry = 48 / Math.sqrt(1 + q * 2);
    K.scope(ctx,O.heading,() => (A.title(ctx, s, 'Tidal stretching: spaghettification', 'Unequal gravity stretches an extended object')));
    K.scope(ctx,{...O.region,id:"horizon"},() => (A.pop(ctx, 1000, 355, K.progress(s.p || bd(s.p),{...O.progress,n:3}), () => K.marker(ctx,{...O.disk,x:1000,y:355,rx:85,ry:85,fill:C.ink,stroke:C.tealLt,part:O.ellipse}))));
    K.scope(ctx,{...O.region,id:"original"},() => (A.pop(ctx, 230, 355, K.progress(s.p || bd(s.p),{...O.progress,i:1,n:3}), () => {
      K.marker(ctx,{...O.disk,x:230,y:355,rx:48,ry:48,fill:F.rgba(C.teal, 0.3),stroke:C.tealLt,part:O.ellipse});
      for (let j = -1; j <= 1; j++) K.marker(ctx,{...O.marker8,x:230 + j * 22,part:{...O.region,id:"ring-" + j}});
    })));
    K.scope(ctx,{...O.region,id:"tides"},() => (A.pop(ctx, x, 355, K.progress(s.p || bd(s.p),{...O.progress,i:2,n:3}), () => {
      K.scope(ctx,{...O.ref,id:'tides'},() => (K.marker(ctx,{...O.disk,x,y:355,rx,ry,fill:C.teal,stroke:K.hot(s.highlight,{id:'tides',arrays:'map'}) ? C.coral : C.tealLt})));
      for (let j = -2; j <= 2; j++) K.marker(ctx,{...O.marker8,x:x + j * rx * 0.32,part:{...O.region,id:"ring-" + j}});
      // BOTH acceleration arrows point toward the hole; the nearer one is longer.
      F.arrow(ctx, [[x - rx, 290], [x - rx + 70, 290]], pr(s.p || bd(s.p)), {color: C.amber, width: 5});
      F.arrow(ctx, [[x + rx, 290], [x + rx + 125, 290]], pr(s.p || bd(s.p)), {color: C.coral, width: 5});
      F.arrow(ctx, [[x, 355 - ry - 42], [x, 355 - ry - 8]], pr(s.p || bd(s.p)), {color: C.tealLt, width: 3});
      F.arrow(ctx, [[x, 355 + ry + 42], [x, 355 + ry + 8]], pr(s.p || bd(s.p)), {color: C.tealLt, width: 3});
    })));
    K.scope(ctx,{...O.ref,id:"Far side"},() => (A.callout(ctx, s, 'Far side', 'Weaker pull', x - rx + 30, 290, 325, 182, {color: C.amber})));
    K.scope(ctx,{...O.ref,id:"Near side"},() => (A.callout(ctx, s, 'Near side', 'Stronger pull', x + rx + 60, 290, 830, 182, {color: C.coral})));
    K.scope(ctx,{...O.ref,id:"Before"},() => (A.callout(ctx, s, 'Before', '', 230, 403, 64, 535)));
    K.scope(ctx,{...O.ref,id:"Stretches lengthwise"},() => (A.callout(ctx, s, 'Stretches lengthwise', 'Squeezes sideways', x, 355 + ry, 430, 535)));
    K.scope(ctx,{...O.ref,id:"Black hole"},() => (A.callout(ctx, s, 'Black hole', '', 1000, 440, 1210, 535, {side: 'left'})));
    K.scope(ctx,{...O.label,id:"Deformation and arrows exaggerated; not to scale."},() => (A.note(ctx, s, 'Deformation and arrows exaggerated; not to scale.')));
  }
  function draw(ctx, V, o = {}) { const s=K.state({...o,p:pr(o.p || bd(o.p)),t:K.number(o.t,O.n2)},{labels:'boolean'});
    // The page clock drives one light path; the anatomy is complete and still.
    if(s.mode !== 'tides'){s.clock=K.number(o.t,{min:0,max:16});s.p=1;s.t=16;}
    K.view(ctx,{view:V,scaleMax:100,alpha:s.alpha*F.ease.out(pr(s.p || bd(s.p))),
      skip:pr(s.p || bd(s.p))<=0||s.alpha<=0},()=>{s.mode === 'tides' ? tides(ctx, s) : structure(ctx, s);}); }
  K.register('blackHole',{draw, radii, tidalRatio});
})();
