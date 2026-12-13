/* EXPLAIN.inputPractice.draw(ctx, V, o)
   p,t,alpha,labels,highlight ('input'|'output'|'feedback'), phase:0..1 optional
   holds the travelling practice cue; otherwise t drives it. The cue is a visual
   reading guide, not a measured learning rate. nodes:[{id,label,lines:[...]}]
   replaces the 3 nodes; theory:[line,line] replaces the two-line theory caption.
   Krashen's i+1 is marked as a hypothesis. The loop additionally draws on output
   and interaction research; it is NOT a diagram of Krashen's theory alone. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const nodes = [
    { id: 'input', label: 'Input', lines: ['listen / read', 'understand meaning'] },
    { id: 'output', label: 'Output', lines: ['speak / write', 'try expressing meaning'] },
    { id: 'feedback', label: 'Feedback', lines: ['notice / clarify / revise'] },
  ];
  const positions = [[300, 275], [980, 275], [640, 493]];
  const paths = [[[520, 275], [610, 259], [760, 275]], [[980, 358], [972, 445], [866, 493]], [[414, 493], [310, 445], [300, 358]]];
  function draw(ctx, V, options) {
    const o=K.state(H.mechanism(options, 'time', true));
    o.p=R.build(o.p);
    K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(o.p),scaleMin:0,
      skip:o.p<=0||o.alpha<=0||K.number(V?.s,{fallback:1})<=0},()=>{
      H.heading(ctx, o, 'Input, output, feedback', 'A learning loop: input + output + interaction research');
      const data = (Array.isArray(o.nodes) ? o.nodes : nodes).filter((d) => d && typeof d.label === 'string' && Array.isArray(d.lines)).slice(0, 3);
      // Two complete practice rounds. Arrival triggers the receiving activity;
      // there is no score or implied learning-rate measurement.
      const arrivals=[[],[],[]];
      for(let round=0;round<2;round++)for(let edge=0;edge<3;edge++)
        arrivals[(edge+1)%3].push(1.1+round*6.6+edge*2.2+1.2);
      paths.forEach((pts, i) => { return R.part(ctx,String(['input-to-notice','notice-to-practice','practice-to-input'][i]),'edge',()=>{
        const q = R.progress(F.stagger(o.p, i, 3));
        R.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, pts, F.ease.out(q), { color: C.tealLt, width: 4 })));
        R.leaf(ctx,String("spark"),'mark',()=> {
          for(let round=0;round<2;round++) {
            const start=1.1+round*6.6+i*2.2;
            (Number.isFinite(o.clock) && window.EXPLAIN.motion.mover(ctx,o.clock,{start:start,end:start+1.2,sample:H.deliverySample(ctx,start,start+1.2,pts,i===2?'revise':undefined)}));
          }
        });
      }); });
      data.forEach((d, i) => R.part(ctx,String(d.id),'group',()=> (H.item(ctx, o, i, data.length, positions[i][0], positions[i][1], (q) => {
        const hi = K.hot(o.highlight,{id:d.id});
        H.box(ctx, -214, -75, 428, 150, i === 1 ? C.blue : C.teal, hi);
        H.dot(ctx, -188, -46, 5, C.amber);
        R.leaf(ctx,String("glow"),'mark',()=> {
          arrivals[i].forEach(at=>(Number.isFinite(o.clock) && window.EXPLAIN.motion.arrival(ctx,F.seg(o.clock,at,(at)+.3),[-214,-75,428,150])));
        });
        {
          H.text(ctx, d.label, 0, -28, q, { size: 42, align: 'center' });
          d.lines.slice(0, 2).forEach((s, j) => R.part(ctx,String(s),'group',()=> ((H.text(ctx, s, 0, 19 + j * 43, q, { align: 'center', weight: 400, color: C.textDim })))));
        }
        arrivals[i].forEach(at=>H.receipt(ctx,o.clock,at,-175,65,350));
      }))));
      K.callout(ctx,{text:'Meaning first',x:300,y:200,lx:78,ly:163,p:o.p,t:o.t,labels:o.labels,color:C.tealLt,part:{id:'callout',kind:'label',mode:'leaf'}});
      const theory = Array.isArray(o.theory) ? o.theory : [
        'Krashen’s input hypothesis: i + 1',
        'Understand language a little beyond your current level.',
      ];
      if (o.labels) theory.slice(0, 2).forEach((s, i) => R.part(ctx,String(s),'group',()=> (H.text(ctx, s, 56, 624 + i * 52, o.p,
        { color: i ? C.textDim : C.amberCore, weight: i ? 400 : 600 }))));
    });
  }
  K.register('inputPractice',{ draw, nodes });
})();
