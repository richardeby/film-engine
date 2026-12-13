/* EXPLAIN.rockCycle.draw(ctx,V,{p,t,labels,highlight,alpha,mode:'cycle'|'pathways'})
   Highlights/label IDs: magma, igneous, sediments, sedimentary, metamorphic,
   cooling, weathering, burial, metamorphism, melting; pathways uses exposure,
   anyRock, preExisting as input nodes. Not a mandatory sequence or a clock.
   The generic earthKit.graph can be reused with any labelled nodes/routes. */
(function () {
  'use strict';
  
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit,Q=EX.parts, H=EX.earthKit, C=F.C;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function draw(ctx,V,o={}) {
    o=K.state({...o,clock:K.number(o.t,{min:0,max:16}),t:16,p:pr(o.p || bd(o.p))});return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    const alternate=o.mode==='pathways';
    K.scope(ctx,O.heading,() => (H.title(ctx,o,alternate?'The rock cycle · more than one route':'The rock cycle · one connected route')));
    if(alternate) {
      const nodes=[],edges=[];
      const lanes=[
        ['exposure','Any exposed rock','sediments','Sediments','weathering','Weathering + erosion'],
        ['anyRock','Any rock','magma','Magma','melting','Melting'],
        ['preExisting','Pre-existing rock','metamorphic','Metamorphic rock','metamorphism','Heat + pressure']
      ];
      lanes.forEach((d,i)=>{
        const y=168+i*176;
        nodes.push({id:d[0],x:48,y,w:350,h:100,lines:[d[1]]});
        nodes.push({id:d[2],x:864,y,w:368,h:100,lines:[d[3]],color:i===1?C.blue:C.tealDk});
        edges.push({id:d[4],pts:[[416,y+50],[845,y+50]],text:d[5],lx:630,ly:y+19,color:i===1?C.amber:C.tealLt});
      });
      K.scope(ctx,O.graph,() => (H.graph(ctx,o,nodes,edges)));
      K.scope(ctx,O.note,() => (H.note(ctx,o,'Metamorphism changes solid rock without melting it.')));
    } else {
      const nodes=[
        {id:'magma',x:60,y:180,w:250,h:100,lines:['Magma'],color:C.blue},
        {id:'igneous',x:480,y:180,w:310,h:100,lines:['Igneous rock']},
        {id:'sediments',x:960,y:180,w:260,h:100,lines:['Sediments']},
        {id:'sedimentary',x:855,y:510,w:365,h:110,lines:['Sedimentary rock']},
        {id:'metamorphic',x:60,y:510,w:350,h:110,lines:['Metamorphic rock']}
      ];
      const edges=[
        {id:'cooling',pts:[[323,230],[464,230]],text:'Cooling',lx:393,ly:183,color:C.amber},
        {id:'weathering',pts:[[805,230],[943,230]],text:'Weathering + erosion',at:[875,230],lx:800,ly:347,side:'left'},
        {id:'burial',pts:[[1090,294],[1090,489]],text:'Burial, compaction',sub:'+ cementation',at:[1090,390],lx:650,ly:422},
        {id:'metamorphism',pts:[[838,567],[432,567]],text:'Heat + pressure',lx:634,ly:537},
        {id:'melting',pts:[[185,490],[185,301]],text:'Melting',at:[185,399],lx:245,ly:422,color:C.amber}
      ];
      const M=EX.motion,t=o.clock,order=[1,2,3,4,0];
      // The second circuit transforms another sample. Node fills accumulate
      // in two equal teaching beats, not geological quantities or durations.
      nodes.forEach((node,index)=>{
        const stage=order.indexOf(index);
        node.level=(index===0?.2:0)+[0,1].reduce((sum,round)=>sum+
          (index===0?.4:.5)*F.smooth(F.seg(t,.9+round*7+stage*1.4+1.05,.9+round*7+(stage+1)*1.4)),0);
      });
      edges.forEach(edge=>{edge.static=true;});
      K.scope(ctx,O.graph,() => (H.graph(ctx,o,nodes,edges)));
      K.scope(ctx,O.note,() => (H.note(ctx,o,'Processes repeat and branch; no fixed order or timescale.')));
      // Follow the full process arrows; arrivals hand the sample to each node.
      // Keeping travel in the inter-node lanes leaves every node label clear.
      const paths=edges.map(edge=>edge.pts);
      for(let round=0;round<2;round++)for(let stage=0;stage<5;stage++){
        const start=.9+round*7+stage*1.4,target=nodes[order[stage]];
        M.mover(ctx,t,{start,end:start+1.05,path:paths[stage]});
        M.arrival(ctx,F.seg(t,start+1.05,start+1.4),[target.x,target.y,target.w,target.h]);
      }
    }
    });
  }
  K.register('rockCycle',{draw:draw});
})();
