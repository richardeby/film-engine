/* Bare review: bio. Frame list: assets/bio/showcase.json.
   Only piece calls and the original ground paint. Scene review text, bands,
   callouts and debug overlays are suppressed. No shared API is modified. */
(function(realWindow){
  'use strict';
  const slots={"cell":{"draw":2},"dna":{"draw":2},"geneProtein":{"draw":2},"division":{"draw":2},"immune":{"draw":2},"heart":{"draw":2},"lungs":{"draw":2},"muscle":{"draw":2}},cache=new Map(),contexts=new WeakMap();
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
/* Bio asset review: 17 stills, one piece/moment per frame. NOT a film.
   labels and explicit process states are fixed, independent of review frame t.
   See assets/bio/showcase.json and FACTS-BIO.md before teaching from the art. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, C=F.C;
  const views=[
    {title:'Animal cell',piece:'cell',options:{variant:'animal',highlight:'nucleus'},note:'Schematic cutaway; organelle sizes and numbers simplified'},
    {title:'Photosynthetic plant cell',piece:'cell',options:{variant:'plant',highlight:'vacuole'},note:'Photosynthetic example; lytic vacuole also carries out breakdown'},
    {title:'DNA: complementary strands',piece:'dna',options:{turn:0.72,unzip:0,highlight:'bases'},note:'Schematic helix; base letters and backbone components enlarged'},
    {title:'DNA: unzipping',piece:'dna',options:{turn:0.72,unzip:0.8,highlight:'unzip'},note:'Base pairing separates; backbones stay intact; enzymes omitted'},
    {title:'Transcription: DNA to RNA',piece:'geneProtein',options:{mode:'transcription',progress:0.67,highlight:'polymerase'},note:'Short coding example; RNA processing and nuclear export omitted'},
    {title:'Translation: RNA to a chain',piece:'geneProtein',options:{mode:'translation',progress:0.63,highlight:'trna'},note:'AUG / GCU / UUU / UGA: Met / Ala / Phe / stop; timing simplified'},
    {title:'Mitosis: metaphase',piece:'division',options:{stage:'metaphase',stageProgress:0.5,highlight:'spindle'},note:'Four replicated chromosomes shown; not the human chromosome count'},
    {title:'Mitosis: anaphase',piece:'division',options:{stage:'anaphase',stageProgress:0.75,highlight:'chromosomes'},note:'Sisters separate; each future daughter receives four chromosomes'},
    {title:'Immune response: antibody binding',piece:'immune',options:{bind:1,engulf:0,highlight:'antibodies'},note:'Generic enveloped virus; one antibody-assisted clearance route'},
    {title:'Immune response: phagocytosis',piece:'immune',options:{bind:1,engulf:1,highlight:'phagosome'},note:'Phagosome encloses particle; digestion and signalling omitted'},
    {title:'Heart: four chambers and valves',piece:'heart',options:{mode:'chambers'},note:'Flow map, not a heartbeat phase; blue = oxygen-poor, red = oxygen-rich'},
    {title:'Circulation: lung and body loops',piece:'heart',options:{mode:'circulation',highlight:['pulmonaryArtery','aorta']},note:'Right heart → lungs → left heart → body → right heart; schematic'},
    {title:'Lungs: branching airways',piece:'lungs',options:{mode:'airways',breath:0.7,airflow:'in',highlight:'alveoli'},note:'Inhalation example; branching simplified and alveoli greatly enlarged'},
    {title:'Alveolus: gas exchange',piece:'lungs',options:{mode:'exchange',highlight:'barrier'},note:'Net gas diffusion; colours, barrier thickness and speeds simplified'},
    {title:'Muscle: longer sarcomere',piece:'muscle',options:{contraction:0,cycle:0.22,highlight:'actin'},note:'Skeletal muscle schematic; activation, calcium and ATP cycle omitted'},
    {title:'Muscle: shorter sarcomere',piece:'muscle',options:{contraction:1,cycle:0.42,highlight:'overlap'},note:'Thin filaments slide; thick and thin filament lengths stay constant'},
    {title:'Heart: anatomical cutaway',piece:'heart',options:{style:'anatomy',mode:'chambers'},note:'Anterior cutaway; vessel spacing simplified; thicker left ventricle'},
  ];
  window.SCENE={explain:true,fps:24,duration:views.length/24,
    draw(ctx,t,frame) {
      const index=Math.max(0,Math.min(views.length-1,Math.floor(frame))), v=views[index];
      F.ground(ctx,1280,720,1.75,{motes:{n:34,seed:42},pool:0.3});
      F.label(ctx,v.title,48,60,1,{size:42});
      F.label(ctx,String(index+1).padStart(2,'0')+' / '+views.length,1230,57,1,{size:36,align:'right',color:C.textDim});
      EX[v.piece].draw(ctx,F.view(0,15,1),Object.assign({p:1,t:1.75,labels:true},v.options));
      // A persistent on-frame qualification; two lines only when necessary.
      ctx.save(); ctx.fillStyle=F.rgba(C.ink,0.9); ctx.fillRect(0,644,1280,76);
      ctx.font=F.font(36,400);
      const lines=[''];
      for(const word of v.note.split(' ')) {
        const index=lines.length-1, next=lines[index]?lines[index]+' '+word:word;
        if(ctx.measureText(next).width>1180 && lines[index]) lines.push(word); else lines[index]=next;
      }
      lines.forEach((line,i)=>F.text(ctx,line,640,lines.length===1?694:662+i*38,{size:36,weight:400,align:'center',color:C.textDim}));
      ctx.restore();
    },
    info:()=>({kind:'asset review stills',frames:views.map((v,frame)=>({frame,label:v.title})),visualReview:'pending'}),
  };
})();

  })(sceneWindow,bare,flat);
  const scene=realWindow.SCENE,draw=scene.draw;
  scene.draw=function(ctx,...args){return Reflect.apply(draw,this,[sceneContext(ctx),...args]);};
})(window);
