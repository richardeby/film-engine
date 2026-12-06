/* Offline reactions contract. No browser, dependencies, network or external writes.
   --write-review writes only the permitted showcase JSON and evidence frame lists. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
const require=createRequire(import.meta.url),T=require('../scripts/merge_trace.cjs');
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),I={ox:0,oy:0,s:1};
const plain=x=>JSON.parse(JSON.stringify(x)),eq=(a,b,m)=>assert.deepEqual(plain(a),plain(b),m);
const near=(a,b,e=1e-7)=>assert.ok(Math.abs(a-b)<=e,`${a} != ${b} (tolerance ${e})`);
const point=(V,p)=>[V.ox+p[0]*V.s,V.oy+p[1]*V.s];
function snapshot(object,seen=new Set(),rows=[]){
  if(!object||!['object','function'].includes(typeof object)||seen.has(object))return rows;
  seen.add(object);for(const k of Reflect.ownKeys(object)){const d=Object.getOwnPropertyDescriptor(object,k);rows.push([object,k,d]);if('value'in d)snapshot(d.value,seen,rows);}return rows;
}
const files=T.files.filter(f=>f.startsWith('explain/pieces/reactions/'));
assert.equal(files.length,2,'pack must load through manifest');
const c=T.load(ROOT,T.files.filter(f=>!files.includes(f))),EX=c.EXPLAIN,F=c.FIGURE;
const prior={globals:Reflect.ownKeys(c),ex:Reflect.ownKeys(EX),pieces:Reflect.ownKeys(EX.pieces)},saved=snapshot(c);
for(const f of files)vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8'),c,{filename:f});
for(const [object,k,d] of saved)assert.deepEqual(Object.getOwnPropertyDescriptor(object,k),d,'changed existing descriptor '+String(k));
eq(Reflect.ownKeys(c),prior.globals,'added global');
const types=['burst','dust','speedLines','sweat','pop','question','idea','sparkle','steam','gloom','shock','zzz'];
const key=t=>'react'+t[0].toUpperCase()+t.slice(1),R=EX.reactions;
eq(Object.keys(EX.pieces).filter(k=>!prior.pieces.includes(k)),types.map(key));
eq(Object.keys(EX).filter(k=>!prior.ex.includes(k)),[...types.map(key),'reactions']);
console.log('PASS loading: all prior global/piece descriptors unchanged; exactly 12 pieces and reactions API added');
function canvas(flat=false){
  const log=T.canvas(),glyphs=[],ink=[];let depth=0,paints=0;
  const ctx=new Proxy(log.ctx,{get(o,k){const f=o[k];if(typeof f!=='function')return f;return (...args)=>{
    for(const a of args)if(typeof a==='number')assert.ok(Number.isFinite(a),'nonfinite '+k);
    if(flat){assert.ok(!String(k).includes('Gradient'),'gradient');if(k==='fillText'||k==='strokeText')assert.ok(['!','?','z'].includes(args[0]),'forbidden lettering');}
    if(k==='fillText')glyphs.push({text:args[0],x:args[1],y:args[2],font:o.font,alpha:o.globalAlpha});
    if(['fill','stroke','fillText','strokeText'].includes(k))ink.push({op:k,color:k.startsWith('stroke')?o.strokeStyle:o.fillStyle,width:o.lineWidth,alpha:o.globalAlpha,args});
    if(k==='save')depth++;if(k==='restore')assert.ok(--depth>=0,'save underflow');
    if(['fill','stroke','fillRect','strokeRect','fillText'].includes(k))paints++;
    return f(...args);
  };},set(o,k,v){if(typeof v==='number')assert.ok(Number.isFinite(v),'nonfinite state '+k);
    if(flat&&k==='filter')assert.equal(v,'none');if(flat&&k==='shadowBlur')assert.equal(v,0);o[k]=v;return true;}});
  return {ctx,finish(){assert.equal(depth,0);return {...log.finish(),paints,glyphs,ink};}};
}
function trace(fn,flat=false){const log=canvas(flat);fn(log.ctx);return log.finish();}
function sample(o,V=I,pair=false){let info;EX.parts.capture(ctx=>{info=EX[pair?'moverPair':'mover'].draw(ctx,V,o);});return info;}
const phone=[];
for(const type of types){
  const api=EX[key(type)];assert.equal(api,EX.pieces[key(type)]);
  const times=[-.1,0,.01,.1,.2,.55,.8,.99,1,1.1].map(x=>x*api.duration);
  const draw=t=>trace(ctx=>api.draw(ctx,I,{t,seed:19,labels:false}),true);
  const expected=times.map(draw);
  if(type==='zzz'){
    const peak=expected[4].glyphs,fade=expected[6].glyphs,size=g=>parseFloat(g.font.match(/([\d.]+)px/)[1]);
    assert.equal(peak.length,3);assert.equal(fade.length,3);
    peak.forEach((g,i)=>{assert.equal(g.text,'z');assert.equal(fade[i].text,'z');
      assert.ok(fade[i].y<g.y&&size(fade[i])>size(g)&&fade[i].alpha<g.alpha,'z must rise, grow and fade');
      if(i)assert.ok(g.y<peak[i-1].y&&size(g)>size(peak[i-1]),'higher z must be larger');});
    assert.ok(expected[0].glyphs.every(g=>g.alpha===0));assert.ok(expected[8].glyphs.every(g=>g.alpha===0));
  }else assert.ok(expected.every(log=>log.glyphs.every(g=>g.text!=='z')),'z allowed only in sleep effect');
  for(const order of [[...times.keys()].reverse(),[3,0,9,1,7,4,2,8,6,5]])for(const i of order)eq(draw(times[i]),expected[i],type+' purity');
  for(const p of [0,.2,1])for(const alpha of [0,.4,1])for(const V of [I,{ox:130,oy:78,s:.37109375}])
    for(const t of times)trace(ctx=>api.draw(ctx,V,{t,p,alpha,labels:false}),true);
  let diagnostics;
  const parts=EX.parts.capture(ctx=>{api.draw(ctx,I,{t:api.duration*.2});diagnostics=EX.parts.diagnostics(ctx);});
  eq(parts.map(p=>p.id),api.partNames);assert.equal(diagnostics.unownedPaints,0);assert.equal(diagnostics.openParts,0);eq(diagnostics.unresolvedParents,[]);
  for(const id of api.partNames){
    const selected=EX.parts.list(key(type),I,{t:api.duration*.2,only:[id]});
    assert.ok(selected.find(p=>p.id===id).box.w>0);
    const visible=trace(ctx=>api.draw(ctx,I,{t:api.duration*.2,only:[id]}));assert.ok(visible.paints>0);
    const hidden=trace(ctx=>api.draw(ctx,I,{t:api.duration*.2,only:[id],except:[id]}));assert.equal(hidden.paints,0);
    const original=parts.find(p=>p.id===id),moved=EX.parts.list(key(type),I,{t:api.duration*.2,parts:{[id]:{dx:23}}}).find(p=>p.id===id);
    near(moved.box.x-original.box.x,23);
    const built=EX.parts.list(key(type),I,{t:api.duration*.2,p:0,parts:{[id]:{p:1}}}).find(p=>p.id===id);assert.ok(built.box.w>0,'independent build');
    assert.notEqual(trace(ctx=>api.draw(ctx,I,{t:api.duration*.2,highlight:id})).sha256,expected[4].sha256);
  }
  const boxes=parts.map(p=>p.box).filter(b=>b.w&&b.h),xs=boxes.flatMap(b=>[b.x,b.x+b.w]),ys=boxes.flatMap(b=>[b.y,b.y+b.h]);
  const w=(Math.max(...xs)-Math.min(...xs))*475/1280,h=(Math.max(...ys)-Math.min(...ys))*475/1280;
  assert.ok(Math.max(w,h)>=24&&Math.min(w,h)>=7,`${type} phone size ${w} x ${h}`);
  phone.push({effect:type,width:w,height:h});
  eq(trace(ctx=>api.draw(ctx,I,{t:api.duration*.2,labels:true})),trace(ctx=>api.draw(ctx,I,{t:api.duration*.2,labels:false})));
}
console.log('PASS effects: life/build/alpha/view matrix, finite flat paint, balanced saves, named parts/filter/edit/highlight, forward/backward/shuffled purity');
console.log('PASS phone geometry: peak longest extent >=24 px and shortest >=7 px at 475/1280, size=1; '+phone.map(p=>p.effect+' '+p.width.toFixed(1)+'x'+p.height.toFixed(1)).join(', '));
// Measure the composited place pixels under a conservative symbol bounding box.
// The software Canvas below renders place geometry/gradients at four samples per
// phone pixel. It does not substitute palette swatches or mocked glyph pixels.
// Full-opacity reading interval only: an intentionally transparent fire/fade
// cannot have a positive contrast guarantee. Browser font antialiasing is separate.
const contrastRows=[],contrastMinimum=1.25,phoneScale=475/1280;
const luminance=rgb=>rgb.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4)
  .reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
const ratio=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
const places=Object.keys(EX.pieces).filter(n=>/^place[A-Z]/.test(n));
// Independent pixel-sampler fixtures: opacity, affine gradient coordinates and
// rounded-corner coverage. Expectations are calculated without the sampler.
{
  const pixel={x:10,y:10};
  const mixed=placePixels(ctx=>{ctx.fillStyle='#000000';ctx.beginPath();ctx.rect(0,0,30,30);ctx.fill();ctx.globalAlpha=.5;ctx.fillStyle='#ffffff';ctx.fill();},[pixel])[0];
  mixed.forEach(v=>near(v,127.5));
  const gradient=placePixels(ctx=>{ctx.translate(10,0);ctx.scale(2,1);const g=ctx.createLinearGradient(0,0,10,0);g.addColorStop(0,'#000000');g.addColorStop(1,'#ffffff');ctx.fillStyle=g;ctx.beginPath();ctx.rect(0,0,10,30);ctx.fill();},[{x:19,y:10}])[0];
  gradient.forEach(v=>near(v,255*.475));
  const round=placePixels(ctx=>{ctx.fillStyle='#000000';ctx.beginPath();ctx.rect(0,0,30,30);ctx.fill();ctx.fillStyle='#ffffff';ctx.beginPath();c.FLAT.rrect(ctx,0,0,30,30,10);ctx.fill();},[{x:0,y:0},{x:15,y:15}]);
  eq(round,[[0,0,0],[255,255,255]]);
}
for(const [type,move,beat] of [['zzz','yawnstretch',3],['pop','startle',0],['question','thinking',0]]){
  const api=EX[key(type)],paints=trace(ctx=>api.draw(ctx,I,{t:api.duration*.2})).ink;
  const rims=paints.filter(p=>p.color===c.FLAT.C.amberCore&&p.op.startsWith('stroke'));
  assert.equal(rims.length,type==='zzz'?3:2,'each symbol component needs a rim');
  for(const p of rims){near(p.width,type==='question'&&p.width>10?15.7:5.7);near(p.alpha,1);}
  const fill=paints.find(p=>p.color!==c.FLAT.C.amberCore).color;
  const colours=[rgba(fill),rgba(rims[0].color)];
  assert.equal(rims[0].color,EX.moversHelpers.style({}).rim,'same cream as flat figures');
  near(5.7/2,300*.0095);
  for(const place of places)for(const time of ['day','dusk','night'])for(const phase of [.2,.55]){
    const t=1+api.duration*phase,actor=sample({move,t,cues:[{beat,at:1}],seed:31,place:{piece:place,V:I},at:{mark:'center'}});
    const V={ox:actor.head[0]*phoneScale,oy:actor.head[1]*phoneScale,s:phoneScale};
    const boxes=EX.parts.list(key(type),V,{t:api.duration*phase}).map(p=>p.box);
    const x0=Math.floor(Math.min(...boxes.map(b=>b.x))-3),x1=Math.ceil(Math.max(...boxes.map(b=>b.x+b.w))+3);
    const y0=Math.floor(Math.min(...boxes.map(b=>b.y))-3),y1=Math.ceil(Math.max(...boxes.map(b=>b.y+b.h))+3);
    const pixels=[];
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){
      assert.ok(x>=0&&x<475&&y>=0&&y<720*phoneScale,'symbol inside frame');
      pixels.push({x,y});
    }
    const background=placePixels(ctx=>EX[place].draw(ctx,{ox:0,oy:0,s:phoneScale},{p:1,t,time,labels:false,layer:'back'}),pixels);
    let worst=Infinity,where,minimumFillOnly=Infinity,minimumRimOnly=Infinity,weakFillPixel;
    background.forEach((rgb,i)=>{const best=Math.max(...colours.map(color=>ratio(color,rgb)));
      if(ratio(colours[0],rgb)<minimumFillOnly){minimumFillOnly=ratio(colours[0],rgb);weakFillPixel={...pixels[i],rgb,withOutline:best};}
      minimumRimOnly=Math.min(minimumRimOnly,ratio(colours[1],rgb));
      if(best<worst){worst=best;where={...pixels[i],rgb};}});
    assert.ok(worst>=contrastMinimum,`${type}/${place}/${time}/${phase}: contrast ${worst}`);
    // The tray slab's raised top begins at design y=340; exclude it and keep
    // all four coverage samples strictly inside the board surface.
    const board=place==='placeClassroom'?background.map((rgb,i)=>({rgb,...pixels[i]})).filter(p=>p.x>456*phoneScale&&p.x+1<959*phoneScale&&p.y>147*phoneScale&&p.y+1<339*phoneScale):[];
    const chalkboard=board.length?{pixels:board.length,fill:Math.min(...board.map(p=>ratio(colours[0],p.rgb))),rim:Math.min(...board.map(p=>ratio(colours[1],p.rgb)))}:null;
    contrastRows.push({effect:type,place,time,phase,pixels:pixels.length,minimum:worst,minimumFillOnly,minimumRimOnly,weakFillPixel,worstPixel:where,chalkboard});
  }
}
const chalkboard=contrastRows.find(r=>r.effect==='zzz'&&r.place==='placeClassroom'&&r.time==='day'&&r.phase===.2);
assert.ok(chalkboard.chalkboard.fill<2&&chalkboard.chalkboard.rim>=2.5&&chalkboard.chalkboard.rim>chalkboard.chalkboard.fill+1,'teal chalkboard regression: '+JSON.stringify(chalkboard));
console.log(`PASS chalkboard regression: teal fill ${chalkboard.chalkboard.fill.toFixed(3)}:1; cream rim ${chalkboard.chalkboard.rim.toFixed(3)}:1 (minimum 2.5:1)`);
console.log(`PASS contrast: ${contrastRows.length} symbol/place/daylight/life cases; fill or cream outline >=${contrastMinimum}:1 against every sampled background pixel at 475px; worst ${Math.min(...contrastRows.map(r=>r.minimum)).toFixed(3)}:1`);
let accents=0,impacts=0;
// All source-defined accents, including pairs; tiny windows keep this exhaustive test bounded.
for(const [name,M] of Object.entries(F.moves)){
  for(const a of M.accent||[]){
    const t=(1+a)*M.beats/2,events=R.moments({move:name},{from:t-.0001,to:t+.0001}).filter(m=>m.kind==='accent');
    assert.equal(events.length,M.pair?2:1,name+' accent '+a);
    for(const m of events){near(m.t,t,1e-9);assert.equal(m.phase,a);assert.equal(m.move,name);accents++;}
  }
  if(M.pair)for(const [j,meet] of (M.meet||[]).entries()){
    const t=(1+meet.from)*M.beats/2,events=R.moments({move:name},{from:t-.0001,to:t+.0001}).filter(m=>m.kind==='impact'&&m.contact===j);
    assert.equal(events.length,1,name+' contact '+j);near(events[0].t,t,1e-9);assert.equal(events[0].point,meet.a);assert.equal(events[0].peerPoint,meet.b);impacts++;
  }
}
console.log(`PASS source moments: ${accents} accents across all registered moves and pairs; ${impacts} authored pair contact starts exactly timed`);
const jump=R.moments({move:'jump'},{from:0,to:2}).filter(m=>m.kind==='land');assert.equal(jump.length,2);
for(const m of jump){near(m.t,.5,1e-5);const side=m.point.at(-1),height=t=>{const leg=F.solve(F.pose('jump',t/2))['leg'+side];return Math.min(leg.heel[1],leg.ball[1],leg.toe[1]);};assert.ok(height(m.t-.0001)>1e-9);assert.ok(height(m.t+.0001)<1e-9);}
const walker={who:'walker',track:[{move:'walk',to:[1.2,0],beats:8},{hold:2}],view:'side',bpm:120};
const native=F.track(walker.track,{seed:1,spb:.5}),lands=R.moments(walker,{from:0,to:6}).filter(m=>m.kind==='land');
const nativeLands=native.segs.flatMap(s=>s.plan?.feet?['L','R'].flatMap(side=>s.plan.feet[side].filter(ct=>Number.isFinite(ct.land)&&ct.land>=s.t0&&ct.land<12).map(ct=>({t:ct.land/2,point:'foot-'+side}))):[]);
assert.ok(nativeLands.length>=4);
for(const m of nativeLands)assert.ok(lands.some(l=>l.point===m.point&&Math.abs(l.t-m.t)<1e-9),'native footfall missing');
for(const m of lands.filter(m=>m.source==='plan'))assert.ok(nativeLands.some(l=>l.point===m.point&&Math.abs(l.t-m.t)<1e-9));
assert.equal(R.moments({move:'idle'},{from:0,to:2}).filter(m=>m.kind==='land').length,0,'standing is not landing');
const warp={move:'jump',cues:[{at:0,beat:0},{at:1.4,beat:2},{at:2,beat:5}]};
for(const m of R.moments(warp,{from:0,to:2}).filter(m=>m.kind==='accent'))near(EX.mover.beat({...warp,t:m.t})/4,m.cycle+m.phase,1e-9);
const track={track:[{move:'thinking',from:.1,to:.5,beats:4},{move:'idea',beats:4}],bpm:120};
const compiled=F.track(track.track,{seed:1,spb:.5});
const cutAccents=R.moments(track,{from:0,to:6}).filter(m=>m.kind==='accent');assert.ok(cutAccents.length>=3);
for(const m of cutAccents){const s=compiled.segs[compiled.segAt(m.t*2)];near(s.phase(m.t*2),m.cycle+m.phase,1e-8);}
console.log('PASS land/clock: jump contact within 0.00001 s, native planned walking/closing footfalls exact, no standing footsteps, nonlinear cue warp and phase-cut track accents');
let travelAccents=0;
for(const move of ['walk','run','sprint','tagrun','skip'])for(const mirror of [false,true]){
  const options={track:[{move,to:[2,0],beats:12,mirror},{hold:2}]},native=F.track(options.track,{seed:1,spb:.5});
  const list=R.moments(options,{from:0,to:8}).filter(m=>m.kind==='accent');assert.ok(list.length>0);
  for(const m of list){const beat=m.t*2,s=native.segs[native.segAt(beat)];
    if(s.kind!=='travel'||beat<=s.plan.Tk(1)||beat>=s.plan.Tk(s.plan.m))continue;
    const meta=s.raw(beat).meta;assert.equal(meta.move,move);near(meta.cycle+meta.u,m.cycle+m.phase,1e-8);travelAccents++;
  }
}
assert.ok(travelAccents>=20);
const overlayOptions={track:[{walkTo:[2,0],upper:{move:'thinking',beats:4,offset:.1}}]},overlayTrack=F.track(overlayOptions.track,{seed:1,spb:.5});
const overlay=R.moments(overlayOptions,{from:0,to:6}).filter(m=>m.layer==='upper');assert.ok(overlay.length>0);
for(const m of overlay)near((m.t*2-overlayTrack.db)/4+.1,m.cycle+m.phase,1e-8);
console.log(`PASS native track source clocks: ${travelAccents} interior accents across five travelling moves, both mirror settings; upper-layer accents follow native grid`);
eq(R.auto({move:'idle'},{from:0,to:2}),[]);eq(R.auto({move:'startle'},{map:{},from:0,to:2}),[]);
const custom={startle:{accent:[{effect:'question',point:'head'}]}},before=JSON.stringify(custom);
assert.ok(R.auto({move:'startle'},{map:custom,from:0,to:2}).every(q=>q.effect==='question'));assert.equal(JSON.stringify(custom),before);
eq(R.moments({move:'jump',beat:1},{from:0,to:2}),[]);
const cues=R.auto({move:'startle'},{from:0,to:2});eq(JSON.parse(JSON.stringify(cues)),cues);
eq(R.moments({move:'jump'},{from:0,to:2}).filter(m=>m.t>=.4&&m.t<.8),R.moments({move:'jump'},{from:.4,to:.8}),'range consistency');
console.log('PASS auto: only explicitly named map entries produce cues; custom/empty maps, plain JSON, frozen clocks and range consistency');
const dustyMap={...R.defaultMap};
for(const move of ['walk','run','sprint']){
  const options={move},range={from:0,to:4},normal=R.auto(options,range);
  assert.ok(R.moments(options,range).some(m=>m.kind==='land'),'ordinary footfalls still exist for sound');
  assert.ok(normal.every(q=>q.effect!=='dust'),'no ordinary-step dust by default');
  dustyMap[move]={...R.defaultMap[move],land:[{effect:'dust'}]};
  assert.ok(R.auto(options,{...range,map:dustyMap}).some(q=>q.effect==='dust'),'scene map opts into dust');
  if(move!=='walk')for(const effect of ['speedLines','sweat'])assert.ok(normal.some(q=>q.effect===effect));
}
for(const move of ['jump','stomp','startle'])assert.ok(R.auto({move},{from:0,to:4}).some(q=>q.effect==='dust'&&q.moment.kind==='land'));
eq(Object.keys(R.defaultMap).filter(move=>R.defaultMap[move].land?.some(rule=>rule.effect==='dust')).sort(),['jump','startle','stomp']);
console.log('PASS revision: three lowercase z letters rise/grow/fade; only jump/stomp/startle get default dust; walk/run/sprint dust is opt-in; speedLines and sweat retained');
const placed={...walker,track:[{move:'walk',to:{mark:'center'},beats:8},{hold:2}],place:{piece:'placeGym',V:I},at:{mark:'entrance'}};
const moving=R.auto(placed,{map:dustyMap,from:0,to:6}),cam=EX.camera.make({shots:[{at:0,frame:'wide'},
  {at:.2,frame:{box:[380,200,500,400],zoom:1.3},move:{kind:'push',dur:3}}]});
let attached=0,first=null,last=null;
for(let frame=0;frame<180;frame++){
  const t=frame/30,V=cam.view(I,t),base=sample({...placed,t}),actual=sample({...placed,t,place:{...placed.place,V}},V);
  for(const p of ['head','chest']){const projected=point(V,base[p]);near(actual[p][0],projected[0],1e-6);near(actual[p][1],projected[1],1e-6);}
  const solve=F.solve,pose=F.pose;F.solve=()=>{throw Error('effect independently solved mover');};F.pose=()=>{throw Error('effect independently posed mover');};
  try{
    const log=canvas(true),rendered=R.draw(log.ctx,V,{t,cues:moving,drawn:{walker:actual}});log.finish();
    for(const item of rendered){eq(item.anchor,actual.feet[item.cue.anchor.point.at(-1)]);attached++;}
    eq(R.anchor({kind:'mover',who:'walker',point:'head'},V,{walker:actual}),actual.head);
  }finally{F.solve=solve;F.pose=pose;}
  if(!first)first=base.head;last=base.head;
}
assert.ok(attached>20);assert.ok(Math.hypot(last[0]-first[0],last[1]-first[1])>30);
const V={ox:40,oy:20,s:.7};eq(R.anchor({kind:'point',point:[20,30]},V),point(V,[20,30]));
const mark=EX.placeGym.marks(V).center;eq(R.anchor({kind:'mark',place:{piece:'placeGym'},mark:'center'},V),[mark.x,mark.y]);
const row=EX.parts.list('cell',V,{p:1}).find(p=>p.id==='nucleus');eq(R.anchor({kind:'part',piece:{name:'cell',o:{p:1}},id:'nucleus'},V),row.anchor);
const pair=sample({move:'highfive',t:1,view:'side'},V,true),contact=R.anchor({kind:'contact',who:'team',point:'palmR',peerPoint:'palmR'},V,{team:pair});
const a=pair.a.project(F.pairJoint(pair.a.rig,'palmR')),b=pair.b.project(F.pairJoint(pair.b.rig,'palmR'));eq(contact,[(a[0]+b[0])/2,(a[1]+b[1])/2]);
console.log(`PASS anchors/camera: ${attached} walking effect frames reuse drawn feet, screen-space camera composition exact, no extra pose/solve, design/mark/part/pair contact anchors`);
const showcase=T.scene(c,ROOT,'reactions');vm.runInContext(fs.readFileSync(path.join(ROOT,'scenes/_reactions-proof.js'),'utf8'),c);const proof=c.SCENE;
const sprintStudy=showcase.studies.find(s=>s.move==='sprint');
assert.ok(sprintStudy.cues.length&&sprintStudy.cues.every(q=>q.effect==='speedLines'),'sprint showcase retains speed lines');
assert.ok(proof.studies.flatMap(s=>s.cues).filter(q=>q.effect==='dust').every(q=>['jump','stomp','startle'].includes(q.moment.move)));
let draws=0;
for(const scene of [showcase,proof]){
  for(const study of scene.studies){const generated=R.auto(study.options,{from:.7,to:1.3});
    eq(study.cues,study.effect?generated.filter(q=>q.effect===study.effect):generated,'scene contains hand-authored cue');}
  for(let f=0;f<scene.duration*scene.fps;f++){trace(ctx=>scene.draw(ctx,f/scene.fps));draws++;}
  const times=[0,.99,1.2,4.5,9.2,13.5,17.1],expected=times.map(t=>trace(ctx=>scene.draw(ctx,t)));
  for(const i of [5,1,6,0,4,2,3])eq(trace(ctx=>scene.draw(ctx,times[i])),expected[i],'scene purity');
}
console.log(`PASS scenes: ${draws} complete frame draws, finite canvas arguments, balanced saves and shuffled purity; all cues from auto`);
const frames=[],review={showcase:[],proof:[],phone,limits:{longest:24,shortest:7,width:475,visualReview:'pending'}};
for(const s of showcase.studies){
  const cue=s.cues[0],times=[cue.t,cue.t+cue.duration*.2,cue.t+cue.duration*.8],row={effect:s.effect,move:s.move,
    firePeakFade:times.map(t=>({frame:Math.ceil((s.start+t)*30-1e-6),seconds:s.start+t}))};review.showcase.push(row);
  // First capture is the visible peak, so the generated library records meaningful part bounds.
  for(const i of [1,0,2])frames.push({frame:row.firePeakFade[i].frame,label:s.effect+' / '+['fire','peak','fade'][i]});
}
for(const s of proof.studies)for(const cue of s.cues){const t=s.start+cue.t+cue.duration*.2;
  const row={effect:cue.effect,move:s.move,frame:Math.ceil(t*30-1e-6),seconds:t};
  if(!review.proof.some(r=>r.frame===row.frame&&r.effect===row.effect))review.proof.push(row);
}
review.proof.push({effect:'moving camera / attached sweat',move:'deadlift',frame:40,seconds:40/30});
if(process.argv.includes('--write-review')){
  fs.mkdirSync(path.join(ROOT,'assets/reactions'),{recursive:true});
  fs.writeFileSync(path.join(ROOT,'assets/reactions/showcase.json'),JSON.stringify({fps:30,duration:48,frames},null,2)+'\n');
  fs.writeFileSync(path.join(ROOT,'docs/reactions/evidence/review-frames.json'),JSON.stringify(review,null,2)+'\n');
  fs.writeFileSync(path.join(ROOT,'docs/reactions/evidence/contrast-pixels.json'),JSON.stringify({minimum:contrastMinimum,width:475,samplesPerPixel:4,phases:[.2,.55],layer:'back',rows:contrastRows},null,2)+'\n');
}
console.log('ALL REACTIONS CHECKS PASS');
// Small software raster sampler for the place pack's Canvas2D vocabulary.
// Curves use a 0.15 phone-pixel subdivision target; four coverage samples/pixel.
// Back layers have no blur/text/images; unsupported calls fail closed.
function rgba(value){
  if(value==='transparent')return [0,0,0,0];
  if(/^#[\da-f]{6}$/i.test(value))return [1,3,5].map(i=>parseInt(value.slice(i,i+2),16)).concat(1);
  const m=/^rgba?\(([^)]+)\)$/.exec(value);assert.ok(m,'unsupported colour '+value);
  const a=m[1].split(',').map(Number);return a.length===3?[...a,1]:a;
}
function placePixels(draw,pixels){
  const multiply=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
  const xy=(m,x,y)=>[m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];
  const inverse=m=>{const d=m[0]*m[3]-m[1]*m[2];return [m[3]/d,-m[1]/d,-m[2]/d,m[0]/d,(m[2]*m[5]-m[3]*m[4])/d,(m[1]*m[4]-m[0]*m[5])/d];};
  let state={m:[1,0,0,1,0,0],globalAlpha:1,fillStyle:'#000000',strokeStyle:'#000000',lineWidth:1,lineCap:'butt',lineJoin:'miter',filter:'none',clipSamples:null},stack=[],paths=[],current;
  const samples=pixels.flatMap(p=>[[.25,.25],[.75,.25],[.25,.75],[.75,.75]].map(d=>({p:[p.x+d[0],p.y+d[1]],rgb:[0,0,0],alpha:0})));
  const move=(x,y)=>{current=[xy(state.m,x,y)];paths.push(current);};
  const line=(x,y)=>{if(!current)move(x,y);else current.push(xy(state.m,x,y));};
  const dist=(p,a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],n=dx*dx+dy*dy,u=n?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/n)):0;return Math.hypot(p[0]-a[0]-u*dx,p[1]-a[1]-u*dy);};
  function colorAt(style,p){
    if(typeof style==='string')return rgba(style);
    const q=xy(style.inv,...p),a=style.args;
    let u=style.kind==='linear'?((q[0]-a[0])*(a[2]-a[0])+(q[1]-a[1])*(a[3]-a[1]))/((a[2]-a[0])**2+(a[3]-a[1])**2):Math.hypot(q[0]-a[0],q[1]-a[1])/a[5];
    u=Math.max(0,Math.min(1,u));const stops=style.stops;let j=1;while(j<stops.length-1&&u>stops[j][0])j++;
    const lo=stops[j-1],hi=stops[j],v=Math.max(0,Math.min(1,(u-lo[0])/(hi[0]-lo[0]))),alpha=lo[1][3]*(1-v)+hi[1][3]*v;
    return [0,1,2].map(i=>alpha?(lo[1][i]*lo[1][3]*(1-v)+hi[1][i]*hi[1][3]*v)/alpha:0).concat(alpha);
  }
  function paint(stroke){
    if(!paths.length||state.globalAlpha===0)return;
    const radius=stroke?state.lineWidth*Math.sqrt(Math.abs(state.m[0]*state.m[3]-state.m[1]*state.m[2]))/2:0;
    const all=paths.flat(),minX=Math.min(...all.map(p=>p[0]))-radius,maxX=Math.max(...all.map(p=>p[0]))+radius,minY=Math.min(...all.map(p=>p[1]))-radius,maxY=Math.max(...all.map(p=>p[1]))+radius;
    for(const s of samples){if(state.clipSamples&&!state.clipSamples.has(s))continue;const [x,y]=s.p;if(x<minX||x>maxX||y<minY||y>maxY)continue;
      let hit=false,winding=0;
      for(const path of paths){
        if(stroke){for(let i=1;i<path.length;i++)if(dist(s.p,path[i-1],path[i])<=radius){hit=true;break;}}
        else for(let i=0;i<path.length;i++){const a=path[i],b=path[(i+1)%path.length],cross=(b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1]);
          if(a[1]<=y&&b[1]>y&&cross>0)winding++;else if(a[1]>y&&b[1]<=y&&cross<0)winding--;}
      }
      if(!hit&&!winding)continue;const col=colorAt(stroke?state.strokeStyle:state.fillStyle,s.p),alpha=col[3]*state.globalAlpha;
      s.rgb=s.rgb.map((v,i)=>col[i]*alpha+v*(1-alpha));s.alpha=alpha+s.alpha*(1-alpha);
    }
  }
  function curve(points){
    const p0=current.at(-1),ps=[p0,...points.map(p=>xy(state.m,...p))];
    const steps=Math.max(8,Math.ceil(ps.slice(1).reduce((sum,p,i)=>sum+Math.hypot(p[0]-ps[i][0],p[1]-ps[i][1]),0)/.15));
    for(let i=1;i<=steps;i++){const t=i/steps;let q=ps.map(p=>p.slice());while(q.length>1)q=q.slice(1).map((p,j)=>[q[j][0]*(1-t)+p[0]*t,q[j][1]*(1-t)+p[1]*t]);current.push(q[0]);}
  }
  const methods={
    save(){stack.push({...state,m:state.m.slice()});},restore(){assert.ok(stack.length);state=stack.pop();},
    translate(x,y){state.m=multiply(state.m,[1,0,0,1,x,y]);},scale(x,y){state.m=multiply(state.m,[x,0,0,y,0,0]);},rotate(a){state.m=multiply(state.m,[Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0]);},
    beginPath(){paths=[];current=null;},moveTo:move,lineTo:line,closePath(){if(current?.length)current.push(current[0].slice());},
    quadraticCurveTo(x,y,a,b){curve([[x,y],[a,b]]);},bezierCurveTo(x,y,a,b,u,v){curve([[x,y],[a,b],[u,v]]);},
    rect(x,y,w,h){move(x,y);line(x+w,y);line(x+w,y+h);line(x,y+h);methods.closePath();},
    ellipse(x,y,rx,ry,rotation,start,end,ccw=false){
      let delta=end-start;if(!ccw&&delta<0)delta+=Math.PI*2;if(ccw&&delta>0)delta-=Math.PI*2;
      const scale=Math.max(Math.hypot(state.m[0],state.m[1]),Math.hypot(state.m[2],state.m[3])),n=Math.max(12,Math.ceil(Math.abs(delta)*Math.max(rx,ry)*scale/.15));
      for(let i=0;i<=n;i++){const a=start+delta*i/n,dx=rx*Math.cos(a),dy=ry*Math.sin(a),px=x+dx*Math.cos(rotation)-dy*Math.sin(rotation),py=y+dx*Math.sin(rotation)+dy*Math.cos(rotation);if(i===0&&!current)move(px,py);else line(px,py);}
    },
    arc(x,y,r,start,end,ccw){methods.ellipse(x,y,r,r,0,start,end,ccw);},
    arcTo(x1,y1,x2,y2,r){
      if(!current){move(x1,y1);return;}
      const a=xy(inverse(state.m),...current.at(-1)),u=[a[0]-x1,a[1]-y1],v=[x2-x1,y2-y1],lu=Math.hypot(...u),lv=Math.hypot(...v);
      if(!r||!lu||!lv){line(x1,y1);return;}
      u[0]/=lu;u[1]/=lu;v[0]/=lv;v[1]/=lv;
      const angle=Math.acos(Math.max(-1,Math.min(1,u[0]*v[0]+u[1]*v[1])));
      if(angle<1e-8||Math.abs(angle-Math.PI)<1e-8){line(x1,y1);return;}
      const d=r/Math.tan(angle/2),bis=[u[0]+v[0],u[1]+v[1]],bl=Math.hypot(...bis),cd=r/Math.sin(angle/2);
      const cx=x1+bis[0]/bl*cd,cy=y1+bis[1]/bl*cd,sx=x1+u[0]*d,sy=y1+u[1]*d,ex=x1+v[0]*d,ey=y1+v[1]*d;
      line(sx,sy);methods.arc(cx,cy,r,Math.atan2(sy-cy,sx-cx),Math.atan2(ey-cy,ex-cx),u[0]*v[1]-u[1]*v[0]>0);
    },
    clip(rule='nonzero'){
      if(rule!=='nonzero'&&rule!=='evenodd')throw Error('unsupported pixel Canvas clip rule '+String(rule));
      // Paths already contain device coordinates. Replace, never mutate, the
      // sample mask so saved states retain their own clipping region.
      state.clipSamples=new Set(samples.filter(s=>{
        if(state.clipSamples&&!state.clipSamples.has(s))return false;
        const [x,y]=s.p;let winding=0;
        for(const path of paths)for(let i=0;i<path.length;i++){
          const a=path[i],b=path[(i+1)%path.length],cross=(b[0]-a[0])*(y-a[1])-(x-a[0])*(b[1]-a[1]);
          if(a[1]<=y&&b[1]>y&&cross>0)winding++;else if(a[1]>y&&b[1]<=y&&cross<0)winding--;
        }
        return rule==='evenodd'?Math.abs(winding)%2===1:winding!==0;
      }));
    },
    fill(){paint(false);},stroke(){paint(true);},
    createLinearGradient(...args){return gradient('linear',args);},
    createRadialGradient(...args){assert.ok(args[0]===args[3]&&args[1]===args[4]&&args[2]===0,'concentric place glow');return gradient('radial',args);}
  };
  function gradient(kind,args){return {kind,args,inv:inverse(state.m),stops:[],addColorStop(at,col){this.stops.push([at,rgba(col)]);this.stops.sort((a,b)=>a[0]-b[0]);}};}
  const ctx=new Proxy({}, {get(_,key){if(key in methods)return methods[key];if(key in state)return state[key];throw Error('unsupported pixel Canvas method '+String(key));},set(_,key,value){assert.ok(key in state,'unsupported pixel Canvas state '+String(key));if(key==='filter')assert.equal(value,'none');state[key]=value;return true;}});
  draw(ctx);assert.equal(stack.length,0);
  return pixels.map((_,i)=>{const group=samples.slice(i*4,i*4+4);assert.ok(group.every(s=>s.alpha>.999),'background must be opaque');return [0,1,2].map(j=>group.reduce((sum,s)=>sum+s.rgb[j],0)/4);});
}
