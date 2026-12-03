/* EXPLAIN.aiSafety.draw(ctx,V,{p,t,alpha,labels,highlight,mode,perturb,outputs})
   mode: 'overview' (default) | 'robustness'. highlight: alignment/robustness/
   interpretability (or row index in robustness mode). perturb: 0..1, default
   1, intensity of a changed toy pixel. outputs: two short supplied class
   labels, default A/B. No classifier is executed; the counterexample is
   illustrative. Aims and tests are not certifications or policy claims. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.ai2, C=F.C;
  function patch(ctx,x,y,p,change) { p=window.EXPLAIN.parts.progress(p);
    for(let r=0;r<4;r++) for(let c=0;c<4;c++) { const _partC635 = window.EXPLAIN.parts.begin(ctx, 'pixel-'+r+'-'+c, 'cell', undefined); try {
      const base=r===c||r+c===3?C.tealLt:C.tealDk;
      const color=r===1&&c===2?F.mixHex(base,C.coral,change):base;
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x+c*25,y+r*25,20,20,window.EXPLAIN.parts.progress(F.stagger(p,r*4+c,16,.25)),{fill:color,color,faint:false})));
    } finally { window.EXPLAIN.parts.end(_partC635); } }
  }
  function overview(ctx,o) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'AI safety: three useful lenses',o)));
    const keys=['alignment','robustness','interpretability'],names=['Alignment','Robustness','Interpretability'];
    const captions=[['Match intended','behavior'],['Handle changed','conditions'],['Study internal','mechanisms']];
    keys.forEach((key,i)=>{ const _partC1198 = window.EXPLAIN.parts.begin(ctx, key, 'card', undefined); try {
      const x=60+i*410,p=window.EXPLAIN.parts.progress(H.part(o,i,3)),hi=window.EXPLAIN.parts.hot(key, H.hi(o,key,i));
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x,245,340,327,p,{fill:i===1?C.indigo:C.tealDk,highlight:hi})));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,x+170,249,x,187,names[i],undefined,p,hi?C.coral:C.amber)));
      if(i===0) {
        window.EXPLAIN.parts.leaf(ctx, "person", 'mark', () => (H.person(ctx,x+65,348,p)));
        window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[x+99,348],[x+154,348]],p,o.t)));
        window.EXPLAIN.parts.leaf(ctx, "model", 'mark', () => (H.model(ctx,x+238,348,p,o.t,hi)));
      } else if(i===1) {
        patch(ctx,x+36,301,p,0); patch(ctx,x+209,301,p,H.unit(o.perturb,1));
        window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[x+145,351],[x+194,351]],p,o.t)));
      } else {
        window.EXPLAIN.parts.leaf(ctx, "model", 'mark', () => (H.model(ctx,x+148,351,p,o.t,hi)));
        ctx.save();ctx.globalAlpha*=F.ease.out(p);ctx.strokeStyle=C.blueLt;ctx.lineWidth=5;
        ctx.beginPath();ctx.arc(x+183,341,49,0,F.TAU);window.EXPLAIN.parts.leaf(ctx, "outline", 'mark', () => (ctx.stroke()));ctx.restore();
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+219,377],[x+256,414]],p,C.blueLt,8)));
      }
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.words(ctx,captions[i],x+170,486,p,{align:'center'}))));
    } finally { window.EXPLAIN.parts.end(_partC1198); } });
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,['Simplified aims; methods and trade-offs vary.','No single check establishes safety.'],o)));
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
  function draw(ctx,V,options) { H.draw(ctx,V,options,o=>o.mode==='robustness'?robustness(ctx,o):overview(ctx,o)); }
  H.register('aiSafety',{draw});
})();
