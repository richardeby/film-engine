/* EXPLAIN.hydration.draw(ctx,V,{p,t,labels,alpha,highlight,
     mode:'water'|'electrolytes', jobs:[{id,title,detail}]})
   Water motif + up to three reusable role cards. Electrolytes compares the
   main positive ions outside/inside cells. Particle counts are symbolic;
   both ions occur on both sides. No concentration, intake or hydration targets.
   Ion badges Na+ / K+ denote charge, not dietary dose. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,C=F.C,H=EX.nutritionHelpers;
  const jobs=[
    {id:'transport',title:'Transport',detail:'Carries dissolved substances'},
    {id:'temperature',title:'Temperature control',detail:'Evaporating sweat cools'},
    {id:'chemistry',title:'Chemical reactions',detail:'Solvent and reaction partner'},
  ];
  function water(ctx,q,o){
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,'Water: transport, cooling and chemistry','Water supports many processes throughout the body')));
    window.EXPLAIN.parts.leaf(ctx, 'water', 'group', () => (H.item(ctx,q,0,3,p=>{
      window.EXPLAIN.parts.leaf(ctx, 'water', 'mark', () => (H.symbol(ctx,'water',245,363,{p,t:q.t,scale:3.2,color:C.blue,hot:H.hot(q,'water')})));
      for(let i=0;i<11;i++)window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,195+F.mod(i*19,97),318+F.mod(i*23-q.t*8,150),4,C.blueLt)));
    })));
    const data=(Array.isArray(o.jobs)?o.jobs:jobs).filter(d=>d&&typeof d==='object').slice(0,3);
    data.forEach((d,i)=>window.EXPLAIN.parts.part(ctx, d.id, 'group', () => (H.item(ctx,q,i,data.length,p=>{
      const y=167+i*154;
      window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (H.box(ctx,554,y,678,133,C.navy,H.accent(q,d.id))));
      window.EXPLAIN.parts.leaf(ctx, "label-title", 'label', () => (H.nameCall(ctx,q,[365,270+i*83],586,y+44,d.title,d.detail,C.tealLt,'right',p)));
      if(!q.labels && d.detail) window.EXPLAIN.parts.leaf(ctx, 'label-detail', 'label', () => H.text(ctx,d.detail,586,y+102,p,36,C.textDim));
    }))));
    window.EXPLAIN.parts.leaf(ctx, "label-needs-vary-with-climate-activity-diet-and-health", 'label', () => (H.note(ctx,q,'Needs vary with climate, activity, diet and health.')));
  }
  function electrolytes(ctx,q){
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,q,'Electrolytes: sodium and potassium','Dissolved ions help fluid balance and electrical activity')));
    window.EXPLAIN.parts.part(ctx, "extracellular", 'group', () => (H.item(ctx,q,0,3,p=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,48,154,1184,471,C.navy,C.dusk)));
const _scopeA1765 = window.EXPLAIN.parts.begin(ctx, "cell", 'cell', undefined); try {
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,659,195,522,381,C.tealDk,C.tealLt,65)));
      // A double boundary marks a cell membrane, not a concentration scale.
      window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,675,211,490,349,F.rgba(C.teal,0.2),C.teal,53)));

} finally { window.EXPLAIN.parts.end(_scopeA1765); }
      {window.EXPLAIN.parts.leaf(ctx, "label-outside-cells", 'label', () => (H.text(ctx,'Outside cells',98,207,p,38)));window.EXPLAIN.parts.link(ctx, "label", 'label', "extracellular/cell", () => (H.text(ctx,'Inside cells',913,263,p,38,C.text,'center')));}
    })));
    [['sodium','Na+',302,353,C.blue],['potassium','K+',915,376,C.teal]].forEach((a,i)=>window.EXPLAIN.parts.link(ctx, a[0], 'cell', a[0] === 'potassium' ? 'extracellular/cell' : 'extracellular', () => (window.EXPLAIN.parts.leaf(ctx, a[0], 'group', () => (H.item(ctx,q,i+1,3,p=>{
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a[2],a[3],60,a[4])));
      for(let k=0;k<6;k++){const ang=k*F.TAU/6+q.t*0.07;window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,a[2]+Math.cos(ang)*83,a[3]+Math.sin(ang)*83,3,C.blueLt)));}
      window.EXPLAIN.parts.leaf(ctx, "label-a-1", 'label', () => (H.text(ctx,a[1],a[2],a[3]+16,p,46,C.text,'center')));
      window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.nameCall(ctx,q,[a[2],a[3]+68],i===0?98:747,507,i===0?'Sodium':'Potassium',null,H.accent(q,a[0],C.tealLt),'right',p)));
    }))))));
    if(q.labels){window.EXPLAIN.parts.link(ctx, "label", 'label', "extracellular/sodium", () => (H.text(ctx,'Main positive ion here',98,588,q.p,36,C.textDim)));window.EXPLAIN.parts.link(ctx, "label", 'label', "extracellular/cell/potassium", () => (H.text(ctx,'Main positive ion here',747,588,q.p,36,C.textDim)));}
    window.EXPLAIN.parts.leaf(ctx, "label-both-are-present-on-both-sides-particle-counts-are-symbolic", 'label', () => (H.note(ctx,q,'Both are present on both sides; particle counts are symbolic.')));
  }
  function draw(ctx,V,o={}){const q=H.begin(ctx,V,o);if(!q)return;if(o.mode==='electrolytes')electrolytes(ctx,q);else water(ctx,q,o);H.end(ctx);}
  EX.hydration={draw,jobs};window.EXPLAIN.parts.attach(EX.hydration,'hydration',2); EX.pieces.hydration=EX.hydration;
})();
