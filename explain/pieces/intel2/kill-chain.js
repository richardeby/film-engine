/* EXPLAIN.killChain.draw(ctx,V,{p,t,labels,highlight,alpha,active=2,
     blockedAt=null,stages=STAGES,title,subtitle,note}).
   Lockheed Martin's seven-stage defensive model. active is 0..6; blockedAt
   1..6 interrupts the connector BEFORE that zero-based stage. null = no block.
   Later stages remain visible but muted, with no downstream moving packet.
   Custom stages: max 7 {id,lines:[up to 3 lines]}; reusable ordered process.
   No attack procedures, code, targets or tooling. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.intel2,C=F.C,K=EX.kit;
  const STAGES=[
    {id:'recon',lines:['Reconnaissance']},
    {id:'weapon',lines:['Weaponization']},
    {id:'delivery',lines:['Delivery']},
    {id:'exploit',lines:['Exploitation']},
    {id:'install',lines:['Installation']},
    {id:'c2',lines:['Command','and Control']},
    {id:'objectives',lines:['Actions on','Objectives']},
  ];
  const POS=[[180,270],[485,270],[790,270],[1095,270],[1095,505],[790,505],[485,505]];
  const PATHS=[[[321,270],[344,270]],[[626,270],[649,270]],[[931,270],[954,270]],
    [[1095,348],[1095,427]],[[954,505],[931,505]],[[649,505],[626,505]]];
  function shield(ctx,x,y) {
    ctx.fillStyle=C.coral;ctx.beginPath();ctx.moveTo(x-19,y-23);ctx.lineTo(x+19,y-23);
    ctx.lineTo(x+18,y+6);ctx.quadraticCurveTo(x+11,y+20,x,y+27);ctx.quadraticCurveTo(x-11,y+20,x-18,y+6);ctx.closePath();window.EXPLAIN.parts.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
    H.line(ctx,[[x-9,y],[x+9,y]],C.ink,4);
  }
  function draw(ctx,V,o) {
    H.scene(ctx,V,o,s=>{
      const stages=(Array.isArray(s.stages)?s.stages:STAGES).filter(Boolean).slice(0,7);
      const active=F.clamp(Math.floor(K.num(s.active,2)),0,Math.max(0,stages.length-1));
      const blocked=Number.isInteger(s.blockedAt)&&s.blockedAt>=1&&s.blockedAt<stages.length?s.blockedAt:null;
      H.heading(ctx,s,s.title||'The cyber kill chain',s.subtitle||'Lockheed Martin’s seven-stage defensive model');
      PATHS.forEach((path,i)=>{ return window.EXPLAIN.parts.part(ctx,String('stage-'+(i+1)+'-to-stage-'+(i+2)),'edge',()=>{
        if(i>=stages.length-1)return;
        const q=window.EXPLAIN.parts.progress(F.stagger(s.p,i+1,7)), stopped=blocked!==null&&i>=blocked-1;
        window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx,path,F.ease.out(q),{color:stopped?C.dusk:C.blueLt,width:3,head:7})));
        if(!stopped&&i===active)H.packet(ctx,path,s.t,q);
        if(blocked===i+1)H.part(ctx,s.p,i+1,7,(path[0][0]+path[1][0])/2,(path[0][1]+path[1][1])/2,()=>
          shield(ctx,(path[0][0]+path[1][0])/2,(path[0][1]+path[1][1])/2));
      }); });
      stages.forEach((st,i)=>{ return window.EXPLAIN.parts.part(ctx,String(st.id),'group',()=>{
        const [x,y]=POS[i], dim=blocked!==null&&i>=blocked, hi=H.hit(s.highlight,st.id)||i===active;
        H.part(ctx,s.p,i,7,x,y,q=>{
          H.box(ctx,x-139,y-75,278,150,dim?C.navy:C.tealDk,hi&&!dim?C.coral:C.blue);
          H.dot(ctx,x,y-76,22,hi&&!dim?C.coral:C.blue);
          {
            H.words(ctx,String(i+1),x,y-64,q,{size:36,align:'center'});
            const lines=Array.isArray(st.lines)?st.lines.slice(0,3):[String(st.lines||'')];
            H.words(ctx,lines,x,y+12-(lines.length-1)*22,q,{align:'center',leading:44,color:dim?C.textDim:C.text});
          }
          for(let j=0;j<5;j++)H.dot(ctx,x-36+j*18,y+59,2,C.blueLt);
        });
      }); });
      if(blocked!==null){
        const path=PATHS[blocked-1], x=(path[0][0]+path[1][0])/2, y=(path[0][1]+path[1][1])/2;
        H.call(ctx,s,'block',x,y,745,405,'Interrupt here');
      } else H.call(ctx,s,'model',180,345,70,405,'Find defensive opportunities');
      H.note(ctx,s,s.note||'Defensive model; real attacks can skip or repeat stages.');
    });
  }
  EX.killChain={draw,STAGES};window.EXPLAIN.parts.attach(EX.killChain,'killChain'); EX.pieces.killChain=EX.killChain;
})();
