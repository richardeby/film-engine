/* EXPLAIN.supplyChainAttack.draw(ctx,V,{p,t,alpha,labels,highlight})
   A fictional npm package enters a dependency tree. Zoom into its install
   script, follow a stolen token out, then return to see that token publish
   another poisoned package. The self-spreading loop is Shai-Hulud's, 2025.
   Shared direct page zoom, mechanism movers and arrival outlines; ledger
   Y001-Y018. Schematic example packages. Design frame 1280 x 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:806,y:430,w:250,h:88},STOPS=[5.5,7.35,7.5,10.8,10.95,12.2];
  const INSTALL=[[464,288],[484,288],[484,410],[790,410],[790,474],[806,474]];
  const PUBLISH=[[790,474],[790,410],[484,410],[484,380],[464,380]];
  const SPREAD=[[464,380],[484,380],[484,564],[624,564],[624,594],[670,594]];
  const packages=[['tiny-log','2.4.0','2.4.1'],['date-kit','1.2.0','1.2.1'],
    ['color-fmt','3.0.1','3.0.1'],['http-lite','5.1.0','5.1.0']];
  const stages=[[0,"Your app uses other people's packages"],
    [2,'1. A hijacked account publishes an update'],[3.5,'2. Your next install pulls it in'],
    [5.5,'Into tiny-log: the cause is inside'],[7.5,'3. npm install runs its install script'],
    [9.1,'4. The script sends your tokens out'],[10.95,'Back out to the dependency tree'],
    [12.4,'5. Stolen token poisons the next one (Shai-Hulud)']];
  function focus(c,o){H.part(c,o,'tiny-log','package',hot=>{
    K.box(c,{...FOCUS,radius:12,fill:C.navy,stroke:hot||C.amber,width:3,isolate:true});
    H.text(c,'tiny-log',818,466,{color:hot||C.text});
    H.text(c,o.clock>=5.5?'2.4.1':'2.4.0',818,504,{color:hot||(o.clock>=5.5?C.amber:C.textDim)});
  });}
  function outer(c,o){
    H.part(c,o,'registry-heading','label',hot=>{
      H.text(c,'npm registry',64,214,{color:hot||C.text});
      H.text(c,'(examples)',290,214,{color:hot||C.textDim});
    });
    packages.forEach(([name,old,next],i)=>{
      const y=244+i*92,poison=i===0?o.clock>=2:i===1&&o.clock>=13.8;
      H.part(c,o,'registry-'+(i+1),'package',hot=>{
        K.box(c,{x:64,y,w:400,h:88,radius:12,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
        H.text(c,name,82,y+34,{color:hot||C.text});
        H.part(c,o,'version','tag',tag=>{
          K.box(c,{x:302,y:y+42,w:146,h:40,radius:8,fill:tag||(poison?C.coral:C.dusk),stroke:null,isolate:true});
          H.text(c,poison?next:old,375,y+76,{align:'center',color:poison?C.ink:tag||C.textDim});
        });
      });
    });
    H.part(c,o,'project-heading','label',hot=>H.text(c,'Your project',650,194,{color:hot||C.text}));
    H.part(c,o,'tree-links','tree',hot=>{
      K.path(c,{points:[[1060,284],[1060,314]],stroke:hot||C.tealDk,width:3,isolate:true});
      K.path(c,{points:[[931,314],[1194,314]],stroke:hot||C.tealDk,width:3,isolate:true});
      for(const x of [931,1100,1194]){
        K.path(c,{points:[[x,314],[x,330]],stroke:hot||C.tealDk,width:3,isolate:true});
        K.path(c,{points:[[x,386],[x,430]],stroke:hot||C.tealDk,width:3,isolate:true});
      }
    });
    H.part(c,o,'app','package',hot=>{
      K.box(c,{x:950,y:224,w:220,h:60,radius:12,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
      H.text(c,'your app',1060,266,{align:'center',color:hot||C.text});
    });
    H.part(c,o,'chosen-label','label',hot=>{
      H.text(c,'packages',504,346,{color:hot||C.textDim});
      H.text(c,'you chose',504,386,{color:hot||C.textDim});
    });
    for(let i=0;i<3;i++)H.part(c,o,'chosen-'+(i+1),'package',hot=>
      K.box(c,{x:[869,1062,1156][i],y:330,w:i?76:124,h:56,radius:10,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true}));
    H.part(c,o,'pulled-label','label',hot=>{
      H.text(c,'packages they',504,454,{color:hot||C.textDim});
      H.text(c,'pull in',504,494,{color:hot||C.textDim});
    });
    focus(c,o);
    for(let i=1;i<3;i++)H.part(c,o,'dependency-'+(i*2+1),'package',hot=>
      K.box(c,{x:[0,1062,1156][i],y:430,w:76,h:56,radius:10,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true}));
    H.part(c,o,'other-app','package',hot=>{
      K.box(c,{x:650,y:522,w:582,h:110,radius:12,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
      H.text(c,"someone else's app",672,554,{color:hot||C.text});
    });
    H.part(c,o,'other-dependency','package',hot=>{
      const poison=o.clock>=15.4;
      K.box(c,{x:670,y:568,w:542,h:56,radius:8,fill:C.navy,stroke:hot||(poison?C.coral:C.blue),width:2,isolate:true});
      H.text(c,poison?'date-kit 1.2.1':'date-kit 1.2.0',692,606,{color:hot||(poison?C.coral:C.textDim)});
    });
    H.part(c,o,'install-route','route',hot=>K.path(c,{points:INSTALL,stroke:hot||C.blue,width:2,isolate:true}));
    H.part(c,o,'publish-route','route',hot=>{
      K.path(c,{points:PUBLISH,stroke:hot||C.tealDk,width:2,isolate:true});
      K.path(c,{points:SPREAD,stroke:hot||C.tealDk,width:2,isolate:true});
    });
    M.mover(c,o.clock,{start:3.5,end:5.5,path:INSTALL.slice(0,-1),echoes:0,color:C.coral,outline:C.coral});
    M.arrival(c,F.seg(o.clock,5.5,5.7),FOCUS);
    M.mover(c,o.clock,{start:12.4,end:13.8,path:PUBLISH,echoes:0});
    M.mover(c,o.clock,{start:14,end:15.4,path:SPREAD,echoes:0,color:C.coral,outline:C.coral});
  }
  function key(c,x,y,color){
    K.marker(c,{x,y,rx:12,fill:null,stroke:color,width:4,isolate:true});
    K.path(c,{points:[[x+12,y],[x+53,y],[x+53,y+13],[x+42,y+13],[x+42,y]],stroke:color,width:4,isolate:true});
  }
  function inside(c,o,s){
    const t=7.5+s.p*3.3;
    H.part(c,o,'package-files','label',hot=>H.text(c,'Inside tiny-log 2.4.1',80,204,{color:hot||C.amber}));
    H.part(c,o,'package-json','file',hot=>{
      K.box(c,{x:80,y:234,w:530,h:188,radius:12,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
      H.text(c,'package.json',102,284,{color:hot||C.text});
      H.text(c,'"postinstall":',102,332,{color:hot||C.text});
      H.text(c,'"node setup.js"',102,378,{color:hot||C.text});
    });
    H.part(c,o,'setup','file',hot=>{
      K.box(c,{x:80,y:500,w:320,h:100,radius:12,fill:C.navy,stroke:hot||(t>=8.9?C.amber:C.blue),width:3,isolate:true});
      H.text(c,'setup.js',102,560,{color:hot||C.text});
    });
    H.part(c,o,'script-route','route',hot=>{
      K.path(c,{points:[[430,422],[430,452],[240,452],[240,482]],stroke:hot||C.blue,width:2,isolate:true});
      K.path(c,{points:[[400,550],[616,550],[616,366],[650,366]],stroke:hot||C.tealDk,width:2,isolate:true});
    });
    H.part(c,o,'computer','computer',hot=>{
      K.box(c,{x:650,y:234,w:582,h:230,radius:16,fill:C.navy,stroke:hot||C.blue,width:3,isolate:true});
      H.text(c,'your computer',672,276,{color:hot||C.text});
      K.path(c,{points:[[634,474],[1248,474]],stroke:hot||C.blue,width:6,isolate:true});
    });
    H.part(c,o,'npm-token','key',hot=>{
      H.text(c,'npm token',672,322,{color:hot||C.text});
      key(c,700,366,hot||(t<9.1?C.amber:C.tealDk));
    });
    H.part(c,o,'cloud-keys','key',hot=>{
      H.text(c,'cloud keys',934,322,{color:hot||C.textDim});
      key(c,1000,410,hot||C.blueLt);
    });
    H.part(c,o,'attacker','label',hot=>{
      K.path(c,{points:[[753,366],[820,366],[820,530],[910,530]],stroke:hot||C.tealDk,width:2,isolate:true});
      K.box(c,{x:910,y:490,w:322,h:122,radius:12,fill:C.navy,stroke:hot||C.blueLt,width:2,isolate:true});
      H.text(c,'attacker',1071,592,{align:'center',color:hot||C.textDim});
    });
    M.mover(c,t,{start:7.5,end:8.9,path:[[430,436],[430,452],[240,452],[240,482]]});
    M.arrival(c,F.seg(t,8.9,9.1),{x:80,y:500,w:320,h:100});
    M.mover(c,t,{start:9.1,end:10.8,path:[[768,366],[820,366],[820,530],[1071,530]],label:'npm token',echoes:0});
  }
  function draw(ctx,V,input={}){H.draw(ctx,V,input,o=>{
    M.zoom(ctx,o.clock,{direct:true,stops:STOPS,
      from:{draw:c=>outer(c,o),focus:c=>focus(c,o)},focus:FOCUS,
      frame:{x:48,y:150,w:1184,h:466},inside:(c,s)=>inside(c,o,s),
      overlay:c=>{
        H.title(c,o,'How one poisoned package spreads');
        const stage=stages.filter(([at])=>o.clock>=at).at(-1)[1];
        H.stage(c,o,stage);
        if(o.labels)H.part(c,o,'note','label',hot=>{
          H.text(c,'npm 12 (Jul 2026) blocks',64,654,{color:hot||C.textDim});
          H.text(c,'dependency install scripts unless allowed',64,694,{color:hot||C.textDim});
        });
      }});
  });}
  K.register('supplyChainAttack',{draw},{prefix:'supply'});
})();
