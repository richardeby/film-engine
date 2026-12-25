/* The same AI score in two tasks; the pair beats both only where people are stronger.
   Two tasks from one 2023 study, on one accuracy scale from 50% to 100%.
   Shared Comparison and page kit; schematic figures and travel. Ledger T001-T010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const X0=430,PX=15.2,at=score=>X0+(score-50)*PX;
  const TASKS={
    birds:{id:'birds',name:'naming birds',base:310,people:81,ai:73,pair:90,run:[3.6,6.6],gap:[9.8,11.3]},
    fakes:{id:'fakes',name:'fake hotel write-ups',base:564,people:55,ai:73,pair:69,run:[6.6,9.6],gap:[11.3,12.8]}
  };
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const words=(id,name,x,y,extra={},width=Infinity)=>part(id,'label',hot=>{
      ctx.save();ctx.font=F.font(extra.size||36,extra.weight||500);
      ctx.translate(x,y);ctx.scale(Math.min(1,width/ctx.measureText(name).width),1);
      H.text(ctx,name,0,0,{...extra,color:hot||extra.color||C.text});ctx.restore();
    });
    H.title(ctx,o,'People and AI, alone and together');
    if(o.labels)words('stage',t<2.1?"1. People see the AI's answer":t<3.6?'2. And notes on where it often fails':
      t<6.6?'3. Birds: where does the pair land?':t<9.8?'4. Fake write-ups: where does it land?':
      '5. The pair won where people were stronger',64,124,{color:C.amber},1152);
    M.comparison(ctx,t,{start:3.6,end:9.6,steps:1000,ease:'linear',
      setting:{label:'which task',values:['birds','fakes']},
      sample:(step,id)=>TASKS[id].pair,
      drawCopy(c,s){
        const T=TASKS[s.settingValue],{id,base}=T,x=at(F.lerp(T.people,T.pair,F.smooth(F.seg(t,...T.run))));
        const moving=t>=T.run[0]&&t<T.run[1],landed=t>=T.run[1];
        words(id+'-task',T.name,64,base-112,{},340);
        // Who does the task: an AI panel, a neutral person and the item to judge.
        part(id+'-ai','ai-panel',hot=>K.box(c,{x:64,y:base-80,w:88,h:72,radius:12,fill:C.navy,stroke:hot||C.blueLt,width:4}));
        words(id+'-ai-word','AI',108,base-31,{align:'center'});
        part(id+'-person','person',hot=>{
          K.marker(c,{x:262,y:base-64,rx:19,fill:hot||C.textDim});
          K.box(c,{x:235,y:base-40,w:54,h:52,radius:16,fill:hot||C.textDim});
        });
        part(id+'-item','task-item',hot=>{
          const ink=hot||C.blueLt;
          K.box(c,{x:312,y:base-78,w:86,h:82,radius:6,fill:C.navy,stroke:ink,width:3});
          if(id==='birds'){
            K.marker(c,{x:352,y:base-34,rx:20,ry:13,fill:ink});K.marker(c,{x:372,y:base-51,rx:9,fill:ink});
            K.path(c,{points:[[379,base-54],[391,base-49],[379,base-46]],closed:true,fill:ink,stroke:null});
            K.path(c,{points:[[335,base-38],[320,base-48],[322,base-30]],closed:true,fill:ink,stroke:null});
          }else for(const [dy,w] of [[-60,58],[-44,48],[-28,58],[-12,34]])
            K.path(c,{points:[[326,base+dy],[326+w,base+dy]],stroke:ink,width:5});
        });
        // Two waiting slots take the AI's answer and then the notes.
        for(const [slot,sx,a,b] of [['answer',176,.6,2.1],['notes',246,2.1,3.6]]){
          part(id+'-'+slot,'slip',hot=>{
            const filled=t>=b;
            K.box(c,{x:sx,y:base+26,w:62,h:44,radius:6,fill:filled?C.amber:C.navy,stroke:hot||(filled?C.amber:C.blue),width:hot?6:3});
            const ink=filled?C.ink:C.blue;
            if(slot==='answer')K.path(c,{points:[[sx+18,base+48],[sx+27,base+58],[sx+45,base+38]],stroke:ink,width:5});
            else for(const dy of [40,54])K.path(c,{points:[[sx+13,base+dy],[sx+49,base+dy]],stroke:ink,width:5});
          });
          M.mover(c,t,{start:a,end:b,echoes:0,sample:clock=>({width:62,height:44,
            point:M.moverPoint([[108,base-44],[108,base+48],[sx+31,base+48]],F.seg(clock,a,b),{ease:F.smooth})})});
        }
        part(id+'-scale','scale',hot=>{
          K.path(c,{points:[[at(50),base],[at(100),base]],stroke:hot||C.blue,width:5});
          for(let q=50;q<=100;q+=10)K.path(c,{points:[[at(q),base-9],[at(q),base+9]],stroke:hot||C.blue,width:3});
        });
        words(id+'-low','50%',at(50),base+54,{color:C.textDim});
        words(id+'-high','100%',at(100),base+54,{align:'right',color:C.textDim});
        // The gap between the pair and whichever was better alone.
        const best=Math.max(T.people,T.ai),g=F.seg(t,...T.gap),short=T.pair<best;
        if(landed)part(id+'-gap','gap',hot=>{
          const from=at(best),to=F.lerp(from+.1,at(T.pair),g);
          K.path(c,{points:[[from,base],[to,base]],stroke:hot||(short?C.coral:C.tealLt),width:g>0?(hot?20:14):5});
        });
        part(id+'-ai-score','ai-marker',hot=>K.box(c,{x:at(T.ai)-14,y:base-14,w:28,h:28,radius:4,fill:hot||C.blueLt,stroke:C.ink,width:2}));
        words(id+'-ai-value','AI '+T.ai+'%',at(T.ai),base+54,{align:'center',color:C.blueLt});
        part(id+'-people-score','people-marker',hot=>K.marker(c,{x:at(T.people),y:base,rx:15,fill:hot||C.text}));
        words(id+'-people-value','people '+T.people+'%',at(T.people),base-32,{align:'center'});
        const tone=moving?C.amber:C.tealLt;
        part(id+'-pair-score','pair-marker',hot=>{
          K.marker(c,{x,y:base,rx:24,fill:null,stroke:hot||tone,width:7});
          // The stem reaches down only after the ring has left the people label.
          const stem=F.seg(t,F.lerp(...T.run,.75),T.run[1]);
          K.path(c,{points:[[x,base-70],[x,base-66+34*stem]],stroke:hot||tone,width:4});
        });
        part(id+'-pair-value','number',hot=>{
          c.save();c.font=F.font(36,500);const w1=c.measureText('together').width+12;c.font=F.font(56,600);
          const value=landed?T.pair+'%':'?',w=w1+c.measureText(value).width;c.restore();
          H.text(c,'together',x-w/2,base-82,{color:hot||tone});
          H.text(c,value,x-w/2+w1,base-82,{size:56,weight:600,color:hot||tone});
        });
      },
      drawGap(){}
    });
    part('divider','rule',hot=>K.path(ctx,{points:[[64,401],[1190,401]],stroke:hot||C.indigo,width:3}));
    if(o.labels)words('note','Together = with notes on where the AI often fails. One 2023 study.',64,694,{color:C.textDim},1152);
  });}
  K.register('aiwHumanAi',{draw});
})();
