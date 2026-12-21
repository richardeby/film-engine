/* Reversible receptor blocking; retained cell and molecules at both scales. Schematic, K001-K016. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FRAME={x:48,y:154,w:1184,h:478},FOCUS={x:326,y:324,w:108,h:478*108/1184},X=[230,500,770,1040];
  const stages=[[0,'1. A long day: sleep pressure builds'],[2.6,'2. Inside a wake-promoting cell, later'],
    [3.2,'3. Adenosine docks: the brake'],[5.2,'4. Adenosine leaves; caffeine fills docks'],
    [11.2,'5. Adenosine finds no free dock'],[12.2,'Alert; sleep pressure is still there']];
  // The fused hexagon and pentagon are shared; only adenosine has the lower sugar.
  function core(c,tone,fill=C.ink,width=5){
    K.path(c,{points:[[-46,-16],[-18,-32],[10,-16],[10,16],[-18,32],[-46,16]],
      closed:true,fill,stroke:tone,width});
    K.path(c,{points:[[10,-16],[34,-27],[51,0],[34,27],[10,16]],
      closed:true,fill,stroke:tone,width});
  }
  function sugar(c,tone,fill=tone,width=4){
    K.path(c,{points:[[34,27],[34,49]],stroke:tone,width:7});
    K.path(c,{points:[[34,49],[58,66],[49,93],[19,93],[10,66]],closed:true,fill,stroke:tone,width});
  }
  function molecule(c,x,y,s,adenosine,tone){
    c.save();c.translate(x,y);c.scale(s,s);core(c,tone);
    if(adenosine)sugar(c,C.blue,H.mix(C.blue,C.blueLt,.38));
    else [[-46,-16,-61,-25],[-18,-32,-18,-47],[34,-27,48,-41]].forEach(p=>
      K.path(c,{points:[[p[0],p[1]],[p[2],p[3]]],stroke:tone,width:7}));
    c.restore();
  }
  function adenPoint(t,i){
    const x=X[i],start=3.2+i,leave=5.2+i;
    if(t<leave)return M.moverPoint([[x,290],[x,435]],F.seg(t,start,start+1),{ease:'inOut'});
    if(t<11.2||i)return M.moverPoint([[x,435],[x,290]],F.seg(t,leave,leave+1),{ease:'inOut'});
    return M.moverPoint([[x,290],[x+110,290],[x+110,362],[x+110,290],[x,290]],F.seg(t,11.2,12.2),{ease:'inOut'});
  }
  // Approach from the side below the released sugar tail, never through it.
  function cafPoint(t,i){return M.moverPoint([[X[i]+130,346],[X[i]+130,450],[X[i],450],[X[i],435]],F.seg(t,7.2+i,8.2+i),{ease:'inOut'});}
  // Only adenosine contact with the pocket applies the brake. The blocked
  // approach stops above this contact band; caffeine never contributes.
  function bindingAt(t,i){return F.smooth(F.seg(adenPoint(t,i)[1],409,435));}
  function bound(t,i){return bindingAt(t,i)>.02;}
  function brakeAt(t){return .5*(bindingAt(t,0)+bindingAt(t,1));}
  function signalChanging(t){return [0,1].some(i=>{const q=bindingAt(t,i);return q>0&&q<1;})||(t>=6.55&&t<6.8);}
  function dock(c,x,y,s,active,hot){
    c.save();c.translate(x,y);c.scale(s,s);
    K.box(c,{x:-73,y:-46,w:146,h:158,radius:20,fill:hot||C.dusk,stroke:hot||(active?C.amber:C.blue),width:3});
    c.save();c.scale(.98,.98);core(c,hot||(active?C.amber:C.textDim),C.ink,3);
    sugar(c,hot||(active?C.amber:C.textDim),C.ink,3);c.restore();
    c.restore();
  }
  function focus(c,o){H.part(c,o,'brain-focus','brain',hot=>{
    K.box(c,{...FOCUS,radius:4,fill:C.navy,stroke:hot||C.amber,width:3});
    c.save();c.translate(FOCUS.x,FOCUS.y);c.scale(FOCUS.w/FRAME.w,FOCUS.w/FRAME.w);
    c.translate(-FRAME.x,-FRAME.y);inside(c,o,true);c.restore();
  });}
  function outer(c,o){
    const t=o.clock,post=F.seg(t,12.8,13.8),pressure=F.seg(t,.6,1.6),sip=F.seg(t,1.6,2.6);
    const head=M.moverPoint([[380,355],[292,265]],post,{ease:'inOut'});
    const shoulder=M.moverPoint([[340,446],[285,370]],post,{ease:'inOut'});
    const cup=M.moverPoint([[520,486],[461,398],[520,486]],sip,{ease:'inOut'});
    const elbow=M.moverPoint([[422,510],[430,454],[422,510]],sip,{ease:'inOut'});
    H.part(c,o,'desk','desk',hot=>{
      K.box(c,{x:112,y:532,w:482,h:24,radius:8,fill:hot||C.blue,stroke:null});
      K.path(c,{points:[[154,556],[154,610],[560,610],[560,556]],stroke:hot||C.dusk,width:10});
    });
    H.part(c,o,'person','person',hot=>{
      K.path(c,{points:[[254,520],shoulder,[head[0]-12,head[1]+65]],stroke:hot||C.blueLt,width:34});
      K.path(c,{points:[[254,520],[345,570],[410,600]],stroke:hot||C.blueLt,width:24});
      K.path(c,{points:[shoulder,elbow,[cup[0]+15,cup[1]+12]],stroke:hot||C.blueLt,width:22});
      K.marker(c,{x:head[0],y:head[1],rx:64,ry:72,fill:hot||C.dusk,stroke:C.blueLt,width:3});
      K.path(c,{points:[[head[0]+39,head[1]-7],[head[0]+47,head[1]-7]],stroke:hot||C.text,width:5});
      K.path(c,{points:[[head[0]+41,head[1]+24],[head[0]+49,head[1]+24]],stroke:hot||C.textDim,width:3});
    });
    c.save();c.translate(head[0]-380,head[1]-355);focus(c,o);c.restore();
    H.part(c,o,'mug','mug',hot=>{
      c.save();c.translate(...cup);c.rotate(M.moverPoint([[0,0],[-.5,0],[0,0]],sip,{ease:'inOut'})[0]);
      K.box(c,{x:-30,y:-30,w:60,h:62,radius:8,fill:hot||C.textDim,stroke:null});
      K.path(c,{points:[[30,-16],[52,-16],[52,17],[30,17]],stroke:hot||C.textDim,width:8});
      K.path(c,{points:[[-23,-28],[23,-28]],stroke:hot||C.ink,width:4});c.restore();
    });
    H.part(c,o,'sleep-pressure','gauge',hot=>{
      K.marker(c,{x:981,y:289,rx:106,fill:C.navy,stroke:hot||C.blue,width:5});
      const q=M.moverPoint([[1038,245],[1059,269]],pressure,{ease:'inOut'});
      K.path(c,{points:[[981,289],q],stroke:hot||(t>=.6&&t<1.6?C.amber:C.text),width:8});
      K.marker(c,{x:981,y:289,rx:10,fill:hot||C.text});
    });
    H.part(c,o,'pressure-name','label',hot=>H.text(c,'sleep pressure',981,180,{align:'center',color:hot||C.text}));
    H.part(c,o,'pressure-level','label',hot=>H.text(c,'HIGH',981,370,{align:'center',size:60,color:hot||C.text}));
    H.part(c,o,'inset-name','label',hot=>H.text(c,'signal: '+(brakeAt(t)>.02?'dimmed':'normal'),925,435,
      {align:'center',color:hot||(signalChanging(t)?C.amber:C.textDim)}));
    H.part(c,o,'receptor-inset','cell',hot=>{
      K.box(c,{x:630,y:540,w:596,h:84,radius:10,fill:hot||C.navy,stroke:null});
      K.path(c,{points:[[640,617],[1216,617]],stroke:hot||C.blueLt,alpha:1-.85*brakeAt(t),width:7});
      const map=(x,y)=>[675+(x-230)*.55,550+(y-435)*.55];
      for(let i=0;i<4;i++){
        dock(c,...map(X[i],435),.55,i<2&&bound(t,i),hot);
        molecule(c,...map(...cafPoint(t,i)),.9*.55,false,hot||C.tealLt);
      }
      for(let i=0;i<2;i++)molecule(c,...map(...adenPoint(t,i)),.9*.55,true,hot||C.blueLt);
    });
  }
  function inside(c,o,mini=false){
    const t=F.clamp(o.clock,3.2,12.2),brake=brakeAt(t),strength=1-.88*brake;
    const part=(id,kind,paint)=>mini?paint(null):H.part(c,o,id,kind,paint);
    part('cell-surface','cell',hot=>K.box(c,{x:64,y:409,w:1152,h:215,radius:18,fill:hot||C.navy,stroke:C.blue,width:3}));
    part('signal','signal',hot=>{
      [24,12,5].forEach((width,i)=>K.box(c,{x:82,y:423,w:1116,h:190,radius:15,
        fill:null,stroke:hot||C.blueLt,strokeAlpha:strength*[.12,.3,1][i],width}));
    });
    for(let i=0;i<4;i++)part('receptor-'+(i+1),'receptor',hot=>dock(c,X[i],435,1,i<2&&bound(t,i),hot));
    for(let i=0;i<2;i++)part('adenosine-'+(i+1),'molecule',hot=>molecule(c,...adenPoint(t,i),.9,true,hot||C.blueLt));
    for(let i=0;i<4;i++)part('caffeine-'+(i+1),'molecule',hot=>molecule(c,...cafPoint(t,i),.9,false,hot||C.tealLt));
    const aq=adenPoint(t,0),cq=cafPoint(t,3),changing=signalChanging(t);
    part('adenosine-name','label',hot=>H.text(c,t>=11.2?'blocked':'adenosine',aq[0]-62,aq[1]-54,
      {align:'center',color:hot||(t>=11.2?C.coral:C.blueLt)}));
    part('caffeine-name','label',hot=>H.text(c,'caffeine',cq[0]+45,cq[1]-70,{align:'right',color:hot||C.tealLt}));
    part('cell-name','label',hot=>H.text(c,'wake-promoting brain cell',640,192,{align:'center',color:hot||C.text}));
    part('signal-name','label',hot=>H.text(c,'signal: '+(brake>.02?'dimmed':'normal'),640,604,
      {align:'center',size:60,color:hot||(changing?C.amber:C.text)}));
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    const alpha=ctx.globalAlpha;
    // The same retained cell occupies both sides of the shared camera handover.
    // Its content stays opaque as the panel grows; page-level alpha still applies.
    M.zoom(ctx,o.clock,{direct:true,stops:[2.6,3.2,3.2001,12.1998,12.2,12.8],
      from:{draw:c=>outer(c,o),focus:c=>{c.globalAlpha=alpha;focus(c,o);}},focus:FOCUS,
      frame:FRAME,border:C.ink,inside:c=>{c.globalAlpha=alpha;inside(c,o);},
      overlay:c=>{
        H.title(c,o,'How caffeine works');
        H.stage(c,o,stages.filter(([at])=>o.clock>=at).at(-1)[1]);
        H.note(c,o,'Schematic: molecules drawn huge.',652);
        H.part(c,o,'half-life-note','label',hot=>o.labels&&H.text(c,'Half-life: about 4-5 h, varies widely.',64,694,{color:hot||C.textDim}));
      }});
  });}
  K.register('nutritionCaffeine',{draw},{prefix:'nutrition'});
})();
