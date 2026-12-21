/* A salt-water drop separates metal loss from the place rust forms.
   Shared Flow movers; electrons stay inside iron and ions move in water.
   Chemistry ledger R001-R013. Schematic, not to scale. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const WATER=H.mix(C.blueLt,C.navy,.66),IRON=H.mix(C.textDim,C.navy,.57);
  const BROWN=H.mix(H.mix(C.amber,C.coral,.48),C.ink,.23);
  const stages=[[0,'Salt water on iron'],[.6,'1. Oxygen gets in at the edge'],[2.4,'2. Iron gives up 2 electrons'],
    [4.6,'3. Electrons run through the iron'],[7,'4. Oxygen takes them at the edge'],
    [9,'5. The two ions meet'],[11.6,'6. Rust forms there']];
  // Separate flakes leave water-filled gaps; this is never a sealing skin.
  const flakes=[[[700,457],[722,416],[753,425],[786,400],[819,417],[852,403],[884,421],
    [920,409],[953,436],[980,470],[958,493],[925,484],[908,497],[876,479],
    [850,493],[824,478],[799,493],[772,475],[745,488],[718,478]],
    [[715,495],[746,500],[735,525],[704,514]],
    [[765,504],[797,499],[823,510],[856,501],[884,511],[920,500],[936,525],[765,525]],
    [[951,505],[975,513],[966,525],[947,521]]];
  function metal(c,depth){
    c.beginPath();c.moveTo(70,530);c.lineTo(550,530);
    c.bezierCurveTo(565,530,570,530+depth,610,530+depth);
    c.bezierCurveTo(650,530+depth,655,530,670,530);
    c.lineTo(1210,530);c.lineTo(1210,660);c.lineTo(70,660);c.closePath();
  }
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,active=(a,b)=>t>=a&&t<b;
    const q=(a,b)=>F.seg(t,a,b),travel=(path,a,b)=>M.moverPoint(path,q(a,b));
    const leave=q(2.4,3.5),transfer=q(7.7,8),grow=q(11.6,13.4),absorb=q(11.6,12.7);
    const depth=5*leave+15*q(3.5,4.6);
    const iron=t<9?travel([[610,582],[610,405]],2.4,3.5):t<11.6?
      travel([[610,405],[760,450]],9,10.3):travel([[760,450],[840,470]],11.6,12.7);
    const oxygen=t<8?travel([[1120,250],[1080,365],[990,482]],.6,2.4):
      t<9?travel([[990,482],[950,410]],8,9):t<11.6?
      travel([[950,410],[910,450]],10.3,11.6):travel([[910,450],[840,470]],11.6,12.7);
    const electrons=t<4.6?travel([[610,582],[610,610]],3.5,4.6):
      t<7?travel([[610,610],[990,610]],4.6,7):t<7.7?
      travel([[990,610],[990,577]],7,7.7):[990,531+46*(1-transfer)];
    const ionTone=H.mix(C.blueLt,BROWN,grow);
    H.title(ctx,o,'How rust forms');
    H.stage(ctx,o,stages.filter(([at])=>t>=at).at(-1)[1]);
    H.part(ctx,o,'water','water',hot=>{
      ctx.beginPath();ctx.moveTo(200,530);
      ctx.bezierCurveTo(260,90,995,90,1100,530);ctx.lineTo(670,530);
      ctx.bezierCurveTo(655,530,650,530+depth,610,530+depth);
      ctx.bezierCurveTo(570,530+depth,565,530,550,530);ctx.closePath();
      ctx.fillStyle=hot||WATER;ctx.fill();ctx.strokeStyle=hot||C.blueLt;ctx.lineWidth=4;ctx.stroke();
    });
    H.part(ctx,o,'water-name','label',hot=>H.text(ctx,'salt water',640,274,{align:'center',color:hot||C.text}));
    // One retained surface owns both its opening metal and the products that
    // grow from the ion meeting point. There is no empty rust-part outline.
    H.part(ctx,o,'iron-and-rust','surface',hot=>{
      metal(ctx,depth);ctx.fillStyle=hot||IRON;ctx.fill();ctx.strokeStyle=hot||C.textDim;ctx.lineWidth=3;ctx.stroke();
      if(grow>0){
        flakes.forEach(points=>K.path(ctx,{points:points.map(([x,y])=>[840+(x-840)*grow,470+(y-470)*grow]),
          closed:true,fill:hot||BROWN,stroke:hot||C.coral,width:2*grow}));
        // The product name opens beside the growing patch at its full font size.
        const name=q(12,13.2);
        ctx.save();ctx.beginPath();ctx.rect(840-80*name,326,160*name,145);ctx.clip();
        H.text(ctx,'rust',840,365,{size:40,align:'center',color:hot||C.coral});
        K.path(ctx,{points:[[840,377],[840,470-60*grow]],stroke:hot||C.textDim,width:2});ctx.restore();
      }
    });
    H.part(ctx,o,'iron-name','label',hot=>H.text(ctx,'iron',132,630,{color:hot||C.text}));
    // The full carrier fits below the pit and docks below oxygen at the interface.
    // Only the last 0.3 seconds consume it; its upper edge stays inside iron.
    M.mover(ctx,t,{end:8,sample:()=>({point:electrons,label:'2e−',scale:1-transfer}),
      size:36,minWidth:104,height:90,echoes:0,
      color:active(2.4,8)?C.amber:IRON,outline:active(2.4,8)?C.amberCore:IRON});
    M.mover(ctx,t,{end:12.7,sample:()=>({point:iron,label:t<2.4?'Fe':'Fe2+',scale:1-absorb}),size:36,minWidth:144,height:104,echoes:0,
      color:active(2.4,3.5)||active(9,10.3)?C.amber:ionTone,outline:grow>0?BROWN:C.blueLt});
    M.mover(ctx,t,{end:12.7,sample:()=>({point:oxygen,label:t<8?'O2':'OH−',scale:1-absorb}),size:36,minWidth:112,height:96,echoes:0,
      color:active(.6,2.4)||active(7,9)||active(10.3,11.6)?C.amber:ionTone,outline:grow>0?BROWN:C.blueLt});
    M.arrival(ctx,q(8,8.3),{x:990,y:482,r:48},{color:C.amber});
    // A centred bottom note preserves the requested words at the ordinary width.
    // Wider fallback faces keep a short sentence at the same 36-pixel size.
    ctx.save();ctx.font=F.font(36,500);
    const full='Not to scale. Salt helps the water carry charge, so iron rusts faster.';
    const short='Not to scale. Salt water carries charge, so iron rusts faster.';
    const note=ctx.measureText(full).width<=1248?full:ctx.measureText(short).width<=1248?short:
      'Not to scale. Salt water speeds rusting.';ctx.restore();
    if(o.labels)H.part(ctx,o,'note','label',hot=>H.text(ctx,note,640,694,{align:'center',color:hot||C.textDim}));
  });}
  K.register('chemRust',{draw});
})();
