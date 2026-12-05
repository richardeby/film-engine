/* scenes/musicvideo/moves/measure.js [FIGURE move, Codex, 2026-12-04]: Four-beat measure and mark.
   Lay a ruler on a board, steady it, pencil a beat-three stroke, lift and check. opts: seed. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,lay:0,mark:0,check:0},{u:.25,lay:1,mark:0,check:0},{u:.40,lay:1,mark:0,check:0},
    {u:.5,lay:1,mark:1,check:0},{u:.70,lay:1,mark:1,check:1},{u:.84,lay:1,mark:1,check:1},{u:1,lay:0,mark:0,check:0}].map(k=>({...k,stop:true}));
  F.define('measure',{
    about:'lay a ruler along a board, pencil a short mark and lean back to check it',
    beats:4,accent:[.25,.5],hold:[.70,.84],travel:0,views:['3q','side'],
    pose(u,o){
      const lay=U.track(K,u,'lay'),mark=U.track(K,u,'mark'),check=U.track(K,u,'check'),p=F.stand({toe:0,dip:.012});
      p.spine.lean=.10+.05*lay-.08*check;p.head.nod=.34-.12*check;p.head.turn=.05*check;
      p.breath=.38+.025*U.hash(o.seed||0,10007);
      const ruler=[.25,.648-.052*lay,-.055],L=V.add(ruler,[-.015,.025,-.075]);
      const tip=[.268+.045*mark,.594+.075*(1-lay)+.09*check,.055],R=V.add(tip,[-.035,.075,.018]),r=F.solve(p);
      for(const [s,at] of [['R',R],['L',L]]){const h=[-.55,-.7,s==='R'?.9:-.9],key='arm'+s;
        const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:s==='L'?'open':'fist'});}
      const axis=V.norm(V.sub(tip,R));
      p.props=[{piece:'objWorkbench',at:'handL',o:{component:'top',geometry:{'top':{type:'box',at:[.32,.545,0],size:[.30,.035,.50],col:'#537f9b',top:'#79b8bf'}}}},
        {type:'box',at:[.28,.577,0],size:[.19,.028,.38],col:'#bb7846',top:'#edb970'},
        {piece:'objRuler',at:'handL',o:{component:'body',geometry:{'body':{type:'box',at:ruler,size:[.035,.009,.32],col:'#e6ad42',top:'#ffda73'}}}},
        {piece:'objPencil',at:'handR',o:{component:'body',geometry:{'body':{type:'stick',a:V.addk(R,axis,-.04),b:tip,r:.006,col:'#ef678e'}}}},
        {piece:'objPencil',at:'handR',o:{component:'tip',geometry:{'tip':{type:'stick',a:V.addk(tip,axis,-.012),b:tip,r:.003,col:'#34395e'}}}}];
      for(const z of [-.22,.22])p.props.push({piece:'objWorkbench',at:[0,0,0],o:{component:'top',geometry:{'top':{type:'box',at:[.42,.264,z],size:[.025,.528,.025],col:'#48677d'}}}});
      // Plain ruler, no numbers, glyphs or logos. The mark retracts only during reset.
      p.props.push({type:'stick',a:[.268,.594,.055],b:[.268+.045*mark,.594,.055],r:Math.max(.000001,.0025*mark),col:'#694858',shine:false});
      p.meta={grips:{R,L},tip,ruler,mark};return p;
    }
  });
})();
