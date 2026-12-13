/* EXPLAIN.cell.draw(ctx,V,{p=1,t=0,alpha=1,variant:'animal'|'plant',
   labels:true|false|[ids],highlight:id|[ids]|{id:0..1}}).
   anchor(id,V,{variant}) returns a completed-build screen point or null.
   Animal cutaway / photosynthetic plant cell. Layout and organelle counts are
   schematic, not to scale. Plant lytic vacuole replaces the lysosome symbol.
   ids: membrane,cytoplasm,nucleus,nucleolus,roughER,smoothER,golgi,
   mitochondria,lysosomes,ribosomes,wall,chloroplasts,vacuole. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, B = EX.bio, C = F.C,K=EX.kit;
  const animal = { membrane: [-257,-80], cytoplasm: [-155,150], nucleus: [-48,-45],
    nucleolus: [-43,-45], roughER: [-155,-55], smoothER: [-168,66], golgi: [145,-90],
    mitochondria: [140,100], lysosomes: [60,150], ribosomes: [-72,136] };
  const plant = { membrane: [-272,110], cytoplasm: [-240,145], nucleus: [-180,-95],
    nucleolus: [-174,-95], roughER: [-204,8], smoothER: [-193,95], golgi: [200,-80],
    mitochondria: [195,140], ribosomes: [-150,151], wall: [-290,-140],
    chloroplasts: [190,32], vacuole: [25,28] };
  const ellipseOutline=(x,y,rx,ry)=>Array.from({length:97},(_,i)=>[x+rx*Math.cos(i/96*F.TAU),y+ry*Math.sin(i/96*F.TAU)]);
  // Quarter-circle corners match the arcTo path in FLAT.rrect.
  function boxOutline(x,y,w,h,r) {
    const pts=[],corners=[[x+w-r,y+r,-Math.PI/2],[x+w-r,y+h-r,0],[x+r,y+h-r,Math.PI/2],[x+r,y+r,Math.PI]];
    for(const [cx,cy,start] of corners)for(let i=0;i<=24;i++){const a=start+i/24*Math.PI/2;pts.push([cx+r*Math.cos(a),cy+r*Math.sin(a)]);}
    return pts;
  }
  const outlined=(ctx,points,draw)=>{draw();EX.parts.outline(ctx,points);};
  function mitochondrion(ctx,x,y,o) {
    window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,y,47,25,B.shade(ctx,x,y,53,B.color(o,'mitochondria',C.blue)),C.blueLt,3,-0.18)));
    const pts = []; for(let j=0;j<9;j++) pts.push([x-32+j*8,y+(j%2 ? 12 : -12)]);
    window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,pts,C.blueLt,3,true)));
  }
  function draw(ctx,V,o) {
    o=B.state(o); const clock=o.p*16;
    // This page is build-controlled: p is its clock, never o.t. Keep the
    // complete cutaway, its detail and all callouts still from frame one.
    const isPlant=o.variant==='plant', A=isPlant?plant:animal;
    if(!isPlant)o={...o,p:1,t:16};
    if((isPlant&&!EX.parts.build(o.p))||!o.alpha)return;
    B.begin(ctx,V,o);
    B.part(ctx,o,0,12,0,0,()=>{
      if(isPlant) {
        (EX.parts.named(ctx,'wall','region',null,()=>(EX.parts.enabled(ctx)?(()=>{ctx.beginPath();F.rrect(ctx,-294,-218,588,436,62);F.rrect(ctx,-277,-201,554,402,51);ctx.fillStyle=B.shade(ctx,-40,-40,360,B.color(o,'wall',C.tealDk));ctx.fill('evenodd');B.box(ctx,-294,-218,588,436,null,C.tealLt,62,10);EX.parts.outline(ctx,boxOutline(-294,-218,588,436,62));})():B.box(ctx,-294,-218,588,436,B.shade(ctx,-40,-40,360,B.color(o,'wall',C.tealDk)),C.tealLt,62,10))));
        (EX.parts.enabled(ctx) ? (EX.parts.named(ctx,'cytoplasm','region',null,()=>outlined(ctx,boxOutline(-277,-201,554,402,51),()=>B.box(ctx,-277,-201,554,402,B.shade(ctx,-25,-20,340,B.color(o,'cytoplasm',C.navy)),null,51,6))), EX.parts.named(ctx,'membrane','region',null,()=>outlined(ctx,boxOutline(-277,-201,554,402,51),()=>B.box(ctx,-277,-201,554,402,null,B.color(o,'membrane',C.teal),51,6)))) : B.box(ctx,-277,-201,554,402,B.shade(ctx,-25,-20,340,B.color(o,'cytoplasm',C.navy)),B.color(o,'membrane',C.teal),51,6));
        (EX.parts.link(ctx,'inner-rim','region','membrane',()=>B.box(ctx,-268,-192,536,384,null,F.rgba(C.tealLt,0.11),45,3)));
        for(let i=0;i<23;i++) for(const side of [-1,1])
          window.EXPLAIN.parts.link(ctx, 'wall-detail-' + i + '-' + side, 'mark', 'wall', () => (B.line(ctx,[[-222+i*20,side*207],[-217+i*20,side*210]],F.rgba(C.tealLt,0.18),2)));
      } else {
        (EX.parts.enabled(ctx) ? (EX.parts.named(ctx,'cytoplasm','region',null,()=>outlined(ctx,ellipseOutline(0,0,270,210),()=>B.ellipse(ctx,0,0,270,210,B.shade(ctx,-20,-20,320,B.color(o,'cytoplasm',C.navy)),null,7))), EX.parts.named(ctx,'membrane','region',null,()=>outlined(ctx,ellipseOutline(0,0,270,210),()=>B.ellipse(ctx,0,0,270,210,null,B.color(o,'membrane',C.tealLt),7)))) : B.ellipse(ctx,0,0,270,210,B.shade(ctx,-20,-20,320,B.color(o,'cytoplasm',C.navy)),B.color(o,'membrane',C.tealLt),7));
        (EX.parts.link(ctx,'inner-rim','region','membrane',()=>B.ellipse(ctx,0,0,261,201,null,F.rgba(C.teal,0.25),5)));
        for(let i=0;i<100;i++) { const _partToken10 = window.EXPLAIN.parts.begin(ctx, 'detail-' + i, 'mark', undefined, 'membrane'); try {
          const a=i/100*F.TAU;
          window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,Math.cos(a)*266,Math.sin(a)*206,1.5,1.5,F.rgba(C.tealLt,0.32))));
        } finally { window.EXPLAIN.parts.end(_partToken10); } }
      }
      // Sparse, seeded cytoplasmic detail; tiny drift never moves an organelle.
      const r=F.rng(211);
      for(let i=0;i<65;i++) { const _partToken13 = window.EXPLAIN.parts.begin(ctx, 'detail-' + i, 'mark', undefined, 'cytoplasm'); try {
        const x=(r()-0.5)*470+Math.sin(o.t*0.4+i)*2,y=(r()-0.5)*340+Math.cos(o.t*0.3+i)*2;
        if(x*x/(245*245)+y*y/(185*185)<1) window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,y,1.6,1.6,F.rgba(C.tealLt,0.22))));
      } finally { window.EXPLAIN.parts.end(_partToken13); } }
    });
    if(isPlant) window.EXPLAIN.parts.items(ctx, String('vacuole'), 'region', 1, () => (B.part(ctx,o,1,12,25,28,()=>{
      window.EXPLAIN.parts.leaf(ctx, "box", 'card', () => (B.box(ctx,-113,-141,244,300,B.shade(ctx,0,5,220,B.color(o,'vacuole',C.indigo)),C.blueLt,65,4)));
      window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[-82,-80],[-78,-110],[-54,-119]],F.rgba(C.blueLt,0.35),5,true)));
    })));
    const n=A.nucleus;
    window.EXPLAIN.parts.fragment(ctx, 'nucleus', 'region', null, () => (B.part(ctx,o,2,12,...n,()=>{
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,...n,isPlant?57:80,isPlant?62:72,B.shade(ctx,...n,isPlant?72:95,B.color(o,'nucleus',C.blue)),C.blueLt,4)));
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,...n,isPlant?50:72,isPlant?55:64,null,F.rgba(C.blueLt,0.5),2)));
      for(let i=0;i<5;i++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[n[0]-30+i*12,n[1]-27],[n[0]-23+i*10,n[1]-5],[n[0]-35+i*11,n[1]+25]],F.rgba(C.ink,0.3),3,true)));
      window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (EX.parts.named(ctx,'nucleolus','region','nucleus',()=>outlined(ctx,ellipseOutline(...A.nucleolus,20,17),()=>B.ellipse(ctx,...A.nucleolus,20,17,B.shade(ctx,...A.nucleolus,25,B.color(o,'nucleolus',C.tealLt)))))));
      if(EX.parts.enabled(ctx)) EX.parts.outline(ctx,ellipseOutline(...n,isPlant?57:80,isPlant?62:72));
    })));
    for(const [id,idx] of [['roughER',3],['smoothER',4]]) window.EXPLAIN.parts.items(ctx, String(id), 'region', idx, () => (B.part(ctx,o,idx,12,...A[id],()=>{
      const [x,y]=A[id];
      for(let i=0;i<4;i++) { const _partToken25 = window.EXPLAIN.parts.begin(ctx, String(id), 'group'); try {
        const yy=y-27+i*18;
        const pts=[[x+24,yy],[x-19,yy-7],[x-36,yy+2],[x-28,yy+9],[x+18,yy+8]];
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,pts,B.color(o,id,C.teal),7,true)));
        if(id==='roughER') for(let j=0;j<4;j++) window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x-25+j*13,yy-7,3.5,3.5,B.color(o,'ribosomes',C.amber))));
      } finally { window.EXPLAIN.parts.end(_partToken25); } }
    })));
    window.EXPLAIN.parts.items(ctx, String('golgi'), 'region', 5, () => (B.part(ctx,o,5,12,...A.golgi,()=>{
      const [x,y]=A.golgi;
      for(let i=0;i<5;i++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x-40+i*3,y-30+i*15],[x,y-20+i*15],[x+38-i*3,y-31+i*15]],B.color(o,'golgi',C.tealLt),7,true)));
      for(let i=0;i<4;i++) window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x+42+(i%2)*12,y-34+i*22,5,5,C.teal)));
    })));
    window.EXPLAIN.parts.items(ctx, String('mitochondria'), 'region', 6, () => (B.part(ctx,o,6,12,...A.mitochondria,()=>{
      mitochondrion(ctx,...A.mitochondria,o);
      mitochondrion(ctx,isPlant?15:70,isPlant?-172:-155,o);
    })));
    if(!isPlant) window.EXPLAIN.parts.items(ctx, String('lysosomes'), 'region', 7, () => (B.part(ctx,o,7,12,...A.lysosomes,()=>{
      for(const [x,y] of [A.lysosomes,[206,25]]) {
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,y,20,20,B.shade(ctx,x,y,25,B.color(o,'lysosomes',C.dusk)),C.blueLt,2)));
        for(let i=0;i<4;i++) window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x-7+(i%2)*12,y-6+Math.floor(i/2)*11,2.5,2.5,C.blueLt)));
      }
    })));
    if(isPlant) window.EXPLAIN.parts.items(ctx, String('chloroplasts'), 'region', 8, () => (B.part(ctx,o,8,12,...A.chloroplasts,()=>{
      for(const [x,y] of [A.chloroplasts,[-189,-174],[114,-173]]) {
        window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x,y,42,25,B.shade(ctx,x,y,50,B.color(o,'chloroplasts',C.tealDk)),C.tealLt,3)));
        for(let j=0;j<3;j++) for(let k=0;k<3;k++) window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x-25+j*18,y-7+k*7],[x-13+j*18,y-7+k*7]],C.tealLt,3)));
        window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (B.line(ctx,[[x-20,y],[x+24,y]],C.teal,2)));
      }
    })));
    window.EXPLAIN.parts.items(ctx, String('ribosomes'), 'region', 9, () => (B.part(ctx,o,9,12,...A.ribosomes,()=>{
      const [x,y]=A.ribosomes;
      for(let i=0;i<11;i++) window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (B.ellipse(ctx,x+(i%4)*15-15,y+Math.floor(i/4)*12-12,3.5,3.5,B.color(o,'ribosomes',C.amber))));
    })));
    if(!isPlant){
      // RNA arrives at a rough-ER ribosome; translation yields cargo. Golgi
      // sorting sends that cargo to a lysosome, where it is broken down.
      // All three operations share one carrier, including the stage holds.
      ctx.save();ctx.font=F.font(36,600);
      const rnaWidth=ctx.measureText('RNA').width+24,cargoWidth=ctx.measureText('cargo').width+24;
      ctx.restore();
      EX.motion.mover(ctx,clock,{start:1.2,end:14.8,
        alpha:1-F.smooth(F.seg(clock,14.55,14.8)),sample:t=>{
        let point,label='RNA',scale=1,textAlpha=1,width;
        width=F.lerp(rnaWidth,cargoWidth,F.smooth(F.seg(t,3.8,5)));
        if(t<4.4){
          point=EX.motion.moverPoint([[-104,-110],[-155,-110],[-155,-89]],F.smooth(F.seg(t,1.2,3.2)));
          scale=F.smooth(F.seg(t,1.2,1.5));
          textAlpha=F.smooth(F.seg(t,1.5,1.8))*(1-F.smooth(F.seg(t,3.8,4.4)));
        }else{
          label='cargo';textAlpha=F.smooth(F.seg(t,4.4,5))*(1-F.smooth(F.seg(t,13.2,13.5)));
          point=t<9.6?EX.motion.moverPoint([[-155,-89],[-165,-132],[-110,-155],[10,-125],[75,-90],[145,-90]],F.smooth(F.seg(t,5.1,8.6))):
            EX.motion.moverPoint([[145,-90],[202,-60],[213,5],[185,55],[85,65],[60,150]],F.smooth(F.seg(t,9.6,13.2)));
          scale=1-F.smooth(F.seg(t,13.5,14.8));
        }
        return {point,label,scale,textAlpha,width};
      }});
      EX.motion.arrival(ctx,F.seg(clock,3.2,3.8),{x:-155,y:-89,r:24});
      EX.motion.arrival(ctx,F.seg(clock,8.6,9.3),{x:145,y:-90,r:42});
      EX.motion.arrival(ctx,F.seg(clock,13.2,13.8),{x:60,y:150,r:23});
    }
    ctx.restore();
    const specs=isPlant ? [
      ['wall','Cell wall',-294,-174,-590,-200],
      ['nucleus','Nucleus',-236,-95,-590,-120],
      ['nucleolus','Nucleolus',-194,-95,-590,-40,'right',null,[[-225,-63],[-260,-55]]],
      ['roughER','Rough ER',-240,16,-590,40],['smoothER','Smooth ER',-229,108,-590,120],
      ['ribosomes','Ribosomes',-135,163,-590,200,'right',null,[[-255,182]]],
      ['chloroplasts','Chloroplasts',156,-173,590,-200],['golgi','Golgi',240,-85,590,-120],
      ['vacuole','Central vacuole',131,28,590,-40,'left',null,[[146,-8],[280,-8]]],
      ['membrane','Membrane',277,52,590,40],['mitochondria','Mitochondria',240,140,590,120],
      ['cytoplasm','Cytoplasm',247,177,590,200],
    ] : [
      ['membrane','Membrane',-257,-80,-590,-180],['roughER','Rough ER',-193,-65,-590,-95],
      ['nucleus','Nucleus',-113,-9,-590,-10,'right',null,[[-219,-6]]],
      ['smoothER','Smooth ER',-205,66,-590,78],['cytoplasm','Cytoplasm',-224,101,-590,165],
      ['golgi','Golgi',185,-115,590,-180],
      ['nucleolus','Nucleolus',-23,-45,590,-90,'left',null,[[48,-45],[92,-15],[300,-15]]],
      ['lysosomes','Lysosomes',226,25,590,0],['mitochondria','Mitochondria',187,100,590,90],
      ['ribosomes','Ribosomes',-44,148,590,180,'left',null,[[-25,178],[260,178]]],
    ];
    B.labels(ctx,V,o,specs);
  }
  const anchor=(id,V,o={})=>{
    const isPlant=o.variant==='plant', a=(isPlant?plant:animal)[id];
    const point=a && id==='nucleus'?[a[0]-(isPlant?36:48),a[1]-16]:a;
    return point?F.pt(point,B.view(V)):null;
  };
  K.register('cell',{draw,anchor});
})();
