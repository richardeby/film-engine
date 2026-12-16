/* EXPLAIN.aiwJobExposure.draw(ctx,V,{p,t,alpha,labels,highlight})
   Zoom into a job's tasks, test each, return to the same job with its share.
   Example scoring only; no prediction or measured occupational score.
   Shared direct page zoom and arrival outlines. Ledger W011-W020. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.aiworkKit,M=E.motion,F=window.FLAT,C=F.C;
  const BOX={x:64,y:170,w:640,h:340},STOPS=[1,2.5,2.8,12.4,12.6,14.5];
  const tasks=[['Answer','emails'],['Look up','orders'],['Write','notes'],['Calm a','caller'],
    ['Fix a','refund'],['Train a','new hire'],['Judge odd','cases'],['Spot a','scam call']];
  function card(c,o){H.part(c,o,'job','card',hot=>{
    const done=o.clock>=STOPS[3];
    K.box(c,{...BOX,radius:24,fill:C.navy,stroke:hot||C.amber,width:3,isolate:true});
    H.text(c,'Customer support',96,236,{size:44,color:hot||C.text});
    H.text(c,'agent (example)',96,294,{size:44,color:hot||C.text});
    H.text(c,'8 tasks',96,352,{size:40,color:hot||C.textDim});
    for(let i=0;i<8;i++)K.box(c,{x:96+i*72,y:378,w:60,h:34,radius:7,fill:hot||(done&&i<3?C.amber:C.tealDk),stroke:null,isolate:true});
    H.text(c,done?'3 of 8 tasks':'Exposure: ?',96,472,{size:44,color:hot||(done?C.amber:C.textDim)});
  });}
  function outer(c,o){
    card(c,o);
    H.part(c,o,'legend','legend',hot=>{
      for(const [y,tag,col,rows] of [[214,'E1',C.amber,['AI could halve','the time']],[394,'E0',C.blue,['It cannot','halve the time']]]){
        K.box(c,{x:744,y:y-44,w:480,h:160,radius:20,fill:C.navy,stroke:hot||col,width:2,isolate:true});
        K.box(c,{x:760,y:y-42,w:100,h:58,radius:18,fill:hot||col,stroke:null,isolate:true});
        H.text(c,tag,810,y+2,{size:40,align:'center',weight:600,color:C.ink});
        rows.forEach((row,i)=>H.text(c,row,760,y+56+i*44,{size:40,color:hot||C.text}));
      }
    });
    H.part(c,o,'meaning','label',hot=>{
      H.text(c,'Exposure counts tasks.',64,584,{size:40,color:hot||C.text});
      H.text(c,'It is not job loss.',64,638,{size:40,color:hot||C.text});
    });
  }
  function inside(c,o,s){
    H.part(c,o,'test-question','label',hot=>{
      H.text(c,"Could AI cut this task's time in half,",80,193,{color:hot||C.text});
      H.text(c,'at the same quality?',80,239,{color:hot||C.text});
    });
    const elapsed=s.p*9.6,finished=Math.min(8,Math.floor((elapsed+.000001)/1.2)),active=s.phase==='run'?Math.min(7,Math.floor(elapsed/1.2)):-1;
    tasks.forEach((rows,i)=>{
      const x=64+(i%4)*292,y=268+Math.floor(i/4)*164,done=i<finished,yes=i<3;
      H.part(c,o,'task-'+(i+1),'task',hot=>{
        K.box(c,{x,y,w:276,h:154,radius:16,fill:C.navy,stroke:hot||C.tealDk,width:2,isolate:true});
        rows.forEach((row,k)=>H.text(c,row,x+138,y+42+k*40,{align:'center',color:hot||C.text}));
        H.text(c,done?(yes?'E1':'E0'):'?',x+138,y+134,{align:'center',weight:600,color:hot||(done?(yes?C.amber:C.blueLt):C.textDim)});
      });
      if(i===active)M.arrival(c,F.seg(elapsed,i*1.2,(i+1)*1.2),{x,y,w:276,h:154},{alpha:1,width:5,color:C.amber});
    });
    H.part(c,o,'count','label',hot=>H.text(c,Math.min(3,finished)+' of 8 tasks exposed',80,622,{color:hot||C.amber}));
  }
  const stages={read:'A job is a bundle of tasks',in:'Into one job',settle:'Test each task',
    run:"Could AI halve this task's time?",out:'Back out to the whole job',hold:'3 of 8 tasks exposed, not jobs lost'};
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:STOPS,from:{draw:c=>outer(c,o),focus:c=>card(c,o)},focus:BOX,
      frame:{x:48,y:146,w:1184,h:494},inside:(c,s)=>inside(c,o,s),
      overlay:(c,s)=>{H.title(c,o,'Which jobs can AI do, task by task?');H.stage(c,o,stages[s.phase]);
        H.note(c,o,"Example scoring, not a study's result");}});
  });}
  K.register('aiwJobExposure',{draw},{prefix:'aiw'});
})();
