/* scenes/musicvideo/moves/hockeyshot.js [FIGURE move, Codex, 2026-12-04]: Four beats: high windup, flex and puck contact on three, weight-forward finish, recover. opts: seed. */
// Shared objects switch: props use EXPLAIN.obj* live mappings.
(function(){
  'use strict';
  const F=window.FIGURE,U=F.U,V=U.v;
  const s=(u,a,b)=>U.smooth(U.seg(u,a,b));
  const env=(u,a,b,c,d)=>s(u,a,b)*(1-s(u,c,d));
  const track=(keys,u)=>{let i=0;while(i<keys.length-2&&u>keys[i+1][0])i++;const a=keys[i],b=keys[i+1],t=s(u,a[0],b[0]);return a.slice(1).map((x,j)=>U.lerp(x,b[j+1],t));};
  function grip(p,r,side,at,hint){const key='arm'+side,h=hint||[-.6,-.7,side==='R'?.8:-.8],q=F.ik(r[key].sh,at,F.BONES.upper,F.BONES.fore+F.HAND,V.rotY(h,r.yawC));Object.assign(p[key],{ik:V.addk(at,V.norm(V.sub(q.mid,at)),F.HAND),from:'floor',elbow:h,hand:'fist'});}

  const K=[[0,.2,.59,-.035, .35,-.937,0,0],[.12,.2,.59,-.035,.35,-.937,0,0],[.23,-.03,.64,.18,-.93,-.36,0,.25],[.32,-.01,.80,.15,-.55,.82,.15,.4],[.38,-.01,.80,.15,-.55,.82,.15,.4],[.5,.2,.59,-.035,.35,-.937,0,0],[.64,.19,.73,-.08,.68,.7,-.15,-.5],[.76,.19,.73,-.08,.68,.7,-.15,-.5],[.98,.2,.59,-.035,.35,-.937,0,0],[1,.2,.59,-.035,.35,-.937,0,0]];
  const LENGTH=.59,home=[.2+.35/Math.hypot(.35,.937)*LENGTH+.045,.018,-.035];
  
  F.define('hockeyshot',{about:'load the stick high, strike the puck and finish over the front leg',beats:4,accent:[.5],hold:[.64,.76],travel:0,views:['3q','side'],pose(u,o){
    const k=track(K,u),finish=env(u,.38,.6,.76,.98),p=F.stand({width:.11,stagger:-.09,toe:0,dip:.055});
    p.root.x=-.025+.07*finish;p.root.y-=.015*finish;p.spine.lean=.38*(1-.5*finish);p.hips.yaw=.35*k[6];p.spine.twist=.65*k[6];p.head.nod=.16*(1-finish);p.head.tilt=.012*(U.hash(o.seed||0,1404)-.5);
    const h=k.slice(0,3);h[1]-=.045*U.bump(u,.425,.045);h[2]+=.17*U.bump(u,.44,.06)+.10*U.bump(u,.17,.06);const angle=track([[0,.3575],[.12,.3575],[.32,-2.55],[.38,-2.55],[.5,.3575],[.64,2.37],[.76,2.37],[.98,.3575],[1,.3575]],u)[0],axis=[Math.sin(angle),-Math.cos(angle),0],bladeDir=[Math.cos(angle-.3575),Math.sin(angle-.3575),0];
    // Rigid shaft/blade angle; let the blade skim the floor before puck contact.
    const floorY=.015-Math.min(axis[1]*LENGTH,axis[1]*LENGTH+.09*bladeDir[1]);
    h[1]=Math.max(h[1],floorY)+.004*Math.log1p(Math.exp(-Math.abs(h[1]-floorY)/.004));
    const L=h,R=V.addk(h,axis,.13),r=F.solve(p);grip(p,r,'L',L);grip(p,r,'R',R,[-2,-1,-.5]);
    const blade=V.addk(h,axis,LENGTH),flex=.018*U.bump(u,.488,.028);let puck=home.slice(),rad=.026;
    if(u>.5&&u<.73){puck[0]+=2.8*(u-.5)/.23;rad*=1-s(u,.69,.73);}else if(u>=.73){puck[0]+=2.8*(1-s(u,.73,.92));rad*=s(u,.94,1);}
    p.props=[{piece:"objHockeyStick",at:"handL",o:{component:"hockeyshot-stick",geometry:{"hockeyshot-stick":{type:'hockeyshot_stick',a:L,b:blade,axis:bladeDir,flex}}}},{piece:"objPuck",at:[0,0,0],o:{component:"disc",geometry:{"disc":{type:'plate',at:puck,axis:[0,1,0],r:Math.max(.000001,rad),th:.014,col:'#3a335a'}}}}];p.meta={grips:{L,R},blade,puck,strike:.5};return p;
  }});

})();
