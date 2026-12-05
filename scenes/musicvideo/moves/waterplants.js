/* scenes/musicvideo/moves/waterplants.js [FIGURE move, Codex, 2026-12-04]: Eight beats: pour into one pot, level the can, move to the other and pour again. opts: seed. */
// Shared objects switch: mapped props use EXPLAIN.obj*; legacy-dependent props retained where required.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  function point(at,a,v){const c=Math.cos(a),s=Math.sin(a);return V.add(at,[c*v[0]-s*v[1],s*v[0]+c*v[1],v[2]]);}
  
  F.define('waterplants',{about:'tip a watering can over two plants and level it between pours',beats:8,accent:[.125,.625],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const shift=U.smooth(U.seg(u,.36,.48))*(1-U.smooth(U.seg(u,.86,.98))),z=U.lerp(-.065,.19,shift);
      const pour=U.smooth(U.seg(u,.04,.125))*(1-U.smooth(U.seg(u,.29,.36)))+U.smooth(U.seg(u,.54,.625))*(1-U.smooth(U.seg(u,.79,.86)));
      const tilt=-.65*pour,R=[.185,.62,z],p=F.stand({width:.09,dip:.014,toe:0});
      p.spine.lean=.07+.025*pour;p.spine.twist=.06*(shift-.5);p.head.nod=.34;p.head.turn=.18*(shift-.5);
      p.breath=.42+.025*Math.sin(TAU*u+U.hash(o.seed||0,1307));const r=F.solve(p);grip(p,r,'R',R);
      p.armL.swing=-.10;p.armL.bend=.18;p.armL.hand='open';
      p.props=[{piece:'objWateringCan',at:'handR',o:{component:'body',geometry:{'body':{type:'waterplants_can',at:R,tilt}}}}];
      for(const zz of [-.065,.19]){
        const c=[.41,.075,zz];p.props.push({piece:'objPottedPlant',at:[0,0,0],o:{component:'block',geometry:{'block':{type:'block',at:c,axis:[0,1,0],len:.035,r:.052,col:'#e67a53',face:'#8b583e'}}}},
          {piece:'objPottedPlant',at:[0,0,0],o:{component:'disc',geometry:{'disc':{type:'plate',at:[.41,.142,zz],axis:[0,1,0],r:.065,th:.006,col:'#705044',ring:'#ee9b5a'}}}},
          {piece:'objPottedPlant',at:[0,0,0],o:{component:'support',geometry:{'support':{type:'stick',a:[.43,.145,zz-.015],b:[.43,.31,zz-.015],r:.006,col:'#469f59'}}}});
        for(let j=0;j<5;j++){const sg=j%2?1:-1,y=.19+j*.022;
          p.props.push({piece:'objPottedPlant',at:[0,0,0],o:{component:'support',geometry:{'support':{type:'stick',a:[.43,y,zz-.015],b:[.43+sg*.045,y+.035,zz-.025],r:.012,col:j%2?'#63c264':'#3fa85c'}}}},
            {piece:'objPottedPlant',at:[0,0,0],o:{component:'disc',geometry:{'disc':{type:'plate',at:[.43+sg*.05,y+.035,zz-.025],axis:[.25,.4,1],r:.026,th:.004,col:j%2?'#82d967':'#49b579'}}}});}
      }
      const spout=point(R,tilt,[.15,-.02,0]),target=[.38,.148,z+.025];
      for(let j=0;j<12;j++){
        const t=U.fract(j/12+u*24),at=V.lerp(spout,target,t);at[0]+=.055*Math.sin(Math.PI*t);
        p.props.push({piece:'objWaterDrops',at:j<5?'handR':[0,0,0],o:{component:'glow',geometry:{'glow':{type:'glow',at,r:.008,a:.65*pour*Math.sin(Math.PI*t),col:'#9eeaff'}}}});
      }
      p.meta={grips:{R},spout,waterTarget:target,pour};return p;
    }});

})();
