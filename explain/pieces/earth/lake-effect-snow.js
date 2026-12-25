/* One batch crosses open water before rising, cooling, joining cloud and
   dropping snow downwind. Shared Flow sampling; Earth ledger L001-L012.
   Side view, independently enlarged air and flakes, compressed teaching time. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  // Cloud outline from a row of round heads over a flat base. The air batch's
  // capsule uses the same points in the same order, so it grows into the cloud.
  const HEADS=[[662,270,30],[716,252,43],[786,237,56],[870,217,69],[965,207,78],
    [1058,211,75],[1143,228,63],[1204,250,46]];
  const CLOUD=(()=>{
    const top=[],base=[],a=632,b=1250,n=120;
    for(let i=0;i<=n;i++){
      const x=a+(b-a)*(1-Math.cos(Math.PI*i/n))/2;
      const at=HEADS.map(([cx,cy,r])=>[cy,Math.sqrt(Math.max(0,r*r-(x-cx)**2))]).filter(q=>q[1]>0);
      const hi=at.length?Math.min(...at.map(([cy,h])=>cy-h)):262;
      const lo=at.length?Math.max(...at.map(([cy,h])=>cy+h)):262;
      top.push([x,Math.min(hi,298)]);base.push([x,Math.min(lo,298)]);
    }
    return [...top,...base.slice(1,-1).reverse()];
  })();
  const capsule=(cx,cy,w,h)=>{
    const top=[],base=[],n=120,r=h/2;
    for(let i=0;i<=n;i++){
      const x=-w/2+w*(1-Math.cos(Math.PI*i/n))/2,over=Math.max(0,Math.abs(x)-(w/2-r));
      const d=Math.sqrt(Math.max(0,r*r-over*over));
      top.push([cx+x,cy-d]);base.push([cx+x,cy+d]);
    }
    return [...top,...base.slice(1,-1).reverse()];
  };
  const HOUSES=[902,1028,1154];
  // from x in the cloud, to x,y, arrival time. Landed flakes settle into the white cover.
  const SNOW=[
    [905,944,424,11.8],[1000,1066,424,12.2],[1120,1192,424,12.4],
    [950,1010,515,12.5],[1070,1136,515,12.8],[845,893,515,12.8],
    [715,752,436,13.2],[780,826,382,13.2],
    [860,890,352,13.2],[930,978,362,13.2],[1010,1042,340,13.2],
    [1080,1114,368,13.2],[1138,1178,344,13.2],[1150,1246,374,13.2]
  ];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    const t=o.clock,warm=F.seg(t,2.4,6),cool=F.seg(t,6.2,8.2),cloud=F.seg(t,8.2,10.2);
    const snow=F.seg(t,11.8,13.2);
    // Width expands for wider type; the parcel remains large and its type stays 36.
    ctx.save();ctx.font=F.font(36);
    const pw=Math.max(210,...['warm, moist','cooler, moist'].map(q=>ctx.measureText(q).width+32));
    const startX=Math.max(125,pw/2+16);
    const shoreX=Math.max(110,ctx.measureText('bare shore').width/2+16);
    const fullNote='Side view, not to scale. "Warm" means warmer than the air above.';
    const note=[fullNote,'Side view, not to scale. Water is warmer than air.',
      'Side view; not to scale. Warmer than air'].find(s=>ctx.measureText(s).width<=1152.01);
    ctx.restore();
    const pos=s=>s<2.4?M.moverPoint([[startX,372],[340,372]],F.seg(s,.6,2.4)):
      s<6?M.moverPoint([[340,372],[606,372]],F.seg(s,2.4,6)):
      M.moverPoint([[606,372],[790,290]],F.seg(s,6,8.2));
    H.title(ctx,o,'Lake-effect snow');
    H.stage(ctx,o,t<2.4?'1. Cold, dry air heads over the lake':t<6?'2. The lake warms and wets it':
      t<8.2?'3. Warmed air rises and cools':t<10.2?'4. It turns into cloud':
      t<13.2?'5. Snow falls downwind':'The lake helps make the snow.');
    H.part(ctx,o,'bare-shore','land',hot=>{
      K.path(ctx,{points:[[0,535],[194,535],[220,540],[220,660],[0,660]],closed:true,
        fill:hot||H.mix(C.navy,C.amber,.16),stroke:null});
      K.path(ctx,{points:[[0,535],[194,535],[220,540]],stroke:hot||C.textDim,width:3});
    });
    H.part(ctx,o,'bare-tree','tree',hot=>{
      K.path(ctx,{points:[[91,535],[91,478],[79,461],[79,446]],stroke:hot||C.textDim,width:7});
      K.path(ctx,{points:[[91,498],[109,479],[109,460]],stroke:hot||C.textDim,width:5});
      K.path(ctx,{points:[[91,487],[62,473]],stroke:hot||C.textDim,width:5});
    });
    H.part(ctx,o,'open-lake','water',hot=>{
      K.box(ctx,{x:220,y:540,w:640,h:120,radius:0,fill:hot||H.mix(C.navy,C.blue,.25)});
      K.path(ctx,{points:[[220,540],[860,540]],stroke:hot||C.blueLt,width:3});
      // Surface strokes have no frozen lid or cloud of steam.
      for(const [x,y,w] of [[290,568,108],[518,592,142],[714,566,82]])
        K.path(ctx,{points:[[x,y],[x+w,y]],stroke:hot||C.blue,width:2});
    });
    H.part(ctx,o,'town-ground','land',hot=>{
      K.path(ctx,{points:[[860,540],[884,523],[1280,523],[1280,660],[860,660]],
        closed:true,fill:hot||H.mix(C.navy,C.amber,.16),stroke:null});
    });
    // Vapor leaves the water all the time: marks rest at the surface, and one after
    // another a copy rises into the passing batch, which covers it on arrival.
    const curl=(x,y,tone)=>K.path(ctx,{points:Array.from({length:17},(_,k)=>
      [x+8*Math.sin(k*Math.PI/5.33),y-34*k/16]),stroke:tone,width:5,cap:'round'});
    const RISE=[320,390,460,530,600];
    H.part(ctx,o,'lake-vapour','vapour',hot=>RISE.forEach(x=>curl(x,534,hot||C.blueLt)));
    E.parts.unowned(ctx,()=>RISE.forEach((x,i)=>{
      const go=2.4+i*.6,land=go+1.2;
      if(t<=go||t>=land)return;
      const to=pos(land),[a,b]=M.moverPoint([[x,534],[to[0]+(i-2)*22,to[1]+17]],F.seg(t,go,land));
      curl(a,b,H.mix(C.blueLt,C.amber,.35));
    }));
    // One body all the way: the traveling batch, then the cloud it grows into.
    if(t<8.2)M.mover(ctx,t,{start:0,end:8.2,echoes:0,color:H.mix(H.mix(C.navy,C.blueLt,.66),
      H.mix(C.blueLt,C.amber,.32),warm*(1-cool)),outline:C.blueLt,
      sample:s=>({point:pos(s),label:s<4.2?'cold, dry':s<7.2?'warm, moist':'cooler, moist',width:pw,height:110})});
    H.part(ctx,o,'cloud','cloud',hot=>{
      if(t<8.2){if(hot)K.path(ctx,{points:capsule(...pos(t),pw,110),closed:true,stroke:hot,width:7});return;}
      M.morph(ctx,F.sample(capsule(...pos(8.2),pw,110),true,8),F.sample(CLOUD,true,8),cloud,{ease:'linear',samples:128,
        fillA:hot||H.mix(C.navy,C.blueLt,.66),fillB:hot||H.mix(C.navy,C.blueLt,.62),
        strokeA:hot||C.blueLt,strokeB:hot||C.blueLt,width:2});
    });
    // Crystals start tiny inside the finished cloud. Every drift has
    // positive x; none originates at the lake surface or the upwind shore.
    if(t>=10.2)SNOW.forEach(([ax,bx,by,end],i)=>H.part(ctx,o,'snowflake-'+(i+1),'snow',hot=>{
      const q=F.seg(t,10.2,end),[x,y]=M.moverPoint([[ax,256],[bx,by]],q);
      const r=1.2+12.8*F.seg(t,10.2,10.65)-(by>400&&by!==436?8*F.seg(t,end-.3,end):0),tone=hot||H.mix(C.blue,C.text,F.seg(t,10.2,10.65));
      for(const a of [0,Math.PI/3,2*Math.PI/3])
        K.path(ctx,{points:[[x-r*Math.cos(a),y-r*Math.sin(a)],[x+r*Math.cos(a),y+r*Math.sin(a)]],
          stroke:tone,width:hot?5:3.5});
    }));
    HOUSES.forEach((x,i)=>{
      H.part(ctx,o,'house-'+(i+1),'house',hot=>{
        K.box(ctx,{x,y:455,w:90,h:68,radius:0,fill:C.indigo,stroke:hot||C.textDim,width:3});
        K.path(ctx,{points:[[x-7,455],[x+45,414],[x+97,455]],closed:true,
          fill:C.navy,stroke:hot||C.textDim,width:4});
        K.box(ctx,{x:x+36,y:486,w:22,h:37,radius:0,fill:hot||C.tealDk});
        K.box(ctx,{x:x+12,y:472,w:16,h:18,radius:0,fill:hot||C.blueLt});
      });
      H.part(ctx,o,'roof-snow-'+(i+1),'snow',hot=>{
        K.path(ctx,{points:[[x-7,455],[x+45,414],[x+97,455],[x+92,455-15*snow],
          [x+45,414-21*snow],[x-2,455-15*snow]],closed:true,fill:hot||H.mix(C.textDim,C.text,snow),
          stroke:hot||H.mix(C.textDim,C.text,snow),width:4});
      });
    });
    H.part(ctx,o,'ground-snow','snow',hot=>{
      const tone=hot||H.mix(H.mix(C.navy,C.amber,.16),C.text,snow);
      K.path(ctx,{points:[[860,540],[884,523],[1280,523],[1280,523-15*snow],
        [888,523-15*snow],[868,535-10*snow]],closed:true,fill:tone,stroke:null});
    });
    for(const [id,text,x] of [['shore-name','bare shore',shoreX],['lake-name','open lake',540],['town-name','town',1070]])
      H.part(ctx,o,id,'label',hot=>H.text(ctx,text,x,635,{align:'center',color:hot||C.text}));
    H.note(ctx,o,note);
  });}
  K.register('earthLakeEffectSnow',{draw});
})();
