/* Native parts review: outlined, exploded, pulled out for three pieces.
   Debug captions are review metadata. No motion surfaces, fetch or narration. */
(function(){
  'use strict';const F=window.FLAT,EX=window.EXPLAIN,P=EX.parts;
  const cases=[
    {name:'research2LiteratureSearch',method:'draw',oi:1,pick:'query/concept-sleep',args:[{ox:0,oy:0,s:1},{p:1,t:2.25,labels:true,step:3}]},
    {name:'research2PrismaFlow',method:'draw',oi:1,pick:'report-excluded',args:[{ox:0,oy:0,s:1},{p:1,t:2.25,labels:true}]},
    {name:'research2ForestPlot',method:'draw',oi:1,pick:'pooled',args:[{ox:0,oy:0,s:1},{p:1,t:2.25,labels:true}]}
  ];
  const frames=cases.flatMap((item,i)=>['outlined','exploded','pulled out'].map((mode,j)=>({frame:i*3+j,label:item.name+' / '+mode})));
  function call(ctx,item,extra,V){EX[item.name].draw(ctx,V||item.args[0],Object.assign({},item.args[1],extra));}
  window.SCENE={explain:true,fps:24,duration:9/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(8,Math.floor(Number.isFinite(frame)?frame:0))),item=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.25,{motes:{n:16,seed:31},pool:.25});
      const all=P.capture(c=>call(c,item,{})),top=all.filter(p=>p.parent===null&&p.box.w>0&&p.box.h>0);
      if(mode===0){call(ctx,item,{});P.debug(ctx,all);}
      else if(mode===1){
        const parts={};for(const p of top){const cx=p.box.x+p.box.w/2,cy=p.box.y+p.box.h/2;
          parts[p.id]={dx:(cx-640)*.10,dy:(cy-360)*.06,scale:.88};}
        // A child moves independently, so the hierarchy can be inspected too.
        parts[item.pick]=Object.assign({},parts[item.pick],{dy:-35,highlight:1});call(ctx,item,{parts});
      }else{
        const selected=all.find(p=>p.id===item.pick);if(!selected||selected.box.w<=0)throw Error('research2: missing pull-out '+item.pick);
        call(ctx,item,{except:[item.pick],alpha:.30},{ox:30,oy:165,s:.48});
        const b=selected.box,scale=Math.min(1.25,590/b.w,390/b.h);
        call(ctx,item,{only:[item.pick],parts:{[item.pick]:{scale,dx:930-(b.x+b.w/2),dy:360-(b.y+b.h/2),highlight:1}}});
        F.text(ctx,item.pick,930,651,{size:36,align:'center',color:F.C.amberCore});
      }
      ctx.save();ctx.fillStyle=F.rgba(F.C.ink,.95);ctx.fillRect(0,0,1280,46);ctx.restore();
      F.text(ctx,item.name+' / '+['outlined','exploded','pulled out'][mode],20,34,{size:36,color:F.C.amberCore});
    }
  };
})();
