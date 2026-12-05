/* scenes/musicvideo/moves/weighscale.js [FIGURE move, Codex, 2026-12-04]: Place, wait, read, remove and return the sample over four beats; opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';

  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  const ease=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const windowAt=(u,a,b,c,d)=>ease(u,a,b)*(1-ease(u,c,d));
  function grip(p,r,side,at,shape='fist') {
    const key='arm'+side,h=[-.55,-.7,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:shape});
  }
  function body(u,o,lean=.055) {
    const p=F.stand({width:.078,toe:0,dip:.008});
    p.spine.lean=lean;p.head.nod=.24;
    p.breath=.4+.035*Math.sin(TAU*u+TAU*U.hash(o.seed||0,1601));
    return p;
  }
  function bench(top=.55) {
    return [{piece:'objWorkbench',at:'handL',o:{component:'top',geometry:{'top':{type:'box',at:[.30,top-.018,-.02],size:[.30,.036,.48],col:'#417ba8',top:'#70bacb'}}}},
      ...[-.215,.175].map(z=>({piece:'objWorkbench',at:[0,0,0],o:{component:'top',geometry:{'top':{type:'box',at:[.405,(top-.036)/2,z],size:[.025,top-.036,.025],col:'#376184'}}}}))];
  }
  const stick=(a,b,r,col)=>({type:'stick',a,b,r,col});

  F.define('weighscale',{
    about:'place a sample, wait for the glowing bar, read it and remove it',
    beats:4,accent:[.25,.75],hold:[.48,.60],travel:0,views:['3q','side'],
    pose(u,o){
      const p=body(u,o,.065),down=windowAt(u,.05,.25,.75,.94),read=windowAt(u,.29,.43,.60,.72);
      p.head.nod=.22+.19*read;p.spine.lean+=.045*read;
      const rest=[.16,.68,.155],dish=[.28,.635,-.015],at=V.lerp(rest,dish,down);
      at[1]+=.045*Math.sin(Math.PI*down);
      const take=1-windowAt(u,.25,.33,.66,.75),contact=V.add(at,[-.009,.016,.025]);
      const R=V.lerp([.17,.70,.18],contact,take),L=[.105,.575,-.15],r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L,'open');
      const fill=ease(u,.28,.48)*(1-ease(u,.76,.9));
      p.props=[...bench(.54),
        {piece:'objScale',at:'handL',o:{component:'body',geometry:{'body':{type:'box',at:[.29,.57,-.035],size:[.20,.06,.21],col:'#7360bd',top:'#a18cda'}}}},
        {piece:'objScale',at:'handL',o:{component:'disc',geometry:{'disc':{type:'plate',at:[.28,.607,-.015],axis:[0,1,0],r:.071,th:.012,col:'#d5e4ee'}}}},
        {piece:'objSample',at:'handR',o:{component:'detail',geometry:{'detail':{type:'ball',at,r:.020,col:'#f4a842'}}}},
        {piece:'objScale',at:'handR',o:{component:'body',geometry:{'body':{type:'box',at:[.29,.571,.074],size:[.12,.025,.006],col:'#2e4565'}}}},
        {piece:'objScale',at:'handR',o:{component:'body',geometry:{'body':{type:'box',at:[.235+.055*fill,.571,.079],size:[.11*Math.max(.001,fill),.014,.003],col:'#73edb3'}}}},
        {piece:'objScale',at:'handR',o:{component:'glow',geometry:{'glow':{type:'glow',at:[.29,.57,.08],r:.045,col:'#6ef8b4',a:.25*fill}}}}];
      p.meta={grips:{L,R},sample:at,sampleGrip:contact,attached:take===1,dish,fill};return p;
    }
  });
})();
