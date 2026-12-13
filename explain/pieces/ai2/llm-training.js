/* EXPLAIN.llmTraining.draw(ctx,V,{p,t,alpha,labels,highlight,mode,stage})
   mode: 'overview' (default) | 'rlhf'. stage: integer selecting an emphasized
   step (0..2 overview; 0..5 RLHF); omitted means no automatic emphasis.
   highlight: pretrain/finetune/rlhf or preferences/reward/frozen/policy/
   responses/scores; may be a map of intensities. t drives data/reward flow.
   A common decoder-LM recipe and a classic reward-model RLHF loop, not every
   training method. No optimization, model or human judgments are simulated. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, H=EX.ai2, C=F.C;
  const selected=(o,key,i)=>Math.max(window.EXPLAIN.parts.hot(key, H.hi(o,key,i)),o.stage===i?1:0);
  function overview(ctx,o) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Training a language model',o)));
    const names=['Pre-training','Fine-tuning','RLHF'], keys=['pretrain','finetune','rlhf'];
    const labels=[['Text','Next-token loss'],['Demonstrations','Supervised loss'],['Preferences','Reward-guided RL']];
    names.forEach((name,i)=>{ const _partC1011 = window.EXPLAIN.parts.begin(ctx, keys[i], 'card', undefined); try {
      const x=70+i*390,p=window.EXPLAIN.parts.progress(H.part(o,i,3)),hi=selected(o,keys[i],i);
      const time=o.playTime, start=1.2+i*4.8, arrive=start+2.4;
      const update=H.easeAt(time,arrive,arrive+1);
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x,230,340,325,p,{fill:i===1?C.indigo:C.tealDk,highlight:hi})));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,x+170,235,x,176,name,undefined,p,hi?C.coral:C.amber)));
      window.EXPLAIN.parts.leaf(ctx, "paper", 'card', () => (H.paper(ctx,x+28,277,66,90,p)));
      window.EXPLAIN.parts.leaf(ctx, "model", 'mark', () => (H.model(ctx,x+227,323,p,o.t,hi,update)));
      window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[x+102,323],[x+162,323]],p,o.t,{phase:i*.2})));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.words(ctx,labels[i],x+170,451,p,{align:'center'})));
      if(i<2) window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[x+347,382],[x+375,382]],p,o.t,{phase:i*.3})));
      // Arrival strengthens six connections across both halves of the network.
      // The existing loss label pulses with the update; no loss is fabricated.
      // Each stage retains its changed weights as the single token moves on.
      window.EXPLAIN.parts.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:start,end:arrive,path:[[x+94,323],[x+177,323],[x+227,323]]}));
      window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,arrive,(arrive)+.3),[x+162,263,130,120]));
      window.EXPLAIN.parts.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,arrive,(arrive)+.3),[x+6,462,328,50]));
      window.EXPLAIN.parts.leaf(ctx,'weight-update','edge',()=>
        H.line(ctx,[[x+227,323],[x+277,351]],1,C.tealLt,2+4*update));
      // Transfer the updated model onward while the next training source stays
      // visible. Transfers and updates occupy disjoint intervals.
      if(i<2)window.EXPLAIN.parts.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:arrive+1,end:start+4.8,path:[[x+227,323],[x+277,351],[x+300,382],[x+375,382],[x+418,382],[x+418,323],[x+484,323]]}));
    } finally { window.EXPLAIN.parts.end(_partC1011); } });
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,['One common recipe for a decoder language model.','Simplified; stages and methods vary.'],o)));
  }
  function rlhf(ctx,o) {
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'RLHF: preferences, reward, then policy',o)));
    const xs=[70,470,870], names=['Human ranking','Fit reward model','Freeze scorer'];
    const keys=['preferences','reward','frozen','policy','responses','scores'];
    for(let i=0;i<3;i++) { const _partC1913 = window.EXPLAIN.parts.begin(ctx, keys[i], 'card', undefined); try {
      const p=window.EXPLAIN.parts.progress(H.part(o,i,6)),x=xs[i],hi=selected(o,keys[i],i);
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x,220,330,145,p,{fill:i===0?C.indigo:C.tealDk,highlight:hi})));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,o,x+165,225,x,168,names[i],undefined,p,hi?C.coral:C.amber)));
      if(i===0) {
        window.EXPLAIN.parts.leaf(ctx, "person", 'mark', () => (H.person(ctx,x+55,287,p)));
        window.EXPLAIN.parts.leaf(ctx, "a-b", 'label', () => (H.text(ctx,'A > B',x+204,310,p,{align:'center'})));
      } else {
        window.EXPLAIN.parts.leaf(ctx, "model", 'mark', () => (H.model(ctx,x+165,291,p,o.t,hi)));
        if(i===2) { // frozen weights: a small lock, not a safety/accuracy guarantee
          window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+260,287],[x+260,275],[x+280,275],[x+280,287]],p,C.blueLt,4)));
          window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x+251,287,38,32,p,{fill:C.indigo,color:C.blueLt})));
        }
      }
      if(i<2) window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[x+340,293],[x+382,293]],p,o.t,{phase:i*.2})));
    } finally { window.EXPLAIN.parts.end(_partC1913); } }
    const lower=['Policy','Responses','Reward scores'];
    for(let i=0;i<3;i++) { const _partC2730 = window.EXPLAIN.parts.begin(ctx, keys[i+3], 'card', undefined); try {
      const p=window.EXPLAIN.parts.progress(H.part(o,i+3,6)),x=xs[i],hi=selected(o,keys[i+3],i+3);
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (H.box(ctx,x,440,330,138,p,{fill:C.indigo,highlight:hi})));
      if(i===0) window.EXPLAIN.parts.leaf(ctx, "model", 'mark', () => (H.model(ctx,x+85,499,p,o.t,hi)));
      else if(i===1) { window.EXPLAIN.parts.leaf(ctx, "paper", 'card', () => (H.paper(ctx,x+25,462,52,68,p))); window.EXPLAIN.parts.leaf(ctx, "paper", 'card', () => (H.paper(ctx,x+50,474,52,68,p))); }
      else { // abstract score marks, not fabricated numerical rewards
        [28,47,64].forEach((w,j)=>window.EXPLAIN.parts.part(ctx, String('28-47-64-' + (j + 1)), 'group', () => (window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+25,478+j*22],[x+25+w,478+j*22]],p,C.amber,6))))));
      }
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.text(ctx,lower[i],x+(i===2?207:219),519,p,{align:'center'})));
      if(i<2) window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[x+340,509],[x+382,509]],p,o.t,{phase:i*.2})));
    } finally { window.EXPLAIN.parts.end(_partC2730); } }
    window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[1035,376],[1035,428]],window.EXPLAIN.parts.progress(H.part(o,5,6)),o.t,{active:true})));
    window.EXPLAIN.parts.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[1035,588],[1035,612],[235,612],[235,588]],window.EXPLAIN.parts.progress(H.part(o,5,6)),o.t,{color:C.amber})));
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,['RL update; a penalty limits drift from a reference policy.','Simplified classic RLHF; preferences are not truth.'],o)));
  }
  function draw(ctx,V,options) {
    const source=H.opts(options);
    // Preserve the separate RLHF illustration; the assigned page uses overview.
    H.draw(ctx,V,source.mode==='rlhf'?source:{...source,p:1,t:0,playTime:16*source.p},
      o=>o.mode==='rlhf'?rlhf(ctx,o):overview(ctx,o));
  }
  H.register('llmTraining',{draw});
})();
