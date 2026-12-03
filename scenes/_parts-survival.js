/* Nine stills: three representative pieces, outlined / exploded / pulled out.
   Physical arrangements are deliberately displaced for parts review only.
   No original scene or kit is changed; all clocks are fixed. */
(function(){'use strict';const E=window.EXPLAIN,F=window.FLAT,P=E.parts;
  const cases=[{name:'survivalShelterSnow',pick:'shelter/vent'},
    {name:'survivalWaterFilter',pick:'filter'}, {name:'survivalClothing',pick:'insulation'}];
  const frames=cases.flatMap(c=>['outlined','exploded','pulled out'].map(mode=>({label:c.name+' • '+mode}))).map((r,frame)=>Object.assign({frame},r));
  const invoke=(ctx,c,extra={})=>E[c.name].draw(ctx,{ox:0,oy:0,s:1},Object.assign({p:1,t:2.4,labels:true},extra));
  window.SCENE={explain:true,fps:24,duration:9/24,partsCases:cases,reviewFrames:frames,
    info:()=>({frames,visualReview:'pending',scope:'part manipulation; not a safe construction diagram'}),
    draw(ctx,t,frame){const f=Math.floor(F.clamp(Number.isFinite(frame)?frame:0,0,8)),c=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.4,{motes:{n:12,seed:735,alpha:.2}});
      const all=P.capture(s=>invoke(s,c)),roots=all.filter(r=>r.parent===null&&r.box.w&&r.box.h);
      if(mode===0){invoke(ctx,c);P.debug(ctx,all);}
      else if(mode===1){const parts={};for(const r of roots){if(['title','subtitle','notes'].includes(r.id))continue;
        const x=r.anchor[0]-640,y=r.anchor[1]-360,d=Math.hypot(x,y)||1;
        parts[r.id]={dx:x/d*40,dy:y/d*24,scale:.88};}
        if(c.name==='survivalShelterSnow'){parts['shelter/pad']={dy:42};parts['shelter/vent']={dx:80,dy:-8};}
        if(c.name==='survivalWaterFilter')parts['filter/membrane']={dx:68};
        if(c.name==='survivalClothing'){parts.shell={dx:-35};parts.insulation={dx:60};parts.base={dx:140};}
        invoke(ctx,c,{parts});
      }else{
        const r=all.find(r=>r.id===c.pick);if(!r||!r.box.w||!r.box.h)throw Error('Missing survival part: '+c.pick);
        const parts={};for(const p of roots)parts[p.id]={scale:.48,origin:[0,0],dx:22,dy:190,alpha:.38};
        invoke(ctx,c,{except:[c.pick],parts});
        const b=r.box,scale=Math.min(2,430/b.w,390/b.h);
        invoke(ctx,c,{only:[c.pick],parts:{[c.pick]:{scale,dx:971-(b.x+b.w/2),dy:369-(b.y+b.h/2)}}});
        F.text(ctx,c.pick,690,617,{size:36,color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.C.ink;ctx.fillRect(0,0,1280,43);ctx.restore();
      F.text(ctx,frames[f].label,24,32,{size:28,color:F.C.amberCore});
      // Debug IDs and this diagnostic overlay use smaller type; teaching labels remain 36+.
    }};
})();
