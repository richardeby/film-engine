/* EXPLAIN.lungs.draw(ctx,V,{p=1,t=0,alpha=1,labels=true,highlight,
   mode:'airways'|'exchange',breath:0..1,airflow:'in'|'out'|'none',exchange=1}). breath overrides a slow
   0..1 breathing cycle. In airway mode 0 is smaller and 1 expanded. exchange
   controls gas-particle speed (0 pauses). Gas motion has the correct net
   directions; diffusion is actually random. Highlights: trachea,bronchi,
   bronchioles,alveoli,capillary,oxygen,carbonDioxide,barrier.
   Simplified human airways; inset is a greatly enlarged single alveolus. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, B=EX.bio, C=F.C,K=EX.kit;
  function airways(ctx,V,o) {
    const breath=K.unit(o.breath,0.5-0.5*Math.cos(o.t*1.4));
    B.begin(ctx,V,o);
    for(const side of [-1,1]) window.EXPLAIN.parts.items(ctx, String('region-1'), 'region', 0, () => (B.part(ctx,o,0,5,side*120,30,()=>{
      const e=1+breath*0.025;
      window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (B.shape(ctx,[[side*45,-150],[side*155,-170],[side*240,-40],[side*260,155],
        [side*150,195*e],[side*48,140],[side*28,10]],F.rgba(C.teal,0.25),C.teal,4)));
    })));
    window.EXPLAIN.parts.items(ctx, String('trachea'), 'region', 1, () => (B.part(ctx,o,1,5,0,-155,()=>{
      EX.parts.semantic(ctx,"trachea",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[0,-238],[0,-108]],B.color(o,'trachea',C.blueLt),26)))));
      for(let i=0;i<7;i++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-12,-224+i*17],[12,-224+i*17]],C.blue,3)));
      for(const side of [-1,1]) EX.parts.semantic(ctx,"bronchi",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[0,-108],[side*55,-62],[side*96,-28]],B.color(o,'bronchi',C.tealLt),18,true)))));
    })));
    for(const side of [-1,1]) for(let j=0;j<3;j++) window.EXPLAIN.parts.items(ctx, String('bronchioles'), 'region', j+2, () => (B.part(ctx,o,j+2,5,side*130,0,()=>{
      const end=[side*(128+j*32),38+j*45];
      EX.parts.semantic(ctx,"bronchioles",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[side*70,-50],[side*(95+j*24),-10+j*25],end],B.color(o,'bronchioles',C.tealLt),7,true)))));
      for(let k=0;k<3;k++) { const _partToken9 = window.EXPLAIN.parts.begin(ctx, String('alveoli'), 'group'); try {
        const x=end[0]+side*(k-1)*26,y=end[1]+30+(k%2)*12;
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[end,[x,y]],C.tealLt,3)));
        for(let a=0;a<5;a++) EX.parts.semantic(ctx,"alveoli",()=>(window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x+Math.cos(a*F.TAU/5)*12,y+Math.sin(a*F.TAU/5)*12,9,9,B.color(o,'alveoli',C.blue),C.blueLt,1.5)))));
      } finally { window.EXPLAIN.parts.end(_partToken9); } }
    })));
    const airflow=o.airflow || (Number.isFinite(o.breath)?'none':Math.sin(o.t*1.4)>=0?'in':'out');
    if(airflow!=='none') window.EXPLAIN.parts.items(ctx, String('region-13'), 'region', 3, () => (B.part(ctx,o,3,5,0,-180,()=>{
      const pts=[[36,-220],[36,-130]];
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,airflow==='out'?pts.reverse():pts,1,{color:C.amber,width:4})));
    })));
    if(o.labels!==false) window.EXPLAIN.parts.leaf(ctx, "label-airway-branching-alveoli-enlarged", 'label', () => (B.text(ctx,'Airway branching: alveoli enlarged',0,270,C.text,36)));
    ctx.restore();
    B.labels(ctx,V,o,[['trachea','Trachea',-13,-195,-590,-180],['bronchi','Bronchi',70,-65,590,-180],
      ['bronchioles','Bronchioles',-132,31,-590,165,'right',null,[[-165,25],[-260,140]]],['alveoli','Alveoli',221,170,590,165]]);
  }
  function exchange(ctx,V,o) {
    const speed=K.unit(o.exchange,1);
    B.begin(ctx,V,o);
    window.EXPLAIN.parts.items(ctx, String('alveoli'), 'region', 0, () => (B.part(ctx,o,0,5,0,-25,()=>{
      // Alveolar air is above; its epithelial wall and the capillary wall are
      // drawn separately with an exaggerated shared interstitial layer.
      EX.parts.semantic(ctx,"alveoli",()=>(window.EXPLAIN.parts.leaf(ctx, "shape", 'mark', () => (B.shape(ctx,[[-290,25],[-255,-135],[-100,-200],[100,-200],[255,-135],[290,25],
        [230,75],[-230,75]],C.navy,B.color(o,'alveoli',C.tealLt),6)))));
      EX.parts.semantic(ctx,"barrier",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-230,76],[230,76]],B.color(o,'barrier',C.tealLt),4)))));
      EX.parts.semantic(ctx,"barrier",()=>(window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-250,93],[250,93]],B.color(o,'barrier',C.blueLt),4)))));
      EX.parts.semantic(ctx,"capillary",()=>(window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,-355,98,710,111,B.color(o,'capillary',C.indigo),C.blueLt,35,4)))));
    })));
    window.EXPLAIN.parts.items(ctx, String('region-21'), 'region', 1, () => (B.part(ctx,o,1,5,0,153,()=>{
      for(let i=0;i<7;i++) { const _partToken22 = window.EXPLAIN.parts.begin(ctx, 'alveolus-' + i, 'group'); try {
        const u=F.mod(o.t*0.09*speed+i/7,1),x=-320+u*640;
        const col=F.mixHex(C.blue,C.coral,F.smooth(F.seg(u,0.3,0.7)));
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,157,22,14,col))); window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,157,10,6,null,F.rgba(C.ink,0.35),3)));
      } finally { window.EXPLAIN.parts.end(_partToken22); } }
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,[[-315,235],[315,235]],1,{color:C.blueLt,width:4})));
    })));
    for(const [id,x,from,to,color,label] of [
      ['oxygen',-110,-95,145,C.amber,'O\u2082'],['carbonDioxide',110,145,-95,C.coral,'CO\u2082'],
    ]) window.EXPLAIN.parts.items(ctx, String(id), 'region', id==='oxygen'?2:3, () => (B.part(ctx,o,id==='oxygen'?2:3,5,x,0,()=>{
      const col=B.color(o,id,color);
      window.EXPLAIN.parts.leaf(ctx, "arrow", 'mark', () => (F.arrow(ctx,[[x,from],[x,to]],1,{color:col,width:4})));
      for(let i=0;i<3;i++) { const _partToken29 = window.EXPLAIN.parts.begin(ctx, 'capillary-' + i, 'group'); try {
        const u=F.mod(o.t*0.21*speed+i/3,1), y=F.lerp(from,to,u);
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,y,7,7,col))); window.EXPLAIN.parts.leaf(ctx, "detail", 'mark', () => (F.glow(ctx,x,y,17,col,0.12)));
      } finally { window.EXPLAIN.parts.end(_partToken29); } }
       window.EXPLAIN.parts.leaf(ctx, "label-text", 'label', () => (B.text(ctx,label,x-52,20,col,36)));
    })));
    if(o.labels!==false) window.EXPLAIN.parts.leaf(ctx, "label-net-diffusion-down-partial-pressure-gradients", 'label', () => (B.text(ctx,'Net diffusion down partial-pressure gradients',0,283,C.text,36)));
    ctx.restore();
    B.labels(ctx,V,o,[['alveoli','Alveolar air',-180,-155,-590,-200],
      ['barrier','Thin exchange',245,85,590,50,'left','barrier'],
      ['oxygen','O\u2082 into blood',-110,40,-590,50],
      ['carbonDioxide','CO\u2082 into alveolus',110,-95,590,-90,'left',null,[[200,-125]]],
      ['capillary','Capillary',355,175,590,200]]);
  }
  function draw(ctx,V,o) {
    o=B.state(o); if (!window.EXPLAIN.parts.build(o.p) ||!o.alpha) return;
    if(o.mode==='exchange') exchange(ctx,V,o); else airways(ctx,V,o);
  }
  K.register('lungs',{draw});
})();
