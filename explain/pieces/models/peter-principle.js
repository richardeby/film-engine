/* One person keeps their form while the job and its performance measure change.
   Shared transformation; schematic sales roles. Models ledger P001-P011. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const stages=[{label:'Own sales',transition:'The job changes'},
    {label:'Team responsibility',transition:'Different skills'},
    {label:'Team skills',transition:'Compare managers'},
    {label:'The person stays the same'}];
  const beats=[0,.6,6.8,6.9,9.8,9.9,12.8,16];
  const clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'Promoted for one job, judged on another');
    M.transformation(ctx,beatTime(o.clock),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const job=progress(0),skill=progress(1),comparison=progress(2);
      const sell=F.seg(job,0,2.6/6.2),desk=F.seg(job,2.7/6.2,3.8/6.2);
      const team=F.seg(job,3.8/6.2,4.9/6.2),stub=F.seg(job,4.9/6.2,1);
      const stage=o.clock<3.3?'1. The best seller on the team':o.clock<6.9?
        "2. Promoted: the job becomes the team's":o.clock<9.9?
        '3. The job runs on a different skill':o.clock<12.8?
        "4. Top sellers' teams sold a little less":"The person didn't change; the job did";
      H.stage(c,o,stage);
      // The large adult figure never changes size, pose, expression or color.
      H.part(c,o,'person','figure',hot=>{
        const tone=hot||C.textDim;
        K.marker(c,{x:400,y:288,rx:40,fill:tone});
        K.box(c,{x:358,y:350,w:84,h:124,radius:28,fill:tone,stroke:null});
        for(const d of [-1,1]){
          K.path(c,{points:[[400+d*39,373],[400+d*78,426],[400+d*90,426]],stroke:tone,width:18});
          K.path(c,{points:[[400+d*21,469],[400+d*43,555],[400+d*43,602]],stroke:tone,width:20});
        }
      });
      H.part(c,o,'desk','desk',hot=>{
        const left=F.lerp(285,260,desk),right=F.lerp(515,540,desk);
        K.path(c,{points:[[left,455],[right,455],[right+22*desk,488],[left-22*desk,488]],
          closed:true,fill:hot||H.mix(C.blue,C.blueLt,desk),stroke:hot||C.textDim,width:3});
        for(const x of [left+12,right-12])K.path(c,{points:[[x,489],[x,610]],stroke:hot||C.blueLt,width:7});
      });
      H.part(c,o,'own-sales','bar',hot=>{
        const height=F.lerp(F.lerp(42,230,sell),18,stub);
        K.box(c,{x:98,y:610-height,w:48,h:height,radius:5,
          fill:hot||H.mix(C.amber,C.blueLt,desk),stroke:null});
      });
      H.part(c,o,'own-sales-name','label',hot=>H.text(c,'own sales',64,650,{color:hot||C.text}));
      // All four seats, bodies and fixed-height bars exist as dim outlines first.
      // Their fill changes with responsibility; their sales never fall over time.
      const seats=[[210,292],[610,292],[210,530],[610,530]];
      seats.forEach(([x,y],i)=>H.part(c,o,'teammate-'+(i+1),'figure',hot=>{
        const fill=hot||H.mix(C.ink,C.textDim,team),edge=hot||H.mix(C.blue,C.textDim,team);
        K.marker(c,{x,y,rx:20,fill,stroke:edge,width:2});
        K.box(c,{x:x-24,y:y+29,w:48,h:43,radius:12,fill,stroke:edge,width:2});
        K.path(c,{points:[[x-26,y+80],[x+26,y+80]],stroke:edge,width:5});
        K.box(c,{x:x+38,y:y+80-76,w:18,h:76,radius:3,fill:hot||H.mix(C.ink,C.blueLt,team),stroke:edge,width:2});
      }));
      // A single measure cell changes its number, caption and underline in place.
      const result=comparison>=.5;
      const numberTone=hot=>hot||(comparison>0?H.mix(C.amber,C.coral,comparison):desk>0?C.text:C.amber);
      H.part(c,o,'measure','number',hot=>{
        H.text(c,result?'−6.1%':'+'+Math.round(32*sell)+'%',1216,305,{size:64,weight:650,align:'right',color:numberTone(hot)});
        K.path(c,{points:[[1216-F.lerp(38,222,comparison>0?comparison:sell),322],[1216,322]],stroke:numberTone(hot),width:F.lerp(3,7,comparison)});
      });
      H.part(c,o,'measure-name','label',hot=>H.text(c,result?'team sales each, manager who sold 2x':'promotion odds when sales double',1216,200,{align:'right',color:hot||C.text}));
      const skillOn=F.seg(skill,0,.67),skillSettle=F.seg(skill,.67,1);
      for(const [id,text,y,q] of [['closing','closing deals',424,1-skillOn],['helping','helping the team sell',498,skillOn]]){
        H.part(c,o,id+'-signal','mark',hot=>K.box(c,{x:604,y:y-28,w:18,h:28,radius:4,
          fill:hot||(id==='helping'?H.mix(C.blue,H.mix(C.amber,C.text,skillSettle),q):H.mix(C.blue,C.amber,q)),stroke:null}));
        H.part(c,o,id+'-name','label',hot=>H.text(c,text,640,y,{color:hot||
          (id==='helping'?H.mix(C.textDim,H.mix(C.amber,C.text,skillSettle),q):H.mix(C.textDim,C.amber,q))}));
      }
    }});
    H.note(ctx,o,'One study, 131 US firms (sales, 2005–2011): averages.');
  });}
  K.register('modelsPeterPrinciple',{draw});
})();
