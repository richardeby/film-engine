/* Four schematic cases: two helpful cues, a wrong cue followed, a silent miss.
   Shared Flow movers and a retained evidence gauge; ledger A001-A015. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const HAND=[580,340],CHECK=[[916,340],[740,340]];
  const cases=[
    {home:[280,340],legs:[{start:.6,end:1.7,path:[[280,340],HAND]},
      {start:2.7,end:3.8,path:[HAND,[560,398],[540,430],[540,530],[120,530],[120,623]]}],done:3.8},
    {home:[205,340],legs:[{start:3.8,end:4.9,path:[[205,340],HAND]},
      {start:4.9,end:6,path:[HAND,[560,398],[540,430],[540,530],[195,530],[195,623]]}],done:6},
    {home:[130,340],legs:[{start:7,end:8.1,path:[[130,340],HAND]},
      {start:8.1,end:9.2,path:[HAND,[560,398],[540,430],[540,530],[490,530],[490,623]]}],done:9.2}
  ];
  const MISS=[[950,452],[790,452],[890,470],[900,623],[980,623]];
  const stages=[[0,'1. The aid gives a cue; the person checks'],
    [3.8,'2. The aid is usually right'],[6,'3. Wrong cue followed (commission)'],
    [9.2,'4. Problem missed (omission)'],[11.8,'The cue replaced the check']];
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock,right=t>=6?2:t>=3.8?1:0,wrong=t>=9.2?1:0,missed=t>=11.6?1:0;
    const part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const label=(id,text,x,y,extra={})=>part(id,'label',hot=>H.text(ctx,text,x,y,{...extra,color:hot||extra.color||C.text}));
    ctx.save();ctx.font=F.font(36,500);
    const fit=(full,short,width)=>ctx.measureText(full).width<=width?full:short;
    const opening=fit(stages[0][1],'1. A cue, a check, a decision',1152);
    const wrongName=fit('followed wrong','wrong cue',390);
    const note=fit('Schematic: one person, four cases; not rates from a study.',
      'Schematic: four cases, not study rates.',1152);
    ctx.restore();
    H.title(ctx,o,'Automation bias');
    H.stage(ctx,o,t<3.8?opening:stages.filter(([at])=>t>=at).at(-1)[1]);

    part('aid-channel','route',hot=>K.path(ctx,{points:[[340,340],HAND],stroke:hot||C.blue,width:7}));
    part('check-channel','route',hot=>{
      const checking=t>=1.7&&t<2.7;
      K.path(ctx,{points:CHECK,stroke:hot||(checking?C.amber:C.tealDk),
        width:7,dash:checking?[]:[12,9]});
      // The same full-width track is traced once; no second check is sent.
      M.transformation(ctx,t-11.8,{duration:1.4,hold:.01,
        stages:[{label:'Skipped check'},{label:'Check identified'}],
        draw(c,s){if(t>=11.8&&t<13.2)E.parts.unowned(c,()=>K.path(c,{
          points:CHECK,stroke:hot||C.amber,width:7,cap:'round',
          trim:true,p:s.from===1?1:s.p}));}
      });
    });
    label('check-name','check',828,296,{align:'center',color:C.textDim});
    part('decision-channel','route',hot=>K.path(ctx,{
      points:[[560,398],[540,430],[540,550]],stroke:hot||C.blue,width:7}));

    part('aid','device',hot=>{
      K.box(ctx,{x:80,y:244,w:260,h:170,radius:16,fill:C.navy,stroke:hot||C.blueLt,width:3});
      K.path(ctx,{points:[[210,414],[210,445],[160,445],[260,445]],stroke:hot||C.blueLt,width:5});
      for(const x of [130,205,280])K.marker(ctx,{x,y:340,rx:23,fill:C.navy,stroke:hot||C.blue,width:2});
    });
    label('aid-name','AI aid',80,212);
    part('aid-cue','readout',hot=>H.text(ctx,t<9.2?'go':'no cue',210,294,{align:'center',color:hot||C.text}));

    part('person','person',hot=>{
      // An upright seated figure looks toward the aid, with open eyes.
      K.marker(ctx,{x:650,y:279,rx:35,fill:hot||C.blueLt});
      K.path(ctx,{points:[[622,268],[609,279],[622,287]],closed:true,fill:hot||C.blueLt,stroke:null});
      K.marker(ctx,{x:629,y:269,rx:3,fill:C.navy});
      K.path(ctx,{points:[[636,311],[630,327],[611,338],[610,395],[691,395],[688,338],[670,327],[665,311]],
        closed:true,fill:hot||C.indigo,stroke:hot||C.blueLt,width:3});
      for(const points of [[[616,343],[596,373],[580,340]],[[685,343],[712,373],[740,340]]])
        K.path(ctx,{points,stroke:hot||C.blueLt,width:15});
      K.path(ctx,{points:[[620,402],[675,414],[690,460],[716,460]],stroke:hot||C.blueLt,width:17});
      K.path(ctx,{points:[[638,409],[620,450],[594,460]],stroke:hot||C.blueLt,width:17});
    });
    part('desk','desk',hot=>{
      K.path(ctx,{points:[[559,398],[761,398]],stroke:hot||C.blueLt,width:9});
      K.path(ctx,{points:[[570,403],[570,461]],stroke:hot||C.blue,width:5});
      K.path(ctx,{points:[[750,403],[750,461]],stroke:hot||C.blue,width:5});
    });

    part('evidence','gauge',hot=>{
      K.box(ctx,{x:916,y:244,w:300,h:196,radius:16,fill:C.navy,stroke:hot||C.blueLt,width:3});
      K.box(ctx,{x:940,y:326,w:254,h:28,radius:7,fill:C.indigo,stroke:hot||C.blue,width:2});
      K.box(ctx,{x:944,y:330,w:44,h:20,radius:3,fill:hot||C.coral});
      K.path(ctx,{points:[[1080,321],[1080,359]],stroke:hot||C.blueLt,width:2});
    });
    label('evidence-name','evidence',916,212);
    label('stop-name','stop',942,404);
    label('go-name','go',1190,404,{align:'right'});
    // The same valid gauge changes between cases; the person never loses access.
    const gaugeClock=t<6?0:t<7?.1+F.seg(t,6,7):t<9.2?1.1:t<10.2?1.2+F.seg(t,9.2,10.2):2.3;
    M.transformation(ctx,gaugeClock,{duration:2.3,hold:.1,
      stages:[{label:'Clear'},{label:'Stop'},{label:'Problem'}],
      draw(c,s){part('evidence-needle','marker',hot=>{
        const xs=[1170,1015,960],x=F.lerp(xs[s.from],xs[s.to],s.p);
        K.path(c,{points:[[x,307],[x,369]],stroke:hot||(t>=9.2?C.coral:C.blueLt),width:7});
        K.path(c,{points:[[x-13,306],[x+13,306],[x,320]],closed:true,fill:hot||(t>=9.2?C.coral:C.blueLt),stroke:null});
      });}
    });
    part('problem-origin','slot',hot=>K.marker(ctx,{x:950,y:452,rx:23,fill:C.navy,stroke:hot||C.blue,width:2}));
    label('problem-name','problem',984,482);

    part('decisions','tray',hot=>{
      K.box(ctx,{x:64,y:550,w:811,h:104,radius:14,fill:C.navy,stroke:hot||C.blueLt,width:3});
      K.path(ctx,{points:[[420,550],[420,654]],stroke:hot||C.blue,width:2});
    });
    label('decisions-name','decisions',850,530,{align:'right'});
    part('missed-slot','tray',hot=>K.box(ctx,{x:940,y:550,w:276,h:104,radius:14,fill:C.navy,stroke:hot||C.blueLt,width:3}));
    for(const [id,name,x,count,at] of [['right','right',392,right,right===2?6:3.8],
      ['wrong',wrongName,854,wrong,9.2],['missed','missed',1194,missed,11.6]]){
      label(id+'-name',name,x,580,{align:'right'});
      part(id+'-count','readout',hot=>H.text(ctx,String(count),x,644,{align:'right',size:64,weight:600,
        color:hot||(t>=at&&t<at+.3?C.amber:C.text)}));
    }

    // Tokens exist at their sources at zero and settle into the permanent trays.
    cases.forEach((s,i)=>{
      const position=time=>{
        let point=s.home;
        for(const leg of s.legs){if(time<leg.start)break;point=M.moverPoint(leg.path,F.seg(time,leg.start,leg.end),{ease:F.smooth});}
        return point;
      };
      const active=s.legs.some(leg=>t>=leg.start&&t<leg.end),bad=i===2&&t>=7;
      M.mover(ctx,t,{sample:time=>({point:position(time),width:38,height:38}),
        echoes:active?5:0,color:bad?C.coral:C.tealLt,outline:bad?C.coral:C.tealLt,trail:.18});
      E.parts.unowned(ctx,()=>{
        const [x,y]=position(t),color=C.navy;
        if(bad&&t>=s.done){
          K.path(ctx,{points:[[x-8,y-8],[x+8,y+8]],stroke:color,width:4});
          K.path(ctx,{points:[[x+8,y-8],[x-8,y+8]],stroke:color,width:4});
        }else K.path(ctx,{points:[[x-9,y],[x-2,y+7],[x+10,y-8]],stroke:color,width:4});
      });
    });
    M.mover(ctx,t,{position:time=>M.moverPoint(CHECK,F.seg(time,1.7,2.7),{ease:F.smooth}),
      diameter:30,echoes:t>=1.7&&t<2.7?5:0,color:t>=1.7&&t<2.7?C.amber:C.blue,outline:C.blueLt});
    const problemAt=time=>M.moverPoint(MISS,F.seg(time,10.2,11.6),{ease:F.smooth});
    M.mover(ctx,t,{sample:time=>({point:problemAt(time),width:38,height:38}),echoes:t>=10.2&&t<11.6?5:0,
      color:t>=10.2?C.coral:C.blue,outline:t>=10.2?C.coral:C.blue});
    E.parts.unowned(ctx,()=>{
      const [x,y]=problemAt(t);
      K.path(ctx,{points:[[x-8,y-8],[x+8,y+8]],stroke:C.navy,width:4});
      K.path(ctx,{points:[[x+8,y-8],[x-8,y+8]],stroke:C.navy,width:4});
    });
    H.note(ctx,o,note);
  });}
  K.register('aiwAutomationBias',{draw},{prefix:'aiw'});
})();
