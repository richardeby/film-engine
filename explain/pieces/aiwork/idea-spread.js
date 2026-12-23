/* AI offers ideas first; then people write ten stories in their own marks.
   Shared Transformation; positions are illustrative. D001-D009. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const cards=[[242,202],[503,199],[781,204],[1038,200],[1135,340],
    [1036,480],[780,476],[502,481],[244,478],[145,340]];
  const colors=[C.tealLt,C.blueLt,C.teal,C.blue,C.textDim,C.tealLt,C.blueLt,C.teal,C.blue,C.textDim];
  const stages=[{label:'Stories'},{label:'AI ideas'},{label:'Closer stories'},{label:'Ratings'}];
  const beats=[0,.6,6.2,6.2,9.4,9.4,12.8,16],clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>=beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  function fit(c,text,x,y,width,extra={}){
    c.save();c.font=F.font(extra.size||36,extra.weight||500);
    c.translate(x,y);c.scale(Math.min(1,width/c.measureText(text).width),1);
    H.text(c,text,0,0,extra);c.restore();
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock;
    H.title(ctx,o,'AI ideas and creativity');
    H.stage(ctx,o,t<3.2?'1. AI offers story ideas first':t<6.2?'2. People write their own stories':
      t<9.4?'3. More alike than without AI':'4. Rated more novel, but more alike');
    M.transformation(ctx,beatTime(t),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const first=progress(0)*5.6,closer=F.smooth(progress(1)),rating=progress(2);
      const scale=F.lerp(1,.84,closer);
      // Outlines enclose the fixed-size cards; only their centres contract.
      for(const [id,q,color] of [['old-spread',1,C.blue],['current-spread',scale,H.mix(C.blue,C.amber,closer)]])
        H.part(c,o,id,'outline',hot=>K.box(c,{x:640-495*q-87,y:340-141*q-51,
          w:990*q+174,h:282*q+102,radius:36,fill:null,stroke:hot||color,width:hot?5:2}));
      H.part(c,o,'ai-source','card',hot=>K.box(c,{x:516,y:294,w:248,h:92,radius:14,fill:C.navy,
        stroke:hot||(t>=.6?C.amber:C.blue),width:hot?5:3}));
      H.part(c,o,'ai-name','label',hot=>fit(c,'AI ideas',640,353,224,{align:'center',color:hot||(t>=.6?C.amber:C.textDim)}));
      // Between the source and the right-hand card, above the route its idea takes.
      H.part(c,o,'distance-key','label',hot=>{
        fit(c,'closer =',872,312,205,{align:'center',color:hot||C.textDim});
        fit(c,'more alike',872,352,205,{align:'center',color:hot||C.textDim});
      });
      cards.forEach(([sx,sy],i)=>{
        const x=640+(sx-640)*scale,y=340+(sy-340)*scale;
        const written=F.seg(first,2.6+i*2/9,3.6+i*2/9);
        const wave=i<5?0:1,start=.6+wave*1.3,end=start+1.3;
        H.part(c,o,'story-'+i,'card',hot=>{
          K.box(c,{x:x-75,y:y-43,w:150,h:86,radius:12,fill:C.navy,stroke:hot||colors[i],width:3});
          // The original two short stubs extend; their own color never changes.
          for(const [dy,w] of [[-15,100],[7,72]])K.path(c,{points:[[x-51,y+dy],[x-51+F.lerp(12,w,written),y+dy]],
            stroke:hot||colors[i],width:hot?8:5});
          // A dim bottom groove exists at zero; the offered idea occupies it on landing.
          K.path(c,{points:[[x-51,y+28],[x+51,y+28]],stroke:hot||(t>=end?C.amber:C.indigo),width:10});
        });
        const origin=i<4?[640,308]:i===4?[750,372]:i===9?[530,372]:[640,372];
        M.mover(c,t,{start,end,echoes:0,outline:C.amber,
          sample:at=>({point:M.moverPoint([origin,[sx,sy+28]],F.seg(at,start,end),{ease:F.smooth}),width:102,height:10})});
      });
      // Both bars share a zero origin and six pixels per normalized rating unit.
      for(const [id,y,length,q] of [['without',544,600,F.seg(rating,0,.5)],['with',608,648,F.seg(rating,.5,1)]]){
        H.part(c,o,id+'-bar','bar',hot=>{
          K.box(c,{x:420,y,w:648,h:44,radius:0,fill:null,stroke:hot||C.blue,width:2});
          if(q>0)K.box(c,{x:420,y,w:length*q,h:44,radius:0,fill:hot||(q<1?C.amber:C.blueLt)});
          if(id==='with'&&length*q>600)K.box(c,{x:1020,y,w:length*q-600,h:44,radius:0,fill:hot||C.amber});
        });
        H.part(c,o,id+'-name','label',hot=>fit(c,id==='without'?'novelty without AI':'with up to 5 AI ideas',400,y+34,336,
          {align:'right',color:hot||C.text}));
      }
      H.part(c,o,'rating-gain','number',hot=>H.text(c,rating===1?'+8%':'?',1090,650,{size:56,weight:600,color:hot||(rating===1?C.amber:C.textDim)}));
    }});
    if(o.labels)H.part(ctx,o,'note','label',hot=>fit(ctx,"One 2024 study. Another found groups' ideas more varied.",64,694,1152,{color:hot||C.textDim}));
  });}
  K.register('aiwIdeaSpread',{draw});
})();
