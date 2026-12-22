/* Published support-desk results, with a schematic human-edited example chat.
   Shared direct page zoom and movers; Q001-Q014. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  // A zero baseline and 200 pixels per schematic unit preserve the early ratio;
  // the gap is widest for the newest and closes by 12+ months.
  const WITHOUT=[[400,390],[580,374],[870,317],[1190,190]];
  const WITH=[[400,330],[580,317],[870,284],[1190,190]];
  const FOCUS={x:544,y:293,w:72,h:48};
  const stages=[[0,"1. One firm's support agents, 2020-21"],[3.4,"2. Inside a new agent's chat"],
    [4,'3. A reply drawn from past chats'],[5.4,'4. The agent edits it'],
    [6.8,'5. Sent: issue resolved sooner'],[9,'6. Biggest gain for the newest'],
    [11.4,'7. Little change for the most experienced']];
  function thumbnail(c,o){H.part(c,o,'new-agent-point','chat',hot=>{
    K.box(c,{...FOCUS,radius:9,fill:C.navy,stroke:hot||C.blueLt,width:3});
    K.box(c,{x:554,y:302,w:50,h:12,radius:4,fill:hot||C.blueLt});
    K.box(c,{x:568,y:322,w:36,h:10,radius:4,fill:hot||C.textDim});
  });}
  function outside(c,o){
    const t=o.clock,gap=F.seg(t,9,10.2),level=F.seg(t,10.2,11.4);
    H.part(c,o,'axes','axis',hot=>{
      K.path(c,{points:[[400,190],[400,590],[1216,590]],stroke:hot||C.blue,width:3});
      K.path(c,{points:[[388,590],[400,590]],stroke:hot||C.blue,width:3});
      [400,580,870,1190].forEach(x=>K.path(c,{points:[[x,590],[x,600]],stroke:hot||C.blue,width:3}));
    });
    H.part(c,o,'measure-name','label',hot=>H.text(c,'issues resolved per hour',64,166,{color:hot||C.textDim}));
    H.part(c,o,'zero-level','label',hot=>H.text(c,'0',376,600,{align:'right',color:hot||C.textDim}));
    H.part(c,o,'months-name','label',hot=>H.text(c,'months on the job',790,654,{align:'center',color:hot||C.textDim}));
    [0,2,'6+','12+'].forEach((word,i)=>H.part(c,o,'month-'+i,'label',hot=>
      H.text(c,String(word),[400,580,870,1190][i],615,{align:'center',color:hot||C.textDim})));
    H.part(c,o,'without-tool','series',hot=>K.path(c,{points:WITHOUT,stroke:hot||C.textDim,width:9}));
    H.part(c,o,'with-tool','series',hot=>K.path(c,{points:WITH,stroke:hot||C.blueLt,width:10}));
    H.part(c,o,'with-name','label',hot=>{
      H.text(c,'with the tool',540,205,{color:hot||C.blueLt});
    });
    H.part(c,o,'without-name','label',hot=>{
      K.box(c,{x:710,y:405,w:486,h:48,radius:6,fill:C.ink});
      H.text(c,'without the tool',720,440,{color:hot||C.textDim});
    });
    H.part(c,o,'line-name-links','leader',hot=>{
      K.path(c,{points:[[800,212],[800,286]],stroke:hot||C.blueLt,width:2});
      K.path(c,{points:[[800,405],[800,332]],stroke:hot||C.textDim,width:2});
    });
    H.part(c,o,'new-agent-name','label',hot=>{
      H.text(c,'new agent',500,288,{align:'right',color:hot||C.text});
    });
    H.part(c,o,'new-agent-link','leader',hot=>K.path(c,{points:[[500,281],[544,310]],stroke:hot||C.blueLt,width:2}));
    H.part(c,o,'new-agent-gap','gap',hot=>{
      const y=390-60*gap,tone=hot||(t>=9&&t<10.2||t>=13.4?C.coral:C.blue);
      K.path(c,{points:[[400,y],[386,y],[386,390],[400,390]],stroke:tone,width:6});
    });
    H.part(c,o,'gap-name','label',hot=>H.text(c,'about +30%',364,373,{align:'right',
      color:hot||(t>=9&&t<10.2||t>=13.4?C.coral:C.textDim)}));
    H.part(c,o,'gap-link','leader',hot=>{
      K.path(c,{points:[[364,360],[386,360]],stroke:hot||C.textDim,width:2});
    });
    H.part(c,o,'tenure-match','match',hot=>{
      K.path(c,{points:[[580,317],[870,317]],stroke:hot||C.blue,width:3,dash:[12,10]});
      // The full dashed comparison exists from zero; its bright trace grows.
      const x=M.moverPoint([[582,317],[870,317]],level)[0];
      K.path(c,{points:[[580,317],[x,317]],stroke:hot||(t>=10.2&&t<11.4?C.amber:C.textDim),width:4,dash:[12,10]});
    });
    H.part(c,o,'experienced-name','label',hot=>H.text(c,'no clear gain',1216,164,{align:'right',color:hot||C.textDim}));
    H.part(c,o,'experienced-link','leader',hot=>K.path(c,{points:[[1190,171],[1190,176]],stroke:hot||C.textDim,width:2}));
    H.part(c,o,'experience-marker','marker',hot=>{
      const q=M.moverPoint(WITH,F.seg(t,11.4,12.4),{ease:'inOut'});
      K.marker(c,{x:q[0],y:q[1],rx:14,fill:C.navy,stroke:hot||(t>=11.4&&t<12.4?C.amber:C.blueLt),width:4});
    });
    H.part(c,o,'average','number',hot=>{
      const p=F.seg(t,12.4,13.4),x=M.moverPoint([[112,472],[312,472]],p)[0];
      K.path(c,{points:[[112,472],[312,472]],stroke:hot||C.blue,width:4});
      K.path(c,{points:[[112,472],[Math.max(114,x),472]],stroke:hot||(t>=12.4&&t<13.4?C.amber:C.blue),width:6});
      if(t>=12.4)H.text(c,'+'+Math.round(15*p)+'%',212,540,{
        size:64,weight:600,align:'center',color:hot||(t<13.4?C.amber:C.text)});
    });
    H.part(c,o,'average-name','label',hot=>H.text(c,'average',212,580,{align:'center',color:hot||C.textDim}));
    thumbnail(c,o);
    // Line tracers are temporary emphasis, not selectable anatomy.
    for(const [path,start,end] of [[WITHOUT,.6,1.9],[WITH,1.9,3.3]])
      M.mover(c,t,{start,end,path,diameter:30,echoes:0,color:C.amber,outline:C.amberCore});
  }
  function inside(c,o){
    const t=F.clamp(o.clock,4,8.4),collect=F.seg(t,4,5.4);
    const edit=F.seg(t,5.4,6.8),send=F.seg(t,6.8,8);
    const active=t<8;
    H.part(c,o,'past-name','label',hot=>H.text(c,'past chats',64,204,{color:hot||C.text}));
    H.part(c,o,'top-agents-name','label',hot=>H.text(c,'top agents',64,249,{color:hot||C.text}));
    for(let i=0;i<4;i++)H.part(c,o,'past-chat-'+(i+1),'chat',hot=>{
      const y=264+i*72;
      K.box(c,{x:64,y,w:220,h:56,radius:9,fill:i<2?C.indigo:C.navy,stroke:hot||(i<2?C.blueLt:C.blue),width:i<2?6:2});
      for(let j=0;j<2;j++)K.path(c,{points:[[84,y+18+j*19],[258-j*35,y+18+j*19]],stroke:hot||(i<2?C.blueLt:C.textDim),width:i<2?6:4});
    });
    H.part(c,o,'past-trail','trail',hot=>{
      [292,364,436,508].forEach(y=>K.path(c,{points:[[284,y],[330,y]],stroke:hot||C.blue,width:2}));
      K.path(c,{points:[[330,508],[330,358],[550,358]],stroke:hot||C.blue,width:2,dash:[6,8]});
    });
    H.part(c,o,'customer-message','chat',hot=>{
      K.box(c,{x:550,y:174,w:666,h:104,radius:16,fill:C.navy,stroke:hot||C.blueLt,width:3});
    });
    H.part(c,o,'customer-name','label',hot=>H.text(c,'customer (example)',570,211,{color:hot||C.textDim}));
    H.part(c,o,'customer-words','label',hot=>H.text(c,"My report won't export",570,260,{color:hot||C.text}));
    H.part(c,o,'suggestion-slot','panel',hot=>K.box(c,{x:550,y:322,w:666,h:96,radius:12,fill:C.navy,stroke:hot||C.blue,width:2}));
    H.part(c,o,'reply-box','panel',hot=>K.box(c,{x:550,y:516,w:666,h:96,radius:12,fill:C.navy,stroke:hot||C.blue,width:2}));
    H.part(c,o,'reply-name','label',hot=>H.text(c,'reply box',570,654,{color:hot||C.textDim}));
    H.part(c,o,'human-agent','person',hot=>{
      K.marker(c,{x:470,y:478,rx:30,fill:hot||C.blueLt});
      K.box(c,{x:430,y:520,w:80,h:88,radius:18,fill:hot||C.indigo,stroke:C.blueLt,width:3});
      K.path(c,{points:[[502,541],[524,566],[538,557]],stroke:hot||C.blueLt,width:12});
      K.path(c,{points:[[448,608],[444,636],[472,636]],stroke:hot||C.textDim,width:12});
      K.path(c,{points:[[488,608],[496,636],[520,636]],stroke:hot||C.textDim,width:12});
    });
    H.part(c,o,'agent-name','label',hot=>H.text(c,'agent',470,436,{align:'center',color:hot||C.text}));
    // One persistent card is suggested, edited below, then sent upward by the human.
    const q=t<6.8?M.moverPoint([[550,322],[550,516]],edit,{ease:'inOut'}):
      M.moverPoint([[550,516],[550,300]],send,{ease:'inOut'});
    H.part(c,o,'reply-card','reply',hot=>{
      const tone=hot||(t>=5.4&&active?C.amber:C.blueLt);
      K.box(c,{x:q[0],y:q[1],w:666,h:96,radius:12,fill:C.navy,stroke:tone,width:3});
    });
    H.part(c,o,'reply-heading','label',hot=>H.text(c,t<5.4?'suggested reply':t<6.8?'agent edits':'sent by agent',q[0]+20,q[1]+37,{color:hot||C.text}));
    H.part(c,o,'reply-words','label',hot=>{
      H.text(c,t<6.4?'Try':'Use',q[0]+20,q[1]+80,{color:hot||(t>=5.4&&t<6.8?C.amber:t<5.4?C.textDim:C.text)});
      c.save();c.font=F.font(36,500);const dx=c.measureText('Try ').width;c.restore();
      H.text(c,'export settings',q[0]+20+dx,q[1]+80,{color:hot||(t<5.4?C.textDim:C.text)});
    });
    H.part(c,o,'suggestion-fill','mark',hot=>{
      const x=M.moverPoint([[24,88],[640,88]],collect)[0];
      K.path(c,{points:[[q[0]+24,q[1]+88],[q[0]+Math.max(26,x),q[1]+88]],stroke:hot||(t<5.4?C.textDim:C.blue),width:4});
    });
    if(t<5.4)M.mover(c,t,{start:4,end:5.4,sample:time=>({
      point:M.moverPoint([[306,292],[330,292],[330,358],[550,358]],F.seg(time,4,5.4),{ease:'inOut'}),
      width:40,height:40}),echoes:0,color:C.amber,outline:C.amberCore});
    H.part(c,o,'resolved-check','check',hot=>{
      K.path(c,{points:[[82,579],[103,600],[145,557]],stroke:hot||(t>=8?C.text:C.dusk),width:11});
    });
    H.part(c,o,'resolved-name','label',hot=>H.text(c,'resolved',64,654,{color:hot||(t>=8?C.text:C.textDim)}));
    H.part(c,o,'chat-timer','timer',hot=>{
      c.save();c.beginPath();c.arc(350,588,60,-Math.PI/2,Math.PI*1.25);c.setLineDash([8,7]);c.lineWidth=4;c.strokeStyle=hot||C.blueLt;c.stroke();c.restore();
      c.save();c.beginPath();c.arc(350,588,60,-Math.PI/2,Math.PI*(t>=8?.4:1.25));c.lineWidth=10;c.strokeStyle=hot||(t>=8?C.text:C.textDim);c.stroke();c.restore();
      K.path(c,{points:[[350,588],[350,548]],stroke:hot||C.textDim,width:5});
      K.path(c,{points:[[303,541],[294,532]],stroke:hot||C.blueLt,width:6});
    });
    H.part(c,o,'timer-name','label',hot=>H.text(c,'timer',370,516,{align:'center',color:hot||C.textDim}));
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[3.4,4,4.0001,8.3998,8.4,9],
      from:{draw:c=>outside(c,o),focus:c=>thumbnail(c,o)},focus:FOCUS,
      frame:{x:48,y:160,w:1184,h:500},border:C.ink,inside:c=>inside(c,o),
      overlay:c=>{
        H.title(c,o,'AI at work: who gets faster?');
        let stage=stages.filter(([at])=>o.clock>=at).at(-1)[1];
        c.save();c.font=F.font(36,500);
        if(c.measureText(stage).width>1152)stage=o.clock<3.4?'1. Support agents, 2020-21':o.clock>=11.4?'7. Most experienced: little change':stage;
        const full='Schematic lines. 5,172 agents at one firm, published 2025.';
        const note=c.measureText(full).width<=1152?full:'Schematic. 5,172 agents; one firm; 2025.';
        c.restore();H.stage(c,o,stage);H.note(c,o,note);
      }});
  });}
  K.register('aiwProductivity',{draw},{prefix:'aiw'});
})();
