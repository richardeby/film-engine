/* scenes/musicvideo/moves/pillcount.js [FIGURE move, Codex, 2026-12-04]:
   Count three groups of five, tip the tray into a bottle, reload under a cover. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v;
  
  const tiltK=[{u:0,v:0},{u:.46,v:0},{u:.625,v:.72},{u:.75,v:.72},{u:.9,v:0},{u:1,v:0}].map(k=>({...k,stop:true}));
  F.define('pillcount',{about:'count capsules in fives with a spatula then tip the tray into a bottle',beats:8,accent:[.125,.25,.375,.625],hold:[.725,.75],travel:0,views:['3q','side'],
    pose(u,o){
      const p=F.stand({dip:.01,toe:0});p.spine.lean=.04;p.head.nod=.30;p.breath=.32+.02*U.hash(o.seed||0,2507);
      const tilt=U.track(tiltK,u,'v'),pivot=[.20,.60+.25*Math.sin(tilt),-.15+.135*Math.sin(tilt)/Math.sin(.72)],rot=v=>[v[0],v[1]*Math.cos(tilt)-v[2]*Math.sin(tilt),v[1]*Math.sin(tilt)+v[2]*Math.cos(tilt)],pt=v=>V.add(pivot,rot(v));
      const sweep=U.pulse(u,.125,.065)+U.pulse(u,.25,.065)+U.pulse(u,.375,.065),L=pivot,R=V.lerp([.18+.080*sweep,.65+.025*(1-sweep),.04],[.12,.64,.13],U.smooth(U.seg(u,.43,.5))*(1-U.smooth(U.seg(u,.82,1))));
      const r=F.solve(p),grips={L,R};for(const s of ['L','R']){const h=[-.7,-.6,s==='R'?1:-1],at=grips[s],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}
      p.props=[{piece:'objWorkbench',at:'handL',o:{component:'top',geometry:{'top':{type:'box',at:[.27,.50,-.10],size:[.25,.03,.60],col:'#486ba9',top:'#78a6d0'}}}},
        {piece:'objWorkbench',at:[0,0,0],o:{component:'top',geometry:{'top':{type:'box',at:[.36,.2425,-.26],size:[.025,.485,.025],col:'#486ba9'}}}},
        {piece:'objWorkbench',at:[0,0,0],o:{component:'top',geometry:{'top':{type:'box',at:[.36,.2425,-.03],size:[.025,.485,.025],col:'#486ba9'}}}},
        {piece:'objPillBottle',at:'handR',o:{component:'body',geometry:{'body':{type:'block',at:[.288,.565,.15],axis:[0,1,0],len:.10,r:.035,col:'#e6a23b'}}}},
        {piece:'objPillBottle',at:'handR',o:{component:'lid',geometry:{'lid':{type:'plate',at:[.288,.616,.15],axis:[0,1,0],r:.026,th:.003,col:'#553d62'}}}},
        {piece:'objCountingSpatula',at:'handR',o:{component:'handle',geometry:{'handle':{type:'stick',a:R,b:V.add(R,[.035,-.045,-.10]),r:.007,col:'#d4ebef'}}}},
        {piece:'objCountingSpatula',at:'handL',o:{component:'blade',geometry:{'blade':{type:'stick',a:V.add(R,[.035,-.045,-.175]),b:V.add(R,[.035,-.045,-.045]),r:.011,col:'#a8ccdf'}}}}];
      // Build the tray as narrow slats so the tilting surface remains a real plane.
      for(let i=0;i<9;i++)p.props.push({piece:'objCountingTray',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:pt([-.015+i*.014,-.014,-.015]),b:pt([-.015+i*.014,-.014,.21]),r:.010,col:i%2?'#33b9b8':'#4bd2cc'}}}});
      for(const z of [-.02,.22])p.props.push({piece:'objCountingTray',at:z<0?'handL':'handR',o:{component:'support',geometry:{'support':{type:'stick',a:pt([-.025,0,z]),b:pt([.11,0,z]),r:.009,col:'#80e7da'}}}});
      p.props.push({piece:'objCountingTray',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:pt([.11,0,-.02]),b:pt([.11,0,.22]),r:.009,col:'#80e7da'}}}});
      p.props.push({piece:'objCountingTray',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:pt([.072,-.005,-.02]),b:pt([.072,-.005,.22]),r:.001,col:'#218b9a'}}}});
      // Small covered supply lip, on the far edge. Refill emerges from beneath it.
      for(let i=0;i<6;i++)p.props.push({piece:'objCountingTray',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:pt([-.02+i*.02,.025,-.065]),b:pt([-.02+i*.02,.025,.005]),r:.012,col:'#278d9d'}}}});
      for(let g=0;g<3;g++)for(let j=0;j<5;j++){
        const count=U.smooth(U.seg(u,.065+g*.125,.125+g*.125)),feed=[.005+g*.023,.003,-.045];
        const start=[.005+g*.023,.003,.015+j*.027],ch=[.088,.003,.012+(g*5+j)*.013],bottle=[.288,.57,.15];let at=pt(V.lerp(start,ch,count)),visible=true;
        const flow=U.smooth(U.seg(u,.50+j*.008,.59+j*.008)),fall=U.smooth(U.seg(u,.60+j*.008,.68+j*.008));
        at=V.lerp(at,pt([.088,.003,.22]),flow);at=V.lerp(at,bottle,fall);
        if(u>=.72&&u<.84){at=V.lerp(bottle,pt(feed),U.smooth(U.seg(u,.72,.84)));visible=false;}
        else if(u>=.84)at=pt(V.lerp(feed,start,U.smooth(U.seg(u,.84,1))));
        p.props.push({piece:'objCapsule',at:j===4?'handR':'handL',o:{component:'pillcount-capsule',geometry:{'pillcount-capsule':{type:'pillcount_capsule',at,visible}}}});
      }
      p.meta={grips,tilt,groups:3,pillsPerGroup:5};return p;
    }});
})();
