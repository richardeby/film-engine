/* EXPLAIN.showTell.draw(ctx,V,{p,t,labels,alpha,highlight,title,note,example,
   pair:{tell,show,detail,kind}}). example: cold|nervous; custom pair optional.
   tell/show may contain explicit newlines (<=3 lines); detail is an exact phrase
   wholly within one show line. highlight: tell|show|detail or 0..2. labels:false keeps the Tell/Show panel names and example sentences;
   detail callouts, their underline/colour overlay, title and note hide. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.story, M = window.EXPLAIN.motion, C = F.C;
  const examples = {
    cold: { tell: 'The room was cold.', show: 'Mira cupped the mug.\nCold bit her fingertips\nthrough the thin gloves.', detail: 'Cold bit her fingertips', kind: 'Touch' },
    nervous: { tell: 'Jon was nervous.', show: 'Jon tapped the doorframe.\nHis keys rattled\nin his damp palm.', detail: 'His keys rattled', kind: 'Sound' },
  };
  function draw(ctx, V, o) { const s=K.state(H.mechanism(o),{labels:'boolean'});
    K.view(ctx,{view:V,alpha:s.alpha,skip:!R.build(s.p)||!s.alpha},()=>{
    R.leaf(ctx, "title", 'title', () => (H.heading(ctx, s, 'Show and tell: two useful tools', 'Telling compresses; showing invites inference. Neither is a rule.')));
    const original = Object.prototype.hasOwnProperty.call(examples, s.example) ? examples[s.example] : examples.cold, raw = H.options(s.pair);
    const pair = {}; ['tell', 'show', 'detail', 'kind'].forEach((key) => { pair[key] = H.str(raw[key], original[key]); });
    const p0 = R.progress(K.progress(s.p,{i:0,n:2,spread:.5})), p1 = R.progress(K.progress(s.p,{i:1,n:2,spread:.5}));
    R.leaf(ctx, "panel", 'card', () => (H.card(ctx, 55, 165, 525, 360, p0, C.blue, K.hot(s.highlight,{id:'tell',index:0}))));
    R.leaf(ctx, "panel", 'card', () => (H.card(ctx, 620, 165, 605, 360, p1, C.teal, K.hot(s.highlight,{id:'show',index:1}))));
     {
      R.leaf(ctx, "label-tell", 'label', () => (H.text(ctx, 'TELL', 88, 226, p0, { color: C.blueLt, size: 40 })));
      R.leaf(ctx, "label-show", 'label', () => (H.text(ctx, 'SHOW', 653, 226, p1, { color: C.tealLt, size: 40 })));
      R.leaf(ctx, "label", 'label', () => (H.lines(ctx, pair.tell, 88, 329, p0, { size: 38, weight: 400, step: 54 })));
      R.leaf(ctx, "label", 'label', () => (H.lines(ctx, pair.show, 653, 307, p1, { size: 38, weight: 400, step: 54 })));
      const rows = pair.show.split('\n');
      const row = pair.detail ? rows.findIndex((line) => line.includes(pair.detail)) : -1;
      if (s.labels && row >= 0) {
        ctx.save(); ctx.font = F.font(38, 400);
        const start = rows[row].indexOf(pair.detail), x = 653 + ctx.measureText(rows[row].slice(0, start)).width;
        const width = ctx.measureText(pair.detail).width, y = 307 + row * 54;
        const col = K.hot(s.highlight,{id:'detail',index:2}) ? C.coral : C.amber;
        const access=F.smooth(F.seg(s.clock,5,7));
        // The sentence and its callout are present first. Arrival selects the
        // sensory phrase by growing its existing underline and amber text.
        const detailPaint=fn=>{
          if(access>=1)return fn();
          ctx.save();ctx.beginPath();ctx.rect(x-2,y-45,(width+4)*access,60);ctx.clip();fn();ctx.restore();
        };
        R.leaf(ctx, "line", 'edge', () => detailPaint(() => K.path(ctx,{points:[[x, y + 8], [x + width, y + 8]],p:F.ease.out(p1),trim:true,stroke:col,width:4})));
        R.leaf(ctx, "label-pair-detail", 'label', () => detailPaint(() => H.text(ctx, pair.detail, x, y, p1, { size: 38, weight: 400, color: col })));
        R.leaf(ctx, "label-callout", 'label', () => (K.callout(ctx,{x:[x, y + 8][0],y:[x, y + 8][1],lx:100,ly:589,text:String(pair.kind + ' detail'),p:p1,t:s.t,labels:s.labels,color:C.tealLt, color: col })));
        ctx.restore();
        R.leaf(ctx, "detail-token", 'mark', () => {
          M.mover(ctx,s.clock,{start:1.5,end:8.3,position:t=> t<7.3
            ? M.moverPoint([[653,261],[635,261],[635,y+8]],F.smooth(F.seg(t,1.5,5)))
            : M.moverPoint([[635,y+8],[635,450],[x+60,475]],F.smooth(F.seg(t,7.3,8.3)))});
          M.arrival(ctx,F.seg(s.clock,5,5.3),[x-5,y-39,width+10,53]);
          // The return uses the empty gutter below the passage, carrying only the
          // already-authored sense name. It does not equate Show with Tell.
          M.mover(ctx,s.clock,{start:8.3,end:13.8,path:[[x+60,475],[x+60,540],[160,540]],label:pair.kind});
          M.arrival(ctx,F.seg(s.clock,13.8,13.8+.3),[88,550,300,60]);
        });
      }
    }
  }); }
  K.register('showTell',{draw, examples });
})();
