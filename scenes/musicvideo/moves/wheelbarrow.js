/* scenes/musicvideo/moves/wheelbarrow.js [FIGURE move, Codex, 2026-12-04]: Two-beat travelling push (0.44 units); raised support legs and wheel rolling one revolution per cycle. opts: seed. */
// Shared source geometry uses library pieces; prop transforms traverse its points.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  function walking(u,D){
    const p=F.base();p.ground='fixed';p.root.x=D*u;p.root.y=.481+.005*Math.pow(Math.sin(TAU*u),2);p.root.z=.008*Math.sin(TAU*u);
    for(const [side,off,sg] of [['R',0,1],['L',.5,-1]]){
      const v=U.fract(u-off),home=.28*D+(side==='L'?(u<.5?-D/2:D/2):0),t=U.seg(v,.60,1);
      p['leg'+side].ik=[home+D*U.smooth(t),F.ANKLE+.055*Math.pow(Math.sin(Math.PI*t),1.5),sg*.065];
      p['leg'+side].from='floor';p['leg'+side].foot=0;p['leg'+side].toe=0;
    }
    p.hips.roll=-.018*Math.sin(TAU*u);return p;
  }
  const D=.44,WHEEL=D/TAU;
  
  F.define('wheelbarrow',{about:'lean into a loaded wheelbarrow and push with the support legs lifted',beats:2,accent:[0,.5],hold:null,travel:D,views:['side','3q'],
    pose(u,o){
      const p=walking(u,D);p.spine.lean=.15;p.head.nod=.08;p.breath=.45+.025*Math.sin(TAU*u+U.hash(o.seed||0,1312));
      const x=p.root.x,R=[x+.235,.575,.145],L=[x+.235,.575,-.145],r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      const wheel=[x+.82,WHEEL,0],bucket=[x+.59,.33,0],angle=-TAU*u;
      p.props=[{piece:"objWheelbarrow",at:[0,0,0],o:{component:"wheelbarrow-bucket",geometry:{["wheelbarrow-bucket"]:{type:'wheelbarrow_bucket',at:bucket}}}},
        {piece:"objWheelbarrow",at:[0,0,0],o:{component:"disc",geometry:{["disc"]:{type:'plate',at:wheel,axis:[0,0,1],r:WHEEL,th:.035,col:'#374d72',ring:'#8bb6c5'}}}},
        {piece:"objWheelbarrow",at:[0,0,0],o:{component:"disc",geometry:{["disc"]:{type:'plate',at:V.add(wheel,[0,0,.019]),axis:[0,0,1],r:WHEEL*.62,th:.005,col:'#e2b15a',ring:'#f8da88'}}}}];
      for(const sg of [-1,1]){
        const h=sg===1?R:L,end=[x+.83,WHEEL+.015,sg*.04],axis=V.norm(V.sub(end,h));
        p.props.push({piece:"objWheelbarrow",at:sg<0?'handL':'handR',o:{component:"support",geometry:{["support"]:{type:'stick',a:V.addk(h,axis,-.045),b:end,r:.013,col:'#4c9ea5'}}}},
          {piece:"objWheelbarrow",at:sg<0?'handL':'handR',o:{component:"support",geometry:{["support"]:{type:'stick',a:V.addk(h,axis,-.045),b:V.addk(h,axis,.055),r:.018,col:'#6751a0'}}}},
          {piece:"objWheelbarrow",at:[0,0,0],o:{component:"support",geometry:{["support"]:{type:'stick',a:[x+.48,.34,sg*.12],b:[x+.43,.13,sg*.12],r:.012,col:'#4c9ea5'}}}});
      }
      for(let j=0;j<4;j++){const a=angle+j*TAU/4;p.props.push({piece:"objWheelbarrow",at:[0,0,0],o:{component:"support",geometry:{["support"]:{type:'stick',a:V.add(wheel,[0,0,.025]),b:V.add(wheel,[WHEEL*.58*Math.cos(a),WHEEL*.58*Math.sin(a),.025]),r:.004,col:'#f5d995'}}}});}
      p.meta={grips:{R,L},wheel,wheelRadius:WHEEL,supportBottom:.118};return p;
    }});

})();
