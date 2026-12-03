/* Nine parts-review stills: outlined, exploded, pulled out for Bell, Grover,
   hardware. Native parts only, no canvas creation or image crops. All positions
   are editorial decompositions, not physical separation of quantum subsystems.
   Pull-outs use the exact captured ID; a missing ID is a review failure. */
(function(){
  'use strict';const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,K=EX.qcompKit;
  const V={ox:40,oy:86,s:.85};
  const cases=[
    {name:'qcompBell',method:'draw',args:[V,{p:1,t:2.4,labels:true,step:2}],oi:1,pick:'circuit/cnot'},
    {name:'qcompGrover',method:'draw',args:[V,{p:1,t:2.4,labels:true,step:4,marked:5}],oi:1,pick:'amplitudes/item-5'},
    {name:'qcompHardware',method:'draw',args:[V,{p:1,t:2.4,labels:true}],oi:1,pick:'ions'}
  ];
  const frames=cases.flatMap(c=>['outlined','exploded','pulled-out'].map(mode=>({label:c.name+' — '+mode}))).map((f,frame)=>({frame,...f}));
  function invoke(ctx,c,extra={},view=V){EX[c.name].draw(ctx,view,{...c.args[1],...extra});}
  window.SCENE={explain:true,fps:24,duration:frames.length/24,partsCases:cases,
    info:()=>({kind:'parts review stills',visualReview:'pending',frames}),
    draw(ctx,t,frame){
      const f=K.int(frame,0,0,8),c=cases[Math.floor(f/3)],mode=f%3;
      F.ground(ctx,1280,720,2.4,{motes:{n:16,seed:73,alpha:.4}});
      if(mode===0){invoke(ctx,c);P.debug(ctx,P.capture(scratch=>invoke(scratch,c)));}
      else if(mode===1){
        const all=P.capture(scratch=>invoke(scratch,c)),parts={};
        for(const p of all.filter(p=>p.parent===null&&!['title','label'].includes(p.kind))){
          const cx=p.box.x+p.box.w/2,cy=p.box.y+p.box.h/2;
          parts[p.id]={dx:(cx-584)*.07,dy:(cy-390)*.05,scale:.91};
        }
        if(c.name==='qcompBell'){
          parts['circuit/h']={dx:-40,dy:-18};parts['circuit/cnot']={dx:45,dy:20};
        }else if(c.name==='qcompGrover'){
          for(let j=0;j<8;j++)parts['amplitudes/item-'+j]={dx:(j-3.5)*7,dy:j%2?20:-20};
        }else{
          for(let j=0;j<3;j++)parts['ions/trap/ion-'+j]={dy:-18-j*7};
        }
        invoke(ctx,c,{parts});
      }else{
        const all=P.capture(scratch=>invoke(scratch,c)),selected=all.find(p=>p.id===c.pick);
        if(!selected||selected.box.w<=0||selected.box.h<=0)throw Error('Missing qcomp pull-out: '+c.pick);
        invoke(ctx,c,{except:[c.pick],alpha:.4},{ox:18,oy:175,s:.48});
        const b=selected.box,scale=Math.min(1.7,500/b.w,400/b.h);
        invoke(ctx,c,{only:[c.pick],parts:{[c.pick]:{dx:930-(b.x+b.w/2),dy:365-(b.y+b.h/2),scale,highlight:.6}}});
        F.text(ctx,c.pick,930,650,{size:36,align:'center',color:F.C.amberCore});
      }
      F.text(ctx,frames[f].label,32,46,{size:36,color:F.C.amberCore});
    }
  };
})();
