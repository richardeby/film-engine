/* A room, the wearer's felt spotlight, then two pins on one true scale.
   Schematic figures and attention; average shares from one 2000 study.
   Shared direct page zoom and retained marks. Claims W001-W010. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const SCALE={x:140,y:584,w:1000},FOCUS={x:155,y:225,w:190,h:154};
  const STAGES=[[0,'1. Into a room in a silly shirt'],[2.8,'2. How it feels'],
    [3.4,'2. How it feels: a spotlight'],[5.6,'3. As if everyone is looking'],
    [8,'4. How many could say who? The guess'],[10.8,'5. And the real share'],
    [13,'5. Half as many as the wearers guessed']];
  function label(c,o,id,text,x,y,extra={}){
    H.part(c,o,id,'label',hot=>H.text(c,text,x,y,{...extra,color:hot||extra.color||C.text}));
  }
  function shirt(c,x,y,w,h,hot){
    const pts=[[.25,0],[.4,0],[.44,.08],[.56,.08],[.6,0],[.75,0],
      [1,.2],[.88,.43],[.85,.37],[.85,1],[.15,1],[.15,.37],[.12,.43],[0,.2]];
    K.path(c,{points:pts.map(([a,b])=>[x+w*a,y+h*b]),closed:true,fill:C.blueLt,stroke:hot||C.textDim,width:3});
    // A featureless head and plain hair represent a pictured face without a likeness.
    K.marker(c,{x:x+w*.5,y:y+h*.49,rx:w*.16,ry:h*.23,fill:hot||C.navy});
    K.path(c,{points:[[x+w*.35,y+h*.43],[x+w*.37,y+h*.29],[x+w*.48,y+h*.24],
      [x+w*.6,y+h*.28],[x+w*.65,y+h*.4],[x+w*.54,y+h*.34],[x+w*.44,y+h*.37]],
      closed:true,fill:hot||C.ink});
  }
  function wearer(c,o,focusOnly=false){
    const q=M.moverPoint([[130,0],[190,-5],[250,0]],F.seg(o.clock,.6,2.8));
    const x=q[0],dy=q[1];
    c.save();c.translate(0,-20);
    if(!focusOnly)H.part(c,o,'wearer','person',hot=>{
      K.marker(c,{x,y:207+dy,rx:30,fill:hot||C.textDim});
      K.path(c,{points:[[x-87,282+dy],[x-99,377+dy]],stroke:hot||C.textDim,width:17});
      K.path(c,{points:[[x+87,282+dy],[x+99,377+dy]],stroke:hot||C.textDim,width:17});
      for(const side of [-1,1])K.path(c,{points:[[x+side*31,396+dy],[x+side*33,457],
        [x+side*48,466]],stroke:hot||C.blue,width:21});
    });
    H.part(c,o,'shirt','shirt',hot=>shirt(c,x-95,245+dy,190,154,hot));
    c.restore();
    if(!focusOnly)label(c,o,'wearer-name','the wearer',x,494,{align:'center',color:C.textDim});
  }
  function room(c,o){
    [610,790,970,1150].forEach((x,i)=>H.part(c,o,'other-'+(i+1),'person',hot=>{
      K.box(c,{x:x-43,y:299,w:86,h:88,radius:25,fill:hot||C.blue});
      // All four heads tip down toward the forms, with the same neutral pose.
      c.save();c.translate(x,262);c.rotate(-.3);
      K.marker(c,{x:0,y:0,rx:36,ry:38,fill:hot||C.textDim});
      for(const eye of [-22,2])K.path(c,{points:[[eye,15],[eye+11,15]],stroke:C.ink,width:4});
      c.restore();
      K.path(c,{points:[[x-27,324],[x-48,354],[x-8,370]],stroke:hot||C.textDim,width:13});
    }));
    H.part(c,o,'table','table',hot=>{
      K.box(c,{x:520,y:385,w:700,h:17,radius:4,fill:hot||C.blueLt});
      for(const x of [545,1195])K.path(c,{points:[[x,403],[x,458]],stroke:hot||C.blue,width:12});
    });
    H.part(c,o,'forms','forms',hot=>[610,790,970,1150].forEach(x=>{
      K.path(c,{points:[[x-45,351],[x+22,351],[x+43,382],[x-26,382]],closed:true,
        fill:C.navy,stroke:hot||C.blueLt,width:3});
      for(const y of [361,371])K.path(c,{points:[[x-20,y],[x+15,y]],stroke:hot||C.textDim,width:2});
    }));
    label(c,o,'others-name','four others, filling in a form',870,494,{align:'center',color:C.textDim});
  }
  function result(c,o,id,above,start,end,value){
    const p=F.seg(o.clock,start,end),x=M.moverPoint([[SCALE.x,0],[SCALE.x+SCALE.w*value,0]],p)[0];
    const active=o.clock>=start&&o.clock<end,tone=active?C.amber:p===1?C.blueLt:C.textDim;
    H.part(c,o,id+'-pin','pin',hot=>{
      const y=above?558:610;
      K.path(c,{points:[[x,SCALE.y],[x,y]],stroke:hot||tone,width:hot?8:5});
      K.marker(c,{x,y,rx:9,fill:hot||tone});
    });
    const name=above?'guessed':'could say who was on it:',y=above?550:646,left=x+24;
    label(c,o,id+'-name',name,left,y,{color:C.textDim});
    c.save();c.font=F.font(36,500);const width=c.measureText(name).width;c.restore();
    label(c,o,id+'-value',p===1?(above?'46%':'23%'):'?',left+width+16,y,
      {size:56,weight:600,color:active?C.amber:p===1?C.text:C.textDim});
  }
  function outer(c,o){
    wearer(c,o);room(c,o);
    H.part(c,o,'scale','scale',hot=>{
      K.path(c,{points:[[SCALE.x,SCALE.y],[SCALE.x+SCALE.w,SCALE.y]],stroke:hot||C.blueLt,width:4});
      for(const x of [SCALE.x,SCALE.x+SCALE.w])K.path(c,{points:[[x,578],[x,590]],stroke:hot||C.blueLt,width:4});
    });
    label(c,o,'scale-zero','0',SCALE.x-22,596,{align:'right',color:C.textDim});
    label(c,o,'scale-full','100%',SCALE.x+SCALE.w,559,{align:'right',color:C.textDim});
    result(c,o,'guess',true,8.6,10.8,.46);
    result(c,o,'identified',false,10.8,13,.23);
    H.part(c,o,'result-gap','gap',hot=>{
      const p=F.seg(o.clock,10.8,13);
      // The retained bracket opens with the lower pin and joins the true endpoints.
      const a=M.moverPoint([[140,600],[370,600]],p)[0];
      const b=M.moverPoint([[140.01,600],[600,600]],p)[0];
      K.path(c,{points:[[a,594],[a,600],[b,600],[b,594]],stroke:hot||(p>0?C.coral:C.blueLt),width:hot?9:5});
    });
  }
  function feltHeads(c,o,side,start,end){
    const p=F.seg(o.clock,start,end),x=side<0?250:1030;
    // A round head turns: its eyes and nose slide from the outer side to the shirt side.
    const look=M.moverPoint([[side*30,0],[-side*30,0]],p)[0];
    [306,486].forEach((y,i)=>H.part(c,o,(side<0?'left':'right')+'-head-'+(i+1),'head',hot=>{
      K.marker(c,{x,y,rx:64,fill:hot||C.textDim});
      for(const eye of [-19,19]){
        K.marker(c,{x:x+look+eye,y:y-10,rx:13,ry:15,fill:C.text});
        K.marker(c,{x:x+look*1.17+eye,y:y-10,rx:6,fill:hot||C.ink});
      }
      K.path(c,{points:[[x+look*1.25-7,y+20],[x+look*1.25+7,y+20]],stroke:hot||C.blue,width:6});
    }));
  }
  function inside(c,o){
    const p=F.seg(o.clock,3.4,5.6);
    H.part(c,o,'felt-light','light',hot=>{
      for(const side of [-1,1]){
        const tip=side<0?150:1130;
        const from=side<0?[[tip,170],[70,560],[170,560]]:[[tip,170],[1110,560],[1210,560]];
        const to=side<0?[[tip,170],[480,560],[710,560]]:[[tip,170],[570,560],[800,560]];
        M.morph(c,from,to,p,{ease:'linear',fillA:hot||C.dusk,fillB:hot||H.mix(C.navy,C.amber,.6)});
      }
    });
    H.part(c,o,'felt-shirt','shirt',hot=>shirt(c,435,228,410,354,hot));
    feltHeads(c,o,-1,5.6,6.8);feltHeads(c,o,1,6.8,8);
    label(c,o,'feeling-name','how it feels',640,643,{align:'center'});
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[2.8,3.4,3.4001,7.9998,8,8.6],
      from:{draw:c=>outer(c,o),focus:c=>wearer(c,o,true)},focus:FOCUS,
      frame:{x:48,y:156,w:1184,h:506},border:C.ink,inside:c=>inside(c,o),
      overlay:c=>{
        H.title(c,o,'The spotlight effect');
        H.stage(c,o,STAGES.filter(([at])=>o.clock>=at).at(-1)[1]);
        H.note(c,o,'15 wearers, one 2000 study. Average shares.');
      }});
  });}
  K.register('modelsSpotlight',{draw},{prefix:'models'});
})();
