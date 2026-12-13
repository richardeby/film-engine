/* values:false omits the numeric inset caption when embedding a nucleus.
   EXPLAIN.nucleus.draw(ctx,V,{A:14,Z:6,r:95,symbol:'C',excited:false,
   p,t,labels,highlight:'protons'|'neutrons',alpha}). V maps a nucleus centred
   at (0,0). Exact particle counts for A<=24; larger nuclei use <=42 symbolic
   dots. Labels carry authoritative A/Z/N counts. No orbiting electrons.
   EXPLAIN.nucleus.valid(A,Z), .counts(A,Z); integer 1<=A<=300, 0<=Z<=A. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,H=EX.chem2,C=F.C,K=EX.kit;
  const valid=(A,Z)=>Number.isInteger(A)&&Number.isInteger(Z)&&A>=1&&A<=300&&Z>=0&&Z<=A;
  const counts=(A,Z)=>valid(A,Z)?{A,Z,N:A-Z}:null;
  const particle=(A,i,r=95)=>{const n=A<=24?A:Math.min(A,42),ang=i*2.399963229728653,rad=r*Math.sqrt((i+0.5)/n)*0.8;return [Math.cos(ang)*rad,Math.sin(ang)*rad];};
  function draw(ctx,V,raw={}){const A=K.num(raw.A,14),Z=K.num(raw.Z,6);if(!valid(A,Z))return;
    H.panel(ctx,V,raw,o=>{
      const r=Math.max(18,K.num(o.r,95)),n=A<=24?A:Math.min(A,42),np=A<=24?Z:Math.round(n*Z/A),dot=r/Math.max(2,Math.sqrt(n))*0.8;
      // Golden-angle packing is a diagram convention, not a nuclear structure model.
      for(let i=0;i<n;i++){ H.scope(ctx, (i < np ? "protons/proton-" : "neutrons/neutron-") + i, 'region', () => {const p=window.EXPLAIN.parts.progress(H.part(o,i,n)),xy=particle(A,i,r);
        const proton=i<np,col=H.hot(o,proton?'protons':'neutrons')?C.coral:proton?C.teal:C.blue;
        H.leaf(ctx, "disc", 'region', () => (H.disc(ctx,xy[0],xy[1],dot,p,col)));
      }); }
      if(o.excited){H.leaf(ctx, "ring", 'mark', () => (F.ring(ctx,0,0,r,r+18,F.mod(o.t*0.3,1),C.amber,3,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));H.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,0,0,r*1.3,C.amber,0.14*window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)))));}
      if(o.values !== false){H.leaf(ctx, "text", 'label', () => (H.text(ctx,(o.symbol||'nucleus')+(o.excited?'*':''),0,-r-20,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center',size:40})));H.leaf(ctx, "text", 'label', () => (H.text(ctx,'A '+A+' · Z '+Z,0,r+48,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center'})));H.leaf(ctx, "text", 'label', () => (H.text(ctx,'N = '+(A-Z),0,r+93,window.EXPLAIN.parts.progress(o.p || window.EXPLAIN.parts.build(o.p)),{align:'center',color:C.textDim})));}
  });}K.register('nucleus',{draw,valid,counts,particle});
})();
