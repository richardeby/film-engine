/* An illustrative reach, separate study results, and one schematic case.
   Shared direct page zoom, morphs and movers; J001-J011. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:535,y:219,w:210,h:100};
  const TASKS=['ideas','analysis','brand case','writing','pitch'];
  // The edge is uneven by design: its peaks are illustrative, not measured.
  const EDGE=[[64,200],[104,164],[142,202],[196,156],[240,200],[292,170],[336,204],[392,158],[446,200],[512,176],
    [538,334],[640,356],[742,334],[768,182],[822,204],[868,160],[918,202],[968,168],[1016,204],[1074,156],[1124,200],[1172,166],[1216,198],
    [1216,406],[64,406]];
  const FLAT=EDGE.map(([x,y],i)=>i<EDGE.length-2?[x,350]:[x,y]);
  const HALF=EDGE.map((q,i)=>i<10?q:FLAT[i]);
  const STAGES=[[0,'1. Same-looking tasks'],[2.6,'2. Inside: more done, faster'],
    [4.6,'3. Into the brand case'],[5.2,'4. One note changes the answer'],
    [7.2,'5. AI had the note, still said A'],[10,'6. Fewer right answers']];
  // Keep long annotations on one baseline at wider fallback metrics.
  function fit(c,word,x,y,width,extra={}){
    c.save();c.font=F.font(extra.size||36,extra.weight||500);
    const sx=Math.min(1,width/c.measureText(word).width);
    c.translate(x,y);c.scale(sx,1);H.text(c,word,0,0,extra);c.restore();
  }
  function task(c,o,i){
    const x=65+i*235;
    H.part(c,o,'task-'+i,'task',hot=>K.box(c,{x,y:219,w:210,h:100,radius:12,fill:C.navy,stroke:hot||C.blueLt,width:3}));
    H.part(c,o,'task-name-'+i,'label',hot=>fit(c,TASKS[i],x+105,281,194,{align:'center',color:hot||C.text}));
  }
  function outer(c,o){
    const t=o.clock;
    H.part(c,o,'reach','region',hot=>{
      const a=t<1.6?FLAT:HALF,b=t<1.6?HALF:EDGE,p=t<1.6?F.seg(t,.6,1.6):F.seg(t,1.6,2.6);
      M.morph(c,a,b,p,{ease:'inOut',fillA:hot||C.indigo,fillB:hot||C.indigo,strokeA:hot||(t>=.6&&t<2.6?C.amber:C.blueLt),strokeB:hot||(t>=.6&&t<2.6?C.amber:C.blueLt),width:6});
    });
    TASKS.forEach((_,i)=>task(c,o,i));
    H.part(c,o,'reach-name','label',hot=>H.text(c,'what AI does well',82,397,{color:hot||C.textDim}));
    H.part(c,o,'inside-panel','panel',hot=>K.box(c,{x:64,y:426,w:460,h:232,radius:12,fill:C.navy,stroke:hot||C.blue,width:2}));
    H.part(c,o,'inside-name','label',hot=>H.text(c,'4 kinds of task, with AI',84,466,{color:hot||C.text}));
    [['done','12.2%','more done',184,2.6,3.6],['speed','25.1%','faster',414,3.6,4.6]].forEach(([id,value,label,x,start,end])=>{
      const p=F.seg(t,start,end),active=t>=start&&t<end;
      H.part(c,o,id+'-result','number',hot=>{
        K.path(c,{points:[[x-90,566],[x+90,566]],stroke:hot||C.blue,width:4});
        const q=M.moverPoint([[x-90,566],[x+90,566]],p);
        K.path(c,{points:[[x-90,566],q],stroke:hot||(active?C.amber:C.blueLt),width:7});
        if(p===1)fit(c,value,x,548,210,{align:'center',size:60,weight:600,color:hot||C.text});
      });
      H.part(c,o,id+'-name','label',hot=>H.text(c,label,x,618,{align:'center',color:hot||C.textDim}));
    });
    H.part(c,o,'case-panel','panel',hot=>K.box(c,{x:546,y:426,w:670,h:232,radius:12,fill:C.navy,stroke:hot||C.blue,width:2}));
    H.part(c,o,'case-name','label',hot=>fit(c,'brand case: right answer',566,466,630,{color:hot||C.text}));
    [['none','no AI',84.5],['ai','with AI',70.6],['lesson','AI + lesson',60]].forEach(([id,name,value],i)=>{
      const start=10.6+i,end=start+1,p=F.seg(t,start,end),y=484+i*58,active=t>=start&&t<end,x0=788,full=270;
      H.part(c,o,id+'-bar-name','label',hot=>fit(c,name,770,y+31,196,{align:'right',color:hot||C.textDim}));
      H.part(c,o,id+'-bar','bar',hot=>{
        K.box(c,{x:x0,y,w:full,h:40,radius:0,fill:C.ink,stroke:hot||C.blue,width:2});
        if(p>0)K.box(c,{x:x0,y,w:full*value/100*p,h:40,radius:0,fill:hot||(active?C.amber:C.blueLt)});
        // Every bar ends at its own number. The gap to the no-AI level is a bracket, never fill.
        if(i>0&&p===1){
          const a=x0+full*value/100+5,b=x0+full*.845-5;
          K.path(c,{points:[[a,y+20],[b,y+20]],stroke:hot||C.coral,width:hot?8:5});
          for(const x of [a,b])K.path(c,{points:[[x,y+9],[x,y+31]],stroke:hot||C.coral,width:hot?8:5});
        }
      });
      H.part(c,o,id+'-value','number',hot=>{if(p===1)fit(c,value+'%',1202,y+40,136,{align:'right',size:56,weight:600,color:hot||C.text});
        else K.path(c,{points:[[1150,y+22],[1190,y+22]],stroke:hot||C.blue,width:3});});
    });
    if(t>=11.6)H.part(c,o,'no-ai-level','reference',hot=>
      K.path(c,{points:[[1016,526],[1016,642]],stroke:hot||C.textDim,width:hot?6:3,dash:[8,7]}));
  }
  function person(c,o,id,x,name){
    H.part(c,o,id+'-person','person',hot=>{
      K.marker(c,{x,y:398,rx:29,fill:hot||C.textDim});
      K.box(c,{x:x-41,y:434,w:82,h:62,radius:19,fill:hot||C.blueLt});
    });
    H.part(c,o,id+'-person-name','label',hot=>H.text(c,name,x,536,{align:'center',color:hot||C.text}));
  }
  // Two lanes under the same two files. Left: a person alone. Right: a person with AI.
  function inner(c,o){
    const t=F.clamp(o.clock,5.2,10);
    H.part(c,o,'interviews','sheet',hot=>{
      K.box(c,{x:76,y:168,w:530,h:168,radius:12,fill:C.navy,stroke:hot||C.blueLt,width:3});
      for(const [y,w] of [[240,330],[316,250]])K.path(c,{points:[[104,y],[104+w,y]],stroke:hot||C.blue,width:6});
      // The marked line stays marked after a copy of it is carried down.
      K.path(c,{points:[[104,278],[500,278]],stroke:hot||C.amber,width:10});
    });
    H.part(c,o,'interviews-name','label',hot=>H.text(c,'interview notes',104,212,{color:hot||C.text}));
    H.part(c,o,'spreadsheet','sheet',hot=>{
      K.box(c,{x:674,y:168,w:530,h:168,radius:12,fill:C.navy,stroke:hot||C.blueLt,width:3});
      K.box(c,{x:852,y:234,w:320,h:32,radius:0,fill:hot||C.blueLt});
      K.box(c,{x:852,y:284,w:180,h:32,radius:0,fill:hot||C.blueLt});
    });
    H.part(c,o,'spreadsheet-name','label',hot=>H.text(c,'spreadsheet',702,212,{color:hot||C.text}));
    ['A','B'].forEach((s,i)=>H.part(c,o,'data-'+s+'-name','label',hot=>fit(c,'Brand '+s,702,262+i*50,138,{color:hot||C.textDim})));
    H.part(c,o,'lane-line','divider',hot=>K.path(c,{points:[[640,356],[640,648]],stroke:hot||C.blue,width:3,dash:[10,10]}));
    person(c,o,'none',142,'no AI');person(c,o,'ai',1138,'with AI');
    H.part(c,o,'ai-panel','panel',hot=>{
      K.box(c,{x:690,y:364,w:330,h:150,radius:12,fill:C.navy,stroke:hot||(t>=7.2&&t<9.4?C.amber:C.blueLt),width:4});
    });
    H.part(c,o,'ai-panel-name','label',hot=>H.text(c,'AI',712,404,{color:hot||C.text}));
    for(const [id,x] of [['none',214],['ai',690]])H.part(c,o,id+'-slot','slot',hot=>
      K.box(c,{x,y:566,w:id==='ai'?514:392,h:84,radius:12,fill:C.ink,stroke:hot||C.blueLt,width:3}));
    // Alone: the spreadsheet says A until the marked note arrives, then the answer turns to B.
    const turn=F.seg(t,6.2,7.2),squash=Math.max(.02,Math.abs(Math.cos(Math.PI*turn))),flipped=turn>=.5;
    H.part(c,o,'none-answer','answer',hot=>{
      c.save();c.translate(330,608);c.scale(1,squash);
      K.box(c,{x:-98,y:-30,w:196,h:60,radius:9,fill:flipped?C.tealDk:C.navy,stroke:hot||(turn>0&&turn<1?C.amber:C.blueLt),width:3});
      fit(c,flipped?'Brand B':'Brand A',0,13,176,{align:'center',color:hot||C.text});c.restore();
    });
    if(turn===1)H.part(c,o,'none-verdict','label',hot=>H.text(c,'right',452,621,{color:hot||C.tealLt}));
    const note=M.moverPoint([[330,278],[390,440]],F.seg(t,5.2,6.2),{ease:'inOut'});
    H.part(c,o,'marked-note','note',hot=>{
      K.box(c,{x:note[0]-150,y:note[1]-41,w:300,h:82,radius:9,fill:C.navy,stroke:hot||C.amber,width:4});
      fit(c,'one key note',note[0],note[1]+13,270,{align:'center',color:hot||C.text});
    });
    // With AI: both files go in, the note included, and a neat answer A comes out.
    M.mover(c,t,{start:7.2,end:8.3,path:[[640,300],[640,350],[855,452]],label:'both files',minWidth:240,height:84,echoes:0});
    const answer=M.moverPoint([[855,462],[855,608]],F.seg(t,8.3,9.4),{ease:'inOut'});
    if(t>=8.3)H.part(c,o,'ai-answer','answer',hot=>{
      K.box(c,{x:answer[0]-98,y:answer[1]-30,w:196,h:60,radius:9,fill:C.navy,stroke:hot||(t<9.4?C.amber:C.blueLt),width:3});
      fit(c,'Brand A',answer[0],answer[1]+13,176,{align:'center',color:hot||C.text});
    });
    if(t>=9.4)H.part(c,o,'ai-verdict','label',hot=>{
      H.text(c,'wrong',978,621,{color:hot||C.coral});
      // Coral is also the highlight color, so a selected label gains an underline.
      if(hot)K.path(c,{points:[[978,632],[1080,632]],stroke:hot,width:5});
    });
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[4.6,5.2,5.2001,9.9998,10,10.6],
      from:{draw:c=>outer(c,o),focus:c=>task(c,o,2)},focus:FOCUS,
      frame:{x:48,y:156,w:1184,h:506},border:C.ink,inside:c=>inner(c,o),
      overlay:c=>{
        H.title(c,o,'The jagged frontier of AI');
        H.stage(c,o,STAGES.filter(([at])=>o.clock>=at).at(-1)[1]);
        if(o.labels)H.part(c,o,'note','label',hot=>fit(c,'One firm, spring 2023. This case was picked because AI fails it.',64,694,1152,{color:hot||C.textDim}));
      }});
  });}
  K.register('aiwJaggedFrontier',{draw},{prefix:'aiw'});
})();
