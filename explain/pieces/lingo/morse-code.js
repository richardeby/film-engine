/* Equal time cells: the same dot and dash, with only their silence changed.
   Shared direct Zoom and linear mover positions; schematic teaching speed. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:340,y:205,w:588,h:92};
  const STAGES=[[0,'1. A short flash, then a long one'],[2.7,'2. A dash lasts three dots'],
    [6,'3. Same marks, longer silence'],[7.4,'4. Three dark cells end the letter'],
    [10.4,'5. Now it reads E, then T']];
  const unit=.4;
  // A phase is a count of equal time cells, never an eased clock.
  const phase=(t,start,n)=>{
    const q=F.clamp((t-start)/unit,0,n),cell=Math.round(q);
    return Math.abs(q-cell)<1e-9?cell:q;
  };
  const on=(q,g,n)=>q>=0&&q<n&&(q<1||q>=1+g);
  function fit(c,text,x,y,width,extra={}){
    c.save();c.font=F.font(extra.size||36,extra.weight||500);
    c.translate(x,y);c.scale(Math.min(1,width/c.measureText(text).width),1);
    H.text(c,text,0,0,extra);c.restore();
  }
  function bracket(c,o,id,x,y,w,ready){
    H.part(c,o,id,'bracket',hot=>K.path(c,{points:ready?
      [[x,y],[x,y+14],[x+w,y+14],[x+w,y]]:[[x,y+14],[x+w,y+14]],
      // The highlight color is coral too, so a picked bracket also gets thicker.
      stroke:hot||(ready?C.coral:C.blue),width:hot?9:4,cap:'butt'}));
  }
  function row(c,o,index,focusOnly=false){
    const t=o.clock,y=index?440:205,g=index?3:1,n=g+4,start=index?11:.6;
    const q=phase(t,start,n),done=q===n,id='row-'+(index+1),pitch=84,x=340;
    // Cell boundaries, fill spans and gap brackets all use the identical pitch.
    for(let i=0;i<7;i++)H.part(c,o,id+'-cell-'+(i+1),'cell',hot=>
      K.box(c,{x:x+i*pitch,y,w:pitch,h:92,radius:0,fill:null,stroke:hot||C.blue,width:2}));
    [[0,1,'dot'],[1+g,3,'dash']].forEach(([at,len,name])=>{
      const filled=F.clamp(q-at,0,len);
      H.part(c,o,id+'-'+name,'mark',hot=>{
        // The unlit mark is the same outline as its cells, present at frame zero.
        K.box(c,{x:x+at*pitch,y,w:len*pitch,h:92,radius:0,fill:null,stroke:hot||C.blue,width:2});
        if(filled>0)K.box(c,{x:x+at*pitch,y,w:filled*pitch,h:92,radius:0,fill:hot||C.blueLt});
      });
    });
    if(focusOnly)return;
    // One clock edge keeps moving through silence as well as through light.
    // It is transient measurement ink and is not an advertised diagram part.
    if(t>=start&&!done){
      const p=M.moverPoint([[x,y],[x+n*pitch,y]],q/n);
      E.parts.unowned(c,()=>K.path(c,{points:[[p[0],y+4],[p[0],y+88]],
        stroke:on(q,g,n)?C.amber:C.textDim,width:4,cap:'butt'}));
    }
    bracket(c,o,id+'-gap',x+pitch,y+108,g*pitch,done);
    H.part(c,o,id+'-gap-name','label',hot=>H.text(c,'gap '+(done?g:'?'),x+(1+g/2)*pitch,y+184,
      {size:44,align:'center',color:hot||C.text}));
    H.part(c,o,id+'-answer','answer',hot=>{
      K.box(c,{x:960,y,w:256,h:92,radius:12,fill:C.navy,stroke:hot||C.blueLt,width:3});
      H.text(c,done?(index?'E  T':'A'):'?',1088,y+71,{size:72,align:'center',weight:600,color:hot||C.text});
    });
  }
  function outer(c,o){
    const t=o.clock,first=t>=.6&&t<2.6,second=t>=11&&t<13.8;
    const lit=first?on(phase(t,.6,5),1,5):second?on(phase(t,11,7),3,7):false;
    H.part(c,o,'lamp-stand','stand',hot=>{
      K.path(c,{points:[[178,423],[178,632]],stroke:hot||C.blueLt,width:20});
      K.path(c,{points:[[102,638],[254,638]],stroke:hot||C.blueLt,width:14});
    });
    H.part(c,o,'lamp','lamp',hot=>K.marker(c,{x:178,y:330,rx:92,
      fill:hot||(lit?C.amber:C.navy),stroke:hot||C.blueLt,width:6}));
    row(c,o,0);row(c,o,1);
  }
  function inner(c,o){
    const t=F.clamp(o.clock,3.3,10.4),slide=F.seg(t,6,7.3);
    const dashX=M.moverPoint([[400,270],[720,270]],slide,{ease:'inOut'})[0];
    const gap=(dashX-240)/160;
    const run1=t>=3.4&&t<5.4,run2=t>=7.4&&t<10.2;
    // Between the two readings the lamp goes back to the start, dark.
    const q=run2?phase(t,7.4,7):run1?phase(t,3.4,5):t>=10.2?7:t>=5.4?5*(1-F.smooth(slide)):0;
    const x=M.moverPoint([[80,212],[1200,212]],q/7)[0];
    const lit=(run1||run2)&&x>=80&&x<1200&&(x<240||(x>=dashX&&x<dashX+480));
    for(let i=0;i<7;i++)H.part(c,o,'inside-cell-'+(i+1),'cell',hot=>
      K.box(c,{x:80+i*160,y:270,w:160,h:150,radius:0,fill:null,stroke:hot||C.blue,width:2}));
    H.part(c,o,'inside-dot','mark',hot=>K.box(c,{x:80,y:270,w:160,h:150,radius:0,fill:hot||C.blueLt}));
    H.part(c,o,'inside-dash','mark',hot=>K.box(c,{x:dashX,y:270,w:480,h:150,radius:0,fill:hot||C.blueLt}));
    // A small cell-local light and its lamp share exactly the same on/off predicate.
    if(lit)E.parts.unowned(c,()=>K.box(c,{x:80+Math.floor(q)*160,y:270,w:160,h:150,radius:0,fill:C.amber}));
    H.part(c,o,'inside-lamp','lamp',hot=>K.marker(c,{x,y:212,rx:45,
      fill:hot||(lit?C.amber:C.navy),stroke:hot||C.blueLt,width:4}));
    bracket(c,o,'inside-gap',240,438,dashX-240,true);
    H.part(c,o,'inside-gap-count','number',hot=>H.text(c,slide>0&&slide<1?'?':gap===3?'3':'1',
      (240+dashX)/2,522,{size:64,align:'center',color:hot||C.amber}));
    H.part(c,o,'inside-dot-count','label',hot=>H.text(c,'1',160,490,{size:44,align:'center',color:hot||C.textDim}));
    H.part(c,o,'inside-dash-count','label',hot=>H.text(c,'3',dashX+240,490,{size:44,align:'center',color:hot||C.textDim}));
    H.part(c,o,'inside-answer','answer',hot=>{
      const a=t>=5.4,split=t>=7.3;
      if(split){
        H.text(c,t>=9?'E':'?',160,630,{size:96,align:'center',color:hot||C.text});
        H.text(c,t>=10.2?'T':'?',960,630,{size:96,align:'center',color:hot||C.text});
      }else H.text(c,a?'A':'?',480,630,{size:96,align:'center',color:hot||(slide>0?C.textDim:C.text)});
    });
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[2.7,3.3,3.3001,10.3998,10.4,11],
      from:{draw:c=>outer(c,o),focus:c=>row(c,o,0,true)},focus:FOCUS,
      frame:{x:48,y:156,w:1184,h:506},border:C.ink,lit:C.ink,inside:c=>inner(c,o),
      overlay:c=>{
        H.title(c,o,'Morse code: dots, dashes, gaps');
        H.stage(c,o,STAGES.filter(([at])=>o.clock>=at).at(-1)[1]);
        if(o.labels)H.part(c,o,'note','label',hot=>fit(c,
          'Gaps: 1 inside a letter, 3 between letters, 7 between words.',64,694,1152,{color:hot||C.textDim}));
      }});
  });}
  K.register('lingoMorseCode',{draw},{prefix:'lingo'});
})();
