/* scenes/musicvideo/moves/pointer.js [FIGURE move, Codex, 2026-12-04]: Tap three plain marks on a far-side board, then turn and open the free hand to the audience. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  // Solve to the fist centre, then retract along the solved forearm: exact grip.
  function grip(p,r,side,at,hint) {
    const key='arm'+side,h=hint||[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});
  }


  // The board has its own type so this move loads without whiteboard.js.
  if(!F.PROPS.pointerDiagram)F.PROPS.pointerDiagram={pts:['at'],draw(ctx,it,X,pass){
    if(pass==='rim')return;
    const a=it.at;
    for(const [dx,dy,col] of [[-.1,.07,'#efaa53'],[.07,.025,'#4bbab7'],[-.03,-.07,'#a47cda']]){
      F.PROPS.stick.draw(ctx,{a:V.add(a,[dx-.035,dy,.019]),b:V.add(a,[dx+.035,dy+.014,.019]),r:.008,col},X,pass);
    }
  }};
  const spots=[[.14,.91,-.22],[.31,.865,-.22],[.21,.77,-.22]];
  const K=[{u:0,i:0,a:0},{u:.08,i:0,a:0},{u:.25,i:1,a:0},{u:.33,i:1,a:0},
    {u:.5,i:2,a:0},{u:.57,i:2,a:0},{u:.75,i:1,a:1},{u:.86,i:1,a:1},{u:1,i:0,a:0}].map(k=>({...k,stop:true}));
  F.define('pointer',{
    about:'tap three places on a board, then open a hand to the audience',
    beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const audience=U.track(K,u,'a'),i=U.track(K,u,'i'),j=Math.min(1,Math.floor(i));
      const tap=U.pulse(u,0,.07)+U.pulse(u,.25,.07)+U.pulse(u,.5,.07);
      const tip=V.lerp(spots[j],spots[j+1],i-j);tip[2]+=.012*(1-tap)+.13*audience;
      const p=F.stand({dip:.01,width:.08,toe:0});
      p.spine.twist=-.24+.37*audience;p.head.turn=-.48+1.05*audience;p.head.nod=.045;
      p.breath=.45+.025*Math.sin(TAU*u+U.hash(o.seed||0,707));
      const R=V.add(tip,[-.055,-.13,.14]),r=F.solve(p);grip(p,r,'R',R);
      const L=V.lerp([.10,.56,-.14],[.23,.70,-.13],audience);grip(p,r,'L',L);
      p.armL.hand='open';p.armL.fingers=[1,.4,-.1];
      p.props=[
        {type:'box',at:[.24,.84,-.245],size:[.42,.34,.028],col:'#6572b7',top:'#cfdaee',depth:.02},
        {type:'box',at:[.24,.84,-.227],size:[.39,.31,.006],col:'#f0f5e7',top:'#ffffff',depth:.015},
        {type:'pointerDiagram',at:[.24,.84,-.245]},
        {type:'stick',a:[.08,.013,-.255],b:[.08,.76,-.255],r:.013,col:'#5c7096'},
        {type:'stick',a:[.40,.013,-.255],b:[.40,.76,-.255],r:.013,col:'#5c7096'},
        {piece:'objPointer',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:V.addk(R,V.norm(V.sub(R,tip)),.025),b:tip,r:.004,col:'#e7bb69'}}}},
        {piece:'objPointer',at:'handR',o:{component:'detail',geometry:{'detail':{type:'ball',at:tip,r:.008,col:'#f4bb59'}}}}
      ];p.meta={grips:{R},pointerTip:tip};return p;
    }
  });

})();
