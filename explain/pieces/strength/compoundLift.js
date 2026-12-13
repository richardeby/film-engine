/* EXPLAIN.compoundLift.draw(ctx,V,{lift:'squat',p,t,phase,labels,highlight,alpha}).
   Round-1 correction: articulated side-profile figure, regional muscle shapes,
   visible two-plate barbell, complete path, three badges and a separate cue list.
   phase 0..1: depth/setup/hang -> standing/press/pull finish; omitted = 4s loop.
   The body is side-on. Bar width/far limbs are opened in shallow depth for
   legibility; the central grip/support point defines the illustrated path.
   pose(lift,phase), pathPoints(lift), library and joint(...) remain public.
   Highlight keys: muscles, path, spine, core, or any listed muscle id.
   No activation magnitudes, load, technique scoring or motion validation implied. */
(function () {
  'use strict';
  const F=window.FLAT, EX=window.EXPLAIN, C=F.C, H=EX.strengthHelpers, K=EX.kit, P=EX.parts;
  const mix=(a,b,u)=>[F.lerp(a[0],b[0],u),F.lerp(a[1],b[1],u)];
  const add=(a,b)=>[a[0]+b[0],a[1]+b[1]];
  const mul=(a,k)=>[a[0]*k,a[1]*k];
  const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  const unit=(a,b)=>{const d=distance(a,b)||1;return [(b[0]-a[0])/d,(b[1]-a[1])/d];};
  const perp=(u)=>[-u[1],u[0]];
  const cubic=(a,b,c,d,u)=>[0,1].map(k=>Math.pow(1-u,3)*a[k]+3*Math.pow(1-u,2)*u*b[k]+3*(1-u)*u*u*c[k]+u*u*u*d[k]);
  const floor=620;
  const names={quads:'Quadriceps',glutes:'Glutes',hamstrings:'Hamstrings',erectors:'Erectors',
    lats:'Lats',upperBack:'Upper back',chest:'Pectorals',deltoids:'Deltoids',triceps:'Triceps',biceps:'Biceps'};
  const library={
    squat:{title:'Squat',muscles:['quads','glutes','erectors'],positions:['At depth','Standing'],cues:[
      ['High bar; over midfoot','Upper-back support'],
      ['Crease below knee','At depth; then stand'],
      ['Brace; neutral spine','Keep natural curves']]},
    deadlift:{title:'Deadlift',muscles:['glutes','hamstrings','quads','erectors'],positions:['Floor setup','Lockout'],cues:[
      ['Close, over midfoot','Vertical bar path'],
      ['Hinge; shins near bar','Finish tall; no back lean'],
      ['Brace; neutral spine','Hips and knees extend']]},
    benchPress:{title:'Bench press',muscles:['chest','deltoids','triceps'],positions:['Lower-chest touch','Lockout'],cues:[
      ['Lower chest to lockout','Use a slight J-curve'],
      ['Forearms near vertical','Wrists above elbows'],
      ['Brace; feet planted','Natural back arch']]},
    overheadPress:{title:'Overhead press',muscles:['deltoids','triceps'],positions:['Shoulder rack','Overhead'],cues:[
      ['Shoulders to overhead','Finish over midfoot'],
      ['Head back, then through','Clear the face'],
      ['Brace; no back lean','Keep trunk controlled']]},
    row:{title:'Barbell row',muscles:['lats','upperBack','biceps','erectors'],positions:['Arms extended','Lower-rib pull'],cues:[
      ['Pull to the lower ribs','Elbows travel back'],
      ['Hold a 45-degree hinge','One row variation'],
      ['Brace; neutral spine','Keep torso steady']]},
    pullUp:{title:'Pull-up',muscles:['lats','upperBack','biceps'],positions:['Dead hang','Chin over bar'],cues:[
      ['Hang to chin over bar','Full, controlled motion'],
      ['Bar fixed; body rises','Shoulder blades move'],
      ['Brace; avoid swinging','Control the return']]}
  };
  /* Exact two-link solution, including a genuinely straight elbow/knee at
     the reachable limit. Callers supply reachable endpoints; tests check that. */
  function joint(a,b,l1,l2,sign=1) {
    const raw=distance(a,b),d=F.clamp(raw,Math.max(1e-8,Math.abs(l1-l2)),l1+l2);
    const u=raw>1e-8?unit(a,b):[0,1],along=(l1*l1-l2*l2+d*d)/(2*d);
    const h=Math.sqrt(Math.max(0,l1*l1-along*along));
    return add(a,add(mul(u,along),mul(perp(u),sign*h)));
  }
  const body=(q,v,n=0)=>add(q.hip,add(mul(q.up,v),mul(q.front,n)));
  function pose(name,phase) {
    name=Object.prototype.hasOwnProperty.call(library,name)?name:'squat';
    const u=F.clamp(K.number(phase));
    const q={name,u,frontView:false,upperArm:86,foreArm:76,thigh:110,shin:110,plateRadius:43};
    let angle;
    if(name==='squat') {
      q.ankle=[310,590];q.thigh=q.shin=103;
      angle=F.lerp(-52,-90,u)*Math.PI/180;
      const up=[Math.cos(angle),Math.sin(angle)],front=perp(up);
      const topY=590-Math.sqrt(206*206-34*34);
      q.hip=[320-130*up[0]+24*front[0],F.lerp(485,topY,u)];
      q.shoulder=add(q.hip,mul(up,140));
      q.bar=add(q.hip,add(mul(up,130),mul(front,-24)));
      q.upperArm=85;q.foreArm=65;
      q.elbow=joint(q.shoulder,q.bar,q.upperArm,q.foreArm,-1);
    } else if(name==='deadlift') {
      q.ankle=[400,590];
      // Shins begin near vertical, retreat slightly while the bar passes, then
      // return under the hips at lockout. Both leg segments keep their length.
      const kneeX=400-8*Math.sin(Math.PI*u);
      q.knee=[kneeX,590-Math.sqrt(110*110-Math.pow(kneeX-400,2))];
      const a=F.lerp(-Math.asin((400+150*Math.sin(35*Math.PI/180)-480)/110),Math.PI/2,u);
      q.hip=add(q.knee,[-110*Math.cos(a),-110*Math.sin(a)]);
      angle=F.lerp(-35,-90,u)*Math.PI/180;
      q.shoulder=add(q.hip,[150*Math.cos(angle),150*Math.sin(angle)]);
      q.upperArm=q.foreArm=83;
      q.bar=[410,q.shoulder[1]+Math.sqrt(166*166-Math.pow(410-q.shoulder[0],2))];
      q.elbow=joint(q.shoulder,q.bar,83,83,1);
      // Plate radius is fixed across phases and touches the floor at phase 0.
      const startHipX=400-Math.sqrt(110*110-Math.pow(400+150*Math.sin(35*Math.PI/180)-480,2));
      const startShoulderX=startHipX+150*Math.cos(35*Math.PI/180);
      q.plateRadius=floor-(400+Math.sqrt(166*166-Math.pow(410-startShoulderX,2)));
    } else if(name==='benchPress') {
      q.hip=[405,415];q.shoulder=[235,405];q.ankle=[490,590];
      q.upperArm=93;q.foreArm=83;
      const touchY=405+Math.sqrt(93*93-75*75)-83;
      q.bar=cubic([310,touchY],[310,330],[245,318],[235,229],u);
      q.elbow=joint(q.shoulder,q.bar,93,83,1);
      q.head=[180,405];q.headAngle=-Math.PI/2;
      q.plateRadius=39;
    } else if(name==='overheadPress') {
      q.ankle=[350,590];q.thigh=q.shin=70;
      q.hip=[360,590-Math.sqrt(140*140-10*10)];q.shoulder=add(q.hip,[0,-110]);
      q.upperArm=86;q.foreArm=74;
      const y=q.shoulder[1];
      q.bar=cubic([397,y-3],[410,y-57],[368,y-70],[360,y-160],u);
      q.elbow=joint(q.shoulder,q.bar,86,74,1);
      const headX=u<=0.28?F.lerp(343,328,F.smooth(u/0.28)):F.lerp(328,370,F.smooth(F.clamp((u-0.28)/0.5)));
      q.head=[headX,y-48];q.plateRadius=38;
    } else if(name==='row') {
      q.hip=[285,465];q.shoulder=add(q.hip,[150/Math.sqrt(2),-150/Math.sqrt(2)]);q.ankle=[390,590];
      q.upperArm=86;q.foreArm=74;
      const start=[q.shoulder[0]+10,q.shoulder[1]+Math.sqrt(160*160-100)];
      const ribs=add(q.hip,[(96+30)/Math.sqrt(2),(-96+30)/Math.sqrt(2)]);
      q.bar=mix(start,ribs,u);q.elbow=joint(q.shoulder,q.bar,86,74,1);
      q.plateRadius=39;
    } else {
      const hang=[405,195+Math.sqrt(162*162-20*20)];
      q.shoulder=mix(hang,[365,210],u);q.hip=add(q.shoulder,[0,110]);
      q.bar=[425,195];q.upperArm=86;q.foreArm=76;
      q.elbow=joint(q.shoulder,q.bar,86,76,1);
      q.head=add(q.shoulder,[F.lerp(-20,4,u),-51]);
      q.thigh=q.shin=67;
      q.knee=add(q.hip,[0,67]);q.ankle=add(q.knee,[0,67]);
      q.plateRadius=0;
    }
    q.up=unit(q.hip,q.shoulder);q.front=perp(q.up);q.torso=distance(q.hip,q.shoulder);
    if(!q.knee)q.knee=joint(q.hip,q.ankle,q.thigh,q.shin,-1);
    if(!q.head)q.head=body(q,q.torso+48,6);
    q.headAngle=q.headAngle||0;
    q.chin=add(q.head,[16*Math.cos(q.headAngle)-24*Math.sin(q.headAngle),16*Math.sin(q.headAngle)+24*Math.cos(q.headAngle)]);
    q.hand=q.bar.slice();q.midfoot=[q.ankle[0]+10,floor];q.hipCrease=body(q,10,22);
    q.kneeTop=[q.knee[0],q.knee[1]-22];
    if(name==='squat')q.badges=[[q.bar[0]-158,q.bar[1]],[q.hip[0]-75,q.hip[1]+3],[q.shoulder[0]+110,q.shoulder[1]+95]];
    else if(name==='deadlift')q.badges=[[568,q.bar[1]],[q.hip[0]-75,q.hip[1]],[q.shoulder[0]+115,q.shoulder[1]+70]];
    else if(name==='benchPress')q.badges=[[q.bar[0]+158,q.bar[1]-10],add(q.elbow,[70,10]),[585,430]];
    else if(name==='overheadPress')q.badges=[[q.bar[0]+158,q.bar[1]],add(q.head,[-70,0]),[455,440]];
    else if(name==='row')q.badges=[[q.bar[0]+158,q.bar[1]],[205,465],[460,345]];
    else q.badges=[[575,195],[620,410],add(q.hip,[-75,0])];
    return q;
  }
  const pathPoints=(name)=>Array.from({length:49},(_,i)=>pose(name,i/48).bar);
  // Resolve at draw time: reordered whole packs remain valid. Only the people
  // helper is required; its figures/pose solver are not used for lift geometry.
  const person=()=>{if(!EX.peopleHelpers)throw Error('compoundLift requires people/_helpers.js');return EX.peopleHelpers;};
  const skin='#a96f4b';
  function segment(ctx,a,b,r0,rm,r1,color) {
    return person().limb(ctx,a,b,r0,r1,color);
  }
  function muscle(ctx,a,b,width,color) {
    const u=unit(a,b),n=perp(u),m=mix(a,b,0.5);
    H.blob(ctx,[a,add(m,mul(n,width)),b,add(m,mul(n,-width))],color);
    H.line(ctx,[mix(a,b,0.25),mix(a,b,0.78)],F.rgba(C.amberCore,0.3),2);
  }
  function foot(ctx,a,color) {
    H.blob(ctx,[[a[0]-17,a[1]-4],[a[0]+12,a[1]-3],[a[0]+22,a[1]+10],
      [a[0]+48,a[1]+17],[a[0]+50,a[1]+27],[a[0]-28,a[1]+27],[a[0]-30,a[1]+14]],color);
    H.line(ctx,[[a[0]-26,a[1]+28],[a[0]+47,a[1]+28]],C.blueLt,3);
  }
  function plate(ctx,x,y,r) {
    // Broad solid plates and a sleeve, not concentric glowing target rings.
    for(const dx of [7,0]) {
      ctx.fillStyle=dx?C.tealDk:C.blue;ctx.beginPath();ctx.ellipse(x+dx,y,18,r,0,0,F.TAU);P.leaf(ctx, "surface", 'mark', () => (ctx.fill()));
    }
    ctx.strokeStyle=C.blueLt;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(x-3,y,12,r-5,0,0,F.TAU);P.leaf(ctx, "surface", 'edge', () => (ctx.stroke()));
    H.box(ctx,x-6,y-6,12,12,C.blueLt,4);
  }
  function equipment(ctx,q) {
    if(q.name==='pullUp') {
      H.line(ctx,[[215,155],[215,195],[610,195],[610,155]],C.blue,13);
      H.line(ctx,[[227,195],[599,195]],C.blueLt,11);
      [405,425].forEach(x=>P.part(ctx, "405-425" + '-' + (0 + 1), 'group', () => (H.line(ctx,[[x,187],[x,203]],C.tealDk,3))));
      return;
    }
    const b=q.bar;
    H.line(ctx,[[b[0]-148,b[1]],[b[0]+148,b[1]]],C.blueLt,12);
    for(const sign of [-1,1]) {
      H.box(ctx,b[0]+sign*87-5,b[1]-13,10,26,C.tealLt,4);
      plate(ctx,b[0]+sign*112,b[1],q.plateRadius);
      H.box(ctx,b[0]+sign*139-4,b[1]-9,8,18,C.blue,3);
    }
    for(let k=-3;k<=3;k++)H.line(ctx,[[b[0]+k*8,b[1]-4],[b[0]+k*8+4,b[1]+4]],C.tealDk,1.5);
  }
  function drawHead(ctx,q) {
    const neck=add(q.head,[-22*Math.sin(q.headAngle),22*Math.cos(q.headAngle)]);
    segment(ctx,body(q,q.torso+6),neck,11,12,10,skin);
    ctx.save();ctx.translate(q.head[0],q.head[1]);ctx.rotate(q.headAngle);
    person().face(ctx,0,0,29,{character:{id:'ari',hairStyle:'crop'},skin,view:'side',motion:0});
    ctx.restore();
  }
  function grip(ctx,hand,elbow) {
    ctx.save();ctx.translate(...hand);ctx.scale(1.65,1.65);
    person().hand(ctx,0,0,Math.atan2(hand[1]-elbow[1],hand[0]-elbow[0])-Math.PI/2,skin,'grip');ctx.restore();
  }
  function bodyFigure(ctx,q,o) {
    const shift=[-18,0],far=p=>add(p,shift);
    // Far limbs are offset in shallow depth, with both feet on their support.
    P.part(ctx, "far-thigh", 'region', () => (segment(ctx,far(q.hip),far(q.knee),25,27,18,F.mixHex(C.blue,C.ink,.13))));
    P.part(ctx, "far-shin", 'region', () => (segment(ctx,far(q.knee),far(q.ankle),18,18,11,F.mixHex(C.blue,C.ink,.13))));
    P.part(ctx, "far-foot", 'region', () => (foot(ctx,far(q.ankle),C.tealDk)));
    P.part(ctx, "far-upper-arm", 'region', () => (segment(ctx,far(q.shoulder),far(q.elbow),21,22,15,C.tealDk)));
    P.part(ctx, "far-forearm", 'region', () => (segment(ctx,far(q.elbow),far(q.hand),15,17,10,F.mixHex(skin,C.ink,.13))));
    let torsoPts=[[0,-27],[0.28,-27],[0.65,-27],[0.92,-27],[1.06,-10],[1.05,10],
      [0.85,37],[0.63,35],[0.38,24],[0,30],[-0.13,16],[-0.13,-16]].map(([v,n])=>body(q,v*q.torso,n));
    if(q.name==='benchPress')torsoPts=[[220,419],[235,433],[340,431],[405,434],[425,420],
      [403,397],[350,399],[310,405+Math.sqrt(93*93-75*75)-83+6],[260,379],[235,389],[221,401]];
    P.part(ctx, "torso", 'region', () => (H.blob(ctx,torsoPts,person().shade(ctx,C.teal,q.hip[0]-30,q.hip[1],q.shoulder[0]+30,q.shoulder[1],.22,.24))));
    P.part(ctx, "near-thigh", 'region', () => (segment(ctx,q.hip,q.knee,27,30,20,C.blue)));
    P.part(ctx, "near-shin", 'region', () => (segment(ctx,q.knee,q.ankle,19,20,12,C.blue)));
    P.part(ctx, "near-foot", 'region', () => (foot(ctx,q.ankle,C.teal)));
    const active=library[q.name].muscles;
    const color=id=>K.hot(o.highlight,{id})||K.hot(o.highlight,{id:'muscles'})?C.amber:C.coral;
    const has=id=>active.includes(id);
    const thighU=unit(q.hip,q.knee),thighN=perp(thighU);
    // Anterior thigh is the upper/right edge during a squat; posterior is opposite.
    const anterior=mul(thighN,-1);
    if(has('quads'))P.part(ctx, 'quads', 'region', () => (muscle(ctx,add(mix(q.hip,q.knee,0.2),mul(anterior,14)),add(mix(q.hip,q.knee,0.83),mul(anterior,12)),12,color('quads'))));
    if(has('hamstrings'))P.part(ctx, 'hamstrings', 'region', () => (muscle(ctx,add(mix(q.hip,q.knee,0.23),mul(anterior,-15)),add(mix(q.hip,q.knee,0.86),mul(anterior,-10)),11,color('hamstrings'))));
    if(has('glutes'))P.leaf(ctx, 'glutes', 'mark', () => (H.blob(ctx,[[12,-9],[0,-36],[-19,-30],[-23,-5],[-5,5]].map(([v,n])=>body(q,v,n)),color('glutes'))));
    ctx.save();ctx.beginPath();F.spline(ctx,torsoPts,true);ctx.clip();
    if(has('erectors'))P.part(ctx, 'erectors', 'region', () => (muscle(ctx,body(q,q.torso*0.22,-21),body(q,q.torso*0.83,-21),9,color('erectors'))));
    if(has('lats'))P.leaf(ctx, 'lats', 'mark', () => (H.blob(ctx,[[0.29,-12],[0.53,-29],[0.84,-24],[0.7,0],[0.42,9]].map(([v,n])=>body(q,v*q.torso,n)),color('lats'))));
    if(has('upperBack'))P.part(ctx, 'upperBack', 'region', () => (muscle(ctx,body(q,q.torso*0.82,-17),body(q,q.torso*1.01,-10),10,color('upperBack'))));
    if(has('chest'))P.part(ctx, 'chest', 'region', () => (muscle(ctx,[248,398],[316,395],13,color('chest'))));
    ctx.restore();
    // A short contour crease separates abdomen from the pelvis; no bolt-like rings.
    H.line(ctx,[body(q,17,19),body(q,2,26)],C.tealDk,3);
    H.line(ctx,[add(q.knee,[-10,-2]),add(q.knee,[8,1])],F.rgba(C.tealDk,0.6),2);
    P.part(ctx, "near-upper-arm", 'region', () => (segment(ctx,q.shoulder,q.elbow,22,23,15,C.teal)));
    P.part(ctx, "near-forearm", 'region', () => (segment(ctx,q.elbow,q.hand,15,18,10,skin)));
    const armN=perp(unit(q.shoulder,q.elbow));
    // Keep the muscle side attached to the rotating humerus; a body-facing
    // sign test would make the patch flip abruptly as the arm passes horizontal.
    const armAnterior=mul(armN,-1);
    if(has('triceps'))P.part(ctx, 'triceps', 'region', () => (muscle(ctx,add(mix(q.shoulder,q.elbow,0.2),mul(armAnterior,-7)),add(mix(q.shoulder,q.elbow,0.82),mul(armAnterior,-7)),9,color('triceps'))));
    if(has('biceps'))P.part(ctx, 'biceps', 'region', () => (muscle(ctx,add(mix(q.shoulder,q.elbow,0.22),mul(armAnterior,8)),add(mix(q.shoulder,q.elbow,0.78),mul(armAnterior,8)),11,color('biceps'))));
    if(has('deltoids'))P.part(ctx, 'deltoids', 'region', () => (muscle(ctx,body(q,q.torso+7,1),mix(q.shoulder,q.elbow,0.34),16,color('deltoids'))));
    if(K.hot(o.highlight,{id:'spine'}))H.line(ctx,[body(q,25,-27),body(q,q.torso*0.9,-27)],C.amber,3);
    if(K.hot(o.highlight,{id:'core'}))muscle(ctx,body(q,32,21),body(q,70,27),6,C.amber);
    P.part(ctx, "head", 'region', () => (drawHead(ctx,q)));
  }
  function badge(ctx,pt,n,p,t) {
    if(p<=0)return;
    P.leaf(ctx, "panel", 'group', () => (H.item(ctx,p,0,1,...pt,()=>{
      H.dot(ctx,...pt,24,C.ink);
      ctx.strokeStyle=F.rgba(C.amber,0.8+0.12*Math.sin(t*2));ctx.lineWidth=2.5;
      ctx.beginPath();ctx.arc(...pt,24,0,F.TAU);ctx.stroke();
      K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:String(n),x:pt[0],y:pt[1]+12,p:P.progress(1),align:'center',color:C.amber})));
    })));
  }
  function draw(ctx,V,o={}) {
    o=K.state(o,{labels:'boolean'});
    const name=Object.prototype.hasOwnProperty.call(library,o.lift)?o.lift:'squat',d=library[name],s=K.state(o,{labels:'boolean'});
    const phase=Number.isFinite(o.phase)?F.clamp(o.phase):(1-Math.cos(s.t*Math.PI/2))/2,q=pose(name,phase);
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0,dash:[]},()=>{
    K.scope(ctx,H.titlePart,()=> (K.scope(ctx,H.titlePart,()=>{
    if (s.labels===false) return;
    K.text(ctx,{...H.ink,text:d.title,x:60,y:65,p:P.progress(s.p),size:46});
    if (name==='pullUp'?'Side view | fixed overhand bar':'Side view | bar width opened for clarity') K.text(ctx,{...H.ink,
      text:name==='pullUp'?'Side view | fixed overhand bar':'Side view | bar width opened for clarity',x:60,y:112,p:K.progress(K.number(s.p,H.unit),{i:1,n:2,spread:.42}),color:C.textDim});
})));
    if(s.labels)K.scope(ctx,H.labelPart,()=> (K.text(ctx,{...H.ink,text:phase<0.05?d.positions[0]:phase>0.95?d.positions[1]:'In motion',x:1215,y:65,p:P.progress(s.p),align:'right',color:C.tealLt})));
    P.leaf(ctx, "ground", 'region', () => (H.item(ctx,s.p,0,5,390,500,()=>{
      if(name==='benchPress') {
        H.box(ctx,132,439,320,20,C.blue,9);
        H.line(ctx,[[166,459],[166,619]],C.blue,13);H.line(ctx,[[426,459],[426,619]],C.blue,13);
        H.line(ctx,[[145,619],[192,619]],C.blue,11);H.line(ctx,[[405,619],[451,619]],C.blue,11);
      }
      if(name!=='pullUp')H.line(ctx,[[90,floor],[682,floor]],F.rgba(C.blueLt,0.45),3);
    })));
    P.leaf(ctx, "actor", 'group', () => (H.item(ctx,s.p,1,5,380,420,()=>bodyFigure(ctx,q,o))));
    P.leaf(ctx, "barbell", 'group', () => (H.item(ctx,s.p,2,5,380,360,()=>{
      if(name==='pullUp') {
        F.arrow(ctx,[[650,520],[650,300]],1,{color:C.amber,width:4+2*K.hot(o.highlight,{id:'path'}),dash:[7,9],head:13});
      } else {
        const path=pathPoints(name);
        H.line(ctx,path,F.rgba(C.amber,0.9),4+2*K.hot(o.highlight,{id:'path'}),[8,8]);
        F.arrow(ctx,path.slice(-8),1,{color:C.amber,width:4,head:13,smooth:false});
        H.dot(ctx,...path[0],6,C.amber);H.dot(ctx,...path[path.length-1],6,C.amber);
        if(name==='squat'||name==='deadlift')H.line(ctx,[[q.bar[0],path[0][1]],[q.bar[0],floor]],F.rgba(C.amber,0.28),2,[4,8]);
      }
      P.part(ctx, "equipment", 'group', () => (equipment(ctx,q)));
      EX.parts.part(ctx,'far-hand','region',()=>grip(ctx,add(q.hand,[-18,0]),add(q.elbow,[-18,0])));
      EX.parts.part(ctx,'near-hand','region',()=>grip(ctx,q.hand,q.elbow));
    })));
    { // Coaching cards are component content; figure callouts remain optional.
      P.leaf(ctx, "cue-panel", 'card', () => (H.item(ctx,s.p,3,5,975,355,()=>H.box(ctx,725,156,515,350,F.rgba(C.ink,0.35),25))));
      d.cues.forEach((cue,i)=>{ return P.link(ctx, 'cue-' + (i + 1), 'row', "cue-panel", () => {
        const p=K.progress(s.p,{i:i+2,n:5,spread:.42}),y=209+i*110;
        if(s.labels)badge(ctx,q.badges[i],i+1,p,s.t);
        badge(ctx,[762,y-13],i+1,p,s.t);
        P.leaf(ctx, "label-cue-0", 'label', () => ((K.text(ctx,{...H.ink,text:cue[0],x:800,y,p:P.progress(p)}))));
        P.leaf(ctx, "label-cue-1", 'label', () => (((s.labels || name!=='row' || i!==1) && K.text(ctx,{...H.ink,text:cue[1],x:800,y:y+46,p:P.progress(p),color:C.textDim}))));
      }); });
    }
    { // Genuine muscle colour key remains in bare mode.
      P.leaf(ctx, "muscle-legend", 'legend', () => (H.item(ctx,s.p,4,5,980,590,()=>{
        H.dot(ctx,749,542,9,C.coral);P.leaf(ctx, "label-main-muscles", 'label', () => (K.text(ctx,{...H.ink,text:'Main muscles',x:770,y:554,p:P.progress(1),color:C.textDim})));
        d.muscles.forEach((id,i)=>{ return P.part(ctx, id, 'edge', () => {
          const x=i%2===0?750:1000,y=603+Math.floor(i/2)*48;
          H.dot(ctx,x,y-12,5,colorForLegend(o,id));
          P.leaf(ctx, "label-names-id", 'label', () => (K.text(ctx,{...H.ink,text:names[id],x:x+17,y,p:P.progress(1)})));
        }); });
      })));
      K.scope(ctx,H.labelPart,()=> ((s.labels && K.text(ctx,{...H.ink,text:name==='pullUp'?'Amber arrow: body motion':'Amber trace: bar-centre path',x:70,y:684,p:K.progress(s.p,{i:4,n:5,spread:.42}),color:C.textDim}))));
    }
    });
  }
  function colorForLegend(o,id){return K.hot(o.highlight,{id})||K.hot(o.highlight,{id:'muscles'})?C.amber:C.coral;}
  K.register('compoundLift',{draw,pose,joint,library,pathPoints,body,names});
})();
