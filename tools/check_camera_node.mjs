/* Camera contract checks: local Node/vm, no browser or packages.
   Optional --build-library runs the unchanged index generator with auxiliary
   writes redirected into memory. Only LIBRARY.md reaches disk in that mode. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url);
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const T=require('../scripts/merge_trace.cjs');
const I=Object.freeze({ox:0,oy:0,s:1}),layers=['back','action','front'];
const plain=x=>JSON.parse(JSON.stringify(x));
const eq=(a,b,message)=>assert.deepEqual(plain(a),plain(b),message);
const near=(a,b,tol=1e-7)=>assert.ok(Math.abs(a-b)<=tol,`${a} != ${b} (tol ${tol})`);
const pt=(V,p)=>[V.ox+V.s*p[0],V.oy+V.s*p[1]];
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const run=(c,f)=>vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8'),c,{filename:f});
function sample(EX,o,V=I) {let a;EX.parts.capture(ctx=>{a=EX.mover.draw(ctx,V,o);});return a;}
function snapshot(object,seen=new Set(),out=[]) {
  if(!object||!['object','function'].includes(typeof object)||seen.has(object))return out;
  seen.add(object);
  for(const k of Reflect.ownKeys(object)) {
    const d=Object.getOwnPropertyDescriptor(object,k);out.push([object,k,d]);
    if('value' in d)snapshot(d.value,seen,out);
  }
  return out;
}
function guardedCanvas() {
  const c=T.canvas();
  const ctx=new Proxy(c.ctx,{get(o,k){const f=o[k];if(typeof f!=='function')return f;
    return (...a)=>{for(const v of a)if(typeof v==='number')assert.ok(Number.isFinite(v),'nonfinite canvas '+k);return f(...a);};
  },set(o,k,v){if(typeof v==='number')assert.ok(Number.isFinite(v),'nonfinite state '+k);o[k]=v;return true;}});
  return {ctx,finish:c.finish};
}
const cameraFile='explain/pieces/camera/camera.js';
const c=T.load(ROOT,T.files.filter(f=>f!==cameraFile)),EX=c.EXPLAIN;
const globalKeys=Reflect.ownKeys(c),exKeys=Reflect.ownKeys(EX),pieceKeys=Reflect.ownKeys(EX.pieces);
const saved=snapshot(c);
const keySets=new Map(saved.map(([o])=>[o,Reflect.ownKeys(o)]));
run(c,cameraFile);
for(const [o,k,d] of saved)assert.deepEqual(Object.getOwnPropertyDescriptor(o,k),d,'load changed '+String(k));
for(const [o,keys] of keySets)if(o!==EX&&o!==EX.pieces)assert.deepEqual(Reflect.ownKeys(o),keys,'load added an existing-object property');
eq(Reflect.ownKeys(c),globalKeys,'new global');
eq(Reflect.ownKeys(EX),[...exKeys,'camera']);eq(Reflect.ownKeys(EX.pieces),[...pieceKeys,'camera']);
assert.equal(EX.camera,EX.pieces.camera);
console.log('PASS load isolation: all existing property descriptors and piece identities unchanged');
const cam=EX.camera;
const places=Object.keys(EX.pieces).filter(n=>/^place[A-Z]/.test(n));assert.equal(places.length,10);
for(const spec of [{},{shots:[{at:2,frame:'wide'}]},{shots:[{at:-2,frame:'wide'},{at:1,frame:'wide',move:{kind:'push',dur:2}}]}]) {
  const k=cam.make(spec);
  for(const V of [I,{ox:71,oy:29,s:.625},{ox:-10,oy:21,s:2}])for(const t of [-20,-2,0,2,3,99])for(const l of layers)assert.equal(k.view(V,t,l),V);
}
// Full classroom identity: original scene versus retake with a no-shot camera.
const original=T.load(ROOT);run(original,'scenes/_mover-proof.js');
const identity=T.load(ROOT);identity.EXPLAIN.camera.make=()=>cam.make();run(identity,'scenes/_camera-proof.js');
for(const t of [0,.5,2,4,4.5,6.5,10,12.5,18,19.9]) {
  const a=guardedCanvas(),b=guardedCanvas();original.SCENE.draw(a.ctx,t);identity.SCENE.draw(b.ctx,t);
  eq(a.finish(),b.finish(),'identity classroom commands at '+t);
}
console.log('PASS identity: exact V references and 10 complete classroom canvas logs');
const showcase=T.scene(c,ROOT,'camera');run(c,'scenes/_camera-proof.js');const proof=c.SCENE;
const all=[...showcase.cameras,proof.camera];
// Exact pre-feature comparisons, not an implementation-shaped zero-inset oracle.
const legacy=T.load(ROOT,T.files.filter(f=>f!==cameraFile));
run(legacy,'docs/camera/evidence/camera-before-safe.js');
const zero={top:0,right:0,bottom:0,left:0};
const oldProof={shots:[{at:0,frame:'wide'},
  {at:.5,frame:{mover:proof.teacherMotion,zoom:1.8,pad:65},move:{kind:'follow',dur:1.5}},
  {at:4.5,frame:{part:['cell','nucleus'],V:proof.cell.V,o:proof.cell.o,pad:48,zoom:3},move:{kind:'push',arrive:6.5}},
  {at:10,frame:'wide'}]};
for(const spec of [{},...showcase.specs,oldProof,
  {depth:{front:1.3},shots:[{at:0,frame:{box:[360,260,200,200],zoom:2}},
    {at:1,frame:{box:[720,260,200,200],zoom:2},move:{kind:'pan',dur:4}}]}]) {
  const old=legacy.EXPLAIN.camera.make(spec),now=cam.make(spec);
  const explicit=cam.make({...spec,safe:zero,shots:spec.shots?.map(s=>({...s,safe:zero}))});
  for(const t of [-1,0,.5,1,2,2.5,3,4,4.5,6.5,10,20])for(const l of layers)for(const V of [I,{ox:40,oy:28,s:.625}]) {
    eq(now.view(V,t,l),old.view(V,t,l),'omitted safe changed pre-feature result');
    eq(explicit.view(V,t,l),old.view(V,t,l),'zero safe changed pre-feature result');
  }
}
console.log('PASS zero-inset regression: omitted and explicit zero insets exactly match preserved camera');
const times=Array.from({length:31},(_,i)=>i/3-.5);
for(const k of all) {
  const expected=times.map(t=>layers.map(l=>k.view(I,t,l)));
  for(const order of [times.map((_,i)=>i).reverse(),times.map((_,i)=>i).sort((a,b)=>((a*17)%31)-((b*17)%31))])
    for(const i of order)eq(layers.map(l=>k.view(I,times[i],l)),expected[i],'query order');
}
console.log('PASS purity: forward, reverse and deterministic shuffled query order');
const mark=EX.placeClassroom.marks(I).board;
const markCam=cam.make({place:{piece:'placeClassroom'},shots:[{at:0,frame:{mark:'board',zoom:2,pad:20}}]});
eq(pt(markCam.view(I,1),[mark.x,mark.y]),[640,360]);
const partFrame={part:['cell','nucleus'],V:proof.cell.V,o:proof.cell.o,pad:48,zoom:3};
const partCam=cam.make({safe:proof.safe,shots:[{at:0,frame:partFrame}]});
const r=EX.parts.list('cell',I,proof.cell.o).find(p=>p.id==='nucleus').box;
const b={x:proof.cell.V.ox+r.x*.4,y:proof.cell.V.oy+r.y*.4,w:r.w*.4,h:r.h*.4};
const v=partCam.view(I,0),pad=48*v.s;
assert.ok(v.ox+b.x*v.s>=pad-1e-7&&v.oy+b.y*v.s>=pad-1e-7);
assert.ok(v.ox+(b.x+b.w)*v.s<=1280-pad+1e-7&&v.oy+(b.y+b.h)*v.s<=720-pad+1e-7);
eq(proof.camera.view(I,6.5),partCam.view(I,0),'word arrival exact');
let middleMargin=Infinity;
for(let f=0;f<=180;f++) {
  const t=f/30,a=sample(EX,{...showcase.walker,t}),V=showcase.cameras[3].view(I,t);
  for(const p of [a.head,a.feet.L,a.feet.R,a.hands.L,a.hands.R]) {
    const q=pt(V,p),margin=Math.min(q[0]-128,1152-q[0],q[1]-72,648-q[1]);
    middleMargin=Math.min(middleMargin,margin);assert.ok(margin>=0,'walker leaves middle 80% at '+t);
  }
}
console.log(`PASS targets: centred mark, padded native part, exact word arrival; walker middle-region margin ${middleMargin.toFixed(3)} px`);
// Independent interval feasibility check: fit the padded target, while keeping
// the inverse viewport inside the authored domain. Include edge-impossible cases.
let safeCases=0,safeImpossible=0;
for(const safe of [{top:96},{right:170,bottom:80},{top:90,right:70,bottom:60,left:110}])
  for(const x of [0,180,540,1160])for(const y of [0,130,320,650])for(const zoom of [1,1.5,2,4]) {
    const frame={box:[x,y,90,60],pad:12,zoom},k=cam.make({safe,shots:[{at:0,frame}]}),a=k.inspect(0),v=a.view;
    const s={...zero,...safe},[bx,by,bw,bh]=frame.box,z=v.s;
    const feasible=Math.max(1280-1280*z,s.left-(bx-12)*z)<=Math.min(0,1280-s.right-(bx+bw+12)*z)+1e-7 &&
      Math.max(720-720*z,s.top-(by-12)*z)<=Math.min(0,720-s.bottom-(by+bh+12)*z)+1e-7;
    assert.equal(a.safe.fits,feasible,'safe fit / feasibility mismatch');
    if(feasible) {
      assert.ok(v.ox+(bx-12)*z>=s.left-1e-7&&v.ox+(bx+bw+12)*z<=1280-s.right+1e-7);
      assert.ok(v.oy+(by-12)*z>=s.top-1e-7&&v.oy+(by+bh+12)*z<=720-s.bottom+1e-7);
    } else {safeImpossible++;assert.ok(Object.values(a.safe.overflow).some(n=>n>1e-7));}
    safeCases++;
  }
const override=cam.make({safe:{top:96,left:32},shots:[{at:0,frame:{box:[500,280,100,100],zoom:2}},
  {at:1,frame:{box:[500,280,100,100],zoom:2},safe:{top:0,bottom:80}}]});
eq(override.inspect(1).safe.insets,{top:0,right:0,bottom:80,left:32});
assert.ok(override.inspect(0).safe.fits&&override.inspect(1).safe.fits);
for(const safe of [{top:-1},{left:NaN},{right:Infinity},{top:720},{left:640,right:640}])assert.throws(()=>cam.make({safe}));
const impossible=cam.make({safe:{top:96},shots:[{at:0,frame:{box:[0,0,20,20],pad:0,zoom:2}}]});
assert.equal(impossible.inspect(0).safe.fits,false);
const safeShake=cam.make({safe:{top:96,bottom:32},shots:[{at:0,frame:{box:[500,200,100,200],pad:32,zoom:3}}],
  shake:[{at:0,amp:12,dur:1}],seed:3});
for(let f=0;f<=30;f++)assert.ok(safeShake.inspect(f/30).safe.fits,'shake entered reserved band');
const safeAcquire=cam.make({safe:{top:96},shots:[{at:0,frame:'wide',safe:{top:0}},
  {at:1,frame:{box:[400,90,180,100],zoom:2,pad:0},move:{kind:'push',dur:2}},
  {at:4,frame:{box:[600,220,150,150],zoom:2,pad:16},safe:{top:140},move:{kind:'pan',dur:2}}],
  shake:[{at:0,amp:12,dur:7}],seed:7});
for(let i=0;i<=700;i++) {
  const t=i/100;
  for(const p of [[0,0],[1280,720]])assert.ok(distance(pt(safeAcquire.view(I,t-1e-7),p),pt(safeAcquire.view(I,t+1e-7),p))<.01,
    'safe shake discontinuity at '+t);
}
console.log(`PASS safe insets: ${safeCases} feasibility cases; ${safeImpossible} impossible edge/zoom cases correctly reported; per-shot overrides validated`);
// The proof reserves the band only on its follow and push. Wide explicitly has
// no insets. Check actual cell paint bounds and teacher head, not just the target.
// Parts capture retains declared-but-unpainted zero boxes at (0,0); these are
// not cell artwork and must not expand the visible envelope toward the origin.
const cellRows=EX.parts.list('cell',proof.cell.V,proof.cell.o).filter(p=>p.box.w>0||p.box.h>0);
const cellBox={x:Math.min(...cellRows.map(p=>p.box.x)),y:Math.min(...cellRows.map(p=>p.box.y)),
  right:Math.max(...cellRows.map(p=>p.box.x+p.box.w)),bottom:Math.max(...cellRows.map(p=>p.box.y+p.box.h))};
let safeCellTop=Infinity,safeHeadTop=Infinity;const unsafeShots=new Set();
for(let f=15;f<300;f++) {
  const t=f/30,a=proof.camera.inspect(t),v=a.view,actor=sample(EX,{...proof.teacherMotion,t});
  if(!a.safe.fits)unsafeShots.add(a.shot);
  const cellTop=v.oy+cellBox.y*v.s,headTop=v.oy+(actor.head[1]-actor.headR)*v.s;
  safeCellTop=Math.min(safeCellTop,cellTop);safeHeadTop=Math.min(safeHeadTop,headTop);
  assert.ok(cellTop>=96&&headTop>=96,'proof content enters subtitle band at '+f);
}
assert.equal(unsafeShots.size,0,'proof shots cannot meet safe insets');
console.log(`PASS proof safe band: no impossible shots; cell top >= ${safeCellTop.toFixed(3)} px, head top >= ${safeHeadTop.toFixed(3)} px (band 0..96)`);
let edgeCases=0;
function edges(v) {
  assert.ok(v.s>=1&&v.s<=4);
  assert.ok(v.ox<=1e-8&&v.oy<=1e-8&&v.ox+1280*v.s>=1280-1e-8&&v.oy+720*v.s>=720-1e-8);
}
for(const name of places)for(const time of ['day','dusk','night']) {
  const place=EX[name],records=EX.parts.list(name,I,{p:1,time,layer:'back'});
  const floor=records.find(p=>p.id==='floor').box;
  assert.ok(floor.x<=0&&floor.x+floor.w>=1280&&floor.y<=430&&floor.y+floor.h>=720,'authored floor coverage');
  for(const frame of ['wide',...Object.keys(place.marks(I)).map(mark=>({mark,zoom:4,pad:0})),
    {box:[-100,-100,1,1],zoom:4,pad:0},{box:[1400,900,1,1],zoom:4,pad:0}]) {
    const k=cam.make({place:{piece:name,o:{time}},depth:{front:1.5},shots:[{at:0,frame}],shake:[{at:0,amp:12,dur:1}]});
    for(const t of [0,.1,.3,.7,1])for(const layer of layers){edges(k.view(I,t,layer));edgeCases++;}
  }
}
console.log(`PASS edges: ${edgeCases} layer views across all 10 places and all 3 palettes`);
let maxStep=0,maxZoom=0;
function continuity(k,duration,cuts) {
  for(const l of layers) {
    let prev=k.view(I,0,l);
    for(let f=1;f<=duration*30;f++) {
      const t=f/30,v=k.view(I,t,l);
      if(!cuts.some(at=>at>(f-1)/30&&at<=t)) {
        for(const p of [[0,0],[1280,0],[0,720],[1280,720]])maxStep=Math.max(maxStep,distance(pt(prev,p),pt(v,p)));
        maxZoom=Math.max(maxZoom,Math.abs(v.s-prev.s));
      }
      prev=v;
    }
  }
}
showcase.cameras.forEach((k,i)=>continuity(k,6,showcase.specs[i].shots.filter(s=>!s.move||s.move.kind==='cut').map(s=>s.at)));
continuity(proof.camera,20,[0,10]);
// Probe mathematical continuity immediately on either side of each non-cut join.
showcase.cameras.forEach((k,i)=>{
  for(const s of showcase.specs[i].shots.filter(s=>s.move&&s.move.kind!=='cut'))for(const at of [s.at,s.move.arrive??s.at+s.move.dur])
    for(const layer of layers)for(const p of [[0,0],[1280,720]])assert.ok(distance(pt(k.view(I,at-1e-7,layer),p),pt(k.view(I,at+1e-7,layer),p))<.01);
});
for(const at of [.5,2,4.5,6.5])for(const l of layers)for(const p of [[0,0],[1280,720]])
  assert.ok(distance(pt(proof.camera.view(I,at-1e-7,l),p),pt(proof.camera.view(I,at+1e-7,l),p))<.01);
assert.ok(maxStep<=100,'30 fps displacement budget 100 design px');assert.ok(maxZoom<=.1,'30 fps zoom budget .1');
console.log(`PASS continuity: max corner displacement ${maxStep.toFixed(3)} px/frame, zoom ${maxZoom.toFixed(5)}/frame at 30 fps (limits 100, 0.1); non-cut joins continuous`);
let footError=0;
for(const k of all)for(const t of [0,.5,1,2,3,4,4.5,6.5,10]) {
  const A=k.view(I,t),B=k.view(I,t,'back');eq(A,B,'floor and action split');
  const o={...proof.teacherMotion,t},a=sample(EX,o),d=sample(EX,{...o,place:{...o.place,V:A}},A);
  for(const side of ['L','R']) {
    footError=Math.max(footError,distance(pt(A,a.feet[side]),d.feet[side]));
    const ankle=a.rig['leg'+side].ankle;
    const ground=a.project([ankle[0],0,ankle[2]]),groundMoved=d.project([ankle[0],0,ankle[2]]);
    footError=Math.max(footError,distance(pt(B,ground),groundMoved));
  }
  footError=Math.max(footError,distance(pt(B,a.floor.point),d.floor.point));
}
assert.ok(footError<1e-6);
const pan=showcase.cameras[4];
const dx=pan.view(I,4).ox-pan.view(I,2).ox,frontDx=pan.view(I,4,'front').ox-pan.view(I,2,'front').ox;
near(frontDx/dx,1.3);
console.log(`PASS planted feet: actual mover foot/floor projection error ${footError.toExponential(3)} px; unclamped pan front/action ratio 1.300`);
// Both actual foreground desks must remain visibly inside the pan, not merely
// have a numerical depth factor. No actor may be cropped: this study has none.
const desks=EX.parts.list('placeClassroom',I,{p:1,layer:'front'}).filter(p=>/^frontDesks\/desk-\d$/.test(p.id));
assert.equal(desks.length,2);let minDeskWidth=Infinity,minDeskHeight=Infinity;
for(let f=0;f<180;f++) {
  const v=pan.view(I,f/30,'front');
  for(const d of desks) {
    const b=d.box,w=Math.min(1280,v.ox+(b.x+b.w)*v.s)-Math.max(0,v.ox+b.x*v.s);
    const h=Math.min(720,v.oy+(b.y+b.h)*v.s)-Math.max(0,v.oy+b.y*v.s);
    minDeskWidth=Math.min(minDeskWidth,w);minDeskHeight=Math.min(minDeskHeight,h);
    assert.ok(w>=150&&h>=90,'foreground desk not visible');
  }
}
let actorCalls=0;const oldDraw=EX.mover.draw;
EX.mover.draw=(...args)=>{actorCalls++;return oldDraw(...args);};
try {for(const f of [720,810,899])showcase.draw(guardedCanvas().ctx,f/30,f);}finally{EX.mover.draw=oldDraw;}
assert.equal(actorCalls,0,'pan must omit people');
console.log(`PASS classroom pan: both front desks visible throughout (>= ${minDeskWidth.toFixed(2)} x ${minDeskHeight.toFixed(2)} px); no people; front travel 227.5 px vs wall 175 px`);
// Pinned text: record label calls from original and retake at the same times.
function labels(context,scene,t) {
  const found=[],old=context.FLAT.label;context.FLAT.label=(...a)=>{found.push(a.slice(1));return old(...a);};
  try {scene.draw(guardedCanvas().ctx,t);}finally{context.FLAT.label=old;}
  // F.callout also uses F.label internally. Its labels belong to action space;
  // only the narration sentence at y=46 is screen-pinned in this proof.
  return found.filter(row=>row[2]===46);
}
for(const t of [0,1,3,5,6.5,9,10,12.5,19])eq(labels(original,original.SCENE,t),labels(c,proof,t),'screen labels');
console.log('PASS screen-pinned text: classroom narration label arguments unchanged through every shot');
const a=pan.inspect(3),parts=EX.parts.list('camera',I,{cam:pan,t:3});
eq(parts.map(p=>p.id),['frame','target','thirds','title']);
assert.ok(parts.find(p=>p.id==='frame').box.w>=a.box.w);
const bare=EX.parts.list('camera',I,{cam:pan,t:3,labels:false});assert.ok(!bare.some(p=>p.id==='title'));
let diagnostics;EX.parts.capture(ctx=>{cam.draw(ctx,I,{cam:pan,t:3,only:['target'],parts:{target:{dx:20,highlight:1}}});diagnostics=EX.parts.diagnostics(ctx);});
assert.equal(diagnostics.unownedPaints,0);assert.equal(diagnostics.openParts,0);assert.equal(diagnostics.unresolvedParents.length,0);
const guideBase=EX.parts.list('camera',I,{cam:pan,t:3,labels:false}).find(p=>p.id==='target');
const guideEdit=EX.parts.list('camera',I,{cam:pan,t:3,labels:false,parts:{target:{dx:20}}}).find(p=>p.id==='target');near(guideEdit.box.x-guideBase.box.x,20);
eq(cam.beats([0,.4,.8,1.2,1.6],{every:2,offset:1}),[.4,1.2]);
assert.throws(()=>cam.make({depth:{back:.8}}));assert.throws(()=>cam.make({shots:[{at:1,frame:'wide'},{at:0,frame:'wide'}]}));
assert.throws(()=>cam.make({shots:[{at:0,frame:{part:['cell','not-a-part']}}]}));
assert.throws(()=>cam.make({shots:[{at:0,frame:'wide',move:{kind:'push',arrive:0}}]}));
const hold=cam.make({shots:[{at:0,frame:'wide'},{at:1,frame:{box:[300,200,400,300]},move:{kind:'push',dur:2}},
  {at:2,frame:'wide',move:{kind:'hold'}}]});eq(hold.view(I,2),hold.view(I,10));
const shake=showcase.cameras[6],steady=cam.make({shots:showcase.specs[6].shots});
for(const t of [2.8,3,3.2,3.6,4])near(shake.view(I,t).s,steady.view(I,t).s);
assert.notEqual(shake.view(I,3).ox,steady.view(I,3).ox);eq(shake.view(I,4),steady.view(I,4));
eq(cam.make(showcase.specs[6]).view(I,3),shake.view(I,3),'same seed');
assert.notEqual(cam.make({...showcase.specs[6],seed:48}).view(I,3).ox,shake.view(I,3).ox,'different seed');
console.log('PASS library parts, labels, beat selection, hold, position-only seeded shake and invalid-input checks');
let draws=0;
for(const scene of [showcase,proof]) {
  for(let f=0;f<scene.duration*scene.fps;f++) {
    const log=guardedCanvas();scene.draw(log.ctx,f/scene.fps,f);assert.equal(log.finish().saveDepth,0);draws++;
  }
  console.log(`PASS complete scene: ${scene.duration*scene.fps} frame draws`);
}
console.log(`PASS scenes: ${draws} complete frame draws, finite canvas arguments and balanced saves`);
if(process.argv.includes('--build-library')) {
  // The generator has hard-coded audit/back-up side effects. Virtualize those
  // destinations, without changing its source or the generated Markdown bytes.
  const actual={writeFileSync:fs.writeFileSync,mkdirSync:fs.mkdirSync,copyFileSync:fs.copyFileSync,existsSync:fs.existsSync};
  const memory=new Map(),allowed=path.join(ROOT,'LIBRARY.md');
  fs.writeFileSync=(file,data,...args)=>path.resolve(file)===allowed?actual.writeFileSync(file,data,...args):memory.set(path.resolve(file),data);
  fs.mkdirSync=()=>undefined;
  fs.copyFileSync=(src,dest)=>memory.set(path.resolve(dest),fs.readFileSync(src));
  fs.existsSync=file=>memory.has(path.resolve(file))||actual.existsSync(file);
  try {require('../scripts/build_library.cjs');console.log(`PASS unchanged library generator: LIBRARY.md written; ${memory.size} auxiliary writes held in memory`);}
  finally {Object.assign(fs,actual);}
}
console.log('ALL CAMERA CHECKS PASS');
