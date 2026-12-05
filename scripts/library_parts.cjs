'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const T=require('./merge_trace.cjs'),ROOT=path.resolve(__dirname,'..');
// Capture real calls made by each pack's first showcase, including registered
// shared drawing implementations reached through wrappers. No invented states.
function collect({all=false}={}) {
 // Discover owners from actual manifest registrations, independent of the
 // generated survey. Newly added packs must not need a survey to be indexed.
 const c=T.load(ROOT,[]),owners=new Map();
 for(const file of T.files){
  const prior=new Set(Object.keys(c.EXPLAIN?.pieces||{}));
  vm.runInContext(fs.readFileSync(path.join(ROOT,file),'utf8'),c,{filename:file});
  for(const name of Object.keys(c.EXPLAIN?.pieces||{}))if(!prior.has(name))owners.set(name,file.startsWith('explain/pieces/')&&file.split('/').length===4?file.split('/')[2]:'base');
 }
 const EX=c.EXPLAIN,P=EX.parts,fixtures=[],first=new Map(),saved=[];
 let provenance;
 for(const [name,api] of Object.entries(EX.pieces))for(const method of ['draw','drawHead','person','face','portal','gallery','views','plot']) {
  if(typeof api[method]!=='function')continue;
  const fn=api[method];saved.push([api,method,fn]);
  api[method]=function(...args){if(provenance&&owners.get(name)===provenance.pack&&(all||!first.has(name))){const item={name,method,args:args.slice(1),...provenance};fixtures.push(item);if(!first.has(name))first.set(name,item);}return fn.apply(this,args);};
 }
 c.TextEncoder=TextEncoder;
 for(const pack of T.packs){const sc=T.scene(c,ROOT,pack),show=JSON.parse(fs.readFileSync(path.join(ROOT,`assets/${pack}/showcase.json`)));for(const r of Array.isArray(show)?show:show.frames){const frame=typeof r==='number'?r:r.frame;provenance={pack,frame,scene:`scenes/_assets-${pack}.js`};const result=T.trace(c,sc,frame);if(result.error)throw Error(`${pack}:${frame}: ${result.error}`);}}
 // Base pieces have a parts-review showcase, not a pack assets scene.
 vm.runInContext(fs.readFileSync(path.join(ROOT,'scenes/_parts-base.js'),'utf8'),c);
 for(const [i,item] of c.SCENE.partsCases.entries()){provenance={pack:'base',frame:i*3,scene:'scenes/_parts-base.js'};EX[item.name][item.method](T.canvas().ctx,...item.args);}
 provenance=null;for(const [api,method,fn]of saved)api[method]=fn;
 const capture=item=>{let diagnostics;const parts=P.capture(ctx=>{EX[item.name][item.method](ctx,...item.args);diagnostics=P.diagnostics(ctx);});return {...item,parts,diagnostics};};
 const captured=[...first.values()].map(capture);
 const missing=Object.keys(EX.pieces).filter(n=>!first.has(n));
 return {c,captured,fixtures,capture,missing};
}
if(require.main===module){const data=collect({all:process.argv.includes('--all')});console.log(JSON.stringify({pieces:data.captured.length,missing:data.missing,issues:data.captured.filter(x=>x.diagnostics.unresolvedParents.length||x.diagnostics.unownedPaints||x.diagnostics.openParts).map(x=>({name:x.name,diagnostics:x.diagnostics}))},null,2));}
module.exports={collect};
