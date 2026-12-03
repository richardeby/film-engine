/* Music parts: outlined, exploded, pulled-out stills for three representative pieces.
   Exact semantic IDs, fixed clocks, no new drawing copies or crop-based fallbacks. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts,V={ox:0,oy:0,s:1};
  const cases=[
    {name:'musicKeyboard',options:{active:['C4','E4','G4']},pick:'keyboard/key-Cs4',explodeParent:'keyboard'},
    {name:'musicTriads',options:{quality:'minor'},pick:'minor',explodeParent:null},
    {name:'musicHarmonics',options:{mode:'string',t:0},pick:'mode-3',explodeParent:null}
  ];
  const frames=cases.flatMap((c,i)=>['outlined','exploded','pulled-out'].map((m,j)=>({frame:i*3+j,label:c.name+' — '+m})));
  const invoke=(ctx,c,extra={})=>EX[c.name].draw(ctx,V,{p:1,t:.5,labels:true,...c.options,...extra,except:['title',...(extra.except||[])]});
  window.SCENE={explain:true,fps:24,duration:9/24,partsCases:cases,
    info:()=>({kind:'music parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){const f=Math.floor(F.clamp(Number.isFinite(frame)?frame:0,0,8)),c=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,1.25,{motes:{n:16,seed:81},pool:.25});
      const all=P.capture(s=>invoke(s,c)),top=all.filter(p=>p.parent===null),selected=all.find(p=>p.id===c.pick);
      if(!selected||selected.box.w<=0)throw Error('Missing music review part: '+c.pick);
      if(mode===0){invoke(ctx,c);P.debug(ctx,all.filter(p=>p.id!=='title'&&!p.id.startsWith('title/')));}
      else if(mode===1){const parts={};
        all.filter(p=>p.parent===c.explodeParent&&!['title','label','axis','legend'].includes(p.kind)).forEach(p=>{
          const cx=p.box.x+p.box.w/2,cy=p.box.y+p.box.h/2;
          parts[p.id]={dx:(cx-640)*.06,dy:(cy-370)*.1,scale:.83};
          if(c.name==='musicKeyboard')parts[p.id].dy=p.id.includes('s4')?-60:40;
        });invoke(ctx,c,{parts});
      }else{
        const left={};top.forEach(p=>left[p.id]={scale:.45,origin:[0,0],dx:20,dy:200,alpha:.4});
        invoke(ctx,c,{except:[selected.id],parts:left});
        const b=selected.box,scale=Math.min(1.35,500/b.w,430/b.h);
        invoke(ctx,c,{only:[selected.id],parts:{[selected.id]:{dx:950-(b.x+b.w/2),dy:360-(b.y+b.h/2),scale}}});
        F.text(ctx,c.pick,950,633,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.95);ctx.fillRect(0,0,1280,48);ctx.restore();
      F.text(ctx,frames[f].label,24,36,{size:36,color:F.C.amberCore});
    }
  };
})();
