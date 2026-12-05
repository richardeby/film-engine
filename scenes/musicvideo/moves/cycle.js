/* scenes/musicvideo/moves/cycle.js [FIGURE move, Codex, 2026-12-04]: Stationary bike.
   One crank turn per beat, exact pedal soles and grips, and a supported seat. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';const F=window.FIGURE,U=F.U,V=U.v,C=[.08,.23,0],RAD=.105;
  F.define('cycle',{
    about:'pedal a stationary bike with steady hands and one crank turn per beat',
    beats:2,accent:[0,.5],hold:null,travel:0,views:['side','3q'],
    pose(u,o){
      const p=F.stand({toe:0});p.root.x=-.08;p.root.y=.58+.002*Math.sin(U.TAU*4*u);p.spine.lean=.40;
      p.head.nod=-.2;p.breath=.4+.03*U.hash(o.seed||0,910);
      const pedals={},grips={},r=F.solve(p);
      for(const [s,sg,off] of [['R',1,0],['L',-1,.5]]){
        const a=U.TAU*(2*u+off),sole=[C[0]+RAD*Math.sin(a),C[1]+RAD*Math.cos(a),sg*.105];pedals[s]=sole;
        p['leg'+s].ik=[sole[0],sole[1]+F.ANKLE,sole[2]];p['leg'+s].knee=[1,0,sg*.15];
        const at=[.255,.72,sg*.135],hint=[-.7,-.5,sg*.7],q=F.ik(r['arm'+s].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,hint);
        Object.assign(p['arm'+s],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:hint,hand:'fist'});grips[s]=at;
      }
      const bar=(a,b,r=.012,col='#5b83b8')=>({type:'bar',a,b,r,col});
      p.props=[({piece:"objExerciseBike",at:[0,0,0],o:{component:"support",geometry:{"support":bar([-.24,.035,-.19],[-.24,.035,.19],.018)}}}),({piece:"objExerciseBike",at:"ankleL",o:{component:"support",geometry:{"support":bar([.30,.035,-.19],[.30,.035,.19],.018)}}}),
        ({piece:"objExerciseBike",at:[0,0,0],o:{component:"support",geometry:{"support":bar([-.24,.035,0],C,.02)}}}),({piece:"objExerciseBike",at:"ankleL",o:{component:"support",geometry:{"support":bar(C,[.30,.035,0],.02)}}}),({piece:"objExerciseBike",at:"ankleL",o:{component:"support",geometry:{"support":bar(C,[-.15,.505,0],.018)}}}),({piece:"objExerciseBike",at:"ankleL",o:{component:"support",geometry:{"support":bar(C,[.23,.58,0],.018)}}}),
        ({piece:"objExerciseBike",at:"pelvis",o:{component:"support",geometry:{"support":bar([-.15,.505,0],[.23,.58,0])}}}),({piece:"objExerciseBike",at:"ankleL",o:{component:"support",geometry:{"support":bar([.30,.035,0],[.23,.58,0])}}}),({piece:"objExerciseBike",at:"handR",o:{component:"support",geometry:{"support":bar([.23,.58,0],[.255,.72,0])}}}),
        ({piece:"objExerciseBike",at:"handL",o:{component:"support",geometry:{"support":bar([.255,.72,-.18],[.255,.72,.18],.014,'#474566')}}}),
        {piece:"objExerciseBike",at:"pelvis",o:{component:"body",geometry:{"body":{type:'box',at:[-.15,.505,0],size:[.10,.035,.11],col:'#514568',top:'#8373a5',depth:.04}}}},
        {piece:"objExerciseBike",at:"ankleL",o:{component:"disc",geometry:{"disc":{type:'plate',at:[.22,.18,0],axis:[0,0,1],r:.13,th:.025,col:'#4f638e'}}}}];
      for(const s of ['L','R']){
        const at=pedals[s];p.props.push(({piece:"objExerciseBike",at:'ankle'+s,o:{component:"support",geometry:{"support":bar([C[0],C[1],at[2]],at,.009,'#c4cce1')}}}),
          {piece:"objExerciseBike",at:'ankle'+s,o:{component:"body",geometry:{"body":{type:'box',at:[at[0],at[1]-.009,at[2]],size:[.10,.018,.07],col:'#514568'}}}});
      }
      p.meta={grips,pedals};return p;
    }
  });
})();
