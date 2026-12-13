/* Same conservative .8-em width used by tools/motion/fontstress.mjs,
   applied directly to standalone demos (they are deliberately not site pages). */
'use strict';
const fs=require('node:fs'),path=require('node:path');
const {load}=require('./mt_render.cjs'),{Canvas}=require('./offline-svg-canvas.cjs');
const {c,run}=load(),original=Canvas.prototype.fillText,rows=[];
let textBoxes=[];
Canvas.prototype.fillText=function(text,x,y){
  const size=+this.s.font.match(/([\d.]+)px/)[1],w=String(text).length*size*.8,a=this.s.textAlign;
  const left=x-(a==='center'?w/2:a==='right'?w:0),p=this.point(left,y-size*.8),q=this.point(left+w,y+size*.2);
  textBoxes.push({canvas:this,text,left:p[0],top:p[1],right:q[0],bottom:q[1]});
  return original.call(this,text,x,y);
};
for(const name of ['transform','zoom','compare']){
  run('scenes/_mt-'+name+'.js');const cv=new Canvas(),R=new c.EXPLAIN.Renderer({canvas:cv,scene:c.SCENE}),issues=[];
  for(let i=0;i<=32;i++){
    textBoxes=[];cv.nodes=[];R.render(i*12);
    for(const b of textBoxes)if(b.left<24||b.right>1256||b.top<12||b.bottom>710)
      issues.push({frame:i*12,kind:'margin',text:b.text,box:[b.left,b.top,b.right,b.bottom]});
    for(let j=0;j<textBoxes.length;j++)for(let k=j+1;k<textBoxes.length;k++){
      const a=textBoxes[j],b=textBoxes[k];
      if(a.canvas===b.canvas&&a.text!==b.text&&Math.min(a.right,b.right)>Math.max(a.left,b.left)&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top))
        issues.push({frame:i*12,kind:'text-overlap',a:a.text,b:b.text});
    }
  }
  rows.push({demo:name,samples:33,pass:issues.length===0,issues});
}
const report={factor:.8,limits:[24,12,1256,710],rows,limitations:'Conservative text boxes, not browser font raster proof; final strips separately inspected.'};
fs.writeFileSync(path.resolve(__dirname,'../../kitredo/mt1/fontstress-demos.json'),JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));if(rows.some(r=>!r.pass))process.exitCode=1;
