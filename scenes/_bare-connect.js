/* Bare review: connect. Frame list: assets/connect/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"icons":{"draw":3},"flow":{"draw":3,"node":3,"arrow":3},"causal":{"draw":3},"graph":{"draw":3},"chronology":{"draw":3},"charts":{"draw":3},"comparisons":{"draw":3},"highlights":{"draw":3}},cache=new Map(),contexts=new WeakMap();
  const paints=new Set(['fillText','strokeText','fill','stroke','fillRect','strokeRect','drawImage','putImageData']);
  let pieceDepth=0,groundDepth=0;
  function sceneContext(ctx){
    if(!contexts.has(ctx))contexts.set(ctx,new Proxy(ctx,{
      get(target,key){const value=Reflect.get(target,key,target);if(typeof value!=='function')return value;
        return function(...args){if(paints.has(key)&&!pieceDepth&&!groundDepth)return;return Reflect.apply(value,target,args);};},
      set(target,key,value){return Reflect.set(target,key,value,target);}
    }));
    return contexts.get(ctx);
  }
  const bare=new Proxy(realWindow.EXPLAIN,{get(target,name){
    if(!Object.prototype.hasOwnProperty.call(slots,name))return target[name];
    if(!cache.has(name))cache.set(name,new Proxy(target[name],{get(api,method){
      if(!Object.prototype.hasOwnProperty.call(slots[name],method))return api[method];
      return function(...args){const i=slots[name][method];args[i]=Object.assign({},args[i],{labels:false});pieceDepth++;try{return Reflect.apply(api[method],api,args);}finally{pieceDepth--;}};
    }}));return cache.get(name);
  }});
  const flat=new Proxy(realWindow.FLAT,{get(target,key){if(key!=='ground')return target[key];
    return function(...args){groundDepth++;try{return Reflect.apply(target.ground,target,args);}finally{groundDepth--;}};
  }});
  const sceneWindow=new Proxy(realWindow,{get(target,key){return key==='EXPLAIN'?bare:key==='FLAT'?flat:target[key];},set(target,key,value){target[key]=value;return true;}});
  (function(window,EXPLAIN,FLAT){
/* Connections asset review, 22 independent stills. Not a film. Each frame uses
   an explicit frozen t and p, so a renderer can request frames in any order.
   Frame labels are mirrored in assets/connect/showcase.json. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.connect,C=F.C,V={ox:0,oy:0,s:1};
  const titles=[
    'Flow · nodes and arrows','Flow · branches and a merge','Causality · a signed chain',
    'Feedback · reinforcing loop','Feedback · the stress response','Graph · clusters, weights and a path',
    'Timeline · across BCE and CE','Timeline · zoom and now','Bars · grow from zero',
    'Lines · draw along the samples','Donut · parts of a whole','Stacked areas · parts and total',
    'Sizes · one shared linear scale','Counts · a key and a fractional dot','Powers of ten · logarithmic ladder',
    'Icons · set 1 of 2','Icons · set 2 of 2','Highlight · circle','Highlight · underline',
    'Highlight · zoom lens','Highlight · step numbers','Highlight · not to scale'
  ];
  const branch=EX.flow.layout({nodes:[{id:'in',label:'Observe',sub:'collect facts',icon:'document'},
    {id:'a',label:'Read',sub:'check sources',shape:'pill'}, {id:'b',label:'Test',sub:'check ideas',shape:'pill'},
    {id:'out',label:'Explain',sub:'share findings'}],edges:[{from:'in',to:'a'},{from:'in',to:'b'},{from:'a',to:'out'},{from:'b',to:'out'}]},
    {x:190,y:220,w:900,h:300,nodeW:260,nodeH:112});
  const chain={nodes:[{id:'a',label:'Practice',sub:'time spent',icon:'book',x:220,y:350,w:280,h:112},
    {id:'b',label:'Skill',sub:'proficiency',icon:'gear',x:640,y:350,w:280,h:112},
    {id:'c',label:'Errors',sub:'frequency',icon:'warning',x:1060,y:350,w:280,h:112}],
    edges:[{from:'a',to:'b',sign:1},{from:'b',to:'c',sign:-1}]};
  const reinforcing=EX.causal.layout({nodes:[
    {id:'learn',label:'Learning',sub:'new knowledge',icon:'book'},
    {id:'confident',label:'Confidence',sub:'motivation',icon:'person'},
    {id:'practice',label:'Practice',sub:'time invested',icon:'gear'}],edges:[
    {from:'learn',to:'confident',sign:1},{from:'confident',to:'practice',sign:1},{from:'practice',to:'learn',sign:1}]},
    {cx:640,cy:400,rx:410,ry:185,start:-90,nodeW:300,nodeH:112});
  const balancing=EX.causal.layout({nodes:[
    {id:'hypothalamus',label:'Hypothalamus',sub:'brain region',w:270,labelSize:34},
    {id:'crh',label:'CRH',sub:'hormone',w:190},
    {id:'pituitary',label:'Pituitary',sub:'anterior lobe',w:230,labelSize:34},
    {id:'acth',label:'ACTH',sub:'hormone',w:190},
    {id:'adrenal',label:'Adrenal',sub:'cortex',w:230},
    {id:'cortisol',label:'Cortisol',sub:'hormone',icon:'water',w:230,labelSize:34}],edges:[
    {from:'hypothalamus',to:'crh',sign:1},{from:'crh',to:'pituitary',sign:1},
    {from:'pituitary',to:'acth',sign:1},{from:'acth',to:'adrenal',sign:1},
    {from:'adrenal',to:'cortisol',sign:1},{from:'cortisol',to:'hypothalamus',sign:-1}]},
    {cx:640,cy:400,rx:480,ry:190,start:-120,nodeH:104});
  const graph={clusters:[{x:110,y:190,w:450,h:390,label:'Resources'},{x:720,y:190,w:450,h:390,label:'Activities'}],nodes:[
    {id:'a',label:'Food',x:220,y:340,labelAt:[220,292]}, {id:'b',label:'Water',x:450,y:340,labelAt:[450,292]},
    {id:'c',label:'Energy',x:335,y:470},{id:'d',label:'Homes',x:830,y:340,labelAt:[830,292]},
    {id:'e',label:'Travel',x:1060,y:340,labelAt:[1060,292]},{id:'f',label:'Work',x:945,y:470}],edges:[
    {from:'a',to:'b',weight:1},{from:'a',to:'c',weight:3},{from:'b',to:'c',weight:1},
    {from:'b',to:'d',weight:2},{from:'d',to:'e',weight:3},{from:'d',to:'f',weight:1},{from:'e',to:'f',weight:2}]};
  const line={type:'line',unit:'units',xUnit:'seconds',series:[{name:'Example series',values:[
    {x:0,y:4},{x:1,y:9},{x:2,y:6},{x:3,y:15},{x:4,y:12}]}]};
  const stacked={type:'stacked',unit:'units',xUnit:'seconds',series:[
    {name:'Base',values:[4,6,5,7,8].map((y,x)=>({x,y}))},
    {name:'Added',values:[2,3,4,3,4].map((y,x)=>({x,y}))}]};
  function source(ctx,view){
    const pts=[[280,350],[320,350],[300,390]],mapped=F.map(pts,view);
    H.stroke(ctx,[mapped[0],mapped[1],mapped[2],mapped[0]],C.blueLt,3*view.s);
    mapped.forEach((p,i)=>H.dot(ctx,p[0],p[1],10*view.s,i===2?C.coral:C.teal));
  }
  window.SCENE={explain:true,fps:24,duration:titles.length/24,
    review(){return {reinforcing,balancing,branch,graph};},
    draw(ctx,t,frame){
      const f=Math.max(0,Math.min(titles.length-1,Math.floor(frame))),time=2.1,o={p:1,t:time,labels:true};
      F.ground(ctx,1280,720,time,{motes:{n:36,seed:73}});
      H.label(ctx,titles[f],60,68,1,{size:44});
      const note=s=>H.label(ctx,s,60,124,1,{color:C.textDim});
      const footer=s=>H.label(ctx,s,60,670,1,{color:C.textDim});
      if(f===0){
        note('Shapes are diagram symbols; arrows show direction.');
        EX.flow.arrow(ctx,V,[[382,360],[495,360]],Object.assign({},o,{signal:true}));
        EX.flow.arrow(ctx,V,[[805,360],[962,360]],Object.assign({},o,{signal:true}));
        EX.flow.node(ctx,V,{x:240,y:360,w:260,h:112,label:'Input',sub:'start here',icon:'document'},o);
        EX.flow.node(ctx,V,{x:650,y:360,w:280,h:112,label:'Choose',sub:'pick a path',shape:'pill',icon:'question'},Object.assign({},o,{highlight:1}));
        EX.flow.node(ctx,V,{x:1050,y:360,w:140,h:140,label:'End',shape:'circle',icon:'check'},o);
        H.callout(ctx,'Direction',[440,360],[380,235],1,time);
      }else if(f===1){
        note('A directed acyclic graph; positions are schematic.');
        EX.flow.draw(ctx,V,branch,Object.assign({},o,{highlight:['a'],signal:true}));
        H.callout(ctx,'Branch and merge',[415,333],[350,180],1,time);
      }else if(f===2){
        note('Illustrative links; signs mean direction, not good or bad.');
        EX.causal.draw(ctx,V,chain,o);
        H.callout(ctx,'Same direction',[440,350],[400,560],1,time,{color:C.amber,side:'left'});
        H.callout(ctx,'Opposite direction',[850,350],[830,560],1,time,{color:C.coral,side:'left'});
      }else if(f===3||f===4){
        note(f===3?'An illustrative learning loop; the spark is a reading guide.':'Stress activates the HPA axis; cortisol feeds back.');
        if(f===4){
          EX.flow.node(ctx,V,{x:130,y:206,w:150,h:100,label:'Stress',sub:'input',labelSize:32},o);
          EX.flow.arrow(ctx,V,[[217,206],[253,206]],o);
          H.label(ctx,'+',235,179,1,{size:32,align:'center',color:C.amber});
        }
        EX.causal.draw(ctx,V,f===3?reinforcing:balancing,Object.assign({},o,{t:1.9,highlight:f===4?['cortisol']:['learn']}));
        if(f===3)footer('Illustrative loop; effects depend on context.');
        else H.label(ctx,'Simplified; not to scale. Pituitary feedback omitted.',60,670,1,{size:28,color:C.textDim});
      }else if(f===5){
        note('Thickness encodes a supplied weight; links are undirected.');
        EX.graph.draw(ctx,V,graph,Object.assign({},o,{path:['a','b','d','f'],weightUnit:5}));
        H.callout(ctx,'Weight 2',[640,340],[650,585],1,time,{side:'left',sub:'Width = 5 px × weight'});
      }else if(f===6){
        note('Illustrative eras; equal spacing means equal elapsed years.');
        EX.chronology.draw(ctx,V,{range:[-4,4],ticks:[-4,-2,-1,1,2,4],eras:[
          {start:-4,end:1,label:'Earlier'},{start:1,end:4,label:'Later'}],events:[
          {year:-3,label:'3 BCE',lane:-1,labelX:170},{year:3,label:'3 CE',lane:1,labelX:1000}]},Object.assign({},o,{x:150,y:360,w:980}));
        H.stroke(ctx,[[570,445],[570,460],[710,460],[710,445]],C.coral,3);
        H.callout(ctx,'1 BCE → 1 CE: one year',[640,460],[640,610],1,time,{side:'left'});
      }else if(f===7){
        note('The lower strip preserves the full range while zooming.');
        EX.chronology.draw(ctx,V,{range:[2020,2030],ticks:[2024,2025,2026,2027,2028],now:2026,
          eras:[{start:2020,end:2026,label:'Earlier'},{start:2026,end:2030,label:'Later'}],
          events:[{year:2025,label:'Example event',lane:-1,labelX:170}]},Object.assign({},o,{x:150,y:350,w:980,zoom:[2024,2028],z:1,overview:true}));
        footer('Zoom: 2024–2028; overview: 2020–2030.');
      }else if(f===8){
        note('Illustrative counts; a shared linear axis starts at zero.');
        EX.charts.draw(ctx,V,{type:'bars',unit:'items',values:[{label:'Notes',value:12},{label:'Sketches',value:24},{label:'Models',value:18}]},
          Object.assign({},o,{yDomain:[0,30],highlight:1,callout:{index:1,x:825,y:230}}));
      }else if(f===9){
        note('Straight segments interpolate between supplied samples.');
        EX.charts.draw(ctx,V,line,Object.assign({},o,{yDomain:[0,20],highlight:0,callout:{series:0,point:3,x:800,y:200}}));
      }else if(f===10){
        note('Illustrative data: 50 + 30 + 20 = 100 items.');
        EX.charts.draw(ctx,V,{type:'donut',unit:'items',values:[{label:'Notes',value:50},{label:'Sketches',value:30},{label:'Models',value:20}]},Object.assign({},o,{cx:410,cy:390,r:170,legendX:760,legendY:255}));
        footer('Sector angle and area encode the same share.');
      }else if(f===11){
        note('Illustrative data; the upper boundary is the sum.');
        EX.charts.draw(ctx,V,stacked,Object.assign({},o,{yDomain:[0,16]}));
      }else if(f===12){
        note('Circle diameters share one scale (example lengths).');
        EX.comparisons.draw(ctx,V,{type:'size',unit:'m',items:[{label:'Small',value:1},{label:'Medium',value:2},{label:'Large',value:3}]},Object.assign({},o,{maxHeight:240,scaleX:980,scaleY:195,highlight:2}));
        footer('Diameter ratio 1:2:3 gives area ratio 1:4:9.');
      }else if(f===13){
        note('Illustrative count: 12.5 million people.');
        EX.comparisons.draw(ctx,V,{type:'count',value:12500000,perDot:1000000,unit:'people'},Object.assign({},o,{x:260,y:280,columns:5,gap:80,r:24,highlight:12}));
        H.callout(ctx,'Half a dot',[444,440],[720,430],1,time,{sub:'500,000 people'});
      }else if(f===14){
        note('Equal distances mean equal ratios; zero is not on this axis.');
        EX.comparisons.draw(ctx,V,{type:'powers',range:[-2,2],unit:'m',items:[{value:0.1,label:'Example A'},{value:10,label:'Example B',lane:1}]},Object.assign({},o,{x:160,w:960}));
      }else if(f===15||f===16){
        note('Original symbolic pictograms; not scientific models.');
        EX.icons.names.slice((f-15)*15,(f-15)*15+15).forEach((name,i)=>EX.icons.draw(ctx,V,name,
          Object.assign({},o,{x:150+i%5*245,y:230+Math.floor(i/5)*160,size:78,label:name==='energy'?'energy bolt':name==='water'?'water drop':name==='dna'?'DNA':name,highlight:name==='brain'?1:0})));
      }else if(f===17){
        note('An emphasis mark; no size or causal claim.');
        EX.flow.node(ctx,V,{x:640,y:360,w:280,h:120,label:'Focus',icon:'brain'},o);
        EX.highlights.draw(ctx,V,{kind:'circle',x:640,y:360,r:180},Object.assign({},o,{highlight:1}));
        H.callout(ctx,'Circle highlight',[812,310],[930,210],1,time);
      }else if(f===18){
        note('A sweep that can follow the timing of any label.');
        H.label(ctx,'A connection worth noticing',300,360,1,{size:42});
        EX.highlights.draw(ctx,V,{kind:'underline',x:300,y:380,w:640},o);
        H.callout(ctx,'Underline sweep',[940,380],[940,520],1,time,{side:'left'});
      }else if(f===19){
        note('Redraws the same source at 2.5× scale.');source(ctx,V);
        EX.highlights.draw(ctx,V,{kind:'lens',x:850,y:360,r:140,source:[300,370],connectorStart:[334,370],zoom:2.5,draw:source},o);
        H.callout(ctx,'Original',[300,402],[280,530],1,time,{side:'left'});
      }else if(f===20){
        note('Numbered badges can organize any sequence.');
        EX.flow.arrow(ctx,V,[[338,350],[580,350]],o);EX.flow.arrow(ctx,V,[[698,350],[940,350]],o);
        ['Observe','Connect','Explain'].forEach((s,i)=>{const x=280+i*360;
          EX.highlights.draw(ctx,V,{kind:'step',x,y:350,r:42,number:i+1},o);H.label(ctx,s,x,450,1,{align:'center',size:40});});
      }else{
        note('Make schematic proportions explicit.');
        EX.icons.draw(ctx,V,'atom',{x:420,y:350,size:180,labels:false});
        EX.icons.draw(ctx,V,'globe',{x:860,y:350,size:180,labels:false});
        H.label(ctx,'Atom symbol',420,500,1,{align:'center'});H.label(ctx,'Globe symbol',860,500,1,{align:'center'});
        EX.highlights.draw(ctx,V,{kind:'tag',x:640,y:605},o);
      }
    }
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
