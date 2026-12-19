/* Clance's clinical model: success accumulates while doubt is reinforced.
   Shared Flow movers; illustrative count and feeling, not a scale. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  // Station docks sit one token radius before each card's entry edge.
  // The next journey crosses behind that card and emerges at its other edge.
  const TASK=[565,190],DOUBT=[942,190],SUCCESS=[925,600],CREDIT=[460,464];
  const arc=(x,y,r,a,b)=>Array.from({length:33},(_,i)=>{
    const t=(a+(b-a)*i/32)*Math.PI/180;
    return [x+r*Math.cos(t),y+r*Math.sin(t)];
  });
  const bend=(a,b,c,d)=>Array.from({length:33},(_,i)=>{
    const t=i/32,u=1-t;
    return [0,1].map(k=>u*u*u*a[k]+3*u*u*t*b[k]+3*u*t*t*c[k]+t*t*t*d[k]);
  });
  const NEXT=[TASK,[740,190],DOUBT];
  const SPLIT=[1200,320],MERGE=[940,600];
  const DEPART=[DOUBT,[1100,190],...arc(1100,290,100,-90,0).slice(1),SPLIT];
  const JOIN=[MERGE,SUCCESS];
  const OVER=[...DEPART,[1200,500],...arc(1100,500,100,0,90).slice(1),...JOIN];
  const RUSH=[...DEPART,...bend(SPLIT,[1200,355],[1130,355],[1130,390]).slice(1),
    [1130,480],...arc(1080,480,50,0,90).slice(1),
    ...bend([1080,530],[1010,530],[1010,600],MERGE).slice(1),...JOIN.slice(1)];
  const RETURN=[SUCCESS,[560,600],...arc(560,500,100,90,180).slice(1),CREDIT];
  const RESET=[CREDIT,[460,290],...arc(560,290,100,180,270).slice(1),TASK];
  const HOME=[...RETURN,...RESET.slice(1)];
  const trips=[
    {start:.6,end:1.8,path:NEXT},
    {start:1.9,end:3.3,path:OVER},
    {start:5.6,end:6.7,path:HOME},
    {start:6.8,end:8,path:NEXT},
    {start:8.1,end:9.5,path:RUSH},
    {start:11.8,end:13.2,path:HOME}];
  const praiseTrips=[
    {start:3.4,end:4.5},
    {start:4.5,end:5.6},
    {start:9.6,end:10.7},
    {start:10.7,end:11.8}];
  const stages=[[0,"Clance's model: success, then doubt"],
    [.6,'1. A new task brings doubt'],[1.9,'2. Over-prepare to cover the doubt'],
    [3.4,'3. Success: the count goes up'],[4.5,'4. Praise bounces off: "luck"'],
    [5.6,'5. Doubt is reinforced'],[6.8,'6. Next task: doubt again'],
    [8.1,'7. Or put it off, then rush'],[9.6,'8. Another success'],
    [10.7,'9. Still credited to luck'],[11.8,'Doubt meets the next task intact'],
    [13.2,"Successes rise; the doubt doesn't"]];
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock,count=t>=9.6?2:t>=3.4?1:0,laps=t>=13.2?2:t>=6.7?1:0;
    const active=trips.find(s=>t>=s.start&&t<s.end),praise=praiseTrips.find(s=>t>=s.start&&t<s.end);
    const tokenAt=sampleTime=>{
      let pos=TASK;
      for(const s of trips){
        if(sampleTime<s.start)break;
        const p=F.seg(sampleTime,s.start,s.end);
        if(s.path===HOME){
          // A brief visible stop at credit, without adding another beat.
          pos=p<.55?M.moverPoint(RETURN,p/.55,{ease:F.smooth}):p<.65?CREDIT:
            M.moverPoint(RESET,(p-.65)/.35,{ease:F.smooth});
        }else pos=M.moverPoint(s.path,p,{ease:F.smooth});
      }
      return pos;
    };
    ctx.save();ctx.font=F.font(36,500);
    const fit=(full,short,width)=>ctx.measureText(full).width<=width?full:short;
    const rushName=fit('put it off, then rush','delay then rush',500);
    const doubtName=fit('Doubt and fear','Doubt',284);
    const creditName=fit('Credit: luck or effort','Luck or effort',440);
    const fraudName=fit('feels like a fraud','fraud sense',360);
    const overName=fit('over-prepare','overprepare',330);
    const successName=fit('Success and praise','Success + praise',440);
    const note=fit("Clance's model, from therapy and groups. Not a diagnosis.","Clance's model. Not a diagnosis.",1152);
    ctx.font=F.font(36,600);
    // Praise touches the waiting token from above, clear of station lettering.
    const touch=[SUCCESS[0]+50,SUCCESS[1]-40];
    const deflect=F.sample([touch,[900,520],[780,490],[650,472]],false,24);
    const praiseMoves=praiseTrips.map((s,i)=>({...s,path:i===0?[[975,480],touch]:i===2?deflect.slice().reverse():deflect}));
    ctx.restore();
    const part=(id,kind,paint)=>H.part(ctx,o,id,kind,paint);
    const label=(id,text,x,y,extra={})=>part(id,'label',hot=>H.text(ctx,text,x,y,{...extra,color:hot||extra.color||C.text}));
    H.title(ctx,o,'The impostor cycle');
    H.stage(ctx,o,stages.filter(([at])=>t>=at).at(-1)[1]);
    part('loop-track','route',hot=>{
      for(const points of [NEXT,OVER,RUSH,HOME])K.path(ctx,{points,stroke:hot||C.blue,width:7,cap:'round',join:'round'});
      // Permanent direction marks belong to the same track as both routes.
      for(const [points,p] of [[NEXT,.95],[OVER,.36],[RUSH,.47],[RETURN,.48],[RESET,.45]]){
        const q=F.at(F.poly(points),p),a=[q[0]-q[2]*20,q[1]-q[3]*20];
        K.path(ctx,{points:[a,q.slice(0,2)],stroke:hot||C.blue,width:3,arrow:true,head:16});
      }
    });
    // Paint the self token below the station fills, like the track itself.
    M.mover(ctx,t,{position:tokenAt,diameter:30,echoes:active?5:0,color:active?C.amber:C.textDim,outline:active?C.amberCore:C.blueLt});
    for(const [id,x,y,w,name,tx] of [
      ['task',580,161,320,'A new task',740],
      ['doubt',957,161,286,doubtName,1100],
      ['success',420,571,490,successName,665],
      ['credit',240,391,440,creditName,460]]){
      part(id+'-card','station',hot=>K.box(ctx,{x,y,w,h:58,radius:14,fill:C.navy,stroke:hot||C.blueLt,width:2}));
      label(id+'-name',name,tx,y+41,{align:'center'});
    }
    label('over-name',overName,1240,650,{align:'right',color:C.textDim});
    label('rush-name',rushName,1100,370,{align:'right',color:C.textDim});
    part('lane-leaders','leader',hot=>{
      K.path(ctx,{points:[[1100,617],[1100,600]],stroke:hot||C.textDim,width:2});
      K.path(ctx,{points:[[1100,357],[1130,420]],stroke:hot||C.textDim,width:2});
    });
    label('success-count-name','successes:',64,222);
    part('success-count','readout',hot=>H.text(ctx,String(count),64,297,
      {size:64,weight:600,color:hot||(praise&&[3.4,9.6].includes(praise.start)?C.amber:C.text)}));
    label('fraud-name',fraudName,64,355,{color:C.textDim});
    part('fraud-bar','readout',hot=>{
      K.box(ctx,{x:140,y:380,w:84,h:260,radius:10,fill:C.navy,stroke:hot||C.blueLt,width:3});
      const height=158+laps*24;
      K.box(ctx,{x:148,y:632-height,w:68,h:height,radius:5,fill:hot||C.blueLt});
      // The unchanged opening level makes the two small rises visible at rest.
      K.path(ctx,{points:[[128,474],[236,474]],stroke:hot||C.textDim,width:2});
    });
    // Only one object travels: the self token waits while praise approaches and deflects.
    const praiseAt=sampleTime=>{
      let pos=[975,480];
      for(const s of praiseMoves){
        if(sampleTime<s.start)break;
        pos=M.moverPoint(s.path,F.seg(sampleTime,s.start,s.end),{ease:F.smooth});
      }
      return pos;
    };
    M.mover(ctx,t,{position:praiseAt,label:'well done',echoes:0,
      color:praise?C.amber:C.blue,outline:praise?C.amberCore:C.blueLt});
    H.note(ctx,o,note);
  });}
  K.register('workpsychImpostor',{draw},{prefix:'workpsych'});
})();
