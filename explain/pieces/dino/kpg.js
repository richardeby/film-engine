/* EXPLAIN.kpg.draw(ctx,V,{view:'effects'|'survivors',phase:0..1,p,t,
   labels,alpha,highlight})
   phase drives impact/debris spread; p builds the diagram independently.
   highlight: impact, debris, darkness, cooling, food, birds, mammals,
   crocodilians, turtles. Globe and survivors are symbols, not geographic or
   taxon-specific reconstructions; timing and particle motion are illustrative. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,H=E.dinoHelpers,C=F.C,K=E.kit;
  function survivor(ctx,id,x,y,s,t){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    if(id==='birds')E.dinoTree.bird(ctx,95,0,1,t);
    else if(id==='mammals'){
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',33,-24],['C',9,-16,-13,-16,-20,-37]],C.teal,7)));
      for(const x0 of [57,121])window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',x0,-14],['Q',x0-5,3,x0+8,10],['L',x0+22,10]],C.tealDk,9)));
      const body=[['M',29,-27],['C',27,-61,83,-76,122,-57],['Q',143,-70,165,-47],['Q',177,-36,197,-30],['Q',183,-18,161,-18],['C',132,10,71,6,43,-10],['Q',30,-17,29,-27],['Z']];
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,body,H.gradient(ctx,C.teal,-68,6))));
      ctx.save();H.path(ctx,body);ctx.clip();window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,99,-5,53,21,F.rgba(C.blueLt,0.3))));ctx.restore();
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,139,-62,12,14,H.gradient(ctx,C.tealLt,-77,-47))));window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,140,-63,6,8,C.tealDk)));
      window.EXPLAIN.parts.leaf(ctx, "eye", 'mark', () => (H.eye(ctx,163,-41,3.5,t)));window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,194,-30,3,3,C.ink)));
      for(const x0 of [64,133])window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',x0,-11],['Q',x0-4,5,x0+8,12],['L',x0+23,12]],C.teal,8)));
    }else if(id==='crocodilians'){
      const body=[['M',0,-9],['C',43,-15,70,-36,111,-35],['Q',145,-35,166,-23],['C',183,-21,217,-22,234,-17],['Q',240,-15,239,-7],['Q',237,0,224,1],['L',172,3],['C',132,1,101,8,67,1],['Q',30,-8,0,-9],['Z']];
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,body,H.gradient(ctx,C.teal,-38,7))));
      for(const x0 of [78,145])window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',x0,-9],['Q',x0-17,5,x0-10,12],['Q',x0-1,16,x0+10,18]],C.teal,10)));
      for(let i=0;i<7;i++)window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',53+i*14,-23],['Q',57+i*14,-31,61+i*14,-32],['Q',66+i*14,-29,69+i*14,-25],['Z']],H.gradient(ctx,C.tealLt,-33,-23))));
      window.EXPLAIN.parts.leaf(ctx, "eye", 'mark', () => (H.eye(ctx,176,-21,3.6,t)));window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',193,-5],['Q',217,-3,235,-7]],C.tealDk,2)));
    }else if(id==='turtles'){
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,100,-30,68,48,H.gradient(ctx,C.teal,-78,18))));
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,105,2,55,13,F.rgba(C.blueLt,0.3))));
      for(const x0 of [58,135])window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',x0-9,-8],['Q',x0-12,8,x0+5,21],['Q',x0+16,28,x0+19,17],['Q',x0+10,1,x0+9,-8],['Z']],H.gradient(ctx,C.tealLt,-9,24))));
      ctx.save();ctx.beginPath();ctx.ellipse(100,-30,64,44,0,0,F.TAU);ctx.clip();
      for(let i=0;i<3;i++)window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',58+i*32,-64],['Q',61+i*32,-43,45+i*36,-17]],F.rgba(C.tealDk,0.65),3)));
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',39,-34],['Q',100,-47,164,-32]],F.rgba(C.tealDk,0.65),3)));ctx.restore();
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,179,-29,25,17,H.gradient(ctx,C.tealLt,-46,-12))));window.EXPLAIN.parts.leaf(ctx, "eye", 'mark', () => (H.eye(ctx,189,-33,3,t)));
    }
    ctx.restore();
  }
  function draw(ctx,V,o={}){
    const clock=K.number(o.t,{min:0,max:16});
    o={...o,p:1,t:16};
    if(!H.begin(ctx,V,o))return;
    const p=H.progress(o),t=H.time(o),phase=K.unit(o.phase,1);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'K–Pg extinction · 66 million years ago',o.view==='survivors'?'Some lineages survived; survival was selective.':'Chicxulub impact → worldwide environmental disruption',o)));
    if(o.view==='survivors'){
      const ids=['birds','mammals','crocodilians','turtles'],names=['Birds','Mammals','Crocodilians','Turtles'];
      ids.forEach((id,i)=>{ return window.EXPLAIN.parts.part(ctx, id, 'group', () => {
        const x=60+i*305,q=window.EXPLAIN.parts.progress(F.stagger(p,i,4));
        window.EXPLAIN.parts.leaf(ctx, id, 'group', () => (H.pop(ctx,x,192,q,()=>{
          window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,0,0,280,300,F.rgba(C.ink,0.4))));
          survivor(ctx,id,30,172,0.92,t);
          window.EXPLAIN.parts.leaf(ctx, id, 'mark', () => (H.emphasis(ctx,0,0,280,300,H.hi(o,id),t)));
          window.EXPLAIN.parts.leaf(ctx, "label-names-i", 'label', () => (H.label(ctx,names[i],140,255,1,{align:'center'})));
        })));
      }); });
      if(o.labels!==false){
        window.EXPLAIN.parts.leaf(ctx, "label-all-non-avian-dinosaurs-became-extinct", 'label', () => (H.label(ctx,'All non-avian dinosaurs became extinct.',60,564,p,{size:42,color:C.coral})));
        window.EXPLAIN.parts.leaf(ctx, "label-birds-are-the-surviving-dinosaur-lineage", 'label', () => (H.label(ctx,'Birds are the surviving dinosaur lineage.',60,619,p)));
        window.EXPLAIN.parts.leaf(ctx, "label-selected-survivors-shown-many-species-within-these-groups-died", 'label', () => (H.label(ctx,'Selected survivors shown; many species within these groups died.',60,684,p,{color:C.textDim})));
      }
    }else{
      window.EXPLAIN.parts.leaf(ctx, 'impact', 'group', () => (H.pop(ctx,300,400,p,()=>{
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,0,0,145,145,C.blue)));
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,0,0,90,145,F.rgba(C.teal,0.3))));
        // Latitude/longitude grid only: no invented continents or mapped impact point.
        for(const yy of [-70,0,70])window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[-Math.sqrt(145*145-yy*yy),yy],[Math.sqrt(145*145-yy*yy),yy]],F.rgba(C.blueLt,0.3),2)));
        const impact=F.seg(phase,0.18,0.4),flight=F.seg(phase,0,0.25);
        const ax=F.lerp(-170,-90,flight),ay=F.lerp(-245,-115,flight);
        if(phase<0.4){window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,ax,ay,35,C.amber,0.7)));window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[ax-32,ay-58],[ax,ay]],C.amber,7)));window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,ax,ay,12,12,C.amberCore)));}
        if(impact>0){
          window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,-90,-115,65,C.amber,0.65*impact)));
          for(let i=0;i<16;i++){
            const a=-2.7+i/15*2.4,r=(35+F.seg(phase,0.3,1)*95)*(0.85+0.15*Math.sin(i*2));
            window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,-90+Math.cos(a)*r,-115+Math.sin(a)*r,3+i%3,3+i%3,C.amber)));
          }
          window.EXPLAIN.parts.leaf(ctx, "ring", 'mark', () => (F.ring(ctx,-90,-115,12,75,F.mod(t*0.25,1),C.amber,3,impact)));
        }
        window.EXPLAIN.parts.leaf(ctx, 'impact', 'mark', () => (H.emphasis(ctx,-155,-155,310,310,H.hi(o,'impact'),t)));
      })));
      const effects=[['debris','Debris aloft','Dust, soot, sulfate aerosols'],['darkness','Less sunlight','Photosynthesis declines'],['cooling','Rapid cooling','Climate and habitats change'],['food','Food webs disrupted','Many species become extinct']];
      effects.forEach((a,i)=>{ return window.EXPLAIN.parts.part(ctx, a[0], 'group', () => {
        const q=window.EXPLAIN.parts.progress(F.stagger(p,i,4)),x=630,y=160+i*119;
        window.EXPLAIN.parts.leaf(ctx, a[0], 'group', () => (H.pop(ctx,x,y,q,()=>{
          window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,0,0,585,94,F.rgba(C.ink,0.45))));window.EXPLAIN.parts.leaf(ctx, a[0], 'mark', () => (H.emphasis(ctx,0,0,585,94,H.hi(o,a[0]),t)));
          {window.EXPLAIN.parts.leaf(ctx, "label-a-1", 'label', () => (H.label(ctx,a[1],22,37,1)));window.EXPLAIN.parts.leaf(ctx, "label-a-2", 'label', () => {
            // not yet in EXPLAIN.kit: full-size consequence text clipped by its arrival clock.
            const growth=F.smooth(F.seg(clock,4.4+i*2.6,5.2+i*2.6));
            ctx.save();
            if(growth<1){ctx.beginPath();ctx.rect(16,45,560*growth,46);ctx.clip();}
            H.label(ctx,a[2],22,79,1,{color:C.textDim});ctx.restore();
          });}
          if(i<3)window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[290,98],[290,115]],1,{color:C.tealLt,width:3,head:7})));
        })));
      }); });
      // The causal signal lands at each card before its consequence grows.
      // In the card it takes the empty right margin; between cards it follows
      // the original central arrows, keeping both text lines unobstructed.
      E.motion.mover(ctx,clock,{start:1.2,end:2.6,path:[[130,155],[210,285]]});
      E.motion.arrival(ctx,F.seg(clock,2.6,3.2),{x:210,y:285,r:65});
      E.motion.mover(ctx,clock,{start:3.2,end:4.4,path:[[245,300],[590,300],[610,270],[630,250]]});
      for(let i=0;i<4;i++){
        const arrival=4.4+i*2.6,y=160+i*119;
        E.motion.arrival(ctx,F.seg(clock,arrival,arrival+.8),{x:630,y,w:585,h:94});
        if(i<3)E.motion.mover(ctx,clock,{start:arrival+.8,end:arrival+2.6,
          path:[[1224,y+47],[1224,y+106],[920,y+106],[920,y+112],
            [1224,y+112],[1224,y+166]]});
      }
      if(o.labels!==false){
        window.EXPLAIN.parts.leaf(ctx, "label-chicxulub", 'label', () => (H.label(ctx,'Chicxulub',350,185,p)));window.EXPLAIN.parts.leaf(ctx, "label-yucat-n-mexico", 'label', () => (H.label(ctx,'Yucatán, Mexico',350,233,p,{color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "leader", 'mark', () => (H.leader(ctx,[[210,285],[325,270],[340,248]],p,C.amber)));
        window.EXPLAIN.parts.leaf(ctx, "label-globe-and-impact-are-schematic", 'label', () => (H.label(ctx,'Globe and impact are schematic.',60,613,p,{color:C.textDim})));
        window.EXPLAIN.parts.leaf(ctx, "label-effects-overlap-arrows-summarize-causes-not-equal-time-steps", 'label', () => (H.label(ctx,'Effects overlap; arrows summarize causes, not equal time steps.',60,686,p,{color:C.textDim})));
      }
    }
    ctx.restore();
  }
  K.register('kpg',{draw,survivor});
})();
