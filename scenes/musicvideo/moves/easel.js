/* scenes/musicvideo/moves/easel.js [FIGURE move, Codex, 2026-12-04]: Dab and stroke three colour marks, step back to judge, then return; marks fade for the next eight-beat study. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,x:.16,y:.60,z:.10},{u:.125,x:.22,y:.68,z:-.08},{u:.25,x:.23,y:.73,z:-.12},{u:.375,x:.30,y:.69,z:-.12},{u:.5,x:.24,y:.65,z:-.12},{u:.60,x:.18,y:.59,z:.07},{u:.78,x:.06,y:.55,z:.12},{u:1,x:.16,y:.60,z:.10}].map(k=>({...k,stop:true}));
  function grip(p,r,s,at){const h=[-.55,-.65,s==='R'?.8:-.8],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
  
  F.define('easel',{
    about:'paint three bright strokes, step back and consider the canvas',
    beats:8,accent:[.25,.375,.5,.75],hold:[.75,.8125],travel:0,views:['3q','side'],
    pose(u,o){
      const back=U.smooth(U.seg(u,.60,.75))*(1-U.smooth(U.seg(u,.83,1))),p=F.stand({toe:0,dip:.018});
      p.root.x=.035-.10*back;p.spine.lean=.10*(1-back);p.head.turn=-.22;p.head.nod=.08;p.head.tilt=.15*back;
      for(const [s,z,a,b,c,d] of [['R',.075,.60,.68,.83,.90],['L',-.075,.69,.77,.91,.99]]){const t=U.seg(u,a,b),v=U.seg(u,c,d);p['leg'+s].ik=[-.10*(U.smooth(t)-U.smooth(v)),F.ANKLE+.045*(Math.sin(Math.PI*t)**2+Math.sin(Math.PI*v)**2),z];}
      p.breath=.4+.03*U.hash(o.seed||0,1908);
      const r=F.solve(p),R=['x','y','z'].map(f=>U.track(K,u,f)),L=[.075-.09*back,.575,-.17];
      grip(p,r,'R',R);grip(p,r,'L',L);
      const active=U.smooth(U.seg(u,.10,.22))*(1-U.smooth(U.seg(u,.50,.60))),axis=V.norm([.03,.045,-.15]),tip=V.addk(R,axis,.16);
      p.props=[{piece:"objCanvas",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[.30,.78,-.30],size:[.36,.35,.025],col:'#e5bb69',top:'#ffe1a0'}}}},
        {piece:"objCanvas",at:[0,0,0],o:{component:"body",geometry:{"body":{type:'box',at:[.30,.78,-.281],size:[.315,.305,.012],col:'#fff0d4',top:'#fff5e5'}}}},
        {piece:"objPaintPalette",at:"handL",o:{component:"disc",geometry:{"disc":{type:'plate',at:L,axis:[.1,1,0],r:.075,th:.012,col:'#d9a458'}}}},
        {piece:"objPaintbrush",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a:V.addk(R,axis,-.025),b:tip,r:.005,col:'#a86f4c'}}}},
        {piece:"objPaintbrush",at:"handR",o:{component:"support",geometry:{"support":{type:'stick',a:V.addk(tip,axis,-.025),b:tip,r:.008,col:'#e5698e'}}}}];
      for(const [a,b] of [[[.12,.013,-.36],[.28,1.01,-.30]],[[.49,.013,-.36],[.32,1.01,-.30]],[[.30,.013,-.55],[.30,.82,-.31]]])p.props.push({piece:"objEasel",at:[0,0,0],o:{component:"support",geometry:{"support":{type:'stick',a,b,r:.013,col:'#bc804e'}}}});
      p.props.push({piece:"objEasel",at:"handL",o:{component:"support",geometry:{"support":{type:'stick',a:[.10,.594,-.27],b:[.50,.594,-.27],r:.014,col:'#e4b16a'}}}});
      const cols=['#e5698e','#30b8bd','#e9ad3d'];
      for(let j=0;j<3;j++){
        p.props.push({piece:"objPaintPalette",at:"handL",o:{component:"detail",geometry:{"detail":{type:'ball',at:V.add(L,[.025,.012,(j-1)*.038]),r:.014,col:cols[j]}}}});
        const start=.22+j*.125,amount=U.smooth(U.seg(u,start,start+.03))*(1-U.smooth(U.seg(u,.84,.98))),a=[[.24,.775,-.272],[.31,.735,-.272],[.25,.695,-.272]][j];
        p.props.push({piece:"objCanvas",at:j===1 ? [0,0,0] : 'handL',o:{component:"easel-mark",geometry:{"easel-mark":{type:'easel_mark',a,b:V.add(a,[.045*amount,.014*amount,0]),alpha:amount,col:cols[j]}}}});
      }
      p.meta={grips:{R,L},brushTip:tip,painting:active};return p;
    }
  });
})();
