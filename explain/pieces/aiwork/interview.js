/* EXPLAIN.aiwInterview.draw(ctx,V,{p,t,alpha,labels,highlight})
   Flow: speech reaches a transcript, words reach one skill model, a score
   reaches a report, and the report reaches a person. HireVue's documented
   pipeline; fictional answer and score. Ledger W001-W010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.aiworkKit,M=E.motion,F=window.FLAT,C=F.C;
  const X=[150,395,640,885,1130],Y=190,W=190,HT=320;
  const stages=[[0,'1. Your answer is recorded'],[1.2,'2. Speech to text: the words become text'],
    [3.8,'3. One model per skill scores the words'],[8.6,'4. The score goes into a report'],
    [11.2,'5. A recruiter reads it and decides'],[13.2,'The AI scores the words; a person decides']];
  function figure(c,x,y,color){
    K.marker(c,{x,y,rx:30,fill:color,isolate:true});
    K.box(c,{x:x-39,y:y+44,w:78,h:98,radius:28,fill:color,stroke:null,isolate:true});
    for(const dx of [-22,22])K.path(c,{points:[[x+dx,y+130],[x+dx,y+181]],stroke:color,width:16,isolate:true});
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const t=o.clock,words=t>=3.2,level=t<6?0:Math.min(3,Math.floor((t-6)/(2/3)+1e-8)),report=t>=10.6,person=t>=13.2;
    H.title(ctx,o,'How AI interviews score answers');
    H.stage(ctx,o,stages.filter(s=>t>=s[0]).at(-1)[1]);
    const ids=['answer','transcript','skill-model','report','recruiter'],names=['Answer','Transcript','Skill model','Report','Recruiter'];
    X.forEach((x,i)=>{
      H.part(ctx,o,ids[i],'card',hot=>{
        K.box(ctx,{x:x-W/2,y:Y,w:W,h:HT,radius:18,fill:C.navy,stroke:hot||C.blue,width:3,isolate:true});
        if(i===0){
          K.box(ctx,{x:70,y:262,w:112,h:228,radius:9,fill:C.ink,stroke:hot||C.blueLt,width:2,isolate:true});
          figure(ctx,126,300,hot||C.textDim);
          K.box(ctx,{x:194,y:328,w:32,h:62,radius:16,fill:hot||C.blueLt,stroke:null,isolate:true});
          K.path(ctx,{points:[[187,366],[187,406],[233,406],[233,366]],stroke:hot||C.blueLt,width:4,isolate:true});
          K.path(ctx,{points:[[210,407],[210,450],[190,450],[230,450]],stroke:hot||C.blueLt,width:4,isolate:true});
        }
        if(i===1){
          if(words){H.text(ctx,'I fixed',x,338,{size:40,align:'center',color:hot||C.text});H.text(ctx,'the bill',x,396,{size:40,align:'center',color:hot||C.text});}
          else for(const y of [316,374])K.box(ctx,{x:x-76,y,w:152,h:20,radius:8,fill:hot||C.tealDk,stroke:null,isolate:true});
          H.text(ctx,'example',x,478,{align:'center',color:hot||C.textDim});
        }
        if(i===2){
          for(let j=0;j<5;j++)K.box(ctx,{x:x-87,y:462-j*46,w:174,h:40,radius:4,fill:hot||(j<level?C.amber:C.tealDk),stroke:null,isolate:true});
          H.text(ctx,'expert',x,311,{align:'center',color:hot||C.textDim});
          H.text(ctx,'novice',x,495,{align:'center',color:hot||(level?C.ink:C.textDim)});
        }
        if(i===3){
          H.text(ctx,'Score',x,310,{align:'center',color:hot||C.textDim});
          K.box(ctx,{x:x-87,y:334,w:174,h:94,radius:32,fill:report?C.amber:C.indigo,stroke:null,isolate:true});
          H.text(ctx,report?'3 of 5':'?',x,396,{size:44,align:'center',color:hot||(report?C.ink:C.textDim)});
          H.text(ctx,'example',x,478,{align:'center',color:hot||C.textDim});
        }
        if(i===4)figure(ctx,x,300,hot||C.textDim);
      });
      H.part(ctx,o,ids[i]+'-name','label',hot=>{
        if(i===2){H.text(ctx,'Skill',x,220,{align:'center',color:hot||C.text});H.text(ctx,'model',x,262,{align:'center',color:hot||C.text});}
        else H.text(ctx,names[i],x,220,{align:'center',color:hot||C.text});
      });
    });
    H.part(ctx,o,'skill-name','label',hot=>H.text(ctx,'Communication',640,170,{align:'center',color:hot||C.textDim}));
    H.part(ctx,o,'route','route',hot=>{
      for(let j=0;j<4;j++)K.path(ctx,{points:[[X[j],518],[X[j],544],[X[j+1],544],[X[j+1],518]],stroke:hot||C.tealDk,width:3,isolate:true});
    });
    H.part(ctx,o,'not-scored','panel',hot=>{
      K.box(ctx,{x:64,y:576,w:736,h:104,radius:16,fill:C.navy,stroke:hot||C.tealDk,width:2,isolate:true});
      K.marker(ctx,{x:110,y:612,rx:16,fill:null,stroke:hot||C.textDim,width:3,isolate:true});
      K.path(ctx,{points:[[91,652],[91,638],[129,638],[129,652]],stroke:hot||C.textDim,width:3,isolate:true});
      K.path(ctx,{points:[[83,660],[139,594]],stroke:hot||C.textDim,width:4,isolate:true});
      H.text(ctx,'HireVue does not score:',156,617,{color:hot||C.textDim});
      H.text(ctx,'face, tone, background',156,662,{color:hot||C.textDim});
    });
    H.part(ctx,o,'decision','chip',hot=>{
      K.box(ctx,{x:828,y:582,w:388,h:92,radius:22,fill:person?C.amber:C.navy,stroke:hot||(person?C.amberCore:C.blue),width:3,isolate:true});
      H.text(ctx,'A person',1022,618,{align:'center',color:hot||(person?C.ink:C.textDim)});
      H.text(ctx,'decides',1022,660,{align:'center',color:hot||(person?C.ink:C.textDim)});
    });
    const legs=[{a:1.2,b:3.2,path:[[210,452],[210,544],[395,544],[395,522]]},
      {a:3.8,b:5.8,path:[[395,544],[640,544]],label:'words'},
      {a:8.6,b:10.6,path:[[640,544],[885,544]],label:'3 of 5'},
      {a:11.2,b:13.2,path:[[885,544],[1130,544]],label:'3 of 5'}];
    for(const leg of legs){
      M.mover(ctx,t,{start:leg.a,end:leg.b,path:leg.path,label:leg.label});
      const target=leg.a===11.2?{x:828,y:582,w:388,h:92}:{x:leg.path.at(-1)[0]-W/2,y:Y,w:W,h:HT};
      M.arrival(ctx,F.seg(t,leg.b,leg.b+(leg.b===5.8?.2:.4)),target);
    }
  });}
  K.register('aiwInterview',{draw},{prefix:'aiw'});
})();
