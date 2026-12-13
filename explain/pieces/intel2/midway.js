/* EXPLAIN.midway.draw(ctx,V,{p,t,labels,highlight,alpha,step=3,
     steps=STEPS,title,subtitle,note}). A four-step evidence sequence, clockwise.
   step 0..3 controls the highlighted step and completed connecting arrows.
   Custom steps (max 4): {id,lines:[...],sub}; use for other evidence chains.
   This is not a decoding tool or a geographic map. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.intel2, C = F.C,K=EX.kit;
  const STEPS = [
    { id: 'partial', lines: ['Partial JN-25', 'recovery'], sub: 'U.S. Navy analysts' },
    { id: 'ruse', lines: ['Midway sends', 'water-shortage story'], sub: 'An unencrypted report' },
    { id: 'reply', lines: ['Japanese report:', '“AF” short of water'], sub: 'Intercepted message' },
    { id: 'confirm', lines: ['AF = Midway'], sub: 'Identification reinforced' },
  ];
  const POS = [[320, 290], [960, 290], [960, 515], [320, 515]];
  const PATHS = [[[555, 290], [725, 290]], [[960, 373], [960, 429]], [[725, 515], [555, 515]]];
  function draw(ctx, V, o) {
    H.scene(ctx, V, H.mechanism(o), s => {
      const steps = (Array.isArray(s.steps) ? s.steps : STEPS).filter(Boolean).slice(0, 4);
      const step = F.clamp(K.num(s.step, 3), 0, Math.max(0, steps.length - 1));
      H.heading(ctx, s, s.title || 'Midway · 1942', s.subtitle || 'Before the June battle: partial decrypts + a confirming ruse');
      PATHS.forEach((path, i) => { return window.EXPLAIN.parts.part(ctx,String('step-'+(i+1)+'-to-step-'+(i+2)),'edge',()=>{
        if (i >= steps.length - 1) return;
        const q = window.EXPLAIN.parts.progress(F.stagger(s.p, i + 1, 4)), completed = F.clamp(step - i);
        H.line(ctx, path, F.rgba(C.blueLt, 0.3), 3, F.ease.out(q), [6, 8]);
        window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, path, q * completed, { color: C.amber, width: 4 })));
        if (completed > 0) H.packet(ctx, path, s.t, q, i * 0.2);
      }); });
      steps.forEach((item, i) => { return window.EXPLAIN.parts.part(ctx,String(item.id),'group',()=>{
        const [x, y] = POS[i], active = Math.floor(step) === i || H.hit(s.highlight, item.id);
        H.part(ctx, s.p, i, 4, x, y, q => {
          const arrived=i===0?0:5+(i-1)*4.5, fill=i===0?1:H.effect(s.clock,arrived,arrived+1);
          const color=i%2?C.indigo:C.tealDk;
          if(fill<1) H.box(ctx,x-230,y-80,460,160,C.navy,active?C.coral:C.blueLt);
          if(fill>0 && fill<1){
            ctx.save();ctx.beginPath();ctx.rect(x-230,y-80,460*fill,160);ctx.clip();
            H.box(ctx,x-230,y-80,460,160,color,active?C.coral:C.blueLt);ctx.restore();
          }
          if(fill===1) H.box(ctx,x-230,y-80,460,160,color,active?C.coral:C.blueLt);
          H.dot(ctx, x - 202, y - 53, 8, active ? C.coral : C.tealLt);
           {
            const lines = Array.isArray(item.lines) ? item.lines.slice(0, 2) : [String(item.lines || '')];
            H.words(ctx, lines, x, y - (lines.length > 1 ? 28 : 6), q, { align: 'center', leading: 43 });
            if (item.sub) H.words(ctx, item.sub, x, y + 57, q, { align: 'center', color: C.textDim, weight: 400 });
          }
        });
      }); });
      PATHS.forEach((path,i)=>{
        if(i>=steps.length-1)return;
        window.EXPLAIN.parts.part(ctx,'step-'+(i+1)+'-to-step-'+(i+2),'edge',()=>{
          const start=2+i*4.5,end=5+i*4.5;
          // Travel, then pause while the receiving evidence card fills.
          EX.motion.mover(ctx,s.clock,{start:start,end:end,path:path,label:i===2?'AF':undefined});
        });
        const [x,y]=POS[i+1];
        window.EXPLAIN.parts.part(ctx,String(steps[i+1].id),'group',()=>EX.motion.arrival(ctx,F.seg(s.clock,5+i*4.5,(5+i*4.5)+.3),[x-230,y-80,460,160]));
      });
      // The callout identifies a claim, not an operational instruction.
      H.call(ctx, s, 'partial', 110, 230, 70, 181, 'Evidence sequence');
      H.note(ctx, s, s.note || 'Schematic sequence; JN-25 was only partly read.');
    });
  }
  EX.midway = { draw, STEPS }; window.EXPLAIN.parts.attach(EX.midway,'midway'); EX.pieces.midway = EX.midway;
})();
