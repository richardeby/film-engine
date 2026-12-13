/* EXPLAIN.aiSafety.draw(ctx,V,{p,t,alpha,labels,highlight,mode,perturb,outputs})
   mode: 'overview' (default) | 'robustness'. highlight: alignment/robustness/
   interpretability (or row index in robustness mode). perturb: 0..1, default
   1, intensity of a changed toy pixel. outputs: two short supplied class
   labels, default A/B. No classifier is executed; the counterexample is
   illustrative. Aims and tests are not certifications or policy claims. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.ai2, C=F.C;
  function patch(ctx,x,y,p,change,broad=false) { p=window.EXPLAIN.parts.progress(p);
    for(let r=0;r<4;r++) for(let c=0;c<4;c++) { const _partC635 = window.EXPLAIN.parts.begin(ctx, 'pixel-'+r+'-'+c, 'cell', undefined); try {
      const base=r===c||r+c===3?C.tealLt:C.tealDk;
      const altered=broad ? r!==c&&r+c!==3 : r===1&&c===2;
      const color=altered?F.mixHex(base,C.coral,change):base;
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x+c*25,y+r*25,20,20,window.EXPLAIN.parts.progress(F.stagger(p,r*4+c,16,.25)),{fill:color,color,faint:false})));
    } finally { window.EXPLAIN.parts.end(_partC635); } }
  }
  function overview(ctx,o) {
    // One inspection travels through all three lenses, with a quiet opening.
    // Each effect starts at arrival; later lenses remain still until visited.
    const time=o.playTime,stage=()=>1;
    const aligned=H.easeAt(time,2.8,4.1);
    const change=H.unit(o.perturb,1)*H.easeAt(time,6.8,8.2);
    const inspect=H.easeAt(time,11,12.6),lit=H.easeAt(time,13.3,14.1);
    const lens=[F.lerp(1122,1028,inspect),F.lerp(386,351,inspect)];
    const legs=[
      [1.2,2.8,[[125,293],[125,303],[159,303],[159,348],[298,348]]],
      [4.5,6.8,[[298,348],[298,225],[553,225],[553,280],[726,280]]],
      [8.8,11,[[726,280],[837,280],[837,596],[1195,596],[1195,459]]],
      [11,12.6,[[1195,459],[1101,424]]],
      [12.6,13.3,[[1101,424],[1063,386],[1028,351]]]
    ];
    const position=sample=>{
      let at=legs[0][2][0];
      for(const [start,end,points] of legs){
        if(sample<start)return at;
        if(sample<end)return EX.motion.moverPoint(points,H.easeAt(sample,start,end));
        at=points[points.length-1];
      }
      return at;
    };
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'AI safety: three useful lenses',{...o,p:stage(0,.10)>0?1:0})));
    const keys=['alignment','robustness','interpretability'],names=['Alignment','Robustness','Interpretability'];
    const captions=[['Match intended','behavior'],['Handle changed','conditions'],['Study internal','mechanisms']];
    keys.forEach((key,i)=>{ const _partC1198 = window.EXPLAIN.parts.begin(ctx, key, 'card', undefined); try {
      const x=60+i*410,p=window.EXPLAIN.parts.progress(stage(...[[.12,.23],[.38,.48],[.68,.77]][i])),hi=window.EXPLAIN.parts.hot(key, H.hi(o,key,i));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x,245,340,327,p>=1/2.05?1:p,{fill:i===1?C.indigo:C.tealDk,highlight:hi})));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,x+170,249,x,187,names[i],undefined,p,hi?C.coral:C.amber)));
      if(i===0) {
        window.EXPLAIN.parts.leaf(ctx, "person", 'mark', () => (H.person(ctx,x+65,348,p)));
        window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[x+99,348],[x+154,348]],stage(.24,.33),o.t)));
        window.EXPLAIN.parts.leaf(ctx, "model", 'mark', () => {
          H.model(ctx,x+238,348,stage(.24,.33),o.t,hi);
          // An output moves 114px into the intended target, rather than a tiny pulse.
          const outputX=F.lerp(x+136,x+250,aligned);
          H.line(ctx,[[x+238,388],[outputX,423]],1,C.blueLt,2);
          H.dot(ctx,outputX,423,14,F.mixHex(C.coral,C.tealLt,aligned));
        });
        window.EXPLAIN.parts.leaf(ctx,'intended-target','mark',()=>{
          H.line(ctx,[[x+65,382],[x+65,423],[x+225,423]],1,C.tealLt,2,[5,6]);
          ctx.save();ctx.strokeStyle=C.tealLt;ctx.lineWidth=3;
          ctx.beginPath();ctx.arc(x+250,423,23,0,F.TAU);ctx.stroke();ctx.restore();
        });
        window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,2.8,(2.8)+.3),[x+174,294,128,108]));
      } else if(i===1) {
        patch(ctx,x+36,301,p,0); patch(ctx,x+209,301,stage(.53,.63),change,true);
        window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[x+145,351],[x+194,351]],stage(.50,.57),o.t)));
        // Both output checks are present initially and remain exactly unchanged.
        window.EXPLAIN.parts.leaf(ctx,'same-response','mark',()=>{
          for(const cx of [x+83,x+256])H.line(ctx,[[cx-16,419],[cx-4,431],[cx+20,407]],1,C.tealLt,5);
          H.text(ctx,'Same response',x+170,465,1,{align:'center',size:36,color:C.tealLt});
        });
        window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,6.8,(6.8)+.3),[x+201,293,111,111]));
      } else {
        window.EXPLAIN.parts.leaf(ctx, "model", 'mark', () => {
          H.model(ctx,x+148,351,p,o.t,hi);
        });
        ctx.save();ctx.globalAlpha*=F.ease.out(stage(.79,.86));ctx.strokeStyle=C.blueLt;ctx.lineWidth=5;
        ctx.beginPath();ctx.arc(lens[0],lens[1],49,0,F.TAU);window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));ctx.restore();
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[lens[0]+36,lens[1]+36],[lens[0]+73,lens[1]+73]],stage(.79,.86),C.blueLt,8)));
        window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,11,(11)+.3),[lens[0]-54,lens[1]-54,108,108]));
        window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,13.3,(13.3)+.3),[x+117,320,62,62]));
      }
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.words(ctx,captions[i],x+170,504,stage(...[[.25,.34],[.54,.64],[.79,.87]][i]),{align:'center'}))));
    } finally { window.EXPLAIN.parts.end(_partC1198); } });
    // One persistent carrier, including stationary pauses. Its final position
    // merges into the illuminated node; nothing disappears to restart a probe.
    {
      const owner=time<4.5?'alignment':time<8.8?'robustness':'interpretability';
      window.EXPLAIN.parts.fragment(ctx,owner,'card',null,()=>{
        window.EXPLAIN.parts.leaf(ctx,'causal-token','mark',()=>{
          const scale=16/Math.max(14,H.num(o.duration,16));
          // Shared token diameter stays fixed as its color joins the lit node.
          EX.motion.mover(ctx,time,{start:-.25*scale,position:sample=>position(Math.max(0,sample)),
            trail:.25*scale,color:F.mixHex(C.amber,C.amberCore,lit)});
        });
      });
    }
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,['Simplified aims; methods and trade-offs vary.','No single check establishes safety.'],{...o,p:stage(.91,.99)>0?1:0})));
  }
  function robustness(ctx,o) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Robustness: testing an input change',o)));
    const outputs=Array.isArray(o.outputs)&&o.outputs.length>=2?o.outputs.slice(0,2).map(s=>H.str(s,'?')):['A','B'];
    const change=H.unit(o.perturb,1);
    for(let i=0;i<2;i++) { const _partC2472 = window.EXPLAIN.parts.begin(ctx, i?'changed-input':'original-input', 'group', undefined); try {
      const y=245+i*237,p=window.EXPLAIN.parts.progress(H.part(o,i,2));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,80,y-54,300,144,p,{fill:C.tealDk,highlight:window.EXPLAIN.parts.hot('input'+i, H.hi(o,'input'+i,i))})));
      patch(ctx,183,y-30,p,i?change:0);
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[400,y+18],[525,y+18]],p,o.t,{phase:i*.25})));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,545,y-54,230,144,p,{fill:C.indigo})));
      window.EXPLAIN.parts.leaf(ctx, "model", 'mark', () => (H.model(ctx,660,y+18,p,o.t)));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[795,y+18],[920,y+18]],p,o.t,{phase:i*.25})));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,940,y-54,260,144,p,{fill:C.tealDk,highlight:i===1&&change>0},()=>{
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,change===0&&i===1?outputs[0]:outputs[i],130,91,1,{size:48,align:'center'})));
      })));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,95,y-32,80,y-82,i?'Changed input':'Original input',undefined,p,i?C.coral:C.amber)));
    } finally { window.EXPLAIN.parts.end(_partC2472); } }
    { window.EXPLAIN.parts.leaf(ctx, "same-model", 'label', () => (H.text(ctx,'Same model',660,146,window.EXPLAIN.parts.progress(o.p),{align:'center'}))); window.EXPLAIN.parts.leaf(ctx, "class-label", 'label', () => (H.text(ctx,'Class label',1070,146,window.EXPLAIN.parts.progress(o.p),{align:'center'}))); }
    const differs=change>0&&outputs[0]!==outputs[1];
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,[differs?'Toy failure: a changed input flips the class label.':'Toy example: both inputs keep the same class label.',
      'Illustrative outputs; this is not a measured classifier.'],o)));
  }
  function draw(ctx,V,options) { H.draw(ctx,V,options,o=>o.mode==='robustness'?robustness(ctx,o):overview(ctx,H.calm(o))); }
  H.register('aiSafety',{draw});
})();
