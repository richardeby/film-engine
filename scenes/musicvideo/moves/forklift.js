/* scenes/musicvideo/moves/forklift.js [FIGURE move, Codex, 2026-12-04]: Eight beats of rim steering, beat-timed lift lever and shoulder checks in a cutaway forklift. opts: seed (small breathing variation). */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.75,side==='R'?.8:-.8];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  const box=(at,size,col,extra={})=>({type:'box',at,size,col,...extra});
  const bar=(a,b,r,col,extra={})=>({type:'stick',a,b,r,col,...extra});
  const get=(keys,u)=>[0,1,2].map(j=>U.track(keys,u,k=>k.p[j]));
  function life(p,u,o) {p.breath=.4+.035*Math.sin(TAU*u+TAU*U.hash(o.seed||0,2020));}
  
  
  const STEER=[{u:0,a:0},{u:.125,a:.9},{u:.25,a:.9},{u:.5,a:0},{u:.625,a:-.9},{u:.75,a:-.9},{u:1,a:0}].map(k=>({...k,stop:true}));
  F.define('forklift',{
    about:'steer the forklift, lift on the beat and check behind before looking ahead',
    beats:8,accent:[0,.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({toe:0,width:.075});p.root.x=-.12;p.root.y=.35;p.spine.lean=.055;
      const look=U.pulse(u,.625,.25);p.head.turn=-1.05*look;p.spine.twist=-.18*look;p.head.nod=.04;life(p,u,o);
      const a=U.track(STEER,u,'a'),c=[.135,.555,.055],radius=.085;
      // Left holds the rim during each right-hand regrip, then returns to the lift lever.
      const first=U.smooth(U.seg(u,.125,.25)),second=U.smooth(U.seg(u,.625,.75));
      const regrip=-1.8*(first-second),ra=a+regrip;
      const off=.035*(Math.sin(Math.PI*U.seg(u,.125,.25))**2+Math.sin(Math.PI*U.seg(u,.625,.75))**2);
      const support=U.smooth(U.seg(u,.07,.125))*(1-U.smooth(U.seg(u,.25,.30)))+U.smooth(U.seg(u,.57,.625))*(1-U.smooth(U.seg(u,.75,.80)));
      const lever=[.09+.035*U.dip(u,4),.535,-.155],leftRim=V.add(c,[0,0,-radius]);
      const R=V.add(c,[-off,radius*Math.sin(ra),radius*Math.cos(ra)]),L=V.lerp(lever,leftRim,support);
      const pedals={L:[.13,.032,-.075],R:[.15,.032+.008*U.dip(u,4),.075]};
      for(const s of ['L','R'])p['leg'+s].ik=V.add(pedals[s],[-.035,F.ANKLE,0]);
      const r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[({piece:"objForklift",at:"ankleL",o:{component:"body",geometry:{"body":bar([-.16,.03,0],[-.16,.10,0],.045,'#435c6b')}}}),({piece:"objForklift",at:"pelvis",o:{component:"body-2",geometry:{"body-2":box([-.16,.18,0],[.25,.18,.29],'#324c63',{depth:.08})}}}),({piece:"objForklift",at:"pelvis",o:{component:"body-2",geometry:{"body-2":box([-.29,.405,0],[.035,.27,.29],'#365971',{depth:.08})}}}),({piece:"objForklift",at:"ankleL",o:{component:"body-2",geometry:{"body-2":box([.015,.012,0],[.62,.024,.50],'#d99528')}}}),({piece:"objForklift",at:[0,0,0],o:{component:"body",geometry:{"body":bar([-.32,.03,-.29],[-.32,.92,-.29],.016,'#e6a130')}}}),({piece:"objForklift",at:[0,0,0],o:{component:"body",geometry:{"body":bar([.39,.03,-.29],[.39,.92,-.29],.016,'#e6a130')}}}),({piece:"objForklift",at:[0,0,0],o:{component:"body",geometry:{"body":bar([-.32,.92,-.29],[.39,.92,-.29],.018,'#ffc74b')}}}),({piece:"objForklift",at:[0,0,0],o:{component:"body",geometry:{"body":bar([-.32,.92,-.29],[-.32,.92,.27],.018,'#ffc74b')}}}),({piece:"objForklift",at:"ankleR",o:{component:"body",geometry:{"body":bar([.20,.20,.055],c,.012,'#45596b')}}}),
        {piece:"objForklift",at:"handR",o:{component:"forklift-wheel",geometry:{"forklift-wheel":{type:'forklift_wheel',at:c,angle:a,r:radius}}}},({piece:"objForklift",at:"handL",o:{component:"body",geometry:{"body":bar([.10,.395,-.155],lever,.01,'#45596b')}}}),
        {piece:"objForklift",at:"handL",o:{component:"detail",geometry:{"detail":{type:'ball',at:lever,r:.023,col:'#e76b35'}}}},
        ...['L','R'].map(s=>({piece:"objForklift",at:'ankle'+s,o:{component:"body-2",geometry:{"body-2":box(V.add(pedals[s],[0,-.007,0]),[.14,.014,.075],'#435965')}}})),
        // Far-side mast and low forks keep both camera views clear.
        ({piece:"objForklift",at:[0,0,0],o:{component:"body",geometry:{"body":bar([.45,.04,-.32],[.45,.88,-.32],.025,'#d89928')}}}),
        ({piece:"objForklift",at:[0,0,0],o:{component:"body-2",geometry:{"body-2":box([.59,.06+.035*U.dip(u,4),-.32],[.31,.025,.12],'#738b9c')}}}),
        {piece:"objHardHat",at:[0,0,0],o:{component:"torchcut-hat",geometry:{"torchcut-hat":{type:'forklift_hat',at:V.add(r.head,[0,.035,0])}}}}];
      p.meta={grips:{R,L},pedals,wheel:c,wheelRadius:radius,wheelAngle:a,lever,leftSupport:support,rightRegrip:off};return p;
    }
  });
})();
