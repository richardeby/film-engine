/* EXPLAIN.hwDataCenter.draw(ctx,V,{p=1,t=0,labels=true,alpha=1,speed=1})
   Illustrative evaporative cooling system with on-site and off-site water use.
   speed [0,3] scales symbolic flow, vapor, meter and rack heat, not throughput.
   No volumes, rates or facility measurements. Supports shared parts/only/except.
   CPU caller context; pure time functions, no canvases, random draws or history. */
(function () {
  'use strict';
  const K=EXPLAIN.kit,P=EXPLAIN.parts, F=FLAT,H=EXPLAIN.hardwareHelpers,C=F.C;
  function draw(ctx,V,options={}){
    const o=K.state(options),speed=F.clamp(K.number(o.speed,{fallback:1}),0,3),t=F.mod(o.t,120)*speed;
    if(P.build(o.p)<=0)return;
    return K.view(ctx,{view:V,alpha:o.alpha},()=>{
    {
      const part=(id,kind,fn)=>P.part(ctx,id,kind,()=>{ctx.save();try{ctx.globalAlpha*=F.ease.out(P.progress(o.p));fn();}finally{ctx.restore();}});
      const text=(s,x,y,color=C.text,size=36,align='left')=>F.label(ctx,s,x,y,1,{color,size,align,shadow:false});
      const pipe=(points,color,phase=0)=>{
        H.line(ctx,points,F.rgba(color,.45),9);const path=F.poly(points);
        for(let i=0;i<6;i++){const q=F.at(path,F.mod(t*.18+phase+i/6,1));H.dot(ctx,q[0],q[1],5,color);}
      };
      const vapor=(x,y,spread=70)=>{
        for(let i=0;i<7;i++){const u=F.mod(t*.28+i/7,1),dx=(i%3-1)*spread/3+Math.sin(u*5+i)*9;
          ctx.save();ctx.globalAlpha*=(1-u)*.7;H.dot(ctx,x+dx,y-u*75,7+u*12,C.blueLt);ctx.restore();}
      };
      part('Title','title',()=>{if(o.labels){text('Computing uses water in two places',50,65,C.text,46);text('Illustrative cooling system: designs and energy sources vary',50,115,C.textDim);}});
      part('Site boundary','region',()=>{H.line(ctx,[[940,155],[940,675]],F.rgba(C.blueLt,.3),2);text('On site',64,175,C.tealLt);text('Off site',980,175,C.blueLt);});
      part('Electricity','edge',()=>{
        const pts=[[1220,400],[1240,400],[1240,215],[340,215],[340,290],[284,290]];
        H.line(ctx,pts,C.amber,3);F.spark(ctx,F.poly(pts),F.mod(t*.22,1.2),.12,C.amberCore,4,1);
        text('Electricity',430,202,C.amberCore);
      });
      part('Cooling loop','edge',()=>{
        pipe([[284,330],[705,330]],C.coral);pipe([[680,420],[284,420],[284,375]],C.tealLt,.3);
        text('Cooling loop',370,300);text('Heat out',410,367,C.coral);text('Cooled water',360,466,C.tealLt);
      });
      part('Server racks','group',()=>{
        text('Server racks',64,260);
        for(let i=0;i<3;i++){const x=65+i*77;F.glow(ctx,x+32,350,65,C.coral,.2+.08*Math.sin(t*3+i));H.box(ctx,x,285,65,137,C.indigo,C.blueLt,8);
          for(let j=0;j<4;j++){H.box(ctx,x+9,298+j*27,47,18,C.tealDk,null,3);H.dot(ctx,x+45,307+j*27,3,C.amber);}}
      });
      part('Cooling tower','region',()=>{
        ctx.fillStyle=C.tealDk;ctx.beginPath();F.line(ctx,[[680,420],[710,303],[800,303],[830,420]]);ctx.closePath();ctx.fill();
        H.box(ctx,676,420,158,33,C.blue);H.line(ctx,[[708,303],[800,303]],C.blueLt,5);
        H.line(ctx,[[705,350],[805,350]],C.tealLt,3);H.line(ctx,[[695,380],[817,380]],C.tealLt,3);
        text('Cooling tower',650,500);
      });
      part('Evaporation','region',()=>{vapor(755,300);text('Evaporation',650,190,C.blueLt);});
      part('Make-up water','edge',()=>{
        pipe([[95,600],[610,600],[610,445],[676,445]],C.blueLt,.1);
        text('Local supply',64,558,C.blueLt);text('Make-up water',64,656,C.blueLt);
      });
      part('Water meter','mark',()=>{
        H.dot(ctx,450,600,31,C.ink);H.dot(ctx,450,600,29,C.blueLt);
        H.dot(ctx,450,600,23,C.indigo);
        const a=Math.floor(t*4)%12*F.TAU/12;
        H.line(ctx,[[450,600],[450+18*Math.sin(a),600-18*Math.cos(a)]],C.amberCore,4);
        text('Meter',400,558);
      });
      part('Power plant','region',()=>{
        H.box(ctx,980,350,240,125,C.indigo,C.blueLt,10);
        H.box(ctx,1000,315,45,35,C.tealDk);H.box(ctx,1120,295,45,55,C.tealDk);
        text('Power plant',980,282);
        text('Generates',1000,400);text('electricity',1000,447);
      });
      part('Power plant cooling','group',()=>{
        pipe([[1005,475],[1005,590],[1190,590],[1190,475]],C.blueLt,.4);
        H.box(ctx,1065,544,65,65,C.tealDk);vapor(1097,545,35);
        text('Cooling water',965,651,C.blueLt);
      });
      part('Note','label',()=>{if(o.labels)text('Moving dots show flow, not measured water use.',50,704,C.textDim);});
    }
    return {speed};
    });
  }
  K.register('hwDataCenter',{draw});
})();
