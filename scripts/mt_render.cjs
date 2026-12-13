/* Stream the real EXPLAIN.Renderer frames to the offline SVG raster runner. */
'use strict';
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {Canvas,resetIds}=require('./offline-svg-canvas.cjs');
const root=path.resolve(__dirname,'..');
function load(){
  const c=vm.createContext({console,OffscreenCanvas:Canvas});c.window=c;
  const run=f=>vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),c,{filename:f});
  c.document={write:html=>{for(const match of html.matchAll(/src="([^"]+)"/g))run(match[1]);},createElement:()=>new Canvas()};
  run('explain/_manifest.js');return {c,run};
}
async function main(){
  const name=process.argv[2];if(!['transform','zoom','compare'].includes(name))throw Error('Expected transform, zoom or compare');
  const {c,run}=load();run('scenes/_mt-'+name+'.js');
  const canvas=new Canvas(),renderer=new c.EXPLAIN.Renderer({canvas,scene:c.SCENE});
  const frames=process.argv[3]==='stills'?Array.from({length:12},(_,i)=>Math.round(i*383/11)):Array.from({length:384},(_,i)=>i);
  for(const frame of frames){resetIds();canvas.nodes=[];renderer.render(frame);if(canvas.stack.length)throw Error('Unbalanced canvas');
    if(!process.stdout.write(JSON.stringify({frame,svg:canvas.toSVG()})+'\n'))await new Promise(resolve=>process.stdout.once('drain',resolve));
  }
}
if(require.main===module)main().catch(e=>{console.error(e);process.exitCode=1;});
module.exports={load};
