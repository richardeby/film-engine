/* scenes/musicvideo/moves/sortline.js [FIGURE move, Codex, 2026-12-04]: Readable metal on a shallow belt; alternating picks and short tosses LAND on the beats in two hip-side bins. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const TOP=.53,SPEED=1.28,HALF=.64,Y=TOP+.035;
  const COPPER='#c8733a',BRASS='#d9b24a',STEEL='#8e98a6',DARK='#4b525c';
  const OFFSET=[.025,-.010,0]; // The chunk protrudes beyond the fist, not hidden inside it.
  const binAt=sg=>[-.10,.335,sg*.43];
  const pickAt=sg=>[.26,Y,sg*.12];
  const pickHand=sg=>V.sub(pickAt(sg),OFFSET);
  const releaseHand=sg=>[.07,.69,sg*.285];

  function grip(p,r,side,at) {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }
  // One hand repeats every two beats. Local times: pick .20, release .32,
  // arrival .50 (=0). Half-beat review samples therefore show the flying scrap.
  const HAND_KEYS=[-1,1].map(sg=>[
    {u:0,p:[.14,.63,sg*.19],stop:true},
    {u:.18,p:[.15,.62,sg*.17],stop:true},
    {u:.40,p:pickHand(sg),stop:true},
    {u:.49,p:[.225,.635,sg*.14]},
    {u:.64,p:releaseHand(sg)},
    {u:.76,p:[.14,.62,sg*.19],stop:true},
    {u:1,p:[.14,.63,sg*.19],stop:true}
  ]);
  function handAt(u,sg) {
    const t=U.fract((u-(sg===1?0:.25))/.5),keys=HAND_KEYS[sg===1?1:0];
    return [0,1,2].map(j=>U.track(keys,t,k=>k.p[j]));
  }
  const SHAPES=[0,2,1,3];
  // The four sortable chunks have persistent paths, including below-rim resets.
  // New stock becomes visible only after leaving the covered belt inlet.
  function sortedPiece(u,k) {
    const sg=k%2?-1:1,q=U.fract(u-k*.25+.30),C=pickAt(sg);
    const release=V.add(releaseHand(sg),OFFSET),landing=binAt(sg);
    const start=1-(C[2]+HALF)/SPEED,inlet=[C[0],Y,-HALF];
    let at,state,visible=true,spin=0;
    if(q<.12) {
      at=V.add(handAt(u,sg),OFFSET);state='hand';
    } else if(q<.30) {
      const t=(q-.12)/.18;
      at=V.lerp(release,landing,t);at[1]+=.40*t*(1-t);
      state='flight';spin=.7*Math.sin(Math.PI*t);
    } else if(q<.37) {
      at=landing; // Rest on the floor of the bin after the beat-timed landing.
      state='bin';
    } else if(q<start) {
      // Both endpoints are occluded: below the bin rim and inside the inlet hood.
      // Do not draw the replacement route across the worker's open leg space.
      at=V.lerp(landing,inlet,U.smooth(U.seg(q,.37,start)));
      state='concealed';visible=false;
    } else {
      at=[C[0],Y,C[2]-SPEED*(1-q)];state='belt';
    }
    return {id:k,at,state,visible,spin,kind:SHAPES[k],col:sg===1?COPPER:BRASS,side:sg};
  }
  // Steel occupies gaps between the four sortable feed slots, all at the SAME speed.
  const STEEL_SLOTS=[.065,.20,.315,.565,.70,.815];
  
  
  // A 0.064--0.068 unit silhouette stays readable from front and 3q. These are
  // deliberately flat metal illustrations: cel shadow, lit inset and cut-edge gleam.
  

  function addBin(props,sg) {
    const x=-.10,z=sg*.43,col=sg===1?COPPER:BRASS,lit=U.mix(col,'#ffe5ab',.35);
    // The entire opening is on the worker's side (x <= -.004), beside the hip.
    // Separate walls sort against the arriving piece, leaving a genuinely open top.
    props.push(
      {piece:"objSortingBin",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[x,.01,z],size:[.21,.02,.22],col:'#426075'}}}},
      {piece:"objSortingBin",at:[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[x,.02,z],b:[x,.29,z],r:.017,col:'#526a79'}}}},
      {piece:"objSortingBin",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[x,.295,z],size:[.18,.01,.20],col:U.mix(col,'#233345',.60)}}}},
      {piece:"objSortingBin",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[x-.09,.385,z],size:[.012,.17,.20],col}}}},
      {piece:"objSortingBin",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[x+.09,.385,z],size:[.012,.17,.20],col}}}},
      {piece:"objSortingBin",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[x,.385,z-.10],size:[.18,.17,.012],col}}}},
      {piece:"objSortingBin",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[x,.385,z+.10],size:[.18,.17,.012],col}}}}
    );
    for(const s of [-1,1]){
      props.push({piece:"objSortingBin",at:[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[x-.09,.47,z+s*.10],b:[x+.09,.47,z+s*.10],r:.005,col:lit}}}},
        {piece:"objSortingBin",at:sg>0&&s>0?'handR':[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[x+s*.09,.47,z-.10],b:[x+s*.09,.47,z+.10],r:.005,col:lit}}}});
    }
  }
  F.define('sortline',{
    about:'pick copper and brass into side bins while steel rides past on the belt',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['front','3q'],
    pose(u,o){
      const t=TAU*2*u,scan=U.pulse(u,.10,.085)+U.pulse(u,.60,.085);
      const p=F.stand({dip:.010+.003*U.dip(u,4),width:.09,toe:0});
      p.root.z=.010*Math.sin(t);p.spine.lean=.065;p.spine.twist=.045*Math.sin(t-.4);
      p.head.nod=.24-.05*scan;p.head.turn=.17*Math.sin(t-.8)-.26*scan;
      p.breath=.45+.025*Math.sin(TAU*u+U.hash(o.seed||0,704));
      const r=F.solve(p),R=handAt(u,1),L=handAt(u,-1);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[
        // A shallow deck, not a solid cabinet: top .53, underside .48.
        {piece:"objConveyor",at:"handL",o:{component:"body",geometry:{"body":{type:'box',at:[.30,.505,0],size:[.24,.05,1.28],col:'#397a90',top:'#394f62'}}}}
      ];
      for(const z of [-.52,.52])p.props.push(
        {piece:"objConveyor",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[.36,.24,z],size:[.035,.48,.035],col:'#456b7b'}}}},
        {piece:"objConveyor",at:[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[.19,.012,z],b:[.43,.012,z],r:.012,col:'#456b7b'}}}}
      );
      for(let i=0;i<16;i++){
        const z=-HALF+SPEED*U.fract(i/16+u);
        p.props.push({piece:"objConveyor",at:[[0,0,0],[0,0,0],[0,0,0],"handL","handL","handL","handL","handL","handL","handR","handR","handR","handR","handR",[0,0,0],[0,0,0]][i],o:{component:"support",geometry:{"support":{type:'stick',a:[.19,TOP+.002,z],b:[.41,TOP+.002,z],r:.002,col:'#607d8a'}}}});
      }
      const scraps=[];
      for(let k=0;k<4;k++){
        const s=sortedPiece(u,k);scraps.push(s);
        p.props.push({piece:"objMetalScrap",at:[[0,0,0],"handL","handL",[0,0,0]][k],o:{component:"sortMetalChunk",geometry:{"sortMetalChunk":{type:'sortMetalChunk',...s,rim:false}}}});
      }
      STEEL_SLOTS.forEach((offset,j)=>{
        const s={id:4+j,at:[.29+(j%2)*.035,Y,-HALF+SPEED*U.fract(u+offset)],kind:j%4,col:j%2?DARK:STEEL,state:'belt',visible:true};
        scraps.push(s);p.props.push({piece:"objMetalScrap",at:[[0,0,0],"handL","handL","handR","handR","handR"][j],o:{component:"sortMetalChunk",geometry:{"sortMetalChunk":{type:'sortMetalChunk',...s,rim:false}}}});
      });
      addBin(p.props,-1);addBin(p.props,1);
      // Rib and steel wrap points are covered at both ends; feed enters under the hood.
      for(const z of [-.615,.615])p.props.push(
        {piece:"objConveyor",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[.30,.5825,z],size:[.27,.115,.15],col:'#438b9e',top:'#71b1bd'}}}}
      );
      p.meta={grips:{R,L},scraps,bins:{R:binAt(1),L:binAt(-1)},beltTop:TOP,
        pickup:[.20,.45,.70,.95],release:[.07,.32,.57,.82],landing:[0,.25,.5,.75]};
      return p;
    }
  });
})();
