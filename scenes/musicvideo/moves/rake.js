/* scenes/musicvideo/moves/rake.js [FIGURE move, Codex, 2026-12-04]: Four-beat long ground pulls, recovery with raised tines and a gathering leaf pile. opts: seed (small breathing variation). 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  
  F.define('rake',{about:'reach out and draw leaves into a pile with long grounded pulls',beats:4,accent:[.25,.75],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const v=U.fract(u*2),pull=U.smooth(U.seg(v,0,.5)),reset=U.smooth(U.seg(v,.64,1));
      const x=.54-.23*pull+.23*reset,lift=.055*Math.pow(Math.sin(Math.PI*U.seg(v,.60,1)),2);
      const p=F.stand({width:.09,stagger:.035,dip:.017,toe:0});p.spine.lean=.09+.08*(1-pull+reset);p.root.x=.012*(1-pull+reset);p.head.nod=.3;
      p.breath=.4+.025*Math.sin(TAU*u+U.hash(o.seed||0,1308));
      const a=[x,.004+lift,0],b=[.11+.045*(1-pull+reset),.83,-.025],R=V.lerp(a,b,.68),L=V.lerp(a,b,.89),r=F.solve(p);
      grip(p,r,'R',R);grip(p,r,'L',L);
      p.props=[{piece:'objRake',at:[0,0,0],o:{component:'rake-head',geometry:{'rake-head':{type:'rake_head',at:a}}}},{piece:'objRake',at:[0,0,0],o:{component:'support',geometry:{'support':{type:'stick',a:V.add(a,[0,.025,0]),b,r:.009,col:'#cf9555'}}}}];
      for(let j=0;j<18;j++){
        const z=(U.hash(j,18)-.5)*.24,base=.3+.035*U.hash(j,2),moving=j<8;
        // Loose leaves travel with the pull; the return is concealed inside the pile.
        const t=moving?Math.max(0,1-pull+reset):0,at=[base+t*.22,.009+.008*U.hash(j,3),z];
        const scale=moving?1-U.smooth(U.seg(v,.57,.68))*(1-U.smooth(U.seg(v,.86,1))):1;
        p.props.push({piece:'objLeaves',at:j===10||j===16?'ankleR':[0,0,0],o:{component:'disc',geometry:{'disc':{type:'plate',at,axis:[.25,1,.15],r:.013*scale+.0001,th:.002,col:['#f5ab36','#dc653e','#ce3d58'][j%3]}}}});
      }
      p.meta={grips:{R,L},tineBottom:a[1]-.004};return p;
    }});

})();
