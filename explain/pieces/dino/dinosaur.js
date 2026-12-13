/* EXPLAIN.dinosaur.draw(ctx,V,{species:'trex',p,t,alpha,labels,highlight})
   Tail x=0, snout x=1000, resting feet y=0; V.s is px per local unit.
   EXPLAIN.dinosaur.gallery(ctx,V,{page:0|1,p,t,labels,highlight}).
   Same public calls as round 0. Round 1: authored Bezier outlines, tapered
   curved limbs, belly shading, clipped rim light, eyes and fixed card labels.
   highlight: species id, feathers, plates, sail. No gait or turns implied.
   scaleBuild:false preserves physical scale during build. See FACTS-DINO.md. */
(function () {
  'use strict';
  const F=window.FLAT,E=window.EXPLAIN,H=E.dinoHelpers,C=F.C,K=E.kit;
  const library={
    trex:{name:'T. rex',fullName:'Tyrannosaurus rex',period:'Late Cretaceous',length:12,height:4.2,color:C.teal,
      eye:[879,-306],nostril:[977,-294],belly:[562,-160,185,45],legs:[[548,-209,599,-110,562,70]],arm:[[747,-222],[765,-192],[796,-194]],
      outline:[['M',0,-181],['C',134,-183,276,-215,405,-257],['C',495,-287,606,-286,680,-255],['C',726,-247,752,-277,783,-311],['C',804,-336,826,-350,853,-350],['C',898,-350,948,-339,980,-327],['Q',1000,-324,1000,-306],['L',1000,-279],['Q',999,-261,975,-258],['C',934,-247,891,-247,850,-252],['Q',822,-252,808,-227],['C',783,-183,728,-152,652,-132],['C',570,-112,487,-131,414,-159],['C',280,-199,139,-180,0,-181],['Z']],
      mouth:[['M',853,-274],['C',903,-269,951,-272,988,-279]]},
    triceratops:{name:'Triceratops',period:'Late Cretaceous',length:9,height:3,color:C.blue,
      eye:[876,-174],nostril:[962,-146],belly:[540,-141,200,48],legs:[[426,-185,408,-85,416,66],[726,-172,733,-78,747,57]],
      outline:[['M',0,-154],['C',148,-160,245,-188,338,-228],['C',427,-275,579,-280,690,-237],['C',741,-214,773,-215,815,-199],['C',860,-212,905,-189,944,-156],['Q',975,-146,997,-132],['Q',1000,-129,1000,-124],['Q',988,-105,961,-101],['C',929,-95,889,-109,860,-111],['C',811,-111,782,-135,743,-130],['C',656,-107,490,-105,365,-142],['C',245,-177,132,-158,0,-154],['Z']],
      mouth:[['M',897,-132],['Q',947,-118,980,-122]]},
    stegosaurus:{name:'Stegosaurus',period:'Late Jurassic',length:7,height:3.1,color:C.teal,
      eye:[970,-117],nostril:[991,-109],belly:[515,-156,176,50],legs:[[440,-212,417,-94,425,67],[720,-164,748,-71,763,43]],
      outline:[['M',0,-171],['C',147,-176,237,-207,327,-256],['C',399,-296,486,-300,554,-283],['C',649,-263,694,-218,761,-172],['C',829,-133,887,-129,938,-129],['Q',973,-142,994,-122],['Q',1000,-119,1000,-110],['Q',995,-98,974,-96],['C',931,-96,883,-118,826,-128],['C',748,-140,699,-138,635,-127],['C',550,-110,454,-127,367,-154],['C',248,-193,125,-166,0,-171],['Z']],
      mouth:[['M',956,-106],['Q',975,-101,991,-107]]},
    brachiosaurus:{name:'Brachiosaurus',period:'Late Jurassic',length:22,height:12.1,color:C.blue,
      eye:[962,-535],nostril:[984,-529],belly:[523,-177,183,53],legs:[[442,-217,435,-104,449,64],[705,-270,711,-115,722,57]],
      outline:[['M',0,-181],['C',142,-193,257,-236,363,-263],['C',467,-289,562,-302,657,-314],['C',716,-322,758,-388,800,-455],['C',835,-511,864,-525,908,-530],['Q',923,-550,946,-550],['C',970,-550,980,-539,995,-534],['Q',1000,-532,1000,-527],['Q',990,-514,971,-512],['L',935,-513],['C',897,-509,879,-488,852,-439],['C',818,-374,803,-282,775,-223],['C',744,-171,686,-150,611,-145],['C',524,-137,447,-150,372,-177],['C',244,-219,125,-181,0,-181],['Z']],
      mouth:[['M',962,-521],['Q',977,-518,991,-524]]},
    velociraptor:{name:'Velociraptor',period:'Late Cretaceous',length:2,height:0.6,color:C.teal,
      eye:[873,-267],nostril:[977,-252],belly:[555,-159,132,31],legs:[[564,-200,624,-105,576,44]],arm:[[721,-211],[682,-151],[785,-163]],
      outline:[['M',0,-178],['C',157,-176,315,-193,437,-224],['C',521,-248,621,-235,695,-208],['C',731,-202,750,-233,781,-262],['C',808,-289,838,-300,867,-293],['C',910,-284,949,-265,985,-260],['Q',1000,-258,1000,-252],['Q',991,-240,972,-239],['C',929,-237,895,-245,858,-243],['C',809,-240,800,-197,751,-174],['C',697,-145,628,-131,562,-143],['C',465,-161,403,-177,321,-177],['C',207,-178,111,-173,0,-178],['Z']],
      mouth:[['M',862,-252],['Q',931,-246,988,-250]]},
    spinosaurus:{name:'Spinosaurus',period:'Late Cretaceous',length:15,height:4.8,color:C.blue,
      eye:[830,-198],nostril:[912,-181],belly:[543,-113,143,29],legs:[[565,-144,609,-68,579,49]],arm:[[738,-153],[748,-112],[798,-113]],
      outline:[['M',0,-132],['C',81,-165,154,-181,232,-174],['C',300,-170,354,-182,427,-181],['C',521,-184,624,-184,687,-154],['C',725,-141,743,-175,779,-197],['C',804,-215,831,-217,856,-201],['C',885,-184,924,-185,973,-180],['Q',990,-186,1000,-174],['Q',1000,-160,984,-157],['C',938,-152,896,-159,857,-166],['Q',824,-170,809,-160],['C',770,-132,714,-107,642,-98],['C',552,-85,459,-100,372,-116],['C',286,-133,241,-112,173,-94],['C',96,-76,48,-101,0,-132],['Z']],
      mouth:[['M',824,-179],['C',876,-169,939,-166,991,-169]]},
    ankylosaurus:{name:'Ankylosaurus',period:'Late Cretaceous',length:7,height:1.75,color:C.teal,
      eye:[945,-137],nostril:[982,-123],belly:[561,-117,183,33],legs:[[440,-152,426,-71,438,61],[750,-144,770,-67,787,57]],
      outline:[['M',0,-114],['C',140,-111,259,-145,349,-188],['C',423,-223,506,-242,601,-235],['C',706,-228,778,-191,835,-157],['C',868,-150,907,-164,949,-147],['Q',984,-141,1000,-122],['Q',994,-105,977,-100],['C',942,-89,901,-100,871,-103],['C',812,-104,779,-116,733,-108],['C',619,-90,466,-104,358,-131],['C',245,-155,126,-116,0,-114],['Z']],
      mouth:[['M',936,-117],['Q',965,-111,985,-117]]},
    parasaurolophus:{name:'Parasaurolophus',period:'Late Cretaceous',length:9.5,height:3.3,color:C.blue,
      eye:[888,-286],nostril:[955,-238],belly:[562,-154,160,48],legs:[[537,-216,579,-109,546,70],[772,-183,797,-83,825,37]],
      outline:[['M',0,-184],['C',162,-189,296,-230,405,-271],['C',488,-298,592,-292,670,-254],['C',718,-230,756,-252,792,-286],['C',820,-318,860,-325,891,-312],['C',921,-301,928,-263,951,-245],['Q',977,-234,995,-230],['Q',1000,-227,1000,-222],['Q',991,-205,972,-204],['C',931,-199,905,-216,878,-236],['C',844,-260,822,-220,787,-194],['C',744,-158,678,-132,607,-126],['C',525,-119,439,-143,370,-164],['C',240,-201,115,-182,0,-184],['Z']],
      mouth:[['M',921,-227],['Q',955,-213,989,-220]]}
  };
  const ids=Object.keys(library);
  // Retain the public body point-list field as the endpoints of the authored
  // outline; draw uses outline's controls, not a polygon through these points.
  for(const d of Object.values(library))d.body=d.outline.filter(c=>c.length>1).map(c=>c.slice(-2));
  function leg(ctx,hip,knee,ankle,width,color,far=false){ return window.EXPLAIN.parts.part(ctx, far ? "far-leg" : "near-leg", 'region', () => {
    const [hx,hy]=hip,[kx,ky]=knee,ax=ankle,w=width/2,kw=w*0.64,aw=Math.max(8,w*0.38);
    const shape=[['M',hx-w,hy],['C',hx-w*1.5,hy+35,kx-kw,ky-24,kx-kw,ky],['C',kx-kw,ky+25,ax-aw,-43,ax-aw,-20],['Q',ax-aw-3,-8,ax-aw+3,0],['L',ax+46,0],['Q',ax+54,-2,ax+48,-8],['C',ax+35,-16,ax+aw,-14,ax+aw,-27],['C',ax+aw,-51,kx+kw,ky+20,kx+kw,ky],['C',kx+kw,ky-24,hx+w*1.2,hy+22,hx+w,hy],['Q',hx,hy-12,hx-w,hy],['Z']];
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,shape,H.gradient(ctx,color,hy,0))));
    if(!far){
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',hx-w*0.46,hy+17],['Q',kx-kw*0.5,ky,ax-aw*0.4,-27]],F.rgba(C.tealLt,0.23),4)));
      for(let i=0;i<3;i++)window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',ax+15+i*11,-7],['Q',ax+22+i*11,-9,ax+26+i*11,-2],['L',ax+15+i*11,-2],['Z']],F.rgba(C.blueLt,0.55))));
    }
  }); }
  function arm(ctx,points,color,fingers){ return window.EXPLAIN.parts.part(ctx, "arm", 'region', () => {
    const [a,b,c]=points;
    const shape=[['M',a[0]-10,a[1]-5],['Q',b[0]-12,b[1]-8,b[0]-5,b[1]+6],['Q',c[0]-10,c[1]+8,c[0]+3,c[1]+4],['L',c[0]+2,c[1]-6],['Q',b[0]+12,b[1]-6,b[0]+8,b[1]-7],['Q',a[0]+19,a[1]+2,a[0]+10,a[1]-9],['Z']];
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,shape,H.gradient(ctx,color,a[1]-10,c[1]+10))));
    for(let i=0;i<fingers;i++)window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',c[0],c[1]+i*5],['Q',c[0]+15,c[1]-1+i*6,c[0]+19,c[1]+10+i*5],['Q',c[0]+15,c[1]+12+i*5,c[0]+12,c[1]+8+i*5]],color,4)));
  }); }
  function skin(ctx,d,color,t){ return window.EXPLAIN.parts.part(ctx, "body", 'region', () => {
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,d.outline,H.gradient(ctx,color,-305,-92))));
    ctx.save();H.path(ctx,d.outline);ctx.clip();
    const [x,y,rx,ry]=d.belly;
    const g=ctx.createLinearGradient(0,y-ry,0,y+ry);
    g.addColorStop(0,F.rgba(C.blueLt,0));g.addColorStop(0.6,F.rgba(C.blueLt,0.27));g.addColorStop(1,F.rgba(C.tealLt,0.44));
    window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,x,y,rx,ry*(1+0.012*Math.sin(t*1.7)),g)));
    // Rim is clipped inside the anatomical outline; no halo changes the size.
    ctx.save();ctx.translate(1.5,3);window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,d.outline,F.rgba(C.tealLt,0.42),7)));ctx.restore();
    for(let row=0;row<2;row++)for(let i=0;i<9;i++)window.EXPLAIN.parts.leaf(ctx, "ellipse", 'mark', () => (H.ellipse(ctx,x-rx*0.65+i*rx*0.14,y-ry*0.8-row*13+(i%2)*5,2.4,1.7,F.rgba(C.tealLt,0.22))));
    ctx.restore();
  }); }
  function plate(ctx,x,y,w,h,color){
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',x-w,y],['C',x-w*0.9,y-h*0.3,x-w*0.65,y-h*0.73,x-3,y-h],['Q',x+2,y-h-3,x+7,y-h+3],['C',x+w*0.85,y-h*0.7,x+w*0.72,y-h*0.23,x+w,y],['Q',x,y+11,x-w,y],['Z']],H.gradient(ctx,color,y-h,y))));
    window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',x-2,y-8],['Q',x-4,y-h*0.58,x+1,y-h+12]],F.rgba(C.tealLt,0.3),3)));
  }
  function spike(ctx,x,y,tx,ty,w,color){
    window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',x-w,y],['Q',x-w,ty+(y-ty)*0.3,tx,ty],['Q',x+w*0.5,ty+(y-ty)*0.65,x+w,y],['Q',x,y+5,x-w,y],['Z']],H.gradient(ctx,color,Math.min(y,ty),Math.max(y,ty)+2))));
  }
  const plates=[[273,-228,22,40],[330,-257,29,68],[390,-281,34,98],[451,-291,38,129],[514,-290,40,136],[577,-273,38,119],[638,-244,34,97],[697,-211,28,66],[754,-176,21,36]];
  function adorn(ctx,id,d,o,front){
    if(id==='stegosaurus'){const _scopeA9364 = window.EXPLAIN.parts.begin(ctx, "plates", 'region', undefined); try {

      const color=H.hi(o,'plates')?C.coral:(front?C.tealLt:C.blue);
      const row=front?plates:plates.slice(0,8).map((a,i)=>[(a[0]+plates[i+1][0])/2-10,(a[1]+plates[i+1][1])/2+4,a[2]*0.8,(a[3]+plates[i+1][3])/2*0.92]);
      for(const a of row)plate(ctx,...a,color);
      if(front)for(const a of [[108,-174,53,-239,13],[172,-178,119,-246,14],[109,-169,66,-111,12],[171,-173,132,-106,12]])spike(ctx,...a,C.blueLt);
    
} finally { window.EXPLAIN.parts.end(_scopeA9364); }
}
    if(id==='spinosaurus'&&!front){const _scopeA9823 = window.EXPLAIN.parts.begin(ctx, "sail", 'region', undefined); try {

      const sail=[['M',328,-175],['C',351,-207,385,-259,423,-300],['C',450,-329,477,-324,502,-315],['C',548,-304,567,-283,592,-264],['C',626,-239,658,-202,683,-151],['Z']];
      window.EXPLAIN.parts.leaf(ctx, 'sail', 'mark', () => (H.fillPath(ctx,sail,H.gradient(ctx,H.hi(o,'sail')?C.coral:C.tealLt,-325,-155))));
      ctx.save();H.path(ctx,sail);ctx.clip();
      for(let i=0;i<8;i++)window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',354+i*42,-166],['Q',349+i*43,-230,369+i*37,-321]],F.rgba(C.tealDk,0.45),4)));ctx.restore();
    
} finally { window.EXPLAIN.parts.end(_scopeA9823); }
}
    if(id==='triceratops'&&front){const _scopeA10308 = window.EXPLAIN.parts.begin(ctx, "frill-and-horns", 'region', undefined); try {

      const frill=[['M',754,-154],['C',716,-177,690,-231,688,-275],['C',686,-304,711,-333,737,-330],['C',768,-329,800,-298,813,-257],['Q',827,-210,820,-175],['Q',787,-154,754,-154],['Z']];
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,frill,H.gradient(ctx,C.teal,-332,-152))));
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',710,-266],['C',710,-303,734,-318,759,-299],['Q',788,-276,799,-235]],F.rgba(C.tealLt,0.68),5)));
      // Horn bases meet the brow, rather than floating above the skull.
      spike(ctx,836,-199,933,-314,17,C.textDim);
      spike(ctx,862,-192,957,-291,18,C.blueLt);
      spike(ctx,965,-145,982,-199,12,C.blueLt);
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',979,-140],['Q',1000,-136,1000,-124],['Q',995,-111,977,-103],['Q',985,-124,979,-140],['Z']],C.tealDk)));
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',843,-163],['Q',849,-139,871,-131]],F.rgba(C.tealLt,0.33),5)));
    
} finally { window.EXPLAIN.parts.end(_scopeA10308); }
}
    if(id==='parasaurolophus'&&front){const _scopeA11164 = window.EXPLAIN.parts.begin(ctx, "crest", 'region', undefined); try {

      const crest=[['M',866,-303],['C',824,-324,752,-354,701,-347],['Q',673,-343,681,-332],['C',737,-329,789,-302,837,-281],['Q',852,-276,866,-283],['Z']];
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,crest,H.gradient(ctx,C.tealLt,-348,-280))));
      window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',696,-340],['C',750,-341,807,-313,851,-296]],F.rgba(C.blueLt,0.62),4)));
    
} finally { window.EXPLAIN.parts.end(_scopeA11164); }
}
    if(id==='ankylosaurus'&&front){const _scopeA11525 = window.EXPLAIN.parts.begin(ctx, "armour", 'region', undefined); try {

      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',0,-114],['C',0,-139,20,-146,42,-136],['C',67,-147,89,-138,91,-116],['C',88,-93,67,-87,44,-97],['C',20,-88,0,-96,0,-114],['Z']],H.gradient(ctx,C.blueLt,-142,-91))));
      ctx.save();H.path(ctx,d.outline);ctx.clip();
      for(let r=0;r<3;r++)for(let i=0;i<7;i++){
        const x=351+i*64+(r%2)*22,y=-172-r*21-23*Math.sin(i/6*Math.PI),w=22,h=14;
        window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',x-w,y],['Q',x-w*0.8,y-h,x,y-h-3],['Q',x+w*0.8,y-h,x+w,y],['Q',x+w,y+10,x,y+13],['Q',x-w,y+10,x-w,y],['Z']],H.gradient(ctx,r===2?C.blueLt:C.tealLt,y-h,y+13))));
        window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',x-w*0.6,y-3],['Q',x,y-h,x+w*0.6,y-3]],F.rgba(C.text,0.22),2)));
      }
      ctx.restore();
      for(let i=0;i<6;i++)spike(ctx,342+i*78,-151-14*Math.sin(i/5*Math.PI),324+i*78,-186-20*Math.sin(i/5*Math.PI),11,C.tealLt);
      spike(ctx,887,-147,871,-176,10,C.tealLt);
    
} finally { window.EXPLAIN.parts.end(_scopeA11525); }
}
    if(id==='velociraptor'&&front){const _scopeA12423 = window.EXPLAIN.parts.begin(ctx, "feathers", 'region', undefined); try {

      const fc=H.hi(o,'feathers')?F.mixHex(C.tealLt,C.coral,0.58):C.tealLt;
      // Layered, tapered vanes form a small folded wing. Each has a curved tip.
      for(let i=0;i<10;i++){
        const x=695+i*9,y=-163+i*0.2,tx=651+i*10,ty=-107-i*2;
        window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',x-5,y],['Q',tx-7,ty-17,tx,ty],['Q',tx+9,ty+2,x+6,y+3],['Z']],H.gradient(ctx,fc,y,ty))));
        window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',x,y+5],['Q',tx+3,ty-12,tx+2,ty-3]],F.rgba(C.tealDk,0.28),1.6)));
      }
      for(let i=0;i<7;i++)window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',139,-177],['Q',62,-191+i*2,8+i*10,-203+i*7],['Q',59,-170+i*2,141,-170],['Z']],F.mixHex(fc,C.blue,i/12))));
      for(let i=0;i<12;i++)window.EXPLAIN.parts.leaf(ctx, "stroke-path", 'edge', () => (H.strokePath(ctx,[['M',442+i*18,-231+4*Math.sin(i/11*Math.PI)],['Q',439+i*18,-239,447+i*18,-235]],fc,3)));
      // Raised second toe: curved claw; the two weight-bearing toes remain on ground.
      window.EXPLAIN.parts.leaf(ctx, "fill-path", 'mark', () => (H.fillPath(ctx,[['M',611,-19],['Q',617,-43,632,-63],['Q',650,-73,652,-57],['Q',643,-62,635,-44],['L',627,-18],['Z']],H.gradient(ctx,C.blueLt,-70,-18))));
    
} finally { window.EXPLAIN.parts.end(_scopeA12423); }
}
  }
  function draw(ctx,V,o={}){
    const id=o.species||'trex',d=Object.prototype.hasOwnProperty.call(library,id)?library[id]:null;
    if(!d||!H.begin(ctx,V,o))return;
    const p=H.progress(o),t=H.time(o),col=o.color||d.color;
    window.EXPLAIN.parts.part(ctx, "animal", 'group', () => (H.pop(ctx,500,0,p,()=>{
      ctx.translate(-500,0);
      const far=F.mixHex(col,C.tealDk,0.65);
      d.legs.forEach(([hx,hy,kx,ky,ax,w])=>window.EXPLAIN.parts.part(ctx, hx < 600 ? 'far-hind-leg' : 'far-foreleg', 'region', () => (leg(ctx,[hx-30,hy+3],[kx-29,ky],ax-29,w*0.83,far,true))));
      if(d.arm)arm(ctx,d.arm.map(a=>[a[0]-22,a[1]+6]),far,id==='trex'?2:3);
      adorn(ctx,id,d,o,false);
      skin(ctx,d,col,t);
      d.legs.forEach(([hx,hy,kx,ky,ax,w])=>window.EXPLAIN.parts.part(ctx, hx < 600 ? 'near-hind-leg' : 'near-foreleg', 'region', () => (leg(ctx,[hx,hy],[kx,ky],ax,w,col))));
      if(d.arm)arm(ctx,d.arm,col,id==='trex'?2:3);
      adorn(ctx,id,d,o,true);
      window.EXPLAIN.parts.part(ctx, "eye", 'region', () => (H.eye(ctx,d.eye[0],d.eye[1],id==='brachiosaurus'||id==='stegosaurus'?4.8:7,t)));
      window.EXPLAIN.parts.part(ctx, "brow", 'region', () => (H.strokePath(ctx,[['M',d.eye[0]-13,d.eye[1]-9],['Q',d.eye[0],d.eye[1]-17,d.eye[0]+13,d.eye[1]-7]],F.rgba(C.tealDk,0.6),4)));
      window.EXPLAIN.parts.part(ctx, "nostril", 'region', () => (H.ellipse(ctx,d.nostril[0],d.nostril[1],3.4,2.1,C.tealDk)));
      window.EXPLAIN.parts.part(ctx, "mouth", 'region', () => (H.strokePath(ctx,d.mouth,F.rgba(C.tealDk,0.8),3)));
      if(H.hi(o,id))window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[0,14],[1000,14]],C.coral,5)));
    },o.scaleBuild!==false)));
    if(o.labels!==false){window.EXPLAIN.parts.link(ctx, "label", 'label', "animal", () => (H.label(ctx,d.name,50,78,p)));window.EXPLAIN.parts.link(ctx, "label", 'label', "animal", () => (H.label(ctx,'≈ '+d.length+' m · '+d.period,50,124,p,{color:C.textDim})));}
    ctx.restore();
  }
  function gallery(ctx,V,o={}){
    if(!H.begin(ctx,V,o))return;
    const page=Math.round(K.unit(o.page,0)),p=H.progress(o),t=H.time(o);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Dinosaur gallery · '+(page+1)+' / 2','Simplified reconstructions · individual sizes vary',o)));
    ids.slice(page*4,page*4+4).forEach((id,i)=>{ return window.EXPLAIN.parts.part(ctx, id, 'group', () => {
      const d=library[id],x=60+(i%2)*620,y=145+Math.floor(i/2)*265,q=window.EXPLAIN.parts.progress(F.stagger(p,i,4));
      window.EXPLAIN.parts.leaf(ctx, id, 'group', () => (H.pop(ctx,x,y,q,()=>{
        window.EXPLAIN.parts.leaf(ctx, "box", 'mark', () => (H.box(ctx,0,0,560,240,F.rgba(C.ink,0.42))));window.EXPLAIN.parts.leaf(ctx, id, 'mark', () => (H.emphasis(ctx,0,0,560,240,H.hi(o,id),t)));
        const s=Math.min(0.455,124/(1000*d.height/d.length));
        draw(ctx,{ox:(560-1000*s)/2,oy:183,s},{species:id,p:1,t,labels:false,highlight:o.highlight});
        {
          window.EXPLAIN.parts.leaf(ctx, "label-name", 'label', () => (H.label(ctx,d.name,20,44,1)));
          window.EXPLAIN.parts.leaf(ctx, "label-period", 'label', () => (H.label(ctx,d.period,20,222,1)));
          window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,'≈ '+d.length+' m',535,222,1,{align:'right',color:C.tealLt})));
        }
      })));
    }); });
    if(o.labels!==false)window.EXPLAIN.parts.leaf(ctx, "label", 'label', () => (H.label(ctx,page?'Velociraptor: feathered, turkey-sized body; long tail.':'Gallery portraits are not at a common scale.',60,692,p,{color:C.textDim})));
    ctx.restore();
  }
  K.register('dinosaur',{draw,gallery,library,ids});
window.EXPLAIN.parts.attach(window.EXPLAIN.dinosaur, 'dinosaur', 2, ['gallery']);
})();
