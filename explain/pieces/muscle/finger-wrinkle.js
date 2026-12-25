/* One retained fingertip: nerve, vessel, fluid, then inward pad folds.
   Shared transformation and mover; schematic anatomy and teaching time.
   The proposed pore trigger is always qualified. Muscle ledger W001-W013. */
(function(){
  'use strict';
  const E=window.EXPLAIN,K=E.kit,H=E.pageKit,M=E.motion,F=window.FLAT,C=F.C;
  const SKIN=H.mix(H.mix(C.text,C.amber,.45),C.navy,.20);
  const PULP=H.mix(SKIN,C.navy,.5),BONE=H.mix(C.text,C.amberCore,.35);
  const ROSE=H.mix(H.mix(C.text,C.coral,.55),C.navy,.06);
  const WATER=H.mix(C.navy,C.blue,.22);
  const SPACES=[125,260,395,530,665,800,935];
  const FOLDS=[462.5,597.5,732.5,867.5];
  const NERVE=[[44,340],[750,340],[750,410]];
  const BRANCH=[[327,340],[327,578]];
  const SIGNAL=[[327,572],[327,340],[750,340],[750,410]];
  const stages=[
    {label:'Nerve at rest',transition:'Nerve responds'},
    {label:'Nerve responds',transition:'Vessel tightens'},
    {label:'Vessel tightens',transition:'Fluid shrinks; skin folds'},
    {label:'Less fluid inside, so the skin folds.'}
  ];
  // Authored beats map to the shared component's three changes. The pore and
  // signal are consecutive inside change one; fluid and skin inside change three.
  const beats=[0,.6,4.8,4.8,7.4,7.4,13,16];
  const clock=[0,2,14/3,20/3,28/3,34/3,14,16];
  function beatTime(t){let i=0;while(i<beats.length-2&&t>beats[i+1])i++;
    return F.lerp(clock[i],clock[i+1],F.seg(t,beats[i],beats[i+1]));}
  const padY=x=>x<=880?610:400+210*Math.sqrt(Math.max(0,1-((x-880)/250)**2));
  // These are retained anatomical contours, with ridges pinned to the original
  // surface. Only the four valleys move inward; the upper contour stays fixed.
  function pad(x,p){let dip=0;
    for(const center of FOLDS)if(Math.abs(x-center)<45)
      dip=54*p*Math.cos(Math.PI*(x-center)/90)**2;
    return padY(x)-dip;
  }
  function lower(p,end=1130){const a=[];
    for(let x=40;x<end;x+=2.5)a.push([x,pad(x,p)]);
    a.push([end,pad(end,p)]);return a;}
  const upper=[[40,190],...Array.from({length:65},(_,i)=>{
    const a=-Math.PI/2+i*Math.PI/128;return [880+250*Math.cos(a),400+210*Math.sin(a)];
  })];
  function draw(ctx,V,options={}){H.draw(ctx,V,options,o=>{
    H.title(ctx,o,'A fingertip in water');
    M.transformation(ctx,beatTime(o.clock),{duration:16,hold:2,ease:'linear',stages,draw(c,s){
      const progress=i=>s.from>i?1:s.from===i&&s.to>i?s.p:0;
      const nerve=progress(0),tight=progress(1),pulp=progress(2);
      const drop=F.seg(nerve,0,2/4.2),signal=F.seg(nerve,2/4.2,1);
      const fluid=F.seg(pulp,0,2.6/5.6),fold=F.seg(pulp,2.6/5.6,1);
      const scale=F.lerp(1,Math.SQRT1_2,fluid);
      const bottom=lower(fold),edge=lower(fold,1129.95);
      // The skin band thins to the width of the upper edge around the tip.
      const band=x=>F.lerp(26,3,F.smooth(F.seg(x,1000,1129)));
      H.stage(c,o,o.clock<2.6?'1. Water probably sets off a nerve':
        o.clock<4.8?'2. The nerve sends a signal':
        o.clock<7.4?'3. The blood vessel tightens':
        o.clock<10?'4. The soft tissue loses fluid':
        o.clock<13?'5. The skin folds':'Less fluid inside, so the skin folds.');
      H.part(c,o,'water','region',hot=>{
        K.box(c,{x:32,y:166,w:1216,h:490,radius:12,fill:hot||WATER,stroke:null});
        K.path(c,{points:[[33,166],[1247,166]],stroke:hot||C.blueLt,width:3});
      });
      H.part(c,o,'fingertip','pulp',hot=>K.path(c,{
        points:[...upper,...bottom.slice().reverse()],closed:true,fill:hot||PULP,stroke:null}));
      H.part(c,o,'upper-edge','edge',hot=>K.path(c,{points:upper,stroke:hot||SKIN,width:4}));
      H.part(c,o,'bone','bone',hot=>K.path(c,{points:[[72,258],[817,258]],
        stroke:hot||BONE,width:64,cap:'round'}));
      H.part(c,o,'nail','nail',hot=>K.path(c,{
        points:[[795,196],[880,196],[920,199],[960,208],[994,220],[1022,237],
          [1014,253],[986,237],[953,225],[916,217],[880,213],[795,213]],
        closed:true,fill:hot||C.textDim,stroke:null}));
      const thickness=F.lerp(60,24,tight);
      H.part(c,o,'blood-vessel','vessel',hot=>K.box(c,{
        x:40,y:410-thickness/2,w:840,h:thickness,radius:thickness/2,fill:hot||ROSE,stroke:null}));
      for(let i=0;i<SPACES.length;i++)H.part(c,o,'fluid-'+(i+1),'fluid',hot=>K.marker(c,{
        x:SPACES[i],y:535,rx:55*scale,ry:35*scale,fill:hot||C.blueLt,stroke:null}));
      H.part(c,o,'nerve','nerve',hot=>{
        K.path(c,{points:NERVE,stroke:hot||C.blueLt,width:7,cap:'round'});
        K.path(c,{points:BRANCH,stroke:hot||C.blueLt,width:7,cap:'round'});
      });
      H.part(c,o,'pad-skin','skin',hot=>{
        K.path(c,{points:[...edge,...edge.map(([x,y])=>[x,y-band(x)]).reverse()],
          closed:true,fill:hot||SKIN,stroke:null});
        K.path(c,{points:edge,stroke:hot||SKIN,width:4});
      });
      FOLDS.forEach((center,i)=>H.part(c,o,'fold-'+(i+1),'edge',hot=>{
        const points=Array.from({length:37},(_,j)=>{
          const x=center-45+j*2.5;return [x,pad(x,fold)];
        });
        K.path(c,{points,stroke:hot||(fold>0?C.coral:SKIN),width:hot?11:6,cap:'round'});
      }));
      H.part(c,o,'sweat-pore','channel',hot=>{
        K.path(c,{points:[[327,612],[327,582]],stroke:hot||WATER,width:20,cap:'butt'});
        for(const x of [316,338])K.path(c,{points:[[x,610],[x,584]],stroke:hot||C.textDim,width:2});
      });
      H.part(c,o,'water-drop','water',hot=>{
        const q=M.moverPoint([[327,638],[327,594]],drop);
        K.path(c,{points:[[q[0],q[1]-20],[q[0]-13,q[1]+2],[q[0]-14,q[1]+10],
          [q[0]-9,q[1]+17],[q[0],q[1]+20],[q[0]+9,q[1]+17],[q[0]+14,q[1]+10],[q[0]+13,q[1]+2]],
          closed:true,fill:hot||(o.clock>=.6&&o.clock<2.6?C.amber:C.blueLt),stroke:null});
      });
      // A persistent resting mark becomes the signal in flight. Its ink is
      // unowned, as required for shared mechanism movers, and is not a part.
      if(o.clock>=2.6&&o.clock<4.8)M.mover(c,o.clock,{
        start:2.6,end:4.8,path:SIGNAL,ease:'linear',diameter:28,echoes:5,trail:.25});
      else M.mover(c,o.clock,{point:M.moverPoint(SIGNAL,signal),diameter:28,
        echoes:0,color:C.blueLt,outline:C.navy});
      H.part(c,o,'probably','label',hot=>H.text(c,'probably through a sweat pore',365,648,{color:hot||C.text}));
      H.part(c,o,'bone-name','label',hot=>H.text(c,'bone',112,271,{color:hot||C.ink}));
      H.part(c,o,'nail-name','label',hot=>H.text(c,'nail',1050,225,{color:hot||C.text}));
      H.part(c,o,'nerve-name','label',hot=>H.text(c,'nerve',112,321,{color:hot||C.text}));
      H.part(c,o,'vessel-name','label',hot=>H.text(c,'blood vessel',899,422,{color:hot||C.text}));
      H.part(c,o,'fluid-name','label',hot=>H.text(c,'fluid',530,489,{color:hot||C.text}));
      H.part(c,o,'skin-name','label',hot=>H.text(c,'skin',1010,642,{color:hot||C.text}));
      H.part(c,o,'skin-link','leader',hot=>K.path(c,{
        points:[[1012,613],[984,padY(984)]],stroke:hot||C.textDim,width:2}));
    }});
    H.note(ctx,o,'Schematic. Sizes and timing are simplified.');
  });}
  K.register('muscleFingerWrinkle',{draw},{prefix:'muscle'});
})();
