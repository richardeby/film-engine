/* scenes/musicvideo/moves/cashier.js [FIGURE move, Codex, 2026-12-04]: Four beats: pick, scan on beat two, deposit on beat three, return; concealed stock exchange. opts: seed. 
   Props switched to shared EXPLAIN objects; live source geometry retained. */
(function () {
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v,TAU=U.TAU;
  function grip(p,r,side,at,hand='fist') {
    const key='arm'+side,h=[-.55,-.65,side==='R'?.7:-.7];
    const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));
    Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand});
  }
  const K=[{u:0,p:[.205,.5975,-.105]},{u:.10,p:[.205,.65,-.105]},
    {u:.25,p:[.24,.635,.025]},{u:.38,p:[.23,.65,.13]},{u:.5,p:[.205,.5975,.205]},
    {u:.58,p:[.205,.5975,.205]},{u:.70,p:[.16,.67,.13]},{u:.90,p:[.205,.5975,-.105]},{u:1,p:[.205,.5975,-.105]}].map(k=>({...k,stop:true}));
  const at=u=>[0,1,2].map(j=>U.track(K,u,k=>k.p[j]));
  
  F.define('cashier',{about:'lift an item across the scanner, set it down and greet the customer',beats:4,accent:[.25,.5],hold:null,travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({width:.085,dip:.01,toe:0}),look=U.pulse(u,.68,.18);
      p.spine.lean=.065;p.spine.twist=.08*Math.sin(TAU*(u-.2));p.head.nod=.27-.30*look;p.head.turn=.22*look;
      p.breath=.42+.025*Math.sin(TAU*u+U.hash(o.seed||0,1310));
      const R=at(u),L=[.21,.61,-.17],r=F.solve(p);grip(p,r,'R',R);grip(p,r,'L',L,'open');
      p.props=[{piece:"objCheckout",at:"handR",o:{component:"body",geometry:{"body":{type:'box',at:[.32,.515,0],size:[.30,.04,.64],col:'#5078ae',top:'#488b9c'}}}},
        ...[-.27,.27].map(z=>({piece:"objCheckout",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[.43,.2475,z],size:[.025,.495,.025],col:'#435c8d'}}}})),
        {piece:"objCheckout",at:"handR",o:{component:"body",geometry:{"body":{type:'box',at:[.28,.542,.025],size:[.10,.014,.10],col:'#383c75',top:'#583c87'}}}},
        {piece:"objCheckout",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a:[.245,.551,.025],b:[.315,.551,.025],r:.003,col:'#b23c65'}}}},
        {piece:"objCheckout",at:"handL",o:{component:"body",geometry:{"body":{type:'box',at:[.32,.5725,-.255],size:[.06,.075,.055],col:'#e9bd4f'}}}},
        {piece:"objCheckout",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[.32,.5725,.255],size:[.06,.075,.055],col:'#ce6459'}}}}];
      let item=V.add(R,[.035,-.025,0]),alpha=1;
      if(u>.5&&u<.88){item=V.add(at(.5),[.035,-.025,0]);alpha=1-U.smooth(U.seg(u,.63,.70));}
      if(u>=.88){item=V.add(R,[.035,-.025,0]);alpha=U.smooth(U.seg(u,.88,.97));}
      p.props.push({piece:"objGroceryItem",at:"handR",o:{component:"cashier-item",geometry:{"cashier-item":{type:'cashier_item',at:item,alpha,rim:false}}}});
      for(let j=0;j<5;j++)p.props.push({piece:"objGlow",at:"handR",o:{component:"glow",geometry:{"glow":{type:'glow',at:[.245+j*.0175,.557,.025],r:.018,a:.85*U.pulse(u,.25,.022),col:'#ff3d62'}}}});
      p.meta={grips:{R,L},item,scan:.25};return p;
    }});

})();
