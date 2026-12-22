/* Three classroom groups, then the authors' explanation inside practice.
   Indexed results and schematic steps; O001-O013. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:546,y:190,w:650,h:146},BASE=580,UNIT=300/227;
  const GROUPS=[['none','no AI',250,100,100],['chat','standard chatbot',640,148,83],
    ['tutor','hint tutor',1030,227,100]];
  const stages=[[0,'1. Practice, AI allowed'],[4,'2. Inside one practice problem'],
    [4.6,'3. Chatbot: answer copied'],[6.8,'4. Tutor: a hint, then the steps'],
    [9,'5. A test without AI'],[9.6,'6. Test: chatbot group 17% lower']];
  function desk(c,o,id,x){
    H.part(c,o,id+'-student','person',hot=>{
      K.marker(c,{x:x-36,y:222,rx:29,fill:hot||C.textDim});
      K.box(c,{x:x-66,y:260,w:60,h:55,radius:15,fill:hot||C.indigo,stroke:C.blueLt,width:2});
      K.path(c,{points:[[x-35,314],[x-35,330],[x-3,330]],stroke:hot||C.textDim,width:10});
      K.path(c,{points:[[x-18,277],[x+4,304],[x+45,304]],stroke:hot||C.textDim,width:10});
    });
    H.part(c,o,id+'-desk','desk',hot=>{
      K.path(c,{points:[[x-86,316],[x+86,316]],stroke:hot||C.blueLt,width:7});
      [-70,70].forEach(dx=>K.path(c,{points:[[x+dx,318],[x+dx,332]],stroke:hot||C.blue,width:6}));
    });
    H.part(c,o,id+'-paper','paper',hot=>{
      K.box(c,{x:x+14,y:298,w:56,h:14,radius:2,fill:C.navy,stroke:hot||C.blueLt,width:2});
    });
    if(id!=='none'){
      H.part(c,o,id+'-bubble','speech',hot=>{
        K.box(c,{x:x+6,y:206,w:90,h:72,radius:id==='chat'?12:28,fill:C.navy,stroke:hot||C.blueLt,width:2});
        K.path(c,{points:[[x+24,278],[x+17,289],[x+44,278]],stroke:hot||C.blueLt,width:2});
      });
      H.part(c,o,id+'-bubble-name','label',hot=>{
        H.text(c,id==='chat'?'A':'?',x+51,261,{align:'center',size:48,color:hot||C.textDim});
      });
    }
  }
  function focus(c,o){desk(c,o,'chat',708);desk(c,o,'tutor',1098);}
  function outside(c,o){
    const t=o.clock;
    H.part(c,o,'scale-name','label',hot=>H.text(c,'index: no AI = 100',640,620,{align:'center',color:hot||C.textDim}));
    H.part(c,o,'scale','axis',hot=>{
      K.path(c,{points:[[94,BASE-300],[94,BASE],[1216,BASE]],stroke:hot||C.blue,width:2});
      [0,100,200].forEach(n=>K.path(c,{points:[[88,BASE-UNIT*n],[100,BASE-UNIT*n]],stroke:hot||C.blue,width:2}));
    });
    [0,100,200].forEach(n=>H.part(c,o,'tick-'+n,'label',hot=>H.text(c,String(n),78,BASE+12-UNIT*n,{align:'right',color:hot||C.textDim})));
    GROUPS.forEach(([id,name,x,practice,test],i)=>{
      H.part(c,o,id+'-name','label',hot=>{
        c.save();c.font=F.font(36,500);c.translate(x,179);c.scale(Math.min(1,360/c.measureText(name).width),1);
        H.text(c,name,0,0,{align:'center',color:hot||C.text});c.restore();
      });
      desk(c,o,id,x+68);
      const p=F.seg(t,.6+i*(3.4/3),.6+(i+1)*(3.4/3));
      const q=F.seg(t,9.6+i*1.2,10.8+i*1.2);
      for(const [kind,dx,value,progress] of [['practice',-98,practice,p],['test',98,test,q]]){
        const active=kind==='practice'?t>=.6+i*(3.4/3)&&t<.6+(i+1)*(3.4/3):t>=9.6+i*1.2&&t<10.8+i*1.2;
        H.part(c,o,id+'-'+kind+'-bar','bar',hot=>{
          const h=UNIT*value*progress;
          // Retained zero-height slots and the same scale for all six bars.
          K.path(c,{points:[[x+dx-40,BASE],[x+dx+40,BASE]],stroke:hot||C.blueLt,width:4});
          K.box(c,{x:x+dx-40,y:BASE-h,w:80,h:Math.max(.01,h),radius:0,
            fill:kind==='practice'?(hot||(active?C.amber:C.blueLt)):C.navy,
            stroke:hot||(active?C.amber:C.blueLt),width:4});
        });
        H.part(c,o,id+'-'+kind+'-value','number',hot=>{
          // No readout until its bar starts to grow; only a minute anchor is kept.
          if(progress===0){K.path(c,{points:[[x+dx,BASE-14],[x+dx+.01,BASE-14]],stroke:hot||C.dusk,width:.01});return;}
          const word=id==='tutor'&&kind==='test'&&progress>0?'about the same':String(Math.round(value*progress));
          const size=word==='about the same'||progress===0?36:58;
          c.save();c.font=F.font(size,600);c.translate(x+dx,BASE-UNIT*value*progress-14);
          c.scale(Math.min(1,(word==='about the same'?280:156)/c.measureText(word).width),1);
          H.text(c,word,0,0,{align:'center',size,weight:600,color:hot||(active?C.amber:progress===0?C.dusk:C.text)});c.restore();
        });
      }
    });
    H.part(c,o,'chat-test-gap','gap',hot=>{
      const tone=hot||C.coral,top=BASE-UNIT*100,bottom=BASE-UNIT*83;
      if(t<12){K.path(c,{points:[[796,top],[796.01,top]],stroke:tone,width:.01});return;}
      c.save();
      K.path(c,{points:[[778,top],[796,top]],stroke:tone,width:hot?6:3,dash:[6,6]});
      K.path(c,{points:[[786,top],[796,top],[796,bottom],[786,bottom]],stroke:tone,width:hot?8:4});
      K.path(c,{points:[[796,403],[796,top-5]],stroke:tone,width:hot?5:2});
      c.restore();
    });
    H.part(c,o,'chat-gap-value','number',hot=>{
      if(t<12){K.path(c,{points:[[620,397],[620.01,397]],stroke:hot||C.coral,width:.01});return;}
      c.save();c.font=F.font(56,600);c.translate(620,397);c.scale(Math.min(1,236/c.measureText('17% lower').width),1);
      H.text(c,'17% lower',0,0,{size:56,weight:600,color:hot||C.coral});
      if(hot)K.path(c,{points:[[0,12],[c.measureText('17% lower').width,12]],stroke:hot,width:5});
      c.restore();
    });
    H.part(c,o,'practice-key','key',hot=>K.box(c,{x:92,y:632,w:28,h:28,radius:0,fill:hot||C.blueLt}));
    H.part(c,o,'practice-name','label',hot=>{
      const word='practice (AI allowed)';c.save();c.font=F.font(36,500);c.translate(132,658);
      c.scale(Math.min(1,352/c.measureText(word).width),1);H.text(c,word,0,0,{color:hot||C.textDim});c.restore();
    });
    H.part(c,o,'test-key','key',hot=>K.box(c,{x:520,y:632,w:28,h:28,radius:0,fill:C.navy,stroke:hot||C.blueLt,width:3}));
    H.part(c,o,'test-name','label',hot=>{
      const word='test: no AI, paper, same session';c.save();c.font=F.font(36,500);c.translate(560,658);
      c.scale(Math.min(1,656/c.measureText(word).width),1);H.text(c,word,0,0,{color:hot||C.textDim});c.restore();
    });
  }
  function inside(c,o){
    const t=F.clamp(o.clock,4.6,9);
    [['chat','standard chatbot',64],['tutor','hint tutor',664]].forEach(([id,name,x])=>{
      H.part(c,o,id+'-inside-name','label',hot=>H.text(c,name,x,196,{color:hot||C.text}));
      H.part(c,o,id+'-source','speech',hot=>{
        K.box(c,{x,y:220,w:154,h:180,radius:id==='chat'?12:32,fill:C.navy,stroke:hot||C.blueLt,width:3});
        K.path(c,{points:[[x+24,400],[x+16,418],[x+48,400]],stroke:hot||C.blueLt,width:3});
      });
      H.part(c,o,id+'-sheet','paper',hot=>K.box(c,{x:x+180,y:220,w:372,h:390,radius:12,fill:C.navy,stroke:hot||C.blueLt,width:3}));
      for(let i=0;i<3;i++)H.part(c,o,id+'-working-'+(i+1),'working',hot=>{
        const a=[x+210,308+i*77],b=[x+522,308+i*77];
        K.path(c,{points:[a,b],stroke:hot||C.blue,width:3,dash:[8,10]});
        const q=M.moverPoint([a,b],id==='tutor'?F.seg(t,7.8+i*.3,8.1+i*.3):0);
        K.path(c,{points:[a,q],stroke:hot||(t>=7.8&&t<9&&id==='tutor'?C.amber:C.blueLt),width:8});
      });
      H.part(c,o,id+'-answer-box','slot',hot=>K.box(c,{x:x+300,y:500,w:140,h:106,radius:8,fill:C.ink,stroke:hot||C.blueLt,width:3}));
    });
    H.part(c,o,'authors-name','label',hot=>{
      const word="the authors' explanation";c.save();c.font=F.font(36,500);c.translate(64,649);
      c.scale(Math.min(1,552/c.measureText(word).width),1);H.text(c,word,0,0,{color:hot||C.textDim});c.restore();
    });
    H.part(c,o,'example-name','label',hot=>H.text(c,'schematic steps',664,649,{color:hot||C.textDim}));
    const copied=t<5.7?M.moverPoint([[141,314],[141,553]],F.seg(t,4.6,5.7),{ease:'linear'}):
      M.moverPoint([[141,553],[434,553]],F.seg(t,5.7,6.8),{ease:'linear'});
    H.part(c,o,'copied-answer','answer',hot=>{
      K.box(c,{x:copied[0]-55,y:copied[1]-47,w:110,h:94,radius:10,fill:C.navy,stroke:hot||(t<6.8?C.amber:C.blueLt),width:4});
      H.text(c,'A',copied[0],copied[1]+25,{align:'center',size:76,color:hot||(t<6.8?C.amber:C.text)});
    });
    const hint=M.moverPoint([[741,314],[741,490]],F.seg(t,6.8,7.8),{ease:'inOut'});
    H.part(c,o,'hint-token','hint',hot=>{
      K.marker(c,{x:hint[0],y:hint[1],rx:52,fill:C.navy,stroke:hot||(t>=6.8&&t<7.8?C.amber:C.blueLt),width:4});
      H.text(c,'?',hint[0],hint[1]+25,{align:'center',size:76,color:hot||(t>=6.8&&t<7.8?C.amber:C.textDim)});
    });
    H.part(c,o,'tutor-hand','hand',hot=>K.path(c,{points:[[686,559],[710,542],[764,542]],stroke:hot||C.textDim,width:14}));
    const writing=F.seg(t,7.8,9),step=Math.min(3,Math.floor(writing*4)),progress=Math.min(1,writing*4-step);
    const rows=[[[874,308],[1186,308]],[[874,385],[1186,385]],[[874,462],[1186,462]],[[1006,553],[1062,553]]];
    const pencil=M.moverPoint(rows[step],progress,{ease:'linear'});
    H.part(c,o,'pencil','pencil',hot=>{
      K.path(c,{points:[[pencil[0],pencil[1]],[pencil[0]+43,pencil[1]-52],[pencil[0]+54,pencil[1]-43]],closed:true,
        fill:hot||(t>=7.8&&t<9?C.amber:C.blueLt),stroke:C.ink,width:2});
    });
    H.part(c,o,'tutor-answer','answer',hot=>{
      const q=M.moverPoint([[1006,553],[1062,553]],F.seg(t,8.7,9));
      K.path(c,{points:[[1006,553],q],stroke:hot||(t>=8.7&&t<9?C.amber:C.blueLt),width:8});
    });
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[4,4.6,4.6001,8.9998,9,9.6],
      from:{draw:c=>outside(c,o),focus:c=>focus(c,o)},focus:FOCUS,
      frame:{x:48,y:156,w:1184,h:506},border:C.ink,inside:c=>inside(c,o),
      overlay:c=>{
        H.title(c,o,'Cognitive offloading');
        H.stage(c,o,stages.filter(([at])=>o.clock>=at).at(-1)[1]);
        const note='One high school in Turkey, fall 2023 (nearly 1,000 students).';
        c.save();c.font=F.font(36,500);const sx=Math.min(1,1152/c.measureText(note).width);
        c.translate(64,0);c.scale(sx,1);c.translate(-64,0);H.note(c,o,note);c.restore();
      }});
  });}
  K.register('aiwCognitiveOffloading',{draw},{prefix:'aiw'});
})();
