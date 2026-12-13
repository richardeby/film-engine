/* EXPLAIN.llmTraining.draw(ctx,V,{p,t,alpha,labels,highlight,mode,stage})
   mode: 'overview' (default) | 'rlhf'. stage: integer selecting an emphasized
   step (0..2 overview; 0..5 RLHF); omitted means no automatic emphasis.
   highlight: pretrain/finetune/rlhf or preferences/reward/frozen/policy/
   responses/scores; may be a map of intensities. t drives data/reward flow.
   A common decoder-LM recipe and a classic reward-model RLHF loop, not every
   training method. No optimization, model or human judgments are simulated. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.ai2, C=F.C;
  const selected=(o,key,i)=>Math.max(R.hot(key, K.hot(o.highlight,{id:key,index:i,arrays:'map'})),o.stage===i?1:0);
  function overview(ctx,o) {
    R.leaf(ctx, "title", 'title', () => (H.title(ctx,'Training a language model',o)));
    const names=['Pre-training','Fine-tuning','RLHF'], keys=['pretrain','finetune','rlhf'];
    const labels=[['Text','Next-token loss'],['Demonstrations','Supervised loss'],['Preferences','Reward-guided RL']];
    names.forEach((name,i)=>{ const _partC1011 = R.begin(ctx, keys[i], 'card', undefined); try {
      const x=70+i*390,p=R.progress(K.progress(o.p,{i,n:3,spread:.48,resolve:'none'})),hi=selected(o,keys[i],i);
      const time=o.playTime, start=1.2+i*4.8, arrive=start+2.4;
      const update=H.easeAt(time,arrive,arrive+1);
      R.leaf(ctx, "box", 'card', () => (H.box(ctx,x,230,340,325,p,{fill:i===1?C.indigo:C.tealDk,highlight:hi})));
      R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{x:x+170,y:235,lx:x,ly:176,text:name,sub:undefined,p:R.progress(p),color:hi?C.coral:C.amber,t:o.t,labels:o.labels,role:'name',bare:{sub:false},part:{id:'caption',kind:'label',mode:'leaf'}})));
      R.leaf(ctx, "paper", 'card', () => (H.paper(ctx,x+28,277,66,90,p)));
      R.leaf(ctx, "model", 'mark', () => (H.model(ctx,x+227,323,p,o.t,hi,update)));
      R.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[x+102,323],[x+162,323]],p,o.t,{phase:i*.2})));
      R.leaf(ctx, "caption", 'label', () => (H.words(ctx,labels[i],x+170,451,p,{align:'center'})));
      if(i<2) R.leaf(ctx, "flow", 'edge', () => (H.rail(ctx,[[x+347,382],[x+375,382]],p,o.t,{phase:i*.3})));
      // Arrival strengthens six connections across both halves of the network.
      // The existing loss label pulses with the update; no loss is fabricated.
      // Each stage retains its changed weights as the single token moves on.
      R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:start,end:arrive,path:[[x+94,323],[x+177,323],[x+227,323]]}));
      R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,arrive,(arrive)+.3),[x+162,263,130,120]));
      R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,arrive,(arrive)+.3),[x+6,462,328,50]));
      R.leaf(ctx,'weight-update','edge',()=>
        H.line(ctx,[[x+227,323],[x+277,351]],1,C.tealLt,2+4*update));
      // Transfer the updated model onward while the next training source stays
      // visible. Transfers and updates occupy disjoint intervals.
      if(i<2)R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:arrive+1,end:start+4.8,path:[[x+227,323],[x+277,351],[x+300,382],[x+375,382],[x+418,382],[x+418,323],[x+484,323]]}));
    } finally { R.end(_partC1011); } });
    R.leaf(ctx, "note", 'label', () => (H.note(ctx,['One common recipe for a decoder language model.','Simplified; stages and methods vary.'],o)));
  }
  function rlhf(ctx,o) {
    R.leaf(ctx, "title", 'title', () => (H.title(ctx,'RLHF: preferences, reward, then policy',o)));
    const xs=[70,470,870], names=['Human ranking','Fit reward model','Freeze scorer'];
    const keys=['preferences','reward','frozen','policy','responses','scores'];
    for(let i=0;i<3;i++) { const _partC1913 = R.begin(ctx, keys[i], 'card', undefined); try {
      const p=R.progress(K.progress(o.p,{i,n:6,spread:.48,resolve:'none'})),x=xs[i],hi=selected(o,keys[i],i);
      R.leaf(ctx, "box", 'card', () => (H.box(ctx,x,220,330,145,p,{fill:i===0?C.indigo:C.tealDk,highlight:hi})));
      R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{x:x+165,y:225,lx:x,ly:168,text:names[i],sub:undefined,p:R.progress(p),color:hi?C.coral:C.amber,t:o.t,labels:o.labels,role:'name',bare:{sub:false},part:{id:'caption',kind:'label',mode:'leaf'}})));
      if(i===0) {
        R.leaf(ctx, "person", 'mark', () => (H.person(ctx,x+55,287,p)));
        R.leaf(ctx, "a-b", 'label', () => (H.text(ctx,'A > B',x+204,310,p,{align:'center'})));
      } else {
        R.leaf(ctx, "model", 'mark', () => (H.model(ctx,x+165,291,p,o.t,hi)));
        if(i===2) { // frozen weights: a small lock, not a safety/accuracy guarantee
          R.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+260,287],[x+260,275],[x+280,275],[x+280,287]],p,C.blueLt,4)));
          R.leaf(ctx, "box", 'card', () => (H.box(ctx,x+251,287,38,32,p,{fill:C.indigo,color:C.blueLt})));
        }
      }
      if(i<2) R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[x+340,293],[x+382,293]],p,o.t,{phase:i*.2})));
    } finally { R.end(_partC1913); } }
    const lower=['Policy','Responses','Reward scores'];
    for(let i=0;i<3;i++) { const _partC2730 = R.begin(ctx, keys[i+3], 'card', undefined); try {
      const p=R.progress(K.progress(o.p,{i:i+3,n:6,spread:.48,resolve:'none'})),x=xs[i],hi=selected(o,keys[i+3],i+3);
      R.leaf(ctx, "box", 'card', () => (H.box(ctx,x,440,330,138,p,{fill:C.indigo,highlight:hi})));
      if(i===0) R.leaf(ctx, "model", 'mark', () => (H.model(ctx,x+85,499,p,o.t,hi)));
      else if(i===1) { R.leaf(ctx, "paper", 'card', () => (H.paper(ctx,x+25,462,52,68,p))); R.leaf(ctx, "paper", 'card', () => (H.paper(ctx,x+50,474,52,68,p))); }
      else { // abstract score marks, not fabricated numerical rewards
        [28,47,64].forEach((w,j)=>R.part(ctx, String('28-47-64-' + (j + 1)), 'group', () => (R.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[x+25,478+j*22],[x+25+w,478+j*22]],p,C.amber,6))))));
      }
      R.leaf(ctx, "caption", 'label', () => (H.text(ctx,lower[i],x+(i===2?207:219),519,p,{align:'center'})));
      if(i<2) R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[x+340,509],[x+382,509]],p,o.t,{phase:i*.2})));
    } finally { R.end(_partC2730); } }
    R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[1035,376],[1035,428]],R.progress(K.progress(o.p,{i:5,n:6,spread:.48,resolve:'none'})),o.t,{active:true})));
    R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[1035,588],[1035,612],[235,612],[235,588]],R.progress(K.progress(o.p,{i:5,n:6,spread:.48,resolve:'none'})),o.t,{color:C.amber})));
    R.leaf(ctx, "note", 'label', () => (H.note(ctx,['RL update; a penalty limits drift from a reference policy.','Simplified classic RLHF; preferences are not truth.'],o)));
  }
  function draw(ctx,V,options) {
    const source=K.state(options);
    // Preserve the separate RLHF illustration; the assigned page uses overview.
    const o=K.state(source.mode==='rlhf'?source:{...source,p:1,t:0,playTime:16*source.p});
    K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(R.progress(o.p))||!o.alpha},()=>{o.mode==='rlhf'?rlhf(ctx,o):overview(ctx,o);});
  }
  K.register('llmTraining',{draw});
})();
