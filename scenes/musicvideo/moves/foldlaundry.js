/* scenes/musicvideo/moves/foldlaundry.js [FIGURE move, Codex, 2026-12-04]: Eight beats: lift shirt edges, fold across then along, stack it, fetch the next. Analytic cloth hinges. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  function clothPoint(at,x,z,a,b){
    let y=0;if(z>0){y=z*Math.sin(a);z*=Math.cos(a);}
    if(x>0){const ox=x;x=ox*Math.cos(b)-y*Math.sin(b);y=ox*Math.sin(b)+y*Math.cos(b);}
    return V.add(at,[x,y,z]);
  }
  
  F.define('foldlaundry',{about:'fold a shirt across, fold it again and place it neatly on the stack',beats:8,accent:[.25,.5,.75],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const foldA=U.smooth(U.seg(u,.08,.25)),foldB=U.smooth(U.seg(u,.33,.5)),carry=U.smooth(U.seg(u,.58,.75));
      const returning=U.smooth(U.seg(u,.80,.98));
      const a=Math.PI*foldA*(1-returning),b=Math.PI*foldB*(1-returning);
      let c=V.lerp([.20,.603,0],[.36,.633,.15],carry);c[1]+=.06*Math.sin(Math.PI*carry);c=V.lerp(c,[.20,.603,0],returning);
      const p=F.stand({width:.09,dip:.012,toe:0});p.spine.lean=.09+.025*Math.sin(Math.PI*foldB);p.spine.twist=-.06*carry*(1-returning);p.head.nod=.31;
      p.breath=.42+.025*Math.sin(TAU*u+U.hash(o.seed||0,1306));
      let R=clothPoint(c,.065,.075,a,b),L=V.lerp([.135,.603,-.005],[.12,.59,-.15],carry*(1-returning));
      // Palms rest just above the fabric. Left pins the far edge during both folds.
      R=V.add(R,[0,.019,0]);L=V.add(L,[0,.019,0]);
      const r=F.solve(p);grip(p,r,'R',R,'open');grip(p,r,'L',L,'open');p.armR.fingers=[1,0,0];p.armL.fingers=[1,0,0];
      const alpha=1-U.smooth(U.seg(u,.77,.81))*(1-U.smooth(U.seg(u,.94,.99)));
      p.props=[{piece:"objTable",at:"handR",o:{component:"top",geometry:{"top":{type:'box',at:[.30,.575,-.025],size:[.40,.04,.50],col:'#c28352',top:'#ecba72'}}}},
        ...[-.24,.18].map(z=>({piece:"objTable",at:[0,0,0],o:{component:z < 0 ? 'leg-left' : 'leg-right',geometry:{[z < 0 ? 'leg-left' : 'leg-right']:{type:'box',at:[.47,.2775,z],size:[.025,.555,.025],col:'#97704d'}}}})),
        {piece:"objLaundryStack",at:"handR",o:{component:"body",geometry:{"body":{type:'box',at:[.32,.613,.105],size:[.09,.036,.14],col:'#c96193',top:'#e998c0'}}}},
        {piece:"objCloth",at:"handL",o:{component:"foldlaundry-cloth",geometry:{"foldlaundry-cloth":{type:'foldlaundry_cloth',at:c,a,b,alpha,rim:false}}}}];
      p.meta={grips:{R,L},cloth:c,folds:[a,b],clothAlpha:alpha};return p;
    }});

})();
