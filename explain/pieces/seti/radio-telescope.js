/* EXPLAIN.radioTelescope.draw(ctx,V,{p,t,alpha,labels,highlight,signal})
   signal 0..1 strength (default 1). Parabolic dish cross-section, incoming
   parallel rays reflect to one feed. Highlight dish, feed, receiver.
   Generic single-dish receiver, not a likeness of Big Ear or Arecibo.
   surface(x) and focus are public in local px for reuse/annotation. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const focus = [400, 340], surface = x => 465 - (x - 400) * (x - 400) / 500;
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:pr(input.p || bd(input.p))},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    const signal = K.number(o.signal,O.n0), q = K.progress(o.p || bd(o.p),{...O.progress,i:1,n:3});
    K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'Listening with a radio telescope', 'Radio waves are electromagnetic waves, not sound')));
    H.item(ctx, o, 0, 3, 0, 0, () => {
      K.box(ctx,{x:370,y:475,w:60,h:115,fill:F.rgba(C.tealDk,1),radius:22,isolate:false,part:{...O.ref,id:"mount"}}); K.box(ctx,{x:285,y:584,w:230,h:23,fill:F.rgba(C.teal,1),radius:22,isolate:false,part:{...O.ref,id:"base"}});
      const bowl = Array.from({ length: 65 }, (_, i) => { const x = 190 + i * 420 / 64; return [x, surface(x)]; });
      K.path(ctx,{points:bowl,stroke:F.rgba(C.teal,1),width:19,part:{...O.route,id:"dish"}}); K.path(ctx,{points:bowl.map(d => [d[0], d[1] - 5]),stroke:F.rgba(C.tealLt,0.8),width:4,part:{...O.route,id:"feed-support"}});
      K.path(ctx,{points:[[200, surface(200)], focus, [600, surface(600)]],stroke:F.rgba(C.blueLt,0.75),part:{...O.route,id:"feed-support"}});
      K.box(ctx,{x:385,y:329,w:30,h:22,fill:F.rgba(C.blue,1),radius:22,isolate:false,part:{...O.ref,id:"receiver"}});
      K.path(ctx,{points:[focus, [445, 494], [750, 494]],stroke:F.rgba(C.blue,1),width:7,part:{...O.route,id:"cable"}});
      K.box(ctx,{x:750,y:460,w:180,h:96,fill:F.rgba(C.tealDk,1),radius:22,isolate:false,part:O.box});
      for (let j = 0; j < 5; j++) K.path(ctx,{points:[[779 + j * 24, 526], [779 + j * 24, 500 - j % 3 * 9]],stroke:F.rgba(C.tealLt,1),width:5,part:{...O.region,id:"detail-" + j}});
    });
    if (q > 0) [245, 320, 480, 555].forEach((x, i) => { return K.scope(ctx,{...O.region,id:"incoming-ray-" + i},() => {
      const pts = [[x, 170], [x, surface(x)], focus], P = F.poly(pts);
      K.path(ctx,{...O.path56,points:pts,stroke:F.rgba(C.amber,0.3 * signal * F.ease.out(q))});
      F.spark(ctx, P, F.mod(o.t * 0.22 + i / 4, 1.18), 0.12, C.amber, 3, signal * F.ease.out(q));
      F.arrow(ctx, [[x, 180], [x, 238]], q, { color: C.amber, width: 2, alpha: 0.65 * signal });
    }); });
    K.scope(ctx,{...O.ref,id:'feed'},() => (H.callout(ctx, o, 'feed', ...focus, 780, 220, 'Feed', 'Collects focused waves')));
    K.scope(ctx,{...O.ref,id:'dish'},() => (H.callout(ctx, o, 'dish', 275, surface(275), 70, 535, 'Reflecting dish')));
    K.scope(ctx,{...O.ref,id:'receiver'},() => (H.callout(ctx, o, 'receiver', 840, 485, 1060, 400, 'Receiver', undefined, 'left')));
    K.scope(ctx,{...O.label,id:"Parabolic cross-section; waves symbolic, travel slowed."},() => (H.note(ctx, o, 'Parabolic cross-section; waves symbolic, travel slowed.')));
    });
  }
  K.register('radioTelescope',{ draw, focus, surface });
})();
