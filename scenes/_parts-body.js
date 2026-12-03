/* Body parts review: three pieces x outline/explosion/pull-out. Not a film.
   Technical IDs from parts.debug are diagnostics; teaching captions are 36 px.
   Native labels are enabled; frame names live in assets/body/parts.json.
   Pull-outs add a full-size caveat beside the scaled context drawing. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts;
  const cases=[
    {name:'bodyLieCues',o:{mode:'accuracy'},pick:'accuracy/bar',explode:'accuracy',label:'Accuracy bar'},
    {name:'bodyPosture',o:{mode:'single',openness:.3},pick:'posture/arm-left',explode:'posture',label:'Arm with hand'},
    {name:'bodyProxemics',o:{},pick:'personal/band',explode:null,label:'Personal distance band'}
  ];
  function invoke(ctx,item,extra,V={ox:0,oy:0,s:1}) {
    EX[item.name].draw(ctx,V,Object.assign({p:1,t:1.75,labels:true},item.o,extra));
  }
  window.SCENE={explain:true,fps:24,duration:9/24,bodyPartsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames:9}),
    draw(ctx,t,frame) {
      const f=Math.floor(F.clamp(Number.isFinite(frame)?frame:0,0,8)),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,1.75,{motes:{n:16,seed:37},pool:.25});
      const all=P.capture(c=>invoke(c,item,{})),selected=all.find(p=>p.id===item.pick);
      if(!selected||selected.box.w<=0||selected.box.h<=0)throw Error('Missing body review part: '+item.pick);
      if(mode===0) {
        invoke(ctx,item,{});
        P.debug(ctx,all.filter(p=>p.box.w>0&&p.box.h>0&&(p.id===item.pick||p.parent===item.explode)));
      } else if(mode===1) {
        const moves={};
        const pieces=all.filter(p=>p.parent===item.explode&&p.box.w>0&&p.box.h>0&&!['title','scope-note','research-caveat'].includes(p.id));
        pieces.forEach((p,i)=>{
          const angle=(i/Math.max(1,pieces.length))*F.TAU;
          moves[p.id]={dx:Math.cos(angle)*38,dy:Math.sin(angle)*46,scale:.92};
        });
        invoke(ctx,item,{parts:moves});
      } else {
        invoke(ctx,item,{except:[item.pick],alpha:.38},{ox:18,oy:130,s:.58});
        const b=selected.box,scale=Math.min(1.65,470/b.w,350/b.h);
        invoke(ctx,item,{only:[item.pick],parts:{[item.pick]:{dx:960-(b.x+b.w/2),dy:350-(b.y+b.h/2),scale,highlight:1}}});
        F.text(ctx,item.label,960,565,{size:36,align:'center',color:F.C.amberCore});
        F.text(ctx,'Part movement changes the diagram, not the research finding.',640,614,{size:36,align:'center',color:F.C.textDim});
        F.text(ctx,'Research caveat: tendencies, not mind reading.',640,677,{size:36,align:'center',color:F.C.amberCore});
      }
    }
  };
})();
