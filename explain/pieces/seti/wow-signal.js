/* EXPLAIN.wowSignal.draw(ctx,V,{p,t,alpha,labels,highlight,cursor})
   cursor optional elapsed time 0..72 seconds, drawn as a marker only.
   Highlight any code index 0..5 (string) or 'peak'. Bars show encoded lower
   bounds [6,14,26,30,19,5], NOT exact continuous raw intensities. 12 s/bin.
   The historical 72 s record does not determine the emission's duration. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  const CODES = ['6', 'E', 'Q', 'U', 'J', '5'], VALUES = [6, 14, 26, 30, 19, 5];
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:pr(input.p || bd(input.p))},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'The Wow! signal', '15 August 1977 • Big Ear radio telescope')));
    K.scope(ctx,{...O.label,id:"“6EQUJ5”"},() => (H.content(ctx, o, '“6EQUJ5”', 640, 188, { align: 'center', size: 54, color: C.amber })));
    K.scope(ctx,{...O.label,id:"Intensity codes, not a decoded message"},() => (H.label(ctx, o, 'Intensity codes, not a decoded message', 640, 242, { align: 'center' })));
    K.scope(ctx,O.line,() => (K.path(ctx,{points:[[190, 295], [190, 550], [1100, 550]],stroke:F.rgba(C.blueLt,pr(o.p || bd(o.p)))})));
    VALUES.forEach((v, i) => { return K.scope(ctx,{...O.region,id:"bar-" + CODES[i]},() => {
      const x = 190 + (i + 0.5) * 910 / 6, h = v / 32 * 235, hot = H.hot(o,String(i)) || (i === 3 && H.hot(o,'peak'));
      K.scope(ctx,{...O.region,id:"bar"},() => (H.item(ctx, o, i, 6, x, 550, () => K.box(ctx,{x:-45,y:-h,w:90,h,fill:F.rgba(hot ? C.coral : C.teal,hot ? 0.8 + 0.1 * Math.sin(o.t * 1.5) : 0.85),radius:22,isolate:false,part:O.box}))));
      K.scope(ctx,O.partlabel5,() => (H.content(ctx, o, CODES[i], x, 550 - h - 20, { align: 'center', color: C.amber, i, n: 6 })));
    }); });
    if (Number.isFinite(o.cursor)) {
      const xx = 190 + K.number(o.cursor / 72,O.n0) * 910; K.scope(ctx,O.line,() => (K.path(ctx,{points:[[xx, 295], [xx, 550]],stroke:F.rgba(C.coral,pr(o.p || bd(o.p))),width:2})));
    }
    K.scope(ctx,{...O.label,id:"0"},() => (H.content(ctx, o, '0', 190, 596, { align: 'center' }))); K.scope(ctx,{...O.label,id:"72 s"},() => (H.content(ctx, o, '72 s', 1100, 596, { align: 'center' })));
    K.scope(ctx,{...O.label,id:"Six 12-second bins recorded"},() => (H.label(ctx, o, 'Six 12-second bins recorded', 640, 635, { align: 'center' })));
    K.scope(ctx,{...O.label,id:"Encoded strength bins; this is not proof of alien origin."},() => (H.note(ctx, o, 'Encoded strength bins; this is not proof of alien origin.')));
    });
  }
  K.register('wowSignal',{ draw, CODES, VALUES });
})();
