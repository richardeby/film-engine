/* EXPLAIN.muscleMap.draw(ctx,V,{p,t,labels,highlight,view:'front'|'back',alpha}).
   highlight: group id, array, or {id:0..1}; groups/anchor expose the map for reuse.
   Major training groups, simplified surface regions; not an anatomical atlas.
   One view per panel allows 36px callouts. Both sides share each group id. */
(function () {
  'use strict';
  const {strengthHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  // One half of each paired region in body units, mirrored about the midline.
  const groups = {
    deltoids:{label:'Deltoids',at:[72,83],shape:[[52,64],[74,63],[86,88],[73,112],[60,92]]},
    chest:{label:'Pectorals',at:[31,106],shape:[[5,79],[49,78],[61,96],[48,123],[7,119]]},
    biceps:{label:'Biceps',at:[88,142],shape:[[79,111],[93,120],[101,151],[88,170],[80,147]]},
    forearms:{label:'Forearms',at:[111,211],shape:[[96,173],[108,177],[123,227],[113,244],[103,220]]},
    abdominals:{label:'Abdominals',at:[17,167],shape:[[5,127],[30,129],[28,198],[7,218]]},
    obliques:{label:'Obliques',at:[43,175],shape:[[39,131],[54,124],[50,178],[40,218],[31,200]]},
    quads:{label:'Quadriceps',at:[34,292],shape:[[17,241],[51,237],[58,278],[46,328],[25,341],[18,307]]},
    adductors:{label:'Adductors',at:[15,267],shape:[[6,233],[24,238],[20,282],[15,300],[9,271]]},
    traps:{label:'Trapezius',at:[25,93],shape:[[8,49],[29,63],[59,77],[36,101],[5,139]]},
    triceps:{label:'Triceps',at:[88,145],shape:[[78,110],[92,118],[101,151],[91,171],[80,150]]},
    lats:{label:'Latissimus dorsi',at:[40,153],shape:[[49,104],[57,122],[47,168],[19,202],[10,156],[24,131]]},
    erectors:{label:'Spinal erectors',at:[10,185],shape:[[5,145],[14,151],[17,208],[11,229],[4,221]]},
    glutes:{label:'Gluteals',at:[31,237],shape:[[5,215],[36,208],[54,226],[48,260],[23,266],[5,252]]},
    hamstrings:{label:'Hamstrings',at:[34,301],shape:[[18,266],[50,266],[51,304],[40,345],[24,337]]},
    calves:{label:'Calves',at:[37,389],shape:[[25,357],[43,354],[49,380],[40,410],[30,417],[23,386]]}
  };
  const front=['deltoids','chest','biceps','forearms','abdominals','obliques','quads','adductors'];
  const back=['traps','deltoids','triceps','lats','erectors','glutes','hamstrings','calves'];
  const B = (p) => [640+p[0],150+p[1]];
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    const s=K.state(o,{labels:'boolean'}), rear=o.view==='back', ids=rear?back:front;
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0,dash:[]},()=>{
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Major muscle groups',x:60,y:65,p:P.progress(s.p),size:46});
    if (rear?'Back view | simplified surface map':'Front view | simplified surface map') K.text(ctx,{...H.ink,
      text:rear?'Back view | simplified surface map':'Front view | simplified surface map',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
    P.leaf(ctx, "silhouette", 'region', () => (H.item(ctx,s.p,0,9,640,390,()=>{
      H.dot(ctx,640,175,29,C.blue);
      H.line(ctx,[[640,200],[640,222]],C.blue,25);
      H.blob(ctx,[[593,217],[614,210],[666,210],[687,217],[697,266],[679,355],[691,386],[665,420],[615,420],[589,386],[601,355],[583,266]],C.blue);
      for(const sign of [-1,1]) {
        const pathModel=(x,y)=>B([x*sign,y]);
        H.line(ctx,[pathModel(70,80),pathModel(95,167),pathModel(120,240)],C.blue,32);
        H.line(ctx,[pathModel(32,249),pathModel(39,350),pathModel(34,452)],C.blue,43);
        H.line(ctx,[pathModel(34,452),pathModel(46,464)],C.blue,28);
        H.dot(ctx,...pathModel(122,250),15,C.blueLt);
      }
    })));
    ids.forEach((id,i)=>{ return P.part(ctx, id, 'group', () => {
      const g=groups[id];
      H.item(ctx,s.p,i+1,9,640,380,()=>{
        for(const sign of [-1,1]) {
          const pts=g.shape.map(q=>B([q[0]*sign,q[1]]));
          H.blob(ctx,pts,F.mixHex(i%2?C.teal:C.tealDk,C.coral,K.hot(o.highlight,{id})));
          // Three short fibre hints, clipped to their region; decorative, not fibre-angle data.
          ctx.save();ctx.beginPath();F.spline(ctx,pts,true);ctx.clip();
          for(let k=-1;k<=1;k++) H.line(ctx,[B([(g.at[0]-14)*sign,g.at[1]+k*9-5]),B([(g.at[0]+14)*sign,g.at[1]+k*9+5])],F.rgba(C.tealLt,0.4),2);
          ctx.restore();
        }
      });
      if(s.labels) {
        const left=i%2===0, row=Math.floor(i/2), a=B([g.at[0]*(left?-1:1),g.at[1]]);
        P.leaf(ctx, "label-label", 'label', () => ((s.labels && K.callout(ctx,{x:a[0],y:a[1],lx:left?65:925,ly:190+row*130,
      text:g.label,p:K.progress(s.p,{i:i+1,n:9,spread:.42}),t:s.t,color:K.hot(o.highlight,{id})?C.coral:C.tealLt,part:H.labelPart}))));
      }
    }); });
    P.leaf(ctx, "label-selected-groups-colours-do-not-measure-activation", 'label', () => (K.scope(ctx,H.labelPart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:'Selected groups; colours do not measure activation.',x:60,y:683,p:K.progress(K.number(s.p,H.unit),{i:2,n:3,spread:.42}),color:C.textDim});
})));
    });
  }
  const anchor=(id,V={ox:0,oy:0,s:1},side=1)=>F.pt(B([(groups[id]||groups.chest).at[0]*(side<0?-1:1),(groups[id]||groups.chest).at[1]]),V);
  K.register('muscleMap',{draw,anchor,groups,views:{front,back}});
})();
