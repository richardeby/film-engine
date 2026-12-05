/* scenes/musicvideo/moves/swingset.js [FIGURE move, Codex, 2026-12-04]: A four-beat
   pendulum with a tilted seat, exact chain grips and forward leg pumps. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const rot=(v,a)=>[v[0]*Math.cos(a)-v[1]*Math.sin(a),v[0]*Math.sin(a)+v[1]*Math.cos(a),v[2]];
  
  F.define('swingset',{
    about:'pump the legs and lean back as a playground swing arcs forward',
    beats:4,accent:[.25,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const s=Math.sin(U.TAU*u),angle=.40*s,seat=[1.24*Math.sin(angle),1.65-1.24*Math.cos(angle),0];
      const p=F.base();p.ground='fixed';const root=V.add(seat,rot([0,.085,0],angle));
      p.root.x=root[0];p.root.y=root[1];p.spine.lean=-angle;p.head.nod=.04-.08*s;
      p.breath=.42+.03*U.hash(o.seed||0,2202);
      for(const key of ['legL','legR'])Object.assign(p[key],{swing:1.25+.20*s,bend:1.25-.95*s,spread:.08,foot:-.12,toe:0});
      const r=F.solve(p),grips={};
      p.props=[{piece:"objSwingSet",at:"pelvis",o:{component:"swingset-seat",geometry:{"swingset-seat":{type:'swingset_seat',at:seat,angle}}}}];
      for(const [side,sg] of [['L',-1],['R',1]]){
        const a=V.add(seat,rot([0,.015,sg*.16],angle)),top=[0,1.65,sg*.16],h=V.lerp(a,top,.24),pole=[-.55,-.45,sg*.7];
        const q=F.ik(r['arm'+side].sh,h,F.BONES.upper,F.BONES.fore+F.HAND,pole);
        Object.assign(p['arm'+side],{ik:V.addk(h,V.norm(V.sub(q.mid,h)),F.HAND),from:'floor',elbow:pole,hand:'fist'});grips[side]=h;
        p.props.push({piece:"objSwingSet",at:"pelvis",o:{component:"support",geometry:{"support":{type:'stick',a,b:top,r:.004,col:'#b9def4'}}}});
      }
      for(const x of [-.65,.65])p.props.push({piece:"objSwingSet",at:[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[x,.025,-.43],b:[x,1.65,-.43],r:.025,col:'#28b8a7'}}}});
      p.props.push({piece:"objSwingSet",at:[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[-.65,1.65,-.43],b:[.65,1.65,-.43],r:.03,col:'#37d7bb'}}}},
        {piece:"objSwingSet",at:[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:[0,1.65,-.43],b:[0,1.65,.20],r:.025,col:'#37d7bb'}}}});
      p.meta={grips,seat,seatTop:V.add(seat,rot([0,.015,0],angle))};return p;
    }
  });
})();
