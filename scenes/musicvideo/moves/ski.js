/* scenes/musicvideo/moves/ski.js [FIGURE move, Codex, 2026-12-04]: Four beats: parallel skis carve together, alternating poles touch on each beat and lift between. In place. opts: seed. 
   Objects-pack switch: props use shared EXPLAIN.obj* pieces. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};
  function grip(p,r,side,at,hint){const key='arm'+side,h=hint||[-.6,-.7,side==='R'?.8:-.8],q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}

  
  F.define('ski',{about:'parallel carving with soft knees and rhythmic pole plants',beats:4,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','front'],pose(u,o){
    const yaw=.34*Math.cos(U.TAU*2*u),p=F.stand({width:.115,toe:0,yaw,dip:.065});
    p.root.y+=.024;p.spine.lean=.23;p.spine.side=-.12*Math.cos(U.TAU*2*u);p.spine.twist=-.22*yaw;p.head.turn=-.6*yaw;p.head.tilt=.012*(U.hash(o.seed||0,1406)-.5);
    for(const key of ['legL','legR']){p[key].ik[1]+=.024;p[key].yaw=yaw;}
    const r=F.solve(p),props=[],grips={},tips={};
    for(const [side,sign] of [['L',-1],['R',1]]){
      const tip=V.rotY([.31,.005+.065*(side==='L'?Math.sin(U.TAU*u)**2:Math.cos(U.TAU*u)**2),sign*.29],yaw),at=V.add(tip,V.rotY([-.14,Math.sqrt(.56**2-.14**2),-sign*.055],yaw));
      // The lateral component is included in the rigid pole's length.
      at[1]=tip[1]+Math.sqrt(.56**2-.14**2-.055**2);
      grip(p,r,side,at);grips[side]=at;tips[side]=tip;
      props.push({piece:"objSkiPole",at:'hand'+side,o:{component:"shaft",geometry:{"shaft":{type:'stick',a:at,b:tip,r:.005,col:'#523c80'}}}},{piece:"objSkiPole",at:[0,0,0],o:{component:"basket",geometry:{"basket":{type:'plate',at:V.add(tip,[0,.018,0]),axis:[0,1,0],r:.025,th:.006,col:'#ef6a4c'}}}});
      const ankle=r['leg'+side].ankle;props.push({piece:"objSki",at:'ankle'+side,o:{component:"ski-ski",geometry:{"ski-ski":{type:'ski_ski',at:[ankle[0],.012,ankle[2]],yaw,col:sign>0?'#f05b70':'#20bfb3'}}}});
    }
    p.props=props;p.meta={grips,poleTips:tips,soleHeight:.024};return p;
  }});

})();
