/* EXPLAIN.setsReps.draw(ctx,V,{mode:'ranges'|'count',sets:3,reps:8,
   completed:0..sets*reps,p,t,labels,highlight,alpha}).
   Count grid supports 1..5 sets and 1..12 reps; completed defaults to t-paced
   counting. Range bands overlap deliberately; no hard physiological cutoffs.
   highlight: strength, growth, endurance or zero-based set index in count mode. */
(function(){
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,C=F.C,H=E.strengthHelpers;
  function draw(ctx,V,o={}){
    const s=H.state(o);if(!H.begin(ctx,V,o))return;
    if(o.mode==='count'){
      const sets=F.clamp(Math.round(H.num(o.sets,3)),1,5),reps=F.clamp(Math.round(H.num(o.reps,8)),1,12);
      const completed=F.clamp(H.num(o.completed,Math.floor(Math.max(0,s.t)*2)),0,sets*reps);
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Sets and reps','A rep is one repetition; a set groups repetitions.',s)));
      for(let row=0;row<sets;row++){const _scopeA894 = window.EXPLAIN.parts.begin(ctx, 'set-' + (row + 1), 'row', undefined); try {

        const y=220+row*75;
        window.EXPLAIN.parts.leaf(ctx, String(row), 'group', () => (H.item(ctx,s.p,row,sets,640,y,()=>{
          window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,270,y-28,750,56,C.indigo,24)));
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,'Set '+(row+1),95,y+12,s.p,{color:H.accent(o.highlight,String(row),C.text)})));
          for(let j=0;j<reps;j++){const _scopeA1163 = window.EXPLAIN.parts.begin(ctx, 'rep-' + (j + 1), 'mark', undefined); try {

            const x=305+j*(680/Math.max(1,reps-1)),lit=row*reps+j<completed;
            window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,y,17,lit?C.amber:C.blue)));
            if(lit&&row*reps+j===Math.ceil(completed)-1)window.EXPLAIN.parts.leaf(ctx, "pulse", 'mark', () => (H.pulse(ctx,x,y,s.t)));
          
} finally { window.EXPLAIN.parts.end(_scopeA1163); }
}
        })));
      
} finally { window.EXPLAIN.parts.end(_scopeA894); }
}
      if(s.labels)window.EXPLAIN.parts.leaf(ctx, "label-1-rep", 'label', () => ((s.labels && H.call(ctx,[305,220],1080,240,'1 rep',s.p,s.t,{color:C.amber}))));
      window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,sets+' sets x '+reps+' reps = '+(sets*reps)+' total repetitions.',s)));
    } else {
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,'Rep ranges overlap','Training emphasis depends on load and effort.',s)));
      const x=(n)=>390+(n-1)/34*780;
      const rows=[{id:'strength',title:'Strength',range:'~1-5 reps',a:1,b:5,y:220,col:C.blue},
        {id:'growth',title:'Muscle growth',range:'~6-30 reps',a:6,b:30,y:355,col:C.teal},
        {id:'endurance',title:'Endurance',range:'Higher reps',a:15,b:35,y:490,col:C.blue}];
      rows.forEach((r,i)=>window.EXPLAIN.parts.part(ctx, r.id, 'row', () => (H.item(ctx,s.p,i,3,640,r.y,()=>{
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,390,r.y,780,30,F.rgba(C.blueLt,0.09),15)));
        window.EXPLAIN.parts.leaf(ctx, r.id, 'mark', () => (H.box(ctx,x(r.a),r.y,Math.max(25,x(r.b)-x(r.a)),30,H.accent(o.highlight,r.id,r.col),15)));
        if(r.id==='endurance')window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[x(33),r.y+15],[x(35)+15,r.y+15]],1,{color:C.blueLt,width:3})));
        {window.EXPLAIN.parts.leaf(ctx, "label-title", 'label', () => (H.label(ctx,r.title,60,r.y+15,s.p)));window.EXPLAIN.parts.leaf(ctx, "label-range", 'label', () => (H.label(ctx,r.range,60,r.y+60,s.p,{color:C.textDim})));}
      }))));
      {
        [1,5,10,20,30].forEach(n=>window.EXPLAIN.parts.part(ctx, 'reps-' + n, 'axis', () => (window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,String(n),x(n),590,s.p,{align:'center',color:C.textDim}))))));
        window.EXPLAIN.parts.leaf(ctx, "label-close-to-failure", 'label', () => ((s.labels && H.call(ctx,[x(24),370],770,302,'Close to failure',H.part(s.p,1,3),s.t,{color:C.tealLt}))));
      }
      window.EXPLAIN.parts.leaf(ctx, "label-approximate-emphasis-not-exclusive-zones-or-cutoffs", 'label', () => (H.note(ctx,'Approximate emphasis, not exclusive zones or cutoffs.',s)));
    }
    ctx.restore();
  }
  H.register('setsReps',{draw});
})();
