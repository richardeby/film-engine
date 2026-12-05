/* scenes/musicvideo/moves/fishing.js [FIGURE move, Codex, 2026-12-04]: Eight-beat fishing cast.
   Rod behind the shoulder, cast on beat three, bobber flight, settle and circle the reel home. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,T=U.TAU,N=20;
  const K=[{u:0,x:.16,y:.65,a:.35},{u:.125,x:-.04,y:.76,a:2.45},{u:.19,x:-.04,y:.76,a:2.45},
    {u:.25,x:.19,y:.69,a:.10},{u:.34,x:.16,y:.65,a:.35},{u:.85,x:.16,y:.65,a:.35},{u:1,x:.16,y:.65,a:.35}].map(k=>({...k,stop:true}));
  F.define('fishing',{
    about:'bring the rod back, cast a bobber forward on the beat and reel it home',
    beats:8,accent:[.25],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const a=U.track(K,u,'a'),R=[U.track(K,u,'x'),U.track(K,u,'y'),.23],axis=[Math.cos(a),Math.sin(a),0];
      const cast=U.bump(u,.25,.12),reel=U.smooth(U.seg(u,.38,.46))*(1-U.smooth(U.seg(u,.88,.96)));
      const p=F.stand({toe:0,width:.09,stagger:.06,dip:.015+.014*cast});
      p.spine.lean=.04+.10*cast;p.spine.twist=.12*U.bump(u,.15,.12);p.head.nod=-.04+.08*reel;
      p.breath=.4+.025*U.hash(o.seed||0,10012);
      const center=V.add(R,[-.015,-.035,-.025]);
      const crank=V.add(center,[-.025+.018*reel*Math.cos(T*6*u),.018*reel*Math.sin(T*6*u),-.055]);
      const release=U.smooth(U.seg(u,.02,.10))*(1-U.smooth(U.seg(u,.30,.40)));
      const L=V.lerp(crank,[.14,.57,-.10],release);
      const r=F.solve(p);
      for(const [s,at] of [['R',R],['L',L]]){const h=[-1,-.4,s==='R'?1.6:-1],key='arm'+s;
        const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
        Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
      const flex=.065*U.bump(u,.235,.055)-.04*U.bump(u,.29,.055),rod=[];
      for(let i=0;i<=8;i++){const t=i/8;rod.push(V.add(V.addk(R,axis,.66*t),[-Math.sin(a)*flex*t*t,Math.cos(a)*flex*t*t,0]));}
      const tip=rod[8],home=V.add(tip,[.035,-.32,0]),out=[1.05,.075,.18];
      let bobber=home,flight=0;
      if(u>=.25&&u<.43){flight=U.seg(u,.25,.43);const f=.065*U.bump(.25,.235,.055)-.04*U.bump(.25,.29,.055);
        const start=[.19+.66*Math.cos(.10)-Math.sin(.10)*f+.035,.69+.66*Math.sin(.10)+Math.cos(.10)*f-.32,.23];
        bobber=V.lerp(start,out,U.smooth(flight));bobber[1]+=.38*Math.sin(Math.PI*flight);}
      else if(u>=.43&&u<.52)bobber=out;
      else if(u>=.52){const t=U.smooth(U.seg(u,.52,.95));bobber=V.lerp(out,home,t);}
      const props=[];
      for(let i=0;i<8;i++)props.push({piece:"objFishingRod",at:i < 4 ? 'handR' : [0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:rod[i],b:rod[i+1],r:.007-.0006*i,col:i%2?'#54bfc9':'#438cae'}}}});
      props.push({piece:"objFishingRod",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a:V.addk(R,axis,-.07),b:V.addk(R,axis,.06),r:.014,col:'#b98955'}}}},
        {piece:"objFishingRod",at:"handR",o:{component:"disc",geometry:{"disc":{type:'plate',at:center,axis:[0,0,1],r:.032,th:.035,col:'#9e6ab9',ring:'#e3a8d1'}}}},
        {piece:"objFishingRod",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a:center,b:crank,r:.005,col:'#b8d5de'}}}},
        {piece:"objFishingRod",at:"handL",o:{component:"detail",geometry:{"detail":{type:'ball',at:crank,r:.009,col:'#dca94f'}}}},
        {piece:"objFishingFloat",at:[0,0,0],o:{component:"detail",geometry:{"detail":{type:'ball',at:bobber,r:.018,col:'#f3a34e'}}}},
        {piece:"objFishingFloat",at:[0,0,0],o:{component:"detail",geometry:{"detail":{type:'ball',at:V.add(bobber,[0,.014,0]),r:.012,col:'#f4e3ae'}}}});
      let prev=tip;
      for(let i=1;i<=N;i++){
        const t=i/N,q=V.lerp(tip,bobber,t);q[1]+=(-.09+.27*Math.sin(Math.PI*flight))*Math.sin(Math.PI*t);q[1]=Math.max(.022,q[1]);
        props.push({piece:"objFishingRod",at:[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a:prev,b:q,r:.0018,col:'#b3d7e2',shine:false}}}});prev=q;
      }
      p.props=props;p.meta={grips:{R,L},rodTip:tip,bobber,crank,reelContact:release===0,cast:.25};return p;
    }
  });
})();
