/* A measured quartile gap, then the authors' explanation of self-checking.
   Shared direct page zoom and retained movers; schematic, D001-D012. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:432,y:366,w:180,h:72};
  const actual=[[440,515],[660,431],[880,347],[1100,263]];
  const estimates=[[440,347],[660,334],[880,320],[1100,300]];
  const stages=[[0,'1. Tested, then asked: how did you do?'],[3,'Zoom in: the lowest scorers'],
    [3.6,'2. Picks the wrong cards'],[6,'3. Their explanation: same rule checks'],
    [8.4,'4. A short lesson changes the rule'],[9.6,'5. Re-check: the mistake is visible'],
    [10.8,'6. The self-estimate falls'],[12.05,'Zoom out'],[12.65,'Measured: the gap. Argued: why.']];
  function student(c,x,y,s,tone){
    c.save();c.translate(x,y);c.scale(s,s);
    K.marker(c,{x:0,y:0,rx:36,fill:tone||C.textDim});
    K.box(c,{x:-42,y:52,w:84,h:104,radius:24,fill:tone||C.blueLt,stroke:null});
    K.path(c,{points:[[-24,157],[-28,215],[16,215]],stroke:tone||C.textDim,width:16});
    K.path(c,{points:[[24,157],[39,215],[75,215]],stroke:tone||C.textDim,width:16});
    K.path(c,{points:[[31,75],[77,105],[102,105]],stroke:tone||C.textDim,width:13});
    c.restore();
  }
  function gap(c,o){
    const q=F.seg(o.clock,12.65,13.75),noticed=F.seg(o.clock,.6,1.8);
    H.part(c,o,'bottom-gap','gap',hot=>{
      const tone=hot||H.mix(H.mix(C.amber,C.amberCore,.5*noticed),C.coral,q);
      K.path(c,{points:[[418,347],[400,347],[400,515],[418,515]],stroke:tone,width:4+2*noticed+q});
    });
  }
  function outer(c,o){
    H.part(c,o,'axes','axis',hot=>{
      K.path(c,{points:[[365,224],[365,555],[1198,555]],stroke:hot||C.blue,width:3});
      [224,389.5,555].forEach(y=>K.path(c,{points:[[357,y],[365,y]],stroke:hot||C.blue,width:3}));
    });
    H.part(c,o,'axis-name','label',hot=>H.text(c,'percentile',64,195,{color:hot||C.textDim}));
    H.part(c,o,'axis-high','label',hot=>H.text(c,'100',320,237,{align:'right',color:hot||C.textDim}));
    H.part(c,o,'axis-low','label',hot=>H.text(c,'0',320,575,{align:'right',color:hot||C.textDim}));
    H.part(c,o,'quartile-names','label',hot=>{
      H.text(c,'lowest scorers',440,618,{align:'center',color:hot||C.text});
      H.text(c,'highest',1100,618,{align:'center',color:hot||C.text});
    });
    H.part(c,o,'quartile-columns','columns',hot=>{
      actual.forEach(([x])=>K.path(c,{points:[[x,550],[x,561]],stroke:hot||C.blue,width:3}));
    });
    H.part(c,o,'actual-score','series',hot=>{
      K.path(c,{points:actual,stroke:hot||C.blueLt,width:5});
      actual.forEach(([x,y])=>K.marker(c,{x,y,rx:9,fill:hot||C.blueLt}));
    });
    H.part(c,o,'self-estimate','series',hot=>{
      K.path(c,{points:estimates,stroke:hot||C.textDim,width:4});
      estimates.forEach(([x,y])=>K.marker(c,{x,y,rx:9,fill:C.navy,stroke:hot||C.textDim,width:3}));
    });
    H.part(c,o,'actual-name','label',hot=>{
      H.text(c,'actual score',1216,204,{align:'right',color:hot||C.blueLt});
    });
    H.part(c,o,'estimate-name','label',hot=>{
      H.text(c,'self-estimate',1216,421,{align:'right',color:hot||C.textDim});
    });
    H.part(c,o,'series-leaders','mark',hot=>{
      K.path(c,{points:[[1100,216],[1100,250]],stroke:hot||C.blueLt,width:2});
      K.path(c,{points:[[1100,380],[1100,314]],stroke:hot||C.textDim,width:2});
    });
    const home=o.clock<=3||o.clock>=12.65;
    if(home)gap(c,o);
    H.part(c,o,'guessed-name','label',hot=>H.text(c,'guessed',325,306,{align:'right',color:hot||C.text}));
    H.part(c,o,'guessed-rank','number',hot=>H.text(c,'~62nd',325,367,{align:'right',size:56,color:hot||C.text}));
    H.part(c,o,'scored-name','label',hot=>H.text(c,'scored',325,471,{align:'right',color:hot||C.text}));
    H.part(c,o,'scored-rank','number',hot=>H.text(c,'~12th',325,530,{align:'right',size:56,color:hot||C.text}));
    if(home)thumbnail(c,o);
    H.part(c,o,'estimate-tracer','marker',hot=>{
      const q=M.moverPoint(estimates,F.seg(o.clock,.6,3),{ease:'linear'});
      M.mover(c,o.clock,{point:q,echoes:0,diameter:28,partScope:true,
        color:hot||(o.clock<3?C.amber:C.textDim),outline:o.clock<3?C.amberCore:C.textDim});
    });
    H.part(c,o,'critics','label',hot=>{
      const color=hot||H.mix(C.textDim,C.text,F.seg(o.clock,12.65,13.75));
      ['Critics: much of this','shape comes from','statistics alone.'].forEach((line,i)=>
        H.text(c,line,1216,474+36*i,{align:'right',color}));
    });
  }
  function inside(c,o){
    const t=F.clamp(o.clock,3.6,12);
    H.part(c,o,'explanation-name','label',hot=>H.text(c,"Authors' explanation: example",64,195,{color:hot||C.textDim}));
    H.part(c,o,'puzzle-rule','label',hot=>H.text(c,'vowel → odd number on the other side',64,257,{color:hot||C.text}));
    H.part(c,o,'student','person',hot=>student(c,150,378,1,hot));
    ['A','7','B','4'].forEach((word,i)=>{
      const x=310+140*i,picked=(i===0&&t>=4.8)||(i===1&&t>=6);
      H.part(c,o,'card-'+word,'card',hot=>{
        K.box(c,{x,y:348,w:116,h:144,radius:10,fill:C.navy,stroke:hot||(picked?C.text:C.blue),width:picked?5:3});
        H.text(c,word,x+58,444,{size:64,align:'center',color:hot||C.text});
      });
    });
    H.part(c,o,'selection-marker','marker',hot=>{
      const path=t<4.8?[[280,320],[368,320]]:[[368,320],[508,320]];
      const q=M.moverPoint(path,F.seg(t,t<4.8?3.6:4.8,t<4.8?4.8:6),{ease:'inOut'});
      K.path(c,{points:[[q[0]-15,q[1]-13],[q[0]+15,q[1]-13],[q[0],q[1]+12]],closed:true,
        fill:hot||(t<6?C.amber:C.textDim),stroke:null});
    });
    const lesson=F.seg(t,8.4,9.6);
    H.part(c,o,'shared-rule','rule',hot=>{
      // Full-size cards slide through one fixed lane; text is never squeezed.
      const [dx]=M.moverPoint([[0,0],[-906,0]],lesson,{ease:'inOut'});
      c.save();c.beginPath();c.rect(310,552,906,76);c.clip();
      ['own check: A and 7 look right','lesson: A and 4'].forEach((text,i)=>{
        const x=310+dx+906*i;
        K.box(c,{x,y:552,w:906,h:76,radius:10,fill:C.navy,
          stroke:hot||(t>=8.4&&t<9.6?C.amber:C.blue),width:3});
        H.text(c,text,x+24,603,{color:hot||C.text});
      });
      c.restore();
    });
    const check=t<9.6?M.moverPoint([[585,520],[508,520]],F.seg(t,6,7.2),{ease:'inOut'}):
      M.moverPoint([[508,520],[368,520],[508,520]],F.seg(t,9.6,10.8),{ease:'inOut'});
    H.part(c,o,'checker-name','label',hot=>H.text(c,'checker',check[0]+45,532,{color:hot||C.textDim}));
    H.part(c,o,'checker','stamp',hot=>{
      const q=check;
      const moving=(t>=6&&t<7.2)||(t>=9.6&&t<10.8);
      const tone=hot||(moving?C.amber:t>=7.2?C.text:C.blue);
      K.box(c,{x:q[0]-33,y:q[1]-21,w:66,h:42,radius:7,fill:C.navy,stroke:tone,width:3});
      const change=F.seg(t,9.6,10.1);
      const glyph=routes=>routes.map(route=>{
        const p=M.moverPoint(route,change);return [q[0]+p[0],q[1]+p[1]];
      });
      K.path(c,{points:glyph([[[-14,0],[-12,-10]],[[-3,10],[0,0]],[[15,-12],[12,10]]]),stroke:tone,width:4});
      K.path(c,{points:glyph([[[-12,24],[-12,10]],[[12,24],[12,-10]]]),stroke:tone,width:4});
    });
    H.part(c,o,'gauge-name','label',hot=>{
      H.text(c,'self-estimate',1216,333,{align:'right',color:hot||C.text});
      H.text(c,'low',976,535,{align:'center',color:hot||C.textDim});
      H.text(c,'high',1184,535,{align:'center',color:hot||C.textDim});
    });
    H.part(c,o,'gauge','gauge',hot=>{
      c.save();c.beginPath();c.arc(1080,488,104,Math.PI,2*Math.PI);c.strokeStyle=hot||C.blue;c.lineWidth=5;c.stroke();c.restore();
      K.marker(c,{x:1080,y:488,rx:10,fill:hot||C.textDim});
    });
    H.part(c,o,'estimate-needle','needle',hot=>{
      const high=F.seg(t,7.2,8.4),drop=F.seg(t,10.8,12);
      const q=M.moverPoint([[990,488],[997,454],[1016,424],[1046,405],[1080,398],
        [1114,405],[1144,424],[1163,454],[1170,488]],.5+.4*high-.8*drop,{ease:'linear'});
      K.path(c,{points:[[1080,488],q],stroke:hot||((t>=7.2&&t<8.4)||(t>=10.8&&t<12)?C.amber:C.textDim),width:8});
    });
  }
  function thumbnail(c,o){
    // A text-free miniature identifies the person and four cards at this depth.
    H.part(c,o,'zoom-target','region',hot=>{
      K.box(c,{...FOCUS,radius:7,fill:C.navy,stroke:hot||C.amber,width:3});
      student(c,451,384,.24,hot);
      for(let i=0;i<4;i++)K.box(c,{x:482+30*i,y:387,w:22,h:38,radius:3,
        fill:hot||C.blueLt,stroke:null});
    });
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[3,3.6,3.6001,12,12.05,12.65],
      from:{draw:c=>outer(c,o),focus:c=>thumbnail(c,o)},
      focus:FOCUS,frame:{x:48,y:160,w:1184,h:500},border:C.ink,inside:c=>inside(c,o),
      overlay:c=>{
        H.title(c,o,'The Dunning-Kruger effect');
        H.stage(c,o,stages.filter(([at])=>o.clock>=at).at(-1)[1]);
        const text='Schematic: 1999 study of Cornell students; one test per chart.';
        c.save();c.font=F.font(36,500);const scale=Math.min(1,1152/c.measureText(text).width);
        c.translate(64,0);c.scale(scale,1);c.translate(-64,0);
        H.note(c,o,text);c.restore();
      }});
  });}
  K.register('modelsDunningKruger',{draw},{prefix:'models'});
})();
