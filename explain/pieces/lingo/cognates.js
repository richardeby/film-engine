/* EXPLAIN.cognates.draw(ctx, V, o)
   p,t,alpha,labels,highlight (language ID or pair ID).
   mode:'cognates' | 'falseFriends'.
   family:[{id,language,word}] (max 4), ancestor:'Shared inherited origin',
   meaning:'mother'; pairs:[{id,left,leftMeaning,right,rightMeaning,language}]
   (max 3). Etymological links are undirected: animation is reveal, not borrowing.
   Inherited cognates shown; false friends need not be etymologically unrelated.
   Word forms stay visible when labels:false. Meanings are selected senses only. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const family = [
    { id: 'en', language: 'English', word: 'mother' }, { id: 'es', language: 'Spanish', word: 'madre' },
    { id: 'fr', language: 'French', word: 'mère' }, { id: 'de', language: 'German', word: 'Mutter' },
  ];
  const pairs = [
    { id: 'actual', left: 'actual', leftMeaning: 'real', right: 'actual', rightMeaning: 'current', language: 'Spanish' },
    { id: 'library', left: 'library', leftMeaning: 'a lending library', right: 'librairie', rightMeaning: 'bookshop', language: 'French' },
    { id: 'gift', left: 'gift', leftMeaning: 'present', right: 'Gift', rightMeaning: 'poison', language: 'German' },
  ];
  function draw(ctx, V, options) {
    const o=K.state(H.mechanism(options, 'build', !options || options.mode !== 'falseFriends'));
    o.p=R.build(o.p);
    K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(o.p),scaleMin:0,
      skip:o.p<=0||o.alpha<=0||K.number(V?.s,{fallback:1})<=0},()=>{
      if (o.mode === 'falseFriends') {
        H.heading(ctx, o, 'False friends: similar form, different meanings', 'Selected common senses; context still matters');
        const data = (Array.isArray(o.pairs) ? o.pairs : pairs).filter((d) => d && d.id).slice(0, 3);
        data.forEach((d, i) => R.part(ctx,String(d.id),'group',()=> (H.item(ctx, o, i, data.length, 56, 161 + i * 153, (q) => {
          H.box(ctx, 0, 0, 1168, 139, i % 2 ? C.blue : C.teal, K.hot(o.highlight,{id:d.id}));
          {
            H.text(ctx, 'English', 26, 43, q, { color: C.textDim });
            H.text(ctx, d.language, 655, 43, q, { color: C.textDim });
          }
          H.text(ctx, d.left, 400, 52, q, { size: 48, align: 'center' });
          H.text(ctx, '≠', 590, 87, q, { size: 48, color: C.coral, align: 'center' });
          H.text(ctx, d.right, 970, 52, q, { size: 48, align: 'center' });
          {
            H.text(ctx, d.leftMeaning, 310, 113, q, { align: 'center', weight: 400 });
            H.text(ctx, d.rightMeaning, 930, 113, q, { align: 'center', weight: 400 });
          }
        }))));
        if (data.length) K.callout(ctx,{text:'Check the sense',x:1200,y:161 + (data.length - 1) * 153 + 139,lx:820,ly:635,p:o.p,t:o.t,labels:o.labels,color:C.tealLt,part:{id:'callout',kind:'label',mode:'leaf'}, color: C.coral });
        H.note(ctx, o, 'A false friend can also be a historical cognate.');
      } else {
        H.heading(ctx, o, 'Cognates: related through a shared history', 'These words inherited a common ancestral form');
        const data = (Array.isArray(o.family) ? o.family : family).filter((d) => d && typeof d.word === 'string').slice(0, 4);
        K.callout(ctx,{text:o.ancestor || 'Shared inherited origin',x:640,y:194,lx:410,ly:167,p:o.p,t:o.t,labels:o.labels,color:C.tealLt,role:'name',part:{id:'callout',kind:'label',mode:'leaf'}});
        data.forEach((d, i) => { return R.part(ctx,String(d.id),'group',()=>{
          const x = 640 + (i - (data.length - 1) / 2) * 300, q = R.progress(F.stagger(o.p, i, data.length));
          K.path(ctx,{points:[[640, 194], [640, 230], [x, 230], [x, 301]],p:F.ease.out(q),trim:true,part:H.pathPart});
          H.item(ctx, o, i, data.length, x, 382, () => {
            H.box(ctx, -134, -81, 268, 180, i % 2 ? C.blue : C.teal, K.hot(o.highlight,{id:d.id}));
            H.text(ctx, d.language, 0, -29, q, { align: 'center', color: C.textDim });
            H.text(ctx, d.word, 0, 43, q, { size: 48, align: 'center', color:H.resultColor(o.clock,3.5+i*3.2) });
            (Number.isFinite(o.clock) && window.EXPLAIN.motion.arrival(ctx,F.seg(o.clock,3.5+i*3.2,(3.5+i*3.2)+.3),[-130,-77,260,172]));
            H.receipt(ctx,o.clock,3.5+i*3.2,-106,67,212);
          });
        }); });
        // Every inherited word comes from the common origin, never another leaf.
        data.forEach((d,i)=>R.part(ctx,String(d.id),'group',()=>{
          const x=640+(i-(data.length-1)/2)*300,start=1.2+i*3.2;
          (Number.isFinite(o.clock) && window.EXPLAIN.motion.mover(ctx,o.clock,{start:start,end:start+1.6,sample:H.deliverySample(ctx,start,start+1.6,[[640,194],[640,230],[x,230],[x,278]],undefined)}));
          (Number.isFinite(o.clock) && window.EXPLAIN.motion.mover(ctx,o.clock,{start:start+1.6,end:start+2.3,sample:H.deliverySample(ctx,start+1.6,start+2.3,[[x,278],[x,301]],d.word)}));
        }));
        if (o.labels) H.text(ctx, 'Shared meaning here: “' + (o.meaning || 'mother') + '”', 640, 560, o.p, { align: 'center', color: C.amberCore });
        H.note(ctx, o, 'Simplified tree: intermediate ancestors are omitted.');
      }
    });
  }
  K.register('cognates',{ draw, family, pairs });
})();
