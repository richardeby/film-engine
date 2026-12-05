/* scenes/musicvideo/moves/chopveg.js [FIGURE move, Codex, 2026-12-04]: Two beat rocking knife, tip planted on board; curled guide hand feeds the vegetable and slices gather. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  function table(x=.29,y=.55,z=0,w=.50) {
    return [{piece:"objCounter",at:"handL",o:{component:"top",geometry:{"top":{type:'box',at:[x,y-.018,z],size:[.29,.036,w],col:'#3b8d9c',top:'#78bfc5'}}}},
      ...[-1,1].map(s=>({piece:"objCounter",at:[0,0,0],o:{component:"top",geometry:{"top":{type:'box',at:[x+.10,(y-.036)/2,z+s*(w/2-.025)],size:[.025,y-.036,.025],col:'#416a89'}}}}))];
  }
  
  F.define('chopveg',{about:'rock the knife on each beat while curled fingers feed the vegetables',beats:2,accent:[0,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const v=U.fract(2*u),lift=.5-.5*Math.cos(TAU*v),feed=U.smooth(U.seg(v,0,.58));
      const p=F.stand({width:.08,dip:.009,toe:0});p.spine.lean=.085+.012*U.dip(u,2);p.head.nod=.32;
      p.breath=.42+.02*Math.sin(TAU*u+U.hash(o.seed||0,1303));
      const R=[.185,.61+.075*lift,.105],L=[.245,.604,-.07-.025*feed+.025*U.smooth(U.seg(v,.7,1))],tip=[.355,.570,.105];
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=table();p.props.push({piece:"objChoppingBoard",at:"handL",o:{component:"body",geometry:{"body":{type:'box',at:[.28,.56,0],size:[.25,.02,.34],col:'#ce8b49',top:'#efbd70'}}}},
        {piece:"objCarrot",at:"handL",o:{component:"support",geometry:{"support":{type:'stick',a:[.28,.589,-.135],b:[.28,.589,.10],r:.016,col:'#64ba4e'}}}},
        {piece:"objKnife",at:"handR",o:{component:"blade",geometry:{"blade":{type:'chopveg_knife',tip,grip:R}}}});
      for(let j=0;j<8;j++){
        const z=.13+(j%3)*.029,x=.265+Math.floor(j/3)*.025;
        // The newest cut slides from the blade into the pile; other slices remain.
        const at=j===0?[.28,.589,U.lerp(.108,.16,U.smooth(U.seg(v,0,.4))*(1-U.smooth(U.seg(v,.82,.90))))]:[x,.587+Math.floor(j/5)*.012,z];
        const radius=j===0?.015*(1-U.smooth(U.seg(v,.65,.82))*(1-U.smooth(U.seg(v,.92,1)))):.015;
        p.props.push({piece:"objCarrot",at:"handR",o:{component:"disc",geometry:{"disc":{type:'plate',at,axis:[0,0,1],r:radius+.0001,th:.008,col:'#9ad865',ring:'#d2ee89'}}}});
      }
      p.meta={grips:{R,L},knifeTip:tip,boardTop:.57};return p;
    }});

})();
