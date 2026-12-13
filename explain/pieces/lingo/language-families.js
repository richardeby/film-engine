/* EXPLAIN.languageFamilies.draw(ctx, V, o)
   Common options: p,t,alpha,labels,highlight (family/branch ID).
   mode:'families' (default) | 'indoEuropean'; page:0-based, 10 groups/page.
   data:[{id,label,examples:[string,...]}] replaces the library for either mode.
   Up to two example names per group. Forest in families mode: NO universal root.
   indoEuropean mode adds an explicitly Indo-European root and branch edges.
   Geometry is a schematic classification, not a time/depth/speaker-size scale. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const families = [
    { id: 'indoEuropean', label: 'Indo-European', examples: ['English', 'Hindi'] },
    { id: 'sinoTibetan', label: 'Sino-Tibetan', examples: ['Mandarin', 'Burmese'] },
    { id: 'afroAsiatic', label: 'Afro-Asiatic', examples: ['Arabic', 'Hausa'] },
    { id: 'nigerCongo', label: 'Niger-Congo', examples: ['Swahili', 'Yoruba'] },
    { id: 'austronesian', label: 'Austronesian', examples: ['Malay', 'Tagalog'] },
    { id: 'dravidian', label: 'Dravidian', examples: ['Tamil', 'Telugu'] },
    { id: 'turkic', label: 'Turkic', examples: ['Turkish', 'Kazakh'] },
    { id: 'uralic', label: 'Uralic', examples: ['Finnish', 'Hungarian'] },
    { id: 'austroasiatic', label: 'Austroasiatic', examples: ['Vietnamese', 'Khmer'] },
    { id: 'kraDai', label: 'Kra-Dai', examples: ['Thai', 'Lao'] },
    { id: 'japonic', label: 'Japonic', examples: ['Japanese', 'Okinawan'] },
    { id: 'koreanic', label: 'Koreanic', examples: ['Korean', 'Jeju'] },
    { id: 'utoAztecan', label: 'Uto-Aztecan', examples: ['Nahuatl', 'Hopi'] },
    { id: 'pamaNyungan', label: 'Pama-Nyungan', examples: ['Warlpiri', 'Pitjantjatjara'] },
  ];
  const indoEuropean = [
    { id: 'germanic', label: 'Germanic', examples: ['English', 'German'] },
    { id: 'italic', label: 'Italic > Romance', examples: ['Spanish', 'French'] },
    { id: 'baltoSlavic', label: 'Balto-Slavic', examples: ['Russian', 'Lithuanian'] },
    { id: 'indoIranian', label: 'Indo-Iranian', examples: ['Hindi', 'Persian'] },
    { id: 'celtic', label: 'Celtic', examples: ['Irish', 'Welsh'] },
    { id: 'hellenic', label: 'Hellenic', examples: ['Greek'] },
    { id: 'albanian', label: 'Albanian', examples: ['Albanian'] },
    { id: 'armenian', label: 'Armenian', examples: ['Armenian'] },
    { id: 'anatolian', label: 'Anatolian †', examples: ['Hittite †'] },
    { id: 'tocharian', label: 'Tocharian †', examples: ['Tocharian B †'] },
  ];
  function draw(ctx, V, options) {
    const o=K.state(H.mechanism(options, 'build', !options || (options.mode !== 'indoEuropean' && !options.page)));
    o.p=R.build(o.p);
    K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(o.p),scaleMin:0,
      skip:o.p<=0||o.alpha<=0||K.number(V?.s,{fallback:1})<=0},()=>{
      const ie = o.mode === 'indoEuropean', source = Array.isArray(o.data) ? o.data : ie ? indoEuropean : families;
      const clean = source.filter((d) => d && typeof d.label === 'string' && Array.isArray(d.examples));
      const lastPage = Math.max(0, Math.ceil(clean.length / 10) - 1);
      const page = F.clamp(Math.floor(K.number(o.page)), 0, lastPage), rows = clean.slice(page * 10, page * 10 + 10);
      H.heading(ctx, o, ie ? 'Indo-European: major branches' : 'Language families: a forest of trees',
        ie ? 'Selected examples; intermediate branches compressed' : 'Selected families and examples; no common root asserted');
      if (ie) {
        K.path(ctx,{points:[[640, 132], [640, 147], [42, 147], [42, 566]],p:F.ease.out(o.p),trim:true,part:H.pathPart});
        K.path(ctx,{points:[[640, 147], [650, 147], [650, 566]],p:F.ease.out(o.p),trim:true,part:H.pathPart});
        H.dot(ctx, 640, 132, 5 * F.ease.back(o.p), C.blueLt);
      }
      rows.forEach((d, i) => { return R.part(ctx,String(d.id),'group',()=>{
        const col = Math.floor(i / 5), row = i % 5, x = 62 + col * 608, y = 158 + row * 92;
        const q = R.progress(F.stagger(o.p, i, rows.length)), hi = K.hot(o.highlight,{id:d.id});
        // Independent descents: no route is drawn between unrelated families.
        const round=[0,2,7].indexOf(i), start=1.2+round*4.4;
        if (ie) K.path(ctx,{points:[[x - 20, y + 24], [x + 14, y + 24]],p:F.ease.out(q),trim:true,part:H.pathPart});
        H.item(ctx, o, i, rows.length, x, y, () => {
          H.box(ctx, 0, 0, 548, 84, col ? C.blue : C.teal, hi);
          K.path(ctx,{points:[[16, 24], [16, 63], [40, 63]],p:F.ease.out(q),trim:true,stroke:C.tealLt,width:2,part:H.pathPart});
          H.dot(ctx, 16, 24, 5, hi ? C.coral : C.tealLt);
          K.callout(ctx,{text:o.labels === false ? d.label.replace(/\s*†/g, '') : d.label,x:16,y:24,lx:42,ly:28,p:(Object.assign({}, o, { p: q })).p,t:(Object.assign({}, o, { p: q })).t,labels:(Object.assign({}, o, { p: q })).labels,color:C.tealLt,role:'name',part:{id:'callout',kind:'label',mode:'leaf'}, color: hi ? C.coral : C.tealLt });
          const examples=d.examples.slice(0,2).map(text => H.annotationEnabled(o, 'extinction-footnote') ? text : text.replace(/ †/g, ''));
          const active=round>=0 && Number.isFinite(o.clock);
          const complete=!active || o.clock>=start+(examples.length-1)*2.2+2.15;
          // Keep the original joined label (and its part ID) at the final pose.
          H.text(ctx, examples.join(' · '), 44, 73, q, { weight:400, color:complete?C.text:C.textDim });
          if(active) {
            ctx.save();ctx.font=F.font(36,400);
            examples.forEach((name,j)=>{
              const prefix=examples.slice(0,j).join(' · ')+(j?' · ':''), x=44+ctx.measureText(prefix).width;
              const width=ctx.measureText(name).width, depart=start+j*2.2, arrival=depart+1.5;
              // Each delivery starts at this family's root and ends inside one
              // language. There is never an edge or a transfer between families.
              (Number.isFinite(o.clock) && window.EXPLAIN.motion.mover(ctx,o.clock,{start:depart,end:arrival,sample:H.deliverySample(ctx,depart,arrival,[[16,24],[16,63],[x+width/2,63]],undefined)}));
              if(!complete && o.clock>arrival) {
                ctx.save();ctx.beginPath();ctx.rect(x-1,38,width+2,39);ctx.clip();
                F.label(ctx,examples.join(' · '),44,73,q,{size:36,weight:400,shadow:false,
                  color:H.resultColor(o.clock,arrival)});ctx.restore();
              }
              (Number.isFinite(o.clock) && window.EXPLAIN.motion.arrival(ctx,F.seg(o.clock,arrival,(arrival)+.3),[x-5,38,width+10,44]));
              H.receipt(ctx,o.clock,arrival,x,80,width);
            });
            ctx.restore();
          }
        });
      }); });
      H.note(ctx, o, ie ? '† Extinct branches / languages. Lengths do not encode age.'
        : 'Not exhaustive. Internal subgrouping can be disputed.', 680);
    });
  }
  K.register('languageFamilies',{ draw, families, indoEuropean });
})();
