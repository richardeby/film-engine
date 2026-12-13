/* EXPLAIN.hydration.draw(ctx,V,{p,t,labels,alpha,highlight,
     mode:'water'|'electrolytes', jobs:[{id,title,detail}]})
   Water motif + up to three reusable role cards. Electrolytes compares the
   main positive ions outside/inside cells. Particle counts are symbolic;
   both ions occur on both sides. No concentration, intake or hydration targets.
   Ion badges Na+ / K+ denote charge, not dietary dose. */
(function(){
  'use strict';
  const {nutritionHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const jobs=[
    {id:'transport',title:'Transport',detail:'Carries dissolved substances'},
    {id:'temperature',title:'Temperature control',detail:'Evaporating sweat cools'},
    {id:'chemistry',title:'Chemical reactions',detail:'Solvent and reaction partner'},
  ];
  function water(ctx,q,o){
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Water: transport, cooling and chemistry',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Water supports many processes throughout the body',p:P.progress(q.p)});
})));
    P.leaf(ctx, 'water', 'group', () => (H.item(ctx,q,0,3,p=>{
      H.symbol(ctx,'water',245,363,{p,t:q.t,scale:3.2,color:C.blue,hot:K.hot(q.highlight,{id:'water'})});
      for(let i=0;i<11;i++)K.marker(ctx,{...H.dotInk,x:195+F.mod(i*19,97),y:318+F.mod(i*23-q.t*8,150),rx:4,fill:C.blueLt});
    })));
    const data=(Array.isArray(o.jobs)?o.jobs:jobs).filter(d=>d&&typeof d==='object').slice(0,3);
    data.forEach((d,i)=>P.part(ctx, d.id, 'group', () => (H.item(ctx,q,i,data.length,p=>{
      const y=167+i*154;
      K.box(ctx,{...H.boxInk,x:554,y,w:678,h:133,stroke:F.mixHex(C.dusk,C.coral,K.hot(q.highlight,{id:d.id}))});
      P.leaf(ctx, "label-title", 'label', () => (H.nameCall(ctx,q,[365,270+i*83],586,y+44,d.title,d.detail,C.tealLt,'right',p)));
      if(!q.labels && d.detail) P.leaf(ctx, 'label-detail', 'label', () => K.text(ctx,{...H.ink,text:d.detail,x:586,y:y+102,p:P.progress(p),color:C.textDim}));
    }))));
    P.leaf(ctx, "label-needs-vary-with-climate-activity-diet-and-health", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Needs vary with climate, activity, diet and health.',p:P.progress(q.p)});
})));
  }
  function electrolytes(ctx,q){
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.titleInk,text:'Electrolytes: sodium and potassium',p:P.progress(q.p)});
    K.text(ctx,{...H.subInk,text:'Dissolved ions help fluid balance and electrical activity',p:P.progress(q.p)});
})));
    P.part(ctx, "extracellular", 'group', () => (H.item(ctx,q,0,3,p=>{
      K.box(ctx,{...H.boxInk,x:48,y:154,w:1184,h:471,stroke:C.dusk});
K.scope(ctx,{id:"cell",kind:'cell'},()=>{
      K.box(ctx,{...H.boxInk,x:659,y:195,w:522,h:381,fill:C.tealDk,stroke:C.tealLt,radius:65});
      // A double boundary marks a cell membrane, not a concentration scale.
      K.box(ctx,{...H.boxInk,x:675,y:211,w:490,h:349,fill:F.rgba(C.teal,0.2),stroke:C.teal,radius:53});

});
      {P.leaf(ctx, "label-outside-cells", 'label', () => (K.text(ctx,{...H.ink,text:'Outside cells',x:98,y:207,p:P.progress(p),size:38})));P.link(ctx, "label", 'label', "extracellular/cell", () => (K.text(ctx,{...H.ink,text:'Inside cells',x:913,y:263,p:P.progress(p),size:38,align:'center'})));}
    })));
    [['sodium','Na+',302,353,C.blue],['potassium','K+',915,376,C.teal]].forEach((a,i)=>P.link(ctx, a[0], 'cell', a[0] === 'potassium' ? 'extracellular/cell' : 'extracellular', () => (H.item(ctx,q,i+1,3,p=>{
      K.marker(ctx,{...H.dotInk,x:a[2],y:a[3],rx:60,fill:a[4]});
      for(let k=0;k<6;k++){const ang=k*F.TAU/6+q.t*0.07;K.marker(ctx,{...H.dotInk,x:a[2]+Math.cos(ang)*83,y:a[3]+Math.sin(ang)*83,rx:3,fill:C.blueLt});}
      P.leaf(ctx, "label-a-1", 'label', () => (K.text(ctx,{...H.ink,text:a[1],x:a[2],y:a[3]+16,p:P.progress(p),size:46,align:'center'})));
      K.scope(ctx,H.labelPart,()=> (H.nameCall(ctx,q,[a[2],a[3]+68],i===0?98:747,507,i===0?'Sodium':'Potassium',null,F.mixHex(C.tealLt,C.coral,K.hot(q.highlight,{id:a[0]})),'right',p)));
    }))));
    if(q.labels){P.link(ctx, "label", 'label', "extracellular/sodium", () => (K.text(ctx,{...H.ink,text:'Main positive ion here',x:98,y:588,p:P.progress(q.p),color:C.textDim})));P.link(ctx,
      "label", 'label', "extracellular/cell/potassium", () => (K.text(ctx,{...H.ink,text:'Main positive ion here',x:747,y:588,p:P.progress(q.p),color:C.textDim})));}
    P.leaf(ctx, "label-both-are-present-on-both-sides-particle-counts-are-symbolic", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (q.labels===false) return;
    K.text(ctx,{...H.noteInk,text:'Both are present on both sides; particle counts are symbolic.',p:P.progress(q.p)});
})));
  }
  function draw(ctx,V,o={}){const q=K.state(o,{labels:'boolean'});
    return K.view(ctx,{view:V,alpha:q.alpha,skip:P.build(q.p)<=0||q.alpha<=0},()=>{if(o.mode==='electrolytes')electrolytes(ctx,q);else water(ctx,q,o);});}
  K.register('hydration',{draw,jobs});
})();
