/* EXPLAIN.setsReps.draw(ctx,V,{mode:'ranges'|'count',sets:3,reps:8,
   completed:0..sets*reps,p,t,labels,highlight,alpha}).
   Count grid supports 1..5 sets and 1..12 reps; completed defaults to t-paced
   counting. Range bands overlap deliberately; no hard physiological cutoffs.
   highlight: strength, growth, endurance or zero-based set index in count mode. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,C=F.C,H=E.strengthHelpers, K=E.kit, P=E.parts, M=E.motion;
  function draw(ctx,V,o={}){
    o=K.state(o,{labels:'boolean'});
    const clock=16*o.p;
    if(o.mode!=='count')o={...o,p:1,t:16};
    const s=K.state(o,{labels:'boolean'});return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0,dash:[]},()=>{
    if(o.mode==='count'){
      const sets=F.clamp(Math.round(K.number(o.sets,{fallback:3})),1,5),reps=F.clamp(Math.round(K.number(o.reps,{fallback:8})),1,12);
      const completed=F.clamp(K.number(o.completed,{fallback:Math.floor(Math.max(0,s.t)*2)}),0,sets*reps);
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Sets and reps',x:60,y:65,p:P.progress(s.p),size:46});
    K.text(ctx,{...H.ink,text:'A rep is one repetition; a set groups repetitions.',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
      for(let row=0;row<sets;row++){K.scope(ctx,{id:'set-' + (row + 1),kind:'row'},()=>{

        const y=220+row*75;
        H.item(ctx,s.p,row,sets,640,y,()=>{
          H.box(ctx,270,y-28,750,56,C.indigo,24);
          K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:'Set '+(row+1),x:95,y:y+12,p:P.progress(s.p),color:F.mixHex(C.text,C.coral,K.hot(o.highlight,{id:String(row)}))})));
          for(let j=0;j<reps;j++){K.scope(ctx,{id:'rep-' + (j + 1),kind:'mark'},()=>{

            const x=305+j*(680/Math.max(1,reps-1)),lit=row*reps+j<completed;
            H.dot(ctx,x,y,17,lit?C.amber:C.blue);
            if(lit&&row*reps+j===Math.ceil(completed)-1)H.pulse(ctx,x,y,s.t);
          
});
}
        });
      
});
}
      if(s.labels)P.leaf(ctx, "label-1-rep", 'label', () => ((s.labels && K.callout(ctx,{x:305,y:220,lx:1080,ly:240,text:'1 rep',p:P.progress(s.p),t:s.t,color:C.amber,part:H.labelPart}))));
      P.leaf(ctx, "note", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:sets+' sets x '+reps+' reps = '+(sets*reps)+' total repetitions.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));
    } else {
      K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Rep ranges overlap',x:60,y:65,p:P.progress(s.p),size:46});
    K.text(ctx,{...H.ink,text:'Training emphasis depends on load and effort.',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
      const x=(n)=>390+(n-1)/34*780;
      const rows=[{id:'strength',title:'Strength',range:'~1-5 reps',a:1,b:5,y:220,col:C.blue},
        {id:'growth',title:'Muscle growth',range:'~6-30 reps',a:6,b:30,y:355,col:C.teal},
        {id:'endurance',title:'Endurance',range:'Higher reps',a:15,b:35,y:490,col:C.blue}];
      rows.forEach((r,i)=>P.part(ctx, r.id, 'row', () => (H.item(ctx,s.p,i,3,640,r.y,()=>{
        H.box(ctx,390,r.y,780,30,F.rgba(C.blueLt,0.09),15);
        H.box(ctx,x(r.a),r.y,Math.max(25,x(r.b)-x(r.a)),30,F.mixHex(r.col,C.coral,K.hot(o.highlight,{id:r.id})),15);
        if(r.id==='endurance')F.arrow(ctx,[[x(33),r.y+15],[x(35)+15,r.y+15]],1,{color:C.blueLt,width:3});
        {[
      {id:"label-title",text:r.title,y:r.y+15},
      {id:"label-range",text:r.range,y:r.y+60,color:C.textDim}
    ].forEach(({id,...caption})=>P.leaf(ctx,id,'label',()=>
      K.text(ctx,{...H.ink,x:60,p:P.progress(s.p),...caption})));}
      }))));
      {
        [1,5,10,20,30].forEach(n=>P.part(ctx, 'reps-' + n, 'axis', () => (K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:String(n),x:x(n),y:590,p:P.progress(s.p),align:'center',color:C.textDim}))))));
        P.leaf(ctx, "label-close-to-failure", 'label', () => ((s.labels && K.callout(ctx,{...H.callInk,x:x(24),y:370,lx:770,ly:302,text:'Close to failure',p:K.progress(s.p,{i:1,n:3,spread:.42}),t:s.t}))));
      }
      // Three probes compare the published ranges. The final probe visits
      // both overlapping bands; their approximate boundaries remain visible.
      const probes=[
        {start:1.2,n:5,ys:[235]},
        {start:5.5,n:10,ys:[370]},
        {start:9.6,n:20,ys:[370,505]}
      ];
      for(const probe of probes){
        const xx=x(probe.n);
        M.mover(ctx,clock,{start:probe.start,end:probe.start+1.8,path:[[xx,535],[xx,probe.ys[0]]],label:String(probe.n)});
        M.mover(ctx,clock,{start:probe.start+1.8,end:probe.start+2.5,point:[xx,probe.ys[0]],label:String(probe.n),echoes:0});
        M.arrival(ctx,F.seg(clock,probe.start+1.8,probe.start+2.5),{x:xx,y:probe.ys[0],r:24});
        if(probe.ys.length>1){
          M.mover(ctx,clock,{start:probe.start+2.5,end:probe.start+4.1,path:[[xx,probe.ys[0]],[xx,probe.ys[1]]],label:String(probe.n)});
          M.mover(ctx,clock,{start:probe.start+4.1,end:probe.start+4.8,point:[xx,probe.ys[1]],label:String(probe.n),echoes:0});
          M.arrival(ctx,F.seg(clock,probe.start+4.1,probe.start+4.8),{x:xx,y:probe.ys[1],r:24});
        }
      }
      P.leaf(ctx, "label-approximate-emphasis-not-exclusive-zones-or-cutoffs", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Approximate emphasis, not exclusive zones or cutoffs.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));
    }
    });
  }
  K.register('setsReps',{draw});
})();
