/* scenes/musicvideo/moves/rowing.js [FIGURE move, Codex, 2026-12-04]: Two-beat rowing machine.
   Catch, legs then back then arms to the ribs on beat two; arms, body, slide recover in order. opts: seed. 
   Switched mapped props to EXPLAIN objects; live source geometry retained. */
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const K=[{u:0,x:-.065,lean:.32,hx:.265,hy:.50},{u:.23,x:-.30,lean:.28,hx:.04,hy:.50},
    {u:.37,x:-.30,lean:-.17,hx:-.055,hy:.49},{u:.5,x:-.30,lean:-.17,hx:-.18,hy:.47},
    {u:.64,x:-.30,lean:-.17,hx:-.055,hy:.49},{u:.78,x:-.30,lean:.32,hx:.035,hy:.50},
    {u:1,x:-.065,lean:.32,hx:.265,hy:.50}].map(k=>({...k,stop:true}));
  F.define('rowing',{
    about:'drive the sliding seat with the legs, open the back and draw the handle in',
    beats:2,accent:[.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({toe:0,width:.075});p.root.x=U.track(K,u,'x');p.root.y=.27;p.spine.lean=U.track(K,u,'lean');
      p.head.nod=-.05*p.spine.lean;p.breath=.40+.03*U.hash(o.seed||0,10009);
      const grips={},handle=[U.track(K,u,'hx'),U.track(K,u,'hy'),0],r=F.solve(p);
      for(const [s,sg] of [['L',-1],['R',1]]){
        p['leg'+s].ik=[.13,F.ANKLE+.07,sg*.085];
        const at=V.add(handle,[0,0,sg*.105]),h=[-.8,-.6,sg*.8],key='arm'+s;
        const q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,h);
        Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});grips[s]=at;
      }
      p.props=[{piece:'objRowingMachine',at:'pelvis',o:{component:'body',geometry:{'body':{type:'box',at:[-.10,.09,0],size:[.76,.04,.055],col:'#496e97',top:'#a0c3d0'}}}},
        {piece:'objRowingMachine',at:'pelvis',o:{component:'body',geometry:{'body':{type:'box',at:[p.root.x-.018,.185,0],size:[.15,.04,.22],col:'#9a59b5',top:'#cb8eda',depth:.08}}}},
        {piece:'objRowingMachine',at:'pelvis',o:{component:'body',geometry:{'body':{type:'box',at:[p.root.x-.018,.137,0],size:[.065,.055,.07],col:'#476488'}}}},
        {piece:'objRowingMachine',at:[0,0,0],o:{component:'disc',geometry:{'disc':{type:'plate',at:[.49,.20,0],axis:[0,0,1],r:.14,th:.16,col:'#547cad',ring:'#72bfcb'}}}},
        {piece:'objRowingMachine',at:[0,0,0],o:{component:'support',geometry:{'support':{type:'stick',a:[.43,.20,0],b:[.43,.50,0],r:.022,col:'#496d9d'}}}},
        {piece:'objRowingMachine',at:'handR',o:{component:'support',geometry:{'support':{type:'stick',a:[.43,.50,0],b:handle,r:.0035,col:'#c2d4dc'}}}},
        {piece:'objRowingMachine',at:'handL',o:{component:'support',geometry:{'support':{type:'stick',a:V.add(handle,[0,0,-.14]),b:V.add(handle,[0,0,.14]),r:.013,col:'#e8aa58'}}}}];
      for(const z of [-.085,.085])p.props.push({piece:'objRowingMachine',at:z<0?'ankleL':'ankleR',o:{component:'body',geometry:{'body':{type:'box',at:[.16,.055,z],size:[.16,.03,.065],col:'#668ca7',top:'#9ccbd1'}}}},
        {piece:'objRowingMachine',at:z<0?'ankleL':'ankleR',o:{component:'support',geometry:{'support':{type:'stick',a:[.16,.085,z-.028],b:[.16,.085,z+.028],r:.008,col:'#b176b3'}}}});
      for(const x of [-.44,.48])p.props.push({piece:'objRowingMachine',at:[0,0,0],o:{component:'support',geometry:{'support':{type:'stick',a:[x,.025,-.20],b:[x,.025,.20],r:.025,col:'#3c557e'}}}});
      p.meta={grips,handle,seat:[p.root.x-.018,.205,0],footplates:{L:[.13,.07,-.085],R:[.13,.07,.085]}};return p;
    }
  });
})();
