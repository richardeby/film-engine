/* Schematic east-to-west spread. Shared Flow sampling, mover and arrival.
   Histkit ledger P001-P016. Town carriers are three equal possibilities. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const TRADE=[[1030,317],[960,247],[890,247],[805,317]];
  const legs=[
    [.6,1.6,[[1180,317],[1100,317]]],
    [1.6,2.6,[[1100,317],[1030,317]]],
    [2.6,4,TRADE],
    [4,5,[[805,317],[620,317]]],
    [5,6.2,[[620,317],[520,317]]],
    [6.2,7.4,[[520,317],[390,317]]],
    [7.4,8.65,[[390,317],[275,317],[195,317],[115,317]]],
    [8.65,9.9,[[115,317],[185,245]]]
  ];
  function person(c,x,y,ink,s=1){
    K.marker(c,{x,y:y-12*s,rx:7*s,fill:ink});
    K.path(c,{points:[[x,y-3*s],[x,y+9*s],[x-10*s,y+19*s],[x,y+9*s],[x+10*s,y+19*s]],stroke:ink,width:5*s,cap:'round'});
    K.path(c,{points:[[x-12*s,y+5*s],[x,y],[x+12*s,y+5*s]],stroke:ink,width:4*s,cap:'round'});
  }
  function rodent(c,x,y,ink,wild=false,s=1){
    K.marker(c,{x,y,rx:24*s,ry:15*s,fill:ink});
    K.marker(c,{x:x-23*s,y:y-4*s,rx:12*s,ry:10*s,fill:ink});
    K.marker(c,{x:x-18*s,y:y-14*s,rx:6*s,fill:ink});
    K.marker(c,{x:x-27*s,y:y-7*s,rx:2*s,fill:C.navy});
    K.path(c,{points:wild?[[x+22*s,y+6*s],[x+31*s,y+2*s]]:
      [[x+22*s,y+6*s],[x+40*s,y+13*s],[x+48*s,y+6*s]],stroke:ink,width:4*s,cap:'round'});
    K.path(c,{points:[[x-12*s,y+12*s],[x-15*s,y+18*s],[x-5*s,y+18*s]],stroke:ink,width:4*s});
  }
  function flea(c,x,y,ink,s=1){
    K.marker(c,{x,y,rx:11*s,ry:15*s,rotation:-.5,fill:C.navy,stroke:ink,width:3*s});
    for(const d of [-1,1])K.path(c,{points:[[x,y+4*s],[x+d*17*s,y+11*s],[x+d*24*s,y-2*s]],stroke:ink,width:3*s});
    K.path(c,{points:[[x-4*s,y-10*s],[x-12*s,y-18*s]],stroke:ink,width:3*s});
  }
  function town(c,x,y,ink,s=1){
    K.box(c,{x:x-21*s,y:y-14*s,w:42*s,h:45*s,radius:1,fill:C.navy,stroke:ink,width:3});
    K.path(c,{points:[[x-29*s,y-14*s],[x,y-40*s],[x+29*s,y-14*s]],closed:true,fill:ink,stroke:ink,width:3});
    K.box(c,{x:x-5*s,y:y+7*s,w:10*s,h:24*s,radius:1,fill:ink});
  }
  function ship(c,x,y,ink,s=1,low=false){
    const mast=low?.4:1;
    K.path(c,{points:[[x-48*s,y+20*s],[x+48*s,y+20*s],[x+36*s,y+35*s],[x-36*s,y+35*s]],closed:true,fill:C.navy,stroke:ink,width:4});
    K.path(c,{points:[[x,y-60*s*mast],[x,y+16*s]],stroke:ink,width:4});
    K.path(c,{points:[[x-6*s,y-57*s*mast],[x-37*s,y-8*s*mast],[x-6*s,y-8*s*mast]],closed:true,fill:C.indigo,stroke:ink,width:3});
    K.path(c,{points:[[x+7*s,y-50*s*mast],[x+35*s,y-8*s*mast],[x+7*s,y-8*s*mast]],closed:true,fill:C.indigo,stroke:ink,width:3});
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock,part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const label=(id,text,x,y,extra={})=>part(id,'label',hot=>H.text(ctx,text,x,y,{...extra,color:hot||extra.color||C.text}));
    ctx.save();ctx.font=F.font(36,500);
    const fit=(full,short,w)=>ctx.measureText(full).width<=w?full:short;
    const parasite=fit('human flea / louse','flea / louse',390);
    const origin=fit("today's Kyrgyzstan",'Kyrgyzstan',280);
    const uncertainty='(exact path unknown)';
    const caffa=fit('Caffa, Crimea','Caffa',300);
    const constantinople=fit('Constantinople 1347','Const. 1347',400);
    const messinaX=ctx.measureText('Messina autumn 1347').width>440?64:300;
    const debateX=64+ctx.measureText('Inside towns:').width+24;
    const note=fit('Schematic: east right, west left; no borders; estimates.',
      'East right; no borders; estimates.',1152);
    const seaName=fit('Mediterranean','Med. Sea',290);
    const portsName=fit('Black Sea ports','Black Sea',320);
    ctx.font=F.font(44,500);
    const title=fit('How the Black Death spread','Black Death spread',680);
    ctx.restore();
    const stage=t<2.6?'1. Central Asia: rodents and fleas':t<4?'2. Trade routes to the Black Sea':
      t<7.4?'3. Ships carry it across the sea':t<9.9?'4. Port to port, town to town':
      t<12.9?'5. Inside towns: which carrier?':'About 30-60% of Europe died';
    H.title(ctx,o,title);H.stage(ctx,o,stage);
    const year=t<2.6?'1338-1339':t<4?'1346':t<7.4?'1347':t<8.65?'1348':t<9.9?'1349':'1351-1353';
    part('year','readout',hot=>H.text(ctx,year,1216,80,{size:64,weight:600,align:'right',
      color:hot||(t>=.6&&t<9.9?C.amber:C.text)}));
    for(const [id,name,x] of [['europe','Europe',170],['sea',seaName,490],
      ['ports',portsName,795],['asia','Central Asia',1100]])label(id+'-name',name,x,376,{align:'center'});
    part('trade-routes','route',hot=>{
      for(const path of [TRADE,[[1030,317],[975,264],[880,264],[805,317]],
        [[1030,317],[956,281],[875,281],[805,317]]])
        K.path(ctx,{points:path,stroke:hot||C.blueLt,width:2,dash:[3,10]});
    });
    label('trade-name','trade routes\n'+uncertainty,915,168,{align:'center',leading:38,color:C.textDim});
    part('origin','reservoir',hot=>{
      const ink=hot||C.blueLt;
      K.path(ctx,{points:[[975,330],[1060,250],[1100,285],[1205,210],[1230,330]],closed:true,
        fill:C.indigo,stroke:hot||C.blue,width:4});
      rodent(ctx,1180,247,ink,true,1.1);flea(ctx,1100,248,ink,1.05);person(ctx,1030,253,ink,2);
    });
    part('harbor','port',hot=>{
      const ink=hot||C.blueLt;
      K.box(ctx,{x:721,y:270,w:148,h:60,radius:2,fill:C.navy,stroke:ink,width:3});
      for(const x of [726,780,834]){
        K.box(ctx,{x,y:230,w:28,h:90,radius:1,fill:C.indigo,stroke:ink,width:3});
        K.path(ctx,{points:[[x,230],[x,220],[x+8,220],[x+8,230],[x+19,230],[x+19,220],[x+28,220],[x+28,230]],stroke:ink,width:3});
      }
      K.path(ctx,{points:[[705,336],[875,336]],stroke:ink,width:4});
    });
    label('asia-date','1338-1339',1100,414,{align:'center'});
    label('asia-place',origin,1216,452,{align:'right',color:C.textDim});
    label('ports-date','1346',795,414,{align:'center'});
    label('ports-place',caffa,820,452,{align:'center',color:C.textDim});
    label('constantinople-date',constantinople,330,414);
    label('messina-date','Messina autumn 1347',messinaX,452);
    // The fleet and the ship used by the token all exist at the opening.
    part('fleet','ships',hot=>{ship(ctx,400,207,hot||C.blueLt,.95);ship(ctx,540,207,hot||C.blueLt,.95);});
    const shipPoint=t<5?[620,302]:t<6.2?M.moverPoint([[620,302],[520,302]],F.seg(t,5,6.2)):
      M.moverPoint([[520,302],[390,302]],F.seg(t,6.2,7.4));
    part('carrier-ship','ship',hot=>ship(ctx,...shipPoint,hot||C.blueLt,.95));
    // Arrival times follow the vertices of the town route.
    for(const [id,x,y,at] of [['italy-town',275,270,7.995],['france-town',195,270,8.323],['england-town',115,270,8.65]])
      part(id,'town',hot=>town(ctx,x,y,hot||(t>=at?C.tealLt:C.blueLt),1.1));
    part('norway-town','town',hot=>town(ctx,185,190,hot||(t>=9.9?C.tealLt:C.blueLt),1.1));
    label('europe-date','1348; 1349',180,414,{align:'center'});
    label('town-heading','Inside towns:',64,490);
    label('debate','still debated',debateX,490,{color:t>=9.9&&t<12.9?C.amber:C.text});
    const rows=[['rat',525,'rat flea'],['human',581,parasite],['cough',637,'cough (close)']];
    rows.forEach(([id,y,name],i)=>{
      label(id+'-label',name,64,y+12,{color:C.textDim});
      part(id+'-route','possible-route',hot=>{
        const ink=hot||C.blueLt;
        for(const [a,b] of [[575,590],[722,760]])
          K.path(ctx,{points:[[a,y],[b,y]],stroke:hot||C.blue,width:3,arrow:true,head:9});
        if(i===0)rodent(ctx,500,y,ink,false,1.3);else person(ctx,500,y,ink,1.25);
        if(i===0)flea(ctx,650,y,ink,1.3);
        if(i===1){
          flea(ctx,625,y,ink,1.3);
          K.marker(ctx,{x:687,y,rx:10,ry:24,fill:C.navy,stroke:ink,width:3});
          for(const dy of [-12,0,12])for(const d of [-1,1])
            K.path(ctx,{points:[[687+d*8,y+dy],[687+d*21,y+dy-4]],stroke:ink,width:3});
        }
        if(i===2)for(const dx of [-20,0,20])
          K.path(ctx,{points:[[630+dx,y-24],[642+dx,y],[630+dx,y+24]],stroke:ink,width:4});
        person(ctx,800,y,ink,1.25);
      });
    });
    const band=F.seg(t,12.9,13.9),bandTone=t>=12.9?C.coral:C.blueLt;
    label('toll-range','about 30-60%',1244,490,{align:'right',color:bandTone});
    label('toll-name','of Europe died',1244,530,{align:'right'});
    part('toll-scale','scale',hot=>{
      K.box(ctx,{x:950,y:592,w:266,h:20,radius:4,fill:C.indigo,stroke:hot||C.blueLt,width:2});
      K.box(ctx,{x:1029.8,y:592,w:79.8,h:20,radius:1,fill:C.blue,stroke:hot||C.blueLt,width:2});
    });
    part('toll-band','estimate',hot=>{
      const q=M.moverPoint([[1029.8,592],[1109.6,592]],band);
      // Retained shaded range; only its coral emphasis grows, never from zero.
      K.box(ctx,{x:1029.8,y:592,w:Math.max(3,q[0]-1029.8),h:20,radius:1,fill:hot||H.mix(C.blue,C.coral,band)});
    });
    label('scale-zero','0%',950,650,{color:C.textDim});
    label('scale-hundred','100%',1216,650,{align:'right',color:C.textDim});
    label('toll-qualifier','estimates vary',1244,574,{align:'right',color:bandTone});
    let point=[1180,317];
    for(const [a,b,path] of legs)if(t>=a)point=M.moverPoint(path,F.seg(t,a,b));
    // Shared unowned mover: no transient token is offered as an interactive part.
    M.mover(ctx,t,{point,start:0,end:9.9,label:'plague',minWidth:132,height:44,echoes:0,
      color:t>=.6&&t<9.9?C.amber:C.blueLt,outline:t>=.6&&t<9.9?C.amberCore:C.blueLt});
    rows.forEach(([id,y],i)=>{
      M.mover(ctx,t,{start:9.9+i,end:10.9+i,sample:s=>({
        point:M.moverPoint([[500,y],[650,y],[800,y]],F.seg(s,9.9+i,10.9+i)),width:42,height:42}),echoes:0});
      M.arrival(ctx,F.seg(t,10.75+i,10.9+i),{x:800,y,r:28});
    });
    H.note(ctx,o,note);
  });}
  K.register('histkitBlackDeath',{draw});
})();
