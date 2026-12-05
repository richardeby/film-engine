/* scenes/musicvideo/moves/beakerswirl.js [FIGURE move, Codex, 2026-12-04]: Pick up, swirl, inspect, set down and rest; liquid tilts with the swirl; opts: seed. */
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
    return [{piece:'objWorkbench',at:'handR',o:{component:'top',geometry:{'top':{type:'box',at:[.30,top-.018,-.02],size:[.30,.036,.48],col:'#417ba8',top:'#70bacb'}}}},
      ...[-.215,.175].map(z=>({piece:'objWorkbench',at:[0,0,0],o:{component:'top',geometry:{'top':{type:'box',at:[.405,(top-.036)/2,z],size:[.025,top-.036,.025],col:'#376184'}}}}))];
  }
  const stick=(a,b,r,col)=>({type:'stick',a,b,r,col});

  // A rounded glass silhouette with a shaded side, liquid and a narrow highlight.
  // 'at' is the neck grip; all dimensions are in figure units.
  function glass(ctx,it,X,flask) {
    const c=X.p(it.at),axis=it.axis||[0,1,0],d=X.p.dir(axis),len=Math.hypot(d[0],d[1])||1;
    const up=[d[0]/len,d[1]/len],side=[-up[1],up[0]],s=X.px;
    const q=(x,y)=>[c[0]+s*(side[0]*x+up[0]*y*len),c[1]+s*(side[1]*x+up[1]*y*len)];
    const outline=flask?[[-.015,.025],[.015,.025],[.015,-.025],[.059,-.110],[.054,-.137],[-.054,-.137],[-.059,-.110],[-.015,-.025]]:
      [[-.014,.025],[.014,.025],[.014,-.112],[.009,-.13],[-.009,-.13],[-.014,-.112]];
    const path=()=>{ctx.moveTo(...q(...outline[0]));for(let j=1;j<outline.length;j++)ctx.lineTo(...q(...outline[j]));ctx.closePath();};
    ctx.fillStyle='#438fae';ctx.beginPath();path();ctx.fill();
    ctx.save();ctx.beginPath();path();ctx.clip();
    ctx.fillStyle='#a2dfeb';ctx.beginPath();ctx.moveTo(...q(-.045,.03));ctx.lineTo(...q(.009,.03));ctx.lineTo(...q(.045,-.15));ctx.lineTo(...q(-.06,-.15));ctx.closePath();ctx.fill();
    const w=flask?.07:.017,y=flask?-.078:-.055,tilt=it.tilt||0;
    ctx.fillStyle=U.mix(it.col||'#d85ac7','#ffe3a5',it.glow||0);ctx.beginPath();
    ctx.moveTo(...q(-w,y-tilt));ctx.lineTo(...q(w,y+tilt));ctx.lineTo(...q(w,-.15));ctx.lineTo(...q(-w,-.15));ctx.closePath();ctx.fill();
    ctx.strokeStyle='#e2fbef';ctx.lineWidth=.0025*s;ctx.lineCap='round';ctx.beginPath();
    ctx.moveTo(...q(flask?-.029:-.008,-.073));ctx.lineTo(...q(flask?-.042:-.008,-.105));ctx.stroke();
    ctx.restore();
    ctx.strokeStyle='#d4f7ef';ctx.lineWidth=.0035*s;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...q(-.014,.025));ctx.lineTo(...q(.014,.025));ctx.stroke();
  }

  F.PROPS.beakerswirl_flask={pts:['at'],draw(ctx,it,X,pass){if(pass==='fill')glass(ctx,it,X,true);}};
  F.define('beakerswirl',{
    about:'swirl a flask by its neck, lift it to inspect the liquid and set it down',
    beats:4,accent:[.25,.5,.75],hold:[.53,.63],travel:0,views:['side','3q'],
    pose(u,o){
      const up=windowAt(u,.03,.15,.68,.86),check=windowAt(u,.40,.52,.63,.75),
        swirl=windowAt(u,.12,.2,.38,.46),a=TAU*8*u,p=body(u,o,.065-.035*check);
      p.head.nod=.29-.34*check;p.head.turn=.08*check;
      const rest=[.25,.687,.04],R=V.lerp(rest,[.22,.735,.12],up);
      const checkAt=[.235,.85,.075];for(let j=0;j<3;j++)R[j]=U.lerp(R[j],checkAt[j],check);
      R[0]+=.015*Math.cos(a)*swirl;R[2]+=.015*Math.sin(a)*swirl;
      const L=[.10,.57,-.15],r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L,'open');
      const axis=V.norm([.10*Math.cos(a)*swirl,1,.10*Math.sin(a)*swirl]);
      p.props=[...bench(.55),{type:'beakerswirl_flask',at:R,axis,tilt:.014*Math.sin(a)*swirl,col:'#f39c42',glow:.08*check}];
      p.meta={grips:{L,R},flaskNeck:R,flaskBottom:V.addk(R,axis,-.137),rest};return p;
    }
  });
})();
