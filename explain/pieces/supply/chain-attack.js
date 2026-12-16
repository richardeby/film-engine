/* EXPLAIN.supplyChainAttack.draw(ctx,V,{p,t,alpha,labels,highlight})
   A fictional npm package enters a dependency tree. Zoom into its install
   script, follow a stolen token out, then return to see that token publish
   another poisoned package. The self-spreading loop is Shai-Hulud's, 2025.
   Shared direct page zoom, mechanism movers and arrival outlines; ledger
   Y001-Y018. Schematic example packages. Design frame 1280 x 720. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const FOCUS={x:940,y:414,w:268,h:80},STOPS=[3.8,4.4,4.4001,7,7.2,7.8];
  const INSTALL=[[464,338],[540,338],[540,452],[924,452]];
  const PUBLISH=[[924,474],[560,474],[560,538],[464,538]];
  const SPREAD=[[464,538],[500,538],[500,610],[654,610]];
  const packages=[['tiny-log','2.4.0','2.4.1'],['date-kit','1.2.0','1.2.1']];
  const stages=[[0,"Your app uses other people's packages"],
    [1.4,'1. Hijacked account publishes an update'],[2.4,'2. Your next install pulls it in'],
    [3.8,'Inside tiny-log'],[4.4,'3. npm install runs its install script'],
    [5.8,'4. The script sends your npm token out'],[7.2,'Back out'],
    [8,'5. Poisons date-kit (Shai-Hulud, 2025)'],[9.4,'6. Their next install pulls it in'],
    [10.6,'One stolen token, the next app poisoned']];
  function focus(c,o){H.part(c,o,'tiny-log','package',hot=>{
    K.box(c,{...FOCUS,radius:12,fill:C.navy,stroke:hot||C.amber,width:3,isolate:true});
    H.text(c,'tiny-log',958,448,{color:hot||C.text});
    H.text(c,o.clock>=3.6?'2.4.1':'2.4.0',958,484,{color:hot||(o.clock>=3.6?C.coral:C.textDim)});
  });}
  function outer(c,o){
    H.part(c,o,'registry-heading','label',hot=>{
      H.text(c,'npm registry',64,214,{color:hot||C.text});
      H.text(c,'(examples)',64,254,{color:hot||C.textDim});
    });
    packages.forEach(([name,old,next],i)=>{
      const y=282+i*200,poison=i===0?o.clock>=1.4:o.clock>=9.2;
      H.part(c,o,'registry-'+(i+1),'package',hot=>{
        K.box(c,{x:64,y,w:400,h:112,radius:12,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
        H.text(c,name,82,y+36,{color:hot||C.text});
        H.part(c,o,'version','tag',tag=>{
          K.box(c,{x:286,y:y+60,w:162,h:40,radius:8,fill:tag||(poison?C.coral:C.dusk),stroke:null,isolate:true});
          H.text(c,poison?next:old,367,y+94,{align:'center',color:poison?C.ink:tag||C.textDim});
        });
      });
    });
    H.part(c,o,'project-heading','card',hot=>{
      K.box(c,{x:650,y:166,w:582,h:338,radius:12,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
      H.text(c,'Your project',672,202,{color:hot||C.text});
    });
    H.part(c,o,'tree-links','tree',hot=>{
      K.path(c,{points:[[1074,270],[1074,314]],stroke:hot||C.tealDk,width:3,isolate:true});
      K.path(c,{points:[[1074,370],[1074,414]],stroke:hot||C.tealDk,width:3,isolate:true});
    });
    H.part(c,o,'app','package',hot=>{
      K.box(c,{x:940,y:214,w:268,h:56,radius:10,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
      H.text(c,'your app',958,254,{color:hot||C.text});
    });
    H.part(c,o,'chosen-label','label',hot=>H.text(c,'you chose',672,298,{color:hot||C.textDim}));
    H.part(c,o,'chosen-1','package',hot=>{
      K.box(c,{x:940,y:314,w:268,h:56,radius:10,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
      H.text(c,'ui-kit',958,354,{color:hot||C.text});
    });
    H.part(c,o,'pulled-label','label',hot=>H.text(c,'it pulls in',672,404,{color:hot||C.textDim}));
    focus(c,o);
    H.part(c,o,'other-app','card',hot=>{
      K.box(c,{x:650,y:520,w:582,h:112,radius:12,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
      H.text(c,'Their app',672,554,{color:hot||C.text});
    });
    H.part(c,o,'other-dependency','package',hot=>{
      const poison=o.clock>=10.6;
      K.box(c,{x:670,y:568,w:542,h:56,radius:8,fill:C.navy,stroke:hot||(poison?C.coral:C.blue),width:2,isolate:true});
      H.text(c,poison?'date-kit 1.2.1':'date-kit 1.2.0',692,606,{color:hot||(poison?C.coral:C.textDim)});
    });
    H.part(c,o,'install-route','route',hot=>K.path(c,{points:[...INSTALL,[940,452]],stroke:hot||C.blue,width:2,isolate:true}));
    H.part(c,o,'publish-route','route',hot=>{
      K.path(c,{points:[[940,474],...PUBLISH],stroke:hot||C.tealDk,width:2,isolate:true});
    });
    H.part(c,o,'their-install-route','route',hot=>K.path(c,{points:[...SPREAD,[670,610]],stroke:hot||C.tealDk,width:2,isolate:true}));
    M.mover(c,o.clock,{start:2.4,end:3.6,path:INSTALL,echoes:0,color:C.coral,outline:C.coral});
    M.arrival(c,F.seg(o.clock,3.6,3.8),FOCUS);
    M.mover(c,o.clock,{start:8,end:9.2,path:PUBLISH,echoes:0});
    M.mover(c,o.clock,{start:9.4,end:10.6,path:SPREAD,echoes:0,color:C.coral,outline:C.coral});
  }
  function key(c,x,y,color){
    K.marker(c,{x,y,rx:12,fill:null,stroke:color,width:4,isolate:true});
    K.path(c,{points:[[x+12,y],[x+53,y],[x+53,y+13],[x+42,y+13],[x+42,y]],stroke:color,width:4,isolate:true});
  }
  function inside(c,o,s){
    const t=F.clamp(o.clock,4.4,7);
    H.part(c,o,'package-files','label',hot=>H.text(c,'Inside tiny-log 2.4.1',80,204,{color:hot||C.amber}));
    H.part(c,o,'package-json','file',hot=>{
      K.box(c,{x:80,y:234,w:530,h:188,radius:12,fill:C.navy,stroke:hot||C.blue,width:2,isolate:true});
      H.text(c,'package.json',102,284,{color:hot||C.text});
      H.text(c,'"postinstall":',102,332,{color:hot||C.text});
      H.text(c,'"node setup.js"',102,378,{color:hot||C.text});
    });
    H.part(c,o,'setup','file',hot=>{
      K.box(c,{x:80,y:500,w:320,h:100,radius:12,fill:C.navy,stroke:hot||(t>=5.6?C.amber:C.blue),width:3,isolate:true});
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
      key(c,700,366,hot||(t<5.8?C.amber:C.tealDk));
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
    M.mover(c,t,{start:4.4,end:5.6,path:[[430,436],[430,452],[240,452],[240,482]]});
    M.arrival(c,F.seg(t,5.6,5.8),{x:80,y:500,w:320,h:100});
    M.mover(c,t,{start:5.8,end:7,path:[[768,366],[820,366],[820,530],[1071,530]],label:'npm token',echoes:0});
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
