/* Offline focused checks for job 87. No evidence files, browser, network or
   full-library suite. Canvas commands and approximate font metrics, not pixels. */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const ROOT=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=f=>fs.readFileSync(path.join(ROOT,f),'utf8');
const c=vm.createContext({console});c.window=c;
c.Math=Object.create(Math);c.Math.random=()=>{throw Error('Unseeded randomness');};
const files=['explain/flat.js','explain/film.js','explain/parts.js','explain/pieces/ai/_helpers.js',
  'explain/pieces/hardware/_helpers.js','explain/pieces/ai/preference.js','explain/pieces/ai/detector.js','explain/pieces/hardware/datacenter.js'];
for(const f of files)vm.runInContext(read(f),c,{filename:f});
const EX=c.EXPLAIN,P=EX.parts,I={ox:0,oy:0,s:1};
const eq=(a,b,msg)=>assert.deepEqual(JSON.parse(JSON.stringify(a)),JSON.parse(JSON.stringify(b)),msg);
const matrix=[1,0,0,1,0,0];
const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
function finite(v){if(typeof v==='number')assert.ok(Number.isFinite(v),'Nonfinite Canvas argument');else if(Array.isArray(v))v.forEach(finite);else if(v&&typeof v==='object')Object.values(v).forEach(finite);}
function canvas(){
  let state={globalAlpha:1,globalCompositeOperation:'source-over',font:'10px sans-serif',fillStyle:'#000',strokeStyle:'#000',lineWidth:1,lineCap:'butt',lineJoin:'miter',miterLimit:10,textAlign:'start',textBaseline:'alphabetic',shadowBlur:0,shadowOffsetX:0,shadowOffsetY:0,shadowColor:'transparent',filter:'none',lineDashOffset:0};
  let m=matrix.slice(),dash=[],stack=[],gid=0,paints=0;const hash=crypto.createHash('sha256'),texts=[];
  const log=(name,...args)=>{finite(args);hash.update(JSON.stringify([name,...args])+'\n');};
  const methods={};
  for(const k of ['beginPath','closePath','moveTo','lineTo','bezierCurveTo','quadraticCurveTo','arc','arcTo','ellipse','rect','roundRect','fill','stroke','clip','fillRect','strokeRect','clearRect'])methods[k]=(...args)=>{
    if(k==='arc'||k==='arcTo')assert.ok(args[k==='arc'?2:4]>=0);if(k==='ellipse')assert.ok(args[2]>=0&&args[3]>=0);
    if(['fill','stroke','fillRect','strokeRect'].includes(k))paints++;log(k,...args);
  };
  methods.save=()=>{stack.push({state:{...state},m:m.slice(),dash:dash.slice()});log('save');};
  methods.restore=()=>{assert.ok(stack.length,'restore underflow');({state,m,dash}=stack.pop());log('restore');};
  methods.getTransform=()=>Object.fromEntries(['a','b','c','d','e','f'].map((k,i)=>[k,m[i]]));
  methods.translate=(x,y)=>{log('translate',x,y);m=mul(m,[1,0,0,1,x,y]);};
  methods.scale=(x,y)=>{log('scale',x,y);m=mul(m,[x,0,0,y,0,0]);};
  methods.rotate=a=>{log('rotate',a);m=mul(m,[Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0]);};
  methods.transform=(...a)=>{log('transform',...a);m=mul(m,a);};
  methods.setTransform=(...a)=>{if(typeof a[0]==='object')a=['a','b','c','d','e','f'].map(k=>a[0][k]);log('setTransform',...a);m=a;};
  methods.resetTransform=()=>{m=matrix.slice();log('resetTransform');};
  methods.setLineDash=a=>{log('setLineDash',a);dash=a.slice();};methods.getLineDash=()=>dash.slice();
  methods.measureText=value=>{const px=+(state.font.match(/([\d.]+)px/)||[])[1]||10;return {width:String(value).length*px*.55,actualBoundingBoxAscent:px*.8,actualBoundingBoxDescent:px*.2};};
  for(const k of ['fillText','strokeText'])methods[k]=(value,x,y,...rest)=>{
    log(k,value,x,y,...rest);paints++;const metrics=methods.measureText(value),w=metrics.width;
    const left=x-(['right','end'].includes(state.textAlign)?w:state.textAlign==='center'?w/2:0);
    if(state.globalAlpha>0)texts.push({text:value,x:m[0]*left+m[4],y:m[3]*(y-metrics.actualBoundingBoxAscent)+m[5],w:m[0]*w,h:m[3]*(metrics.actualBoundingBoxAscent+metrics.actualBoundingBoxDescent)});
  };
  for(const k of ['createRadialGradient','createLinearGradient'])methods[k]=(...args)=>{log(k,...args);const id=++gid;return {id,addColorStop:(...a)=>log('stop',id,...a)};};
  const cv={width:1280,height:720};
  const ctx=new Proxy({}, {get(_,k){if(k==='canvas')return cv;if(k in methods)return methods[k];if(k in state)return state[k];throw Error('Unsupported Canvas member '+String(k));},set(_,k,v){finite(v);if(k==='globalAlpha')assert.ok(v>=0&&v<=1);state[k]=v;log('set',k,v);return true;}});
  cv.getContext=(kind,o)=>{assert.equal(kind,'2d');assert.equal(o?.willReadFrequently,true,'CPU-backed context required');return ctx;};
  const original=JSON.stringify({state,m,dash});
  return {ctx,cv,texts,finish(restore=true){assert.equal(stack.length,0,'Unbalanced saves');if(restore)assert.equal(JSON.stringify({state,m,dash}),original,'Canvas state leaked');return {hash:hash.digest('hex'),paints};}};
}
// The diagnostics must detect errors: prove their negative controls first.
P.capture(ctx=>{ctx.fillRect(0,0,1,1);const token=P.begin(ctx,'Open','mark');const d=P.diagnostics(ctx);assert.equal(d.unownedPaints,1);assert.equal(d.openParts,1);P.end(token);});
const names=['aiPreference','aiDetector','hwDataCenter'];
const target={aiPreference:'Reward',aiDetector:'Threshold',hwDataCenter:'Cooling tower'};
const times=Array.from({length:241},(_,i)=>i/10-2).concat([-1e6,1e6,0,12,24,5.76,6,7.92,8.28,10.32,NaN,Infinity,-Infinity]);
let total=0;
const selected=process.argv.includes('--piece')?process.argv[process.argv.indexOf('--piece')+1]:null;
if(selected)assert.ok(names.includes(selected),'Unknown piece');
for(const name of process.argv.includes('--review-only')?[]:selected?[selected]:names){
  const variants=[{}, {p:0},{p:.17},{p:.65},{labels:false},{labels:['Title']},{p:NaN,t:Infinity},
    {only:[target[name]],parts:{[target[name]]:{dx:15,dy:-8,rotate:.03,scale:.9,alpha:.7,highlight:1}}},
    {p:0,only:[target[name]],parts:{[target[name]]:{p:1}}},{except:[target[name]]}];
  if(name==='aiPreference')variants.push({duration:4},{duration:60},{phase:0},{phase:1},{phase:NaN,duration:Infinity});
  if(name==='aiDetector')variants.push({duration:4},{duration:60},{threshold:0},{threshold:1},{threshold:NaN,duration:Infinity});
  if(name==='hwDataCenter')variants.push({speed:0,alpha:0},{speed:3,alpha:.5},{speed:Infinity,alpha:NaN},{speed:-3},{speed:9});
  let count=0;
  for(const [vi,variant] of variants.entries()){
    const V=vi%3===0?I:vi%3===1?{ox:10,oy:12,s:475/1280}:{ox:-12,oy:19,s:1.4};
    const draw=t=>{
      const options={...variant,t},before=JSON.stringify(options),b=canvas();
      EX[name].draw(b.cv.getContext('2d',{willReadFrequently:true}),V,options);
      const result=b.finish();assert.equal(JSON.stringify(options),before,'Options mutated');
      let diagnostics;const parts=P.capture(ctx=>{EX[name].draw(ctx,V,options);diagnostics=P.diagnostics(ctx);});
      eq(diagnostics,{unownedPaints:0,openParts:0,unresolvedParents:[]},name+' diagnostics');
      for(const part of parts){finite(part.box);finite(part.path);finite(part.anchor);}
      return result;
    };
    const expected=times.map(draw);count+=times.length;
    // Coprime stride permutes all 254 sample indices, reusing the same loaded API.
    for(let i=0;i<times.length;i++){const j=(i*73)%times.length;eq(draw(times[j]),expected[j],name+' shuffled-time purity');}
  }
  total+=count;
  assert.equal(EX[name],EX.pieces[name]);
  const idle=canvas();EX[name].draw(idle.ctx,I,{p:0});assert.equal(idle.finish().paints,0);
  const only=canvas();EX[name].draw(only.ctx,I,{p:0,t:10,only:[target[name]],parts:{[target[name]]:{p:1}}});assert.ok(only.finish().paints>0,'Independent part build');
  console.log(`PASS ${name}: ${count} dense draws + ${count} shuffled replays; finite arguments, balanced saves, restored state, zero unowned paints/open parts`);
}
const pref=EX.aiPreference;
eq(pref.state({phase:.49}).votes,['A','A','B','A','A','A']);
assert.equal(pref.state({phase:.49}).reward,0);assert.equal(pref.state({phase:.67}).reward,1);
eq(pref.state({phase:.68}).after,[.5,.5]);eq(pref.state({phase:.9}).after,[.8,.2]);
for(let i=0;i<=100;i++){const s=EX.aiDetector.state({threshold:i/100});assert.ok(s.falsePositive>=0&&s.falsePositive<=1);assert.ok(s.falseNegative>=0&&s.falseNegative<=1);if(i){const prior=EX.aiDetector.state({threshold:(i-1)/100});assert.ok(s.falsePositive<=prior.falsePositive+1e-12);assert.ok(s.falseNegative>=prior.falseNegative-1e-12);}}
assert.equal(EX.aiDetector.state({threshold:0}).falsePositive,1);assert.equal(EX.aiDetector.state({threshold:0}).falseNegative,0);
assert.equal(EX.aiDetector.state({threshold:1}).falsePositive,0);assert.equal(EX.aiDetector.state({threshold:1}).falseNegative,1);
console.log('PASS mechanisms: preference stage order and probability conservation; detector error areas and threshold tradeoff');
// Load only the two pack dependencies for their appended review frames.
for(const f of read('explain/_manifest.js').matchAll(/'([^']+\.js)'/g))if(/^explain\/pieces\/(ai|hardware)\//.test(f[1])&&!files.includes(f[1]))vm.runInContext(read(f[1]),c,{filename:f[1]});
let reviewed=0,preserved=0;
for(const [pack,start] of [['ai',16],['hardware',18]]){
  const source=read('scenes/_assets-'+pack+'.js');
  vm.runInContext(source,c);
  const current=c.SCENE;
  // Removing only this job's appended rows reconstructs the prior still list.
  vm.runInContext(source.split('\n').filter(line=>!/^\s*\['(?:aiPreference|aiDetector|hwDataCenter)'/.test(line)).join('\n'),c);
  const prior=c.SCENE;c.SCENE=current;
  assert.equal(prior.duration*prior.fps,start);
  for(let frame=0;frame<start;frame++){
    const traces=[prior,current].map(scene=>{const b=canvas();new EX.Renderer({canvas:b.cv,scene}).render(frame);return b.finish(false);});
    eq(traces[0],traces[1],`${pack}: changed prior frame ${frame}`);preserved++;
  }
  const frames=JSON.parse(read('assets/'+pack+'/showcase.json')).filter(f=>f.frame>=start);
  assert.equal(c.SCENE.duration*c.SCENE.fps,start+frames.length);
  for(const {frame} of frames){
    const b=canvas();new EX.Renderer({canvas:b.cv,scene:c.SCENE}).render(frame);b.finish(false);
    for(const box of b.texts)assert.ok(box.x>=-1&&box.x+box.w<=1281&&box.y>=-1&&box.y+box.h<=721,`Estimated text overflow ${pack} ${frame}: ${box.text}`);
    for(let i=0;i<b.texts.length;i++)for(let j=0;j<i;j++){
      const a=b.texts[i],z=b.texts[j],w=Math.min(a.x+a.w,z.x+z.w)-Math.max(a.x,z.x),h=Math.min(a.y+a.h,z.y+z.h)-Math.max(a.y,z.y);
      assert.ok(w<=1||h<=1,`Estimated text overlap ${pack} ${frame}: ${a.text} / ${z.text}`);
    }
    reviewed++;
  }
  for(const row of JSON.parse(read('assets/'+pack+'/parts.json')).filter(row=>row.piece&&names.includes(row.piece))){
    assert.equal(row.scene,'_assets-'+pack);assert.ok(frames.some(f=>f.frame===row.frame),'Missing appended parts frame');
    assert.ok(P.list(row.piece,I,{p:1,t:10}).some(p=>p.id===row.part),'Missing named part');
  }
}
console.log(`PASS showcase: ${reviewed} appended frames execute through CPU renderer; parts indexes resolve; estimated text bounds fit without overlap (475px scaled layout; native fonts unverified)`);
console.log(`PASS append preservation: ${preserved} earlier AI/hardware showcase frames have identical Canvas calls with appended rows removed`);
console.log(`PASS JOB87 ${process.argv.includes('--review-only')?'REVIEW':selected?selected+' NODE':'NODE'} CHECK COMPLETE: ${total} draws + ${total} shuffled replays; full library suite not run`);
