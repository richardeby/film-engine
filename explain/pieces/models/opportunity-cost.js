/* EXPLAIN.modelsOpportunityCost.draw(ctx,V,{p,t,labels,alpha,highlight,
   choice:'read'|'walk'|'film',parts,only,except}). Default read.
   model(choice) -> {choice,forgone,ranking} or {error}. Fixed example ranking.
   Parts: hour, options/{read,walk,film}, edge-*, cost. One exclusive hour.
   Opportunity cost is the value of the best forgone option, not their sum. */
(function(){
  'use strict';const H=EXPLAIN.modelsKit,C=FLAT.C,names={read:'Read',walk:'Walk',film:'Watch a film'};
  function model(choice='read'){
    const ranking=['read','walk','film'];
    return ranking.includes(choice)?{choice,forgone:ranking.find(x=>x!==choice),ranking}:{error:'choice: read, walk or film'};
  }
  H.register('modelsOpportunityCost',(ctx,s)=>{
    const time=s.p*16,M=EXPLAIN.motion;
    s={...s,p:1,t:0};
    const m=model(s.choice);if(m.error)return H.error(ctx,s,m.error);
    H.heading(ctx,s,'Opportunity cost','One free hour; choose one activity.');
    H.group(ctx,'hour','mark',()=>{
      H.paint(ctx,s,'clock','mark',(q,hi)=>{
        if(!q)return;H.dot(ctx,180,245,65,C.indigo);
        H.line(ctx,[[180,199],[180,245],[216,245]],hi?C.coral:C.amber,6);
      });
      H.text(ctx,s,'caption','1 hour',180,353,{align:'center'});
    });
    H.annotation(ctx,s,'ranking','Example preference: Read > Walk > Film',350,188);
    H.group(ctx,'options','group',()=>m.ranking.forEach((id,i)=>{
      H.card(ctx,s,id,350+i*295,255,270,135,names[id]+(id===m.choice?'\nChosen':''),
        {color:id===m.choice?C.tealDk:C.indigo,fill:id===m.choice?FLAT.smooth(FLAT.seg(time,4.2,5)):1,i:1,n:2});
    }));
    m.ranking.forEach((id,i)=>H.arrow(ctx,s,'edge-'+id,[[250,245],[335+i*295,235]],{cue:id===m.choice,dash:id===m.choice?undefined:[6,6],i:1,n:2}));
    (s.labels !== false && H.card(ctx,s,'cost',300,478,880,105,'Best forgone: '+names[m.forgone]+'\nIts value is the opportunity cost',{fill:FLAT.smooth(FLAT.seg(time,13.6,14.5))}));
    H.note(ctx,s,'Compare the best available alternative, not all of them.\nThe example assumes fixed preferences and exclusive choices.');
    const chosen=m.ranking.indexOf(m.choice),forgone=m.ranking.indexOf(m.forgone);
    M.mover(ctx,time,{start:1.3,end:4.2,path:[[250,245],[335+chosen*295,235]]});
    M.arrival(ctx,FLAT.seg(time,4.2,4.7),[350+chosen*295,255,270,135]);
    // The same exclusive hour is compared with its highest-ranked alternative.
    M.mover(ctx,time,{start:5.5,end:7.7,path:[[335+chosen*295,235],[250,245]]});
    M.mover(ctx,time,{start:7.7,end:10,path:[[250,245],[335+forgone*295,235]]});
    M.arrival(ctx,FLAT.seg(time,10,10.5),[350+forgone*295,255,270,135]);
    if(s.labels!==false){
      M.mover(ctx,time,{start:10.8,end:13.6,path:[[485+forgone*295,420],[740,448]],label:names[m.forgone]});
      M.arrival(ctx,FLAT.seg(time,13.6,14.1),[300,478,880,105]);
    }
    return m;
  },{model});
})();
