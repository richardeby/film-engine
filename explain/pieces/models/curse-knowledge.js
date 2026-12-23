/* Identical knocks, with the melody present only for the tapper.
   One unpublished student study, 1990; example tune and schematic timing.
   Shared direct page zoom and retained playheads. Claims C001-C010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:64,y:178,w:330,h:170};
  const BEATS=[0,1,2,3,4,5,6,8,9,10,11,12,13,14];
  const PITCH=[0,0,7,7,9,9,7,5,5,4,4,2,2,0];
  const XS=BEATS.map(beat=>130+64*beat),TRACK={x:220,w:800,h:46};
  const STAGES=[[0,'1. One taps out a song'],[3,'2. What each one hears'],
    [3.6,'2. The tapper hears the tune'],[6.4,'3. The partner hears only taps'],
    [9.2,'4. Tappers guess 50%'],[11.4,'5. Partners name 3 of 120']];
  function label(c,o,id,word,x,y,extra={}){
    H.part(c,o,id,'label',hot=>H.text(c,word,x,y,{...extra,color:hot||extra.color||C.text}));
  }
  function rhythm(c,{base,melody,progress=-1,hot=null,mini=false}){
    const color=mini?C.blueLt:C.textDim;
    const noteY=i=>base-(mini?38:50)-PITCH[i]*8;
    if(melody)K.path(c,{points:XS.map((x,i)=>[x,noteY(i)]),stroke:hot||C.blueLt,width:mini?2:3});
    XS.forEach((x,i)=>{
      const lit=progress>=BEATS[i]/16,tone=hot||(lit?C.amber:color);
      if(melody)K.marker(c,{x,y:noteY(i),rx:mini?5:16,fill:tone});
      K.path(c,{points:[[x,base-(mini?6:9)],[x,base+(mini?6:9)]],stroke:tone,width:mini?3:10});
    });
  }
  function thought(c,o,left){
    const x=left?64:886;
    H.part(c,o,left?'tapper-thought':'partner-thought','thought',hot=>{
      K.box(c,{x,y:178,w:330,h:170,radius:24,fill:C.navy,stroke:hot||C.blueLt,width:3});
      // Both panels carry the exact same rhythm geometry at the same scale.
      c.save();c.translate(x+8,0);
      const miniXs=XS.map(v=>v*.275);
      if(left)K.path(c,{points:miniXs.map((v,i)=>[v,280-PITCH[i]*8]),stroke:hot||C.blueLt,width:2});
      miniXs.forEach((v,i)=>{
        if(left)K.marker(c,{x:v,y:280-PITCH[i]*8,rx:5,fill:hot||C.blueLt});
        K.path(c,{points:[[v,312],[v,324]],stroke:hot||C.blueLt,width:3});
      });c.restore();
      const near=left?414:866,far=left?446:834;
      K.marker(c,{x:near,y:278,rx:10,fill:hot||C.blueLt});
      K.marker(c,{x:far,y:269,rx:5,fill:hot||C.blueLt});
    });
  }
  function person(c,o,left){
    const x=left?574:706,side=left?-1:1;
    H.part(c,o,left?'tapper':'partner','person',hot=>{
      K.marker(c,{x,y:215,rx:33,fill:hot||C.textDim});
      K.path(c,{points:[[x+side*25,208],[x+side*42,221],[x+side*27,226]],closed:true,fill:hot||C.textDim});
      K.box(c,{x:x-37,y:254,w:74,h:86,radius:22,fill:hot||C.blueLt});
      K.path(c,{points:[[x,333],[x+side*61,333],[x+side*72,402],[x+side*98,402]],stroke:hot||C.textDim,width:18});
      K.path(c,{points:[[x-side*24,271],[x-side*24,351],[x+side*43,351]],stroke:hot||C.blue,width:10});
      K.path(c,{points:[[x-side*18,352],[x-side*18,414]],stroke:hot||C.blue,width:10});
      K.path(c,{points:[[x+side*19,278],[x+side*53,318],[x+side*100,318]],stroke:hot||C.textDim,width:13});
    });
    label(c,o,left?'tapper-name':'partner-name',left?'tapper':'partner',left?510:770,452,{align:'center'});
  }
  function outer(c,o){
    const t=o.clock;
    thought(c,o,true);thought(c,o,false);
    H.part(c,o,'table','table',hot=>{
      K.path(c,{points:[[424,339],[856,339]],stroke:hot||C.blueLt,width:10});
      for(const x of [440,840])K.path(c,{points:[[x,344],[x,416]],stroke:hot||C.blue,width:9});
    });
    person(c,o,true);person(c,o,false);
    // A retained finger dips toward the tabletop as a knock starts its trip.
    const lift=t>=.6&&t<1.8?4*(1-Math.cos(2*Math.PI*(t-.6)/.6)):0;
    H.part(c,o,'finger','finger',hot=>K.path(c,{points:[[474,318],[463,334-lift]],stroke:hot||(t>=.6&&t<3?C.amber:C.textDim),width:9}));
    // Three successive pulses are transient, not selectable diagram parts.
    // Each trip is 1.2 seconds; the pulse train demonstrates transmission.
    for(let i=0;i<3;i++)M.mover(c,t,{start:.6+i*.6,end:1.8+i*.6,
      path:[[463,339],[811,339]],diameter:28,echoes:0,ease:'linear'});
    label(c,o,'scale-zero','0',TRACK.x,455,{color:C.textDim});
    label(c,o,'scale-full','100%',TRACK.x+TRACK.w,455,{align:'right',color:C.textDim});
    for(const [id,name,y,start,end,value] of [
      ['guess','tappers guessed: chance of naming it',507,9.8,11.4,.5],
      ['named','songs partners really named',613,11.4,13.2,.025]
    ]){
      const p=F.seg(t,start,end),active=t>=start&&t<end;
      label(c,o,id+'-name',name,64,y-14,{color:C.textDim});
      H.part(c,o,id+'-track','scale',hot=>K.box(c,{x:TRACK.x,y,w:TRACK.w,h:TRACK.h,radius:0,fill:C.navy,stroke:hot||C.blueLt,width:2}));
      H.part(c,o,id+'-bar','bar',hot=>{
        const end=M.moverPoint([[TRACK.x,y],[TRACK.x+TRACK.w*value,y]],p);
        // A hairline at zero is the bar's retained starting edge, never extra fill.
        K.path(c,{points:[[TRACK.x,y],[TRACK.x,y+TRACK.h]],stroke:hot||C.textDim,width:1});
        if(p>0)K.box(c,{x:TRACK.x,y,w:end[0]-TRACK.x,h:TRACK.h,radius:0,fill:hot||(active?C.amber:C.blueLt)});
      });
      label(c,o,id+'-value',p===1?(value===.5?'50%':'2.5%'):'?',1216,y+TRACK.h,{align:'right',size:56,weight:600,color:active?C.amber:C.text});
    }
    H.part(c,o,'result-gap','gap',hot=>{
      const p=F.seg(t,11.4,13.2),a=TRACK.x+TRACK.w*.025*p,b=F.lerp(a,TRACK.x+TRACK.w*.5,p),y=566;
      K.path(c,{points:[[a,y-8*p],[a,y],[Math.max(a+.01,b),y],[b,y-8*p]],stroke:hot||(t>=11.4?C.coral:C.blueLt),width:hot?9:5});
    });
  }
  function inside(c,o){
    const t=o.clock;
    for(const [id,name,base,start,end,melody] of [
      ['heard-tune',"in the tapper's head",366,3.6,6.4,true],
      ['heard-taps',"in the partner's head",590,6.4,9.2,false]
    ]){
      const p=F.seg(t,start,end),active=t>=start&&t<end;
      label(c,o,id+'-name',name,100,base-158);
      H.part(c,o,id,'rhythm',hot=>rhythm(c,{base,melody,progress:t<start?-1:p,hot}));
      H.part(c,o,id+'-playhead','playhead',hot=>{
        const q=M.moverPoint([[130,base],[1154,base]],p);
        K.path(c,{points:[[q[0],base-140],[q[0],base+24]],stroke:hot||(active?C.amber:C.blueLt),width:5});
      });
    }
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[3,3.6,3.6001,9.1998,9.2,9.8],
      from:{draw:c=>outer(c,o),focus:c=>thought(c,o,true)},focus:FOCUS,
      frame:{x:48,y:156,w:1184,h:506},border:C.ink,inside:c=>inside(c,o),
      overlay:c=>{
        H.title(c,o,'The curse of knowledge');
        H.stage(c,o,STAGES.filter(([at])=>o.clock>=at).at(-1)[1]);
        if(o.labels)H.part(c,o,'note','label',hot=>{
          const text='One unpublished student study, 1990. Example tune.';
          c.save();c.font=F.font(36,500);c.translate(64,694);
          c.scale(Math.min(1,1152/c.measureText(text).width),1);
          H.text(c,text,0,0,{color:hot||C.textDim});c.restore();
        });
      }});
  });}
  K.register('modelsCurseKnowledge',{draw},{prefix:'models'});
})();
