/* Heat lifts a molecular electron; its downward energy change gives light.
   Shared direct page zoom and retained electron paths; schematic, F001-F016. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:427,y:352,w:76,h:76};
  const stages=[[0,'A burst of colored stars'],[0.8,"Inside one red star's flame"],
    [1.6,'Heat lifts an electron up a level'],[3.2,'It drops back and gives off light'],
    [4.5,'A small drop: red light'],[6.1,'Copper chloride: a bigger gap'],
    [7.7,'A bigger drop: blue light'],[11.2,'Back out'],
    [11.8,'Many drops at once make each color']];
  const groups=[['red',C.coral,[[590,245],[680,203],[790,185],[570,310],[720,288],[850,252]]],
    ['green',H.mix(C.teal,C.amber,.35),[[1120,290],[1190,370],[1175,450],[1090,400],[1030,320]]],
    ['blue',C.blue,[[700,600],[820,630],[940,600],[1050,540],[1140,500]]]];
  // A highlight moves toward amber, never into the coral a red part already has.
  const hi=(hot,tone)=>hot?(tone===C.coral?C.amber:hot):tone;
  function pellet(c,x,y,r,tone){
    K.path(c,{points:[[x-r,y+r*.25],[x-r*.85,y-r*.4],[x-r*.3,y-r*.9],
      [x,y-r*.55],[x+r*.35,y-r],[x+r*.6,y-r*.3],[x+r,y+r*.2],
      [x+r*.65,y+r*.75],[x-r*.55,y+r*.8]],closed:true,fill:tone,stroke:null});
    K.marker(c,{x,y:y+3,rx:r*.25,fill:C.amberCore});
  }
  function focus(c,o){H.part(c,o,'burning-star','star',hot=>{
    K.marker(c,{x:465,y:390,rx:37,fill:C.navy,stroke:hot||C.amber,width:3});
    pellet(c,465,390,34,hi(hot,C.coral));
  });}
  // The growing card opens the flame around the pellet before the inner shot.
  function flameFocus(c,o){H.part(c,o,'burning-star','star',hot=>{
    K.path(c,{points:[[431,409],[434,390],[443,374],[446,385],[453,361],
      [459,373],[470,355],[474,377],[484,366],[487,388],[498,399],
      [493,418],[478,425],[451,425],[438,420]],closed:true,
      fill:hi(hot,C.coral),stroke:null});
    K.path(c,{points:[[446,411],[451,393],[457,402],[463,382],[470,396],
      [480,386],[481,406],[488,416],[472,422],[453,420]],closed:true,
      fill:C.amber,stroke:null});
    [[449,388],[465,372],[481,395],[474,408]].forEach(([x,y])=>{
      K.marker(c,{x,y,rx:4.5,fill:C.coral,alpha:.3});
      K.marker(c,{x,y,rx:1.8,fill:C.amberCore});
    });
    K.marker(c,{x:465,y:417,rx:15,ry:9,fill:C.navy,stroke:hot||C.amber,width:2});
  });}
  function outer(c,o){
    groups.forEach(([id,tone,stars])=>H.part(c,o,id+'-stars','stars',hot=>{
      stars.forEach(([x,y])=>{
        const d=Math.hypot(x-835,y-410),dx=(x-835)/d,dy=(y-410)/d;
        K.path(c,{points:[[x-dx*90,y-dy*90],[x-dx*20,y-dy*20]],stroke:hi(hot,tone),width:5,alpha:.7});
        pellet(c,x,y,15,hi(hot,tone));
      });
    }));
    H.part(c,o,'red-trail','trail',hot=>K.path(c,{
      points:[[560,395],[505,392]],stroke:hi(hot,C.coral),width:5}));
    H.part(c,o,'white-sparks','sparks',hot=>{
      [[810,389],[849,408],[871,374],[822,435]].forEach(([x,y])=>
        K.path(c,{points:[[x-4,y+9],[x+4,y-9]],stroke:hot||C.text,width:4}));
    });
    focus(c,o);
    H.part(c,o,'red-name','label',hot=>H.text(c,'red: strontium',555,203,{align:'right',color:hot||C.text}));
    H.part(c,o,'star-name','label',hot=>H.text(c,'one burning star',540,329,{align:'right',color:hot||C.text}));
    H.part(c,o,'green-name','label',hot=>H.text(c,'green: barium',1210,225,{align:'right',color:hot||C.text}));
    H.part(c,o,'blue-name','label',hot=>H.text(c,'blue: copper chloride',665,625,{align:'right',color:hot||C.text}));
    H.part(c,o,'outer-leaders','leader',hot=>{
      K.path(c,{points:[[555,210],[580,233]],stroke:hot||C.textDim,width:2});
      K.path(c,{points:[[465,337],[465,352]],stroke:hot||C.amber,width:2});
      K.path(c,{points:[[1120,233],[1120,276]],stroke:hot||C.textDim,width:2});
      K.path(c,{points:[[665,616],[686,606]],stroke:hot||C.textDim,width:2});
    });
  }
  function molecule(c,x,y,tone){
    K.path(c,{points:[[x+21,y],[x+62,y]],stroke:C.textDim,width:6});
    K.marker(c,{x,y,rx:34,fill:C.indigo,stroke:tone,width:3});
    K.marker(c,{x:x+63,y,rx:21,fill:C.tealDk,stroke:C.tealLt,width:3});
  }
  function packet(c,t,start,end,x,tone){
    M.mover(c,t,{start,end,path:[[x+80,350],[x+80,530],[x+150,550]],
      ease:'linear',label:'light',color:tone,outline:tone,trail:.16});
  }
  function inside(c,o){
    const t=F.clamp(o.clock,1.6,10.4);
    [['red',64,398,1.6,3.0,3.2,4.4,C.coral,'strontium chloride','(SrCl)'],
     ['blue',662,318,6.1,7.5,7.7,8.9,C.blue,'copper chloride','(CuCl)']]
      .forEach(([id,x,upper,up,upEnd,down,downEnd,tone,name,formula])=>{
        H.part(c,o,id+'-panel','panel',hot=>K.box(c,{x,y:154,w:554,h:424,radius:14,
          fill:C.navy,stroke:hot||C.dusk,width:2}));
        H.part(c,o,id+'-heading','label',hot=>H.text(c,id+' star:',x+18,194,{color:hot||C.text}));
        H.part(c,o,id+'-molecule-name','label',hot=>{
          // Wide fallback faces use the next clear baseline, keeping both full names.
          c.save();c.font=F.font(36,500);
          const wide=c.measureText('strontium chloride (SrCl)').width>518;c.restore();
          H.text(c,name+' '+formula,id==='blue'&&wide?x+536:x+18,id==='blue'&&wide?284:241,
            {align:id==='blue'&&wide?'right':'left',color:hot||C.text});
        });
        H.part(c,o,id+'-flame','flame',hot=>{
          K.marker(c,{x:x+103,y:352,rx:91,ry:54,fill:hi(hot,tone),alpha:.12});
        });
        H.part(c,o,id+'-molecule','molecule',hot=>molecule(c,x+80,350,hi(hot,tone)));
        H.part(c,o,id+'-levels','levels',hot=>{
          [upper,478].forEach(y=>K.path(c,{points:[[x+236,y],[x+536,y]],stroke:hot||C.blueLt,width:6}));
        });
        if(id==='red'){
          H.part(c,o,id+'-higher-name','label',hot=>H.text(c,'higher level',x+536,upper-25,{align:'right',color:hot||C.textDim}));
          H.part(c,o,id+'-lower-name','label',hot=>H.text(c,'lower level',x+236,529,{color:hot||C.textDim}));
        }
        H.part(c,o,id+'-electron','electron',hot=>{
          const q=t<down?M.moverPoint([[x+424,478],[x+424,upper]],F.seg(t,up,upEnd),{ease:'inOut'}):
            M.moverPoint([[x+424,upper],[x+424,478]],F.seg(t,down,downEnd),{ease:'inOut'});
          const moving=(t>=up&&t<upEnd)||(t>=down&&t<downEnd);
          M.mover(c,t,{point:q,echoes:0,diameter:30,partScope:true,color:hot||(moving?C.amber:C.textDim),outline:moving?C.amberCore:C.textDim});
        });
        H.part(c,o,id+'-heat','heat',hot=>{
          const color=hot||(t>=up&&t<upEnd?C.amber:C.textDim);
          K.path(c,{points:[[x+232,440],[x+227,424],[x+238,410],[x+242,424],
            [x+251,416],[x+258,432],[x+254,440]],closed:true,fill:color,stroke:null});
          if(id==='red')H.text(c,'heat',x+270,444,{color});
        });
        H.part(c,o,id+'-result','label',hot=>H.text(c,id+' light',x+265,568,
          {color:hot||(t>=(id==='red'?5.9:10.4)?tone:H.mix(C.ink,C.textDim,.55))}));
      });
    packet(c,t,4.5,5.9,64,C.coral);
    packet(c,t,9.0,10.4,662,C.blue);
    H.part(c,o,'drop-caption','label',hot=>H.text(c,'bigger drop, bluer light',640,620,
      {align:'center',size:44,color:hot||(t>=10.4?C.amber:C.textDim)}));
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:[0.8,1.4,1.6,10.4,11.2,11.8],
      from:{draw:c=>outer(c,o),focus:c=>flameFocus(c,o)},focus:FOCUS,
      frame:{x:48,y:150,w:1184,h:494},border:C.ink,inside:c=>inside(c,o),
      overlay:c=>{
        H.title(c,o,'How fireworks make color');
        H.stage(c,o,stages.filter(([at])=>o.clock>=at).at(-1)[1]);
        H.note(c,o,'Schematic: energy levels drawn as rungs.');
      }});
  });}
  K.register('chemFireworkColors',{draw},{prefix:'chem'});
})();
