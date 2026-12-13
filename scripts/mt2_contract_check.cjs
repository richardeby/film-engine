/* Regression and contract checks using the retained motion check's strict canvas.
   Run from this checkout; all receipts stay in kitredo/mt1. No browser or git. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const ROOT=path.resolve(__dirname,'..'),OUT=path.resolve(ROOT,'../kitredo/mt2'),tag=process.argv[2]||'';
if(tag&&!/^[a-z0-9-]+$/.test(tag))throw Error('Invalid receipt tag');
const checkSource=fs.readFileSync(path.join(__dirname,'motion_check.cjs'),'utf8');
const harness=vm.runInNewContext(checkSource.split('const c = load(),')[0]+'\n;({Canvas,load,snapshots,contexts});',
  {require,__dirname,console,process:{argv:['node','motion_check.cjs','mt1-harness']}});
const {Canvas,load,snapshots}=harness;
const c=load(),M=c.EXPLAIN.motion,ctx=new Canvas().ctx,results=[];
const plain=x=>JSON.parse(JSON.stringify(x));
function check(name,fn){try{const detail=fn();results.push({name,pass:true,...detail});console.log('PASS',name);}catch(e){results.push({name,pass:false,error:e.stack});console.error('FAIL',name,e.message);}}
const near=(a,b)=>assert(Math.abs(a-b)<1e-8);
const scene=(context,file,source)=>{vm.runInContext(source||fs.readFileSync(path.join(ROOT,file),'utf8'),context,{filename:file});return context.SCENE;};
const trace=(context,sc,frame,canvas=new Canvas())=>{canvas.clear();new context.EXPLAIN.Renderer({canvas,scene:sc}).render(frame);assert.equal(canvas.stack.length,0);assert.equal(context.EXPLAIN.motion.layerStats().busy,0);return canvas.hash();};
check('Transformation: exact holds, stages, clamping and rejected configurations',()=>{
  const o={stages:[{label:'a'},{label:'b'},{label:'c'}],draw(){}};
  for(const [time,index] of [[-5,0],[0,0],[1.99,0],[7,1],[8.99,1],[14,2],[16,2],[100,2]]){const s=M.transformation(ctx,time,o);assert.equal(s.from,index);assert.equal(s.to,index);assert.equal(s.phase,'hold');}
  near(M.transformation(ctx,4.5,o).p,.5);
  for(const stages of [[],[{label:'a'}],Array.from({length:5},()=>({label:'a'})),[{label:''},{label:'b'}]])assert.throws(()=>M.transformation(ctx,0,{...o,stages}));
  assert.throws(()=>M.transformation(ctx,0,{...o,duration:6}));assert.throws(()=>M.transformation(ctx,NaN,o));
});
check('Zoom: camera and internal mechanism are disjoint; exact outer endpoints',()=>{
  const native=M.zoomIntoPart,calls=[];M.zoomIntoPart=(cc,w,h,p,o)=>{calls.push(p);o.to(cc);};
  const o={inside(){}};
  try{
    let previous;
    for(let f=0;f<=384;f++){
      const s=M.zoom(ctx,f/24,o);
      if(previous){assert(!(s.camera!==previous.camera&&s.p!==previous.p));}
      previous=s;
    }
    assert.equal(calls[0],0);assert.equal(calls.at(-1),0);
    assert.equal(M.zoom(ctx,3,o).p,0);assert.equal(M.zoom(ctx,13,o).p,1);
    assert.throws(()=>M.zoom(ctx,0,{...o,stops:[2,5,6,11,12,12]}));
  }finally{M.zoomIntoPart=native;}
});
check('Comparison: annual math, one clock, monotone gap, common layout and numeric validation',()=>{
  const calls=[],o={setting:{label:'interest-on-interest',values:[false,true]},sample:(n,on)=>on?1000*1.1**n:1000*(1+.1*n),drawCopy:(c,s)=>calls.push(s),drawGap(){}};
  let last=-Infinity;
  for(let f=0;f<=384;f++){
    calls.length=0;const s=M.comparison(ctx,f/24,o);
    assert.equal(calls.length,2);assert.equal(calls[0].year,calls[1].year);assert.equal(calls[0].p,calls[1].p);
    assert(s.gap>=last-1e-8);last=s.gap;
  }
  const s=M.comparison(ctx,16,o);near(s.values[0].value,1500);near(s.values[1].value,1610.51);near(s.gap,110.51);
  for(const bad of [{sample:()=>NaN},{steps:1.5},{setting:{label:'x',values:[true,true]}},{start:0},{end:16}])assert.throws(()=>M.comparison(ctx,0,{...o,...bad}));
});
check('All three types restore caller state after a callback exception',()=>{
  const cv=new Canvas(),before={...cv.values},thrower=c=>{c.translate(11,12);c.globalAlpha=.3;throw Error('test failure');};
  assert.throws(()=>M.transformation(cv.ctx,3,{stages:[{label:'a'},{label:'b'}],draw:thrower}));assert.deepEqual(plain(cv.values),plain(before));
  assert.throws(()=>M.comparison(cv.ctx,3,{setting:{label:'x',values:[0,1]},sample:(n,v)=>n+v,drawCopy:thrower,drawGap(){}}));assert.deepEqual(plain(cv.values),plain(before));
  const adapter=M.zoomIntoPart;M.zoomIntoPart=thrower;
  try{assert.throws(()=>M.zoom(cv.ctx,3,{inside(){}}));assert.deepEqual(plain(cv.values),plain(before));}finally{M.zoomIntoPart=adapter;}
});
check('Showcase: frames 0â€“86 and labels unchanged, frames 87â€“98 appended',()=>{
  const before=JSON.parse(fs.readFileSync(path.join(path.resolve(ROOT,'../kitredo/mt1'),'before/showcase.json'))),after=JSON.parse(fs.readFileSync(path.join(ROOT,'assets/motion/showcase.json')));
  assert.equal(before.length,87);assert.equal(after.length,99);assert.deepEqual(after.slice(0,87),before);
  const current=scene(c,'scenes/_assets-motion.js');assert.deepEqual(plain(current.info().frames),after);
  const saved=snapshots.get('explain/motion.js');snapshots.set('explain/motion.js',fs.readFileSync(path.join(path.resolve(ROOT,'../kitredo/mt1'),'before/motion.js'),'utf8'));
  const old=load();snapshots.set('explain/motion.js',saved);
  const baseline=scene(old,'scenes/_assets-motion.js',fs.readFileSync(path.join(path.resolve(ROOT,'../kitredo/mt1'),'before/_assets-motion.js'),'utf8'));
  const rows=[];
  for(let f=0;f<87;f++){const a=trace(old,baseline,f),b=trace(c,current,f);assert.equal(b,a,'showcase '+f);rows.push({frame:f,sha256:a,equal:true});}
  fs.writeFileSync(path.join(OUT,'showcase-parity.json'),JSON.stringify(rows,null,2));return {frames:87};
});
for(const name of ['transform','zoom','compare'])check(name+': every frame seeks deterministically; full opening and exact final hold',()=>{
  const file='scenes/_mt-'+name+'.js',sc=scene(c,file),cv=new Canvas(),hashes=[];
  for(let f=0;f<384;f++)hashes.push(trace(c,sc,f,cv));
  for(let f=383;f>=0;f--)assert.equal(trace(c,sc,f,cv),hashes[f]);
  for(let f=0;f<24;f++)assert.equal(hashes[f],hashes[0]);
  assert.equal(trace(c,sc,384),hashes[383]);assert.equal(trace(c,sc,480),hashes[383]);
  const fresh=load(),freshScene=scene(fresh,file);
  for(const f of [0,70,139,209,279,348,383])assert.equal(trace(fresh,freshScene,f),hashes[f]);
  return {frames:384,reverseMatches:384,openingIdentical:24,freshSeeks:7,finalHold:true};
});
const report={checks:results.length,passed:results.filter(x=>x.pass).length,results,limitations:'Command equality under strict Canvas2D mock; raster opening hashes and strip inspection are separate.'};
fs.writeFileSync(path.join(OUT,'type-checks'+(tag?'-'+tag:'')+'.json'),JSON.stringify(report,null,2));
if(results.some(x=>!x.pass))process.exitCode=1;
