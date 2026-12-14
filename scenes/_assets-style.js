/* 44 studies, 280 seconds at 30 fps. Original geometric art only.
   Each family: ten 6-second component studies, then a 10-second composition.
   Review frames and segment names are exposed by info().
   Step 2 (2026-12-06): bright studies sit on the pale ground itself (no dark panels: the light is a saturated
   warm glow, rays a deeper tint of the mint); archival uses its own warm, muted palette and the archival pass. */
(function () {
  'use strict';
  const S=window.EXPLAIN.style,V={ox:0,oy:0,s:1},families=['night','abstract','bright','archival'];
  const components=['palette','ground','light','rim','haze','life','rays','archival','label','grade'];
  const segments=families.flatMap((family,i)=>[...components.map((component,j)=>({family,component,start:i*70+j*6,duration:6})),{family,component:'composition',start:i*70+60,duration:10}]);
  const circle=(x,y,r)=>Array.from({length:65},(_,i)=>[x+r*Math.cos(i*Math.PI/32),y+r*Math.sin(i*Math.PI/32)]);
  function shape(ctx,path,color){ctx.fillStyle=color;ctx.beginPath();path.forEach((p,i)=>i?ctx.lineTo(...p):ctx.moveTo(...p));ctx.closePath();ctx.fill();}
  function objects(ctx,p,t) {
    const a=circle(490,400+6*Math.sin(t),170),b=circle(810,480,130);
    shape(ctx,a,p.subject1);shape(ctx,b,p.subject2);
    shape(ctx,[[50,580],[120,350],[230,310],[320,580]],p.subject3);
    return [a,b];
  }
  function composition(ctx,family,t) {
    const p=S.palette(family),bright=family==='bright';S.ground(ctx,V,{family,t});
    const horizon=435,source=[1060,295];
    // Low horizon, a grounded cluster of three objects, and one side lamp. On the pale family the floor is a
    // deeper tint of the mint ground, never a dark panel.
    const floor=bright?S.tint(p.ground,-8,10):p.ground;
    shape(ctx,[[0,horizon],[1280,horizon],[1280,720],[0,720]],floor);
    ctx.save();try{ctx.beginPath();ctx.rect(0,horizon,1280,24);ctx.clip();S.haze(ctx,V,{family,band:'far',amount:.22});}finally{ctx.restore();}
    const shapes=[[[140,590],[140,390],[170,360],[330,360],[360,390],[360,590]],
      [[450,590],[450,335],[490,300],[680,300],[720,335],[720,590]],
      [[755,600],[785,505],[860,475],[925,535],[945,600]]];
    const colors=[p.subject1,p.subject2,p.subject3];
    for(let i=0;i<shapes.length;i++){
      const path=shapes[i],cx=path.reduce((s,p)=>s+p[0],0)/path.length,cy=path.reduce((s,p)=>s+p[1],0)/path.length;
      shape(ctx,path,colors[i]);S.rim(ctx,V,{path,lightDir:[source[0]-cx,source[1]-cy],color:p.accent});
    }
    S.haze(ctx,V,{family,band:'mid',amount:0});
    S.light(ctx,V,{x:source[0],y:source[1],color:p.accent,size:bright?40:56,family});
    S.life(ctx,V,t,{kind:bright?'bubbles':family==='night'?'twinkle':'dust',seed:87,density:.55,region:[0,0,1280,650],color:bright?S.tint(p.ground,-14,10):'#b4b1ff'});
    shape(ctx,[[0,679],[260,660],[500,695],[900,675],[1280,688],[1280,720],[0,720]],floor);
    S.haze(ctx,V,{family,band:'near',amount:.4});
    // Source light already owns its falloff; a neutral-luminance colour finish keeps its body flat.
    if(family==='archival')S.archival(ctx,V,t,{family,amount:1});
    else S.grade(ctx,V,{saturation:.98});
  }
  window.SCENE={explain:true,fps:30,duration:280,width:1280,height:720,
    draw(ctx,t){
      const sg=segments.find(s=>t>=s.start&&t<s.start+s.duration)||segments[t<0?0:segments.length-1];
      const u=Math.max(0,t-sg.start),family=sg.family,p=S.palette(family),kind=sg.component;
      if(kind==='composition'){composition(ctx,family,u);return;}
      // The ground segments show the pack's own default draw (ground plus twinkle), so LIBRARY.md's capture sees style.draw.
      if(kind==='ground')S.draw(ctx,V,{family,t:u});else S.ground(ctx,V,{family,t:u});
      if(kind==='palette')Object.values(p).forEach((c,i)=>shape(ctx,[[80+i*190,210],[250+i*190,210],[250+i*190,560],[80+i*190,560]],c));
      if(['rim','haze','archival','grade'].includes(kind))objects(ctx,p,u);
      if(kind==='light')S.light(ctx,V,{x:980,y:family==='bright'?440:320,color:p.accent,size:family==='bright'?40:64,strength:1,family});
      if(kind==='rim')S.rim(ctx,V,{path:circle(490,400+6*Math.sin(u),170),lightDir:[1,-.65],color:p.accent});
      if(kind==='haze')for(const [i,band] of ['far','mid','near'].entries()){
        ctx.save();try{ctx.beginPath();ctx.rect(i*1280/3,160,1280/3,560);ctx.clip();S.haze(ctx,V,{family,band,amount:.65});}finally{ctx.restore();}}
      if(kind==='life')for(const [i,k] of ['dust','twinkle','bubbles'].entries())S.life(ctx,V,u,{kind:k,density:1,region:[i*1280/3,170,1280/3,550],color:p.subject3});
      if(kind==='rays'){ctx.fillStyle=p.ground;ctx.fillRect(0,0,1280,720);S.rays(ctx,V,u,{family,ground:p.ground});}
      if(kind==='archival')S.archival(ctx,V,u,{family,amount:1});
      if(kind==='label')S.label(ctx,V,'A SIGNAL IN THE NOISE',{x:300,y:330,color:p.accent,ink:p.subject1,size:42});
      if(kind==='grade')S.grade(ctx,V,{blackPoint:.02,saturation:1.2,bloom:.35,vignette:.25,grain:.015});
      if(kind!=='label')S.label(ctx,V,family+' / '+kind,{x:48,y:42,size:24,color:p.accent,ink:p.subject1});
    },
    info:()=>({fps:30,frames:8400,segments:segments.map(s=>({...s,frames:[s.start*30,s.start*30+Math.floor(s.duration*15),s.start*30+s.duration*30-1]})),visualReview:'pending'})
  };
})();
