/* Offline Canvas2D backing for EXPLAIN.Renderer, rendered by installed librsvg.
   Supports the geometry/gradients/compositing used by the motion-type demos.
   No browser. Unsupported APIs/composite modes fail instead of dropping ink.
   Raster downsample blur is not emulated; use soft:0 for the zoom demo. */
'use strict';
let serial=0;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
const mul=(a,b)=>[a[0]*b[0]+a[2]*b[1],a[1]*b[0]+a[3]*b[1],a[0]*b[2]+a[2]*b[3],a[1]*b[2]+a[3]*b[3],a[0]*b[4]+a[2]*b[5]+a[4],a[1]*b[4]+a[3]*b[5]+a[5]];
const identity=()=>[1,0,0,1,0,0];
const defaults=()=>({globalAlpha:1,globalCompositeOperation:'source-over',fillStyle:'#000',strokeStyle:'#000',lineWidth:1,
  lineCap:'butt',lineJoin:'miter',miterLimit:10,font:'10px sans-serif',textAlign:'start',textBaseline:'alphabetic',
  shadowBlur:0,shadowColor:'transparent',shadowOffsetX:0,shadowOffsetY:0,filter:'none',lineDashOffset:0,imageSmoothingEnabled:true,
  imageSmoothingQuality:'low',direction:'inherit'});
class Canvas {
  constructor(w=1280,h=720){this._w=w;this._h=h;this.reset();}
  reset(){this.nodes=[];this.stack=[];this.s=defaults();this.matrix=identity();this.clips=[];this.dash=[];this.path='';this.last=null;
    this.ctx=new Proxy(this,{get:(o,k)=>k==='canvas'?o:k in o.s?o.s[k]:typeof o[k]==='function'?o[k].bind(o):k in o?o[k]:(()=>{throw Error('Unsupported Canvas2D member '+String(k));})(),
      set:(o,k,v)=>{if(k in o.s){o.s[k]=v;return true;}throw Error('Unsupported Canvas2D property '+String(k));}});}
  get width(){return this._w;}set width(v){this._w=v;this.reset();}
  get height(){return this._h;}set height(v){this._h=v;this.reset();}
  getContext(){return this.ctx;}
  save(){this.stack.push({s:{...this.s},m:[...this.matrix],clips:[...this.clips],dash:[...this.dash]});}
  restore(){if(!this.stack.length)throw Error('Unbalanced restore');const q=this.stack.pop();this.s=q.s;this.matrix=q.m;this.clips=q.clips;this.dash=q.dash;}
  getTransform(){return Object.fromEntries(['a','b','c','d','e','f'].map((k,i)=>[k,this.matrix[i]]));}
  setTransform(...v){this.matrix=typeof v[0]==='object'?['a','b','c','d','e','f'].map(k=>v[0][k]):v;}
  resetTransform(){this.matrix=identity();}
  transform(...v){this.matrix=mul(this.matrix,v);}
  translate(x,y){this.transform(1,0,0,1,x,y);}scale(x,y){this.transform(x,0,0,y,0,0);}
  rotate(a){this.transform(Math.cos(a),Math.sin(a),-Math.sin(a),Math.cos(a),0,0);}
  point(x,y){const m=this.matrix;return [m[0]*x+m[2]*y+m[4],m[1]*x+m[3]*y+m[5]];}
  beginPath(){this.path='';this.last=null;}
  moveTo(x,y){const p=this.point(x,y);this.path+='M'+p.join(',');this.last=[x,y];}
  lineTo(x,y){const p=this.point(x,y);this.path+=(this.last?'L':'M')+p.join(',');this.last=[x,y];}
  closePath(){this.path+='Z';}
  bezierCurveTo(x1,y1,x2,y2,x,y){this.path+='C'+[...this.point(x1,y1),...this.point(x2,y2),...this.point(x,y)].join(',');this.last=[x,y];}
  quadraticCurveTo(x1,y1,x,y){this.path+='Q'+[...this.point(x1,y1),...this.point(x,y)].join(',');this.last=[x,y];}
  rect(x,y,w,h){this.moveTo(x,y);this.lineTo(x+w,y);this.lineTo(x+w,y+h);this.lineTo(x,y+h);this.closePath();}
  arc(x,y,r,a,b,ccw=false){this.ellipse(x,y,r,r,0,a,b,ccw);}
  ellipse(x,y,rx,ry,rotation,a,b,ccw=false){
    if(rx<0||ry<0)throw Error('Negative radius');
    let delta=b-a;if(!ccw){if(delta>=Math.PI*2)delta=Math.PI*2;else while(delta<0)delta+=Math.PI*2;}
    else{if(-delta>=Math.PI*2)delta=-Math.PI*2;else while(delta>0)delta-=Math.PI*2;}
    const count=Math.max(2,Math.ceil(Math.abs(delta)*24));
    for(let i=0;i<=count;i++){const v=a+delta*i/count,xx=x+rx*Math.cos(v)*Math.cos(rotation)-ry*Math.sin(v)*Math.sin(rotation),yy=y+rx*Math.cos(v)*Math.sin(rotation)+ry*Math.sin(v)*Math.cos(rotation);this.lineTo(xx,yy);}
  }
  arcTo(x1,y1,x2,y2,r){
    if(!this.last){this.moveTo(x1,y1);return;}
    const [x0,y0]=this.last,u=[x0-x1,y0-y1],v=[x2-x1,y2-y1],a=Math.hypot(...u),b=Math.hypot(...v);
    if(!a||!b||!r){this.lineTo(x1,y1);return;}
    u[0]/=a;u[1]/=a;v[0]/=b;v[1]/=b;
    const angle=Math.acos(Math.max(-1,Math.min(1,u[0]*v[0]+u[1]*v[1])));
    if(angle<1e-8||Math.abs(angle-Math.PI)<1e-8){this.lineTo(x1,y1);return;}
    const d=r/Math.tan(angle/2),bis=[u[0]+v[0],u[1]+v[1]],len=Math.hypot(...bis),cr=r/Math.sin(angle/2);
    const cx=x1+bis[0]/len*cr,cy=y1+bis[1]/len*cr,p=[x1+u[0]*d,y1+u[1]*d],q=[x1+v[0]*d,y1+v[1]*d];
    this.lineTo(...p);this.arc(cx,cy,r,Math.atan2(p[1]-cy,p[0]-cx),Math.atan2(q[1]-cy,q[0]-cx),u[0]*v[1]-u[1]*v[0]>0);
  }
  setLineDash(v){this.dash=[...v];}getLineDash(){return [...this.dash];}
  measureText(text){const size=Number(this.s.font.match(/([\d.]+)px/)?.[1]||10);return {width:String(text).length*size*.55,actualBoundingBoxAscent:size*.8,actualBoundingBoxDescent:size*.2};}
  gradient(kind,args){const id='g'+serial++,stops=[],matrix=[...this.matrix];return {id,addColorStop(p,c){stops.push([p,c]);},markup(){
    const geometry=kind==='linear'?`x1="${args[0]}" y1="${args[1]}" x2="${args[2]}" y2="${args[3]}"`:`cx="${args[3]}" cy="${args[4]}" r="${args[5]}" fx="${args[0]}" fy="${args[1]}"`;
    return `<defs><${kind}Gradient id="${id}" gradientUnits="userSpaceOnUse" gradientTransform="matrix(${matrix.join(' ')})" ${geometry}>${stops.map(([p,c])=>{const col=color(c);return `<stop offset="${p}" stop-color="${col.rgb}" stop-opacity="${col.alpha}"/>`;}).join('')}</${kind}Gradient></defs>`;}};}
  createLinearGradient(...a){return this.gradient('linear',a);}createRadialGradient(...a){if(a[2]!==0)throw Error('Nonzero inner gradient radius unsupported');return this.gradient('radial',a);}
  style(which){const paint=this.s[which+'Style'];if(typeof paint==='object')return {defs:paint.markup(),attr:`${which}="url(#${paint.id})"`};const c=color(paint);return {defs:'',attr:`${which}="${c.rgb}" ${which}-opacity="${c.alpha}"`};}
  mask(nodes){const id='m'+serial++,filter='w'+serial++;
    return {id,markup:`<defs><filter id="${filter}" color-interpolation-filters="sRGB"><feColorMatrix values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/></filter><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${this.width}" height="${this.height}"><g filter="url(#${filter})">${nodes}</g></mask></defs>`};}
  emit(markup){
    if(!this.s.globalAlpha)return;
    let node=`<g opacity="${this.s.globalAlpha}">${markup}</g>`;
    for(const clip of this.clips)node=clip.defs+`<g clip-path="url(#${clip.id})">${node}</g>`;
    const mode=this.s.globalCompositeOperation;
    if(mode==='source-over')this.nodes.push(node);
    else if(mode==='destination-in'){const mask=this.mask(node);this.nodes=[mask.markup+`<g mask="url(#${mask.id})">${this.nodes.join('')}</g>`];}
    else if(mode==='source-in'){const mask=this.mask(this.nodes.join(''));this.nodes=[mask.markup+`<g mask="url(#${mask.id})">${node}</g>`];}
    else throw Error('Unsupported composite '+mode);
  }
  fill(rule='nonzero'){const s=this.style('fill');this.emit(s.defs+`<path d="${this.path}" ${s.attr} fill-rule="${rule}"/>`);}
  stroke(){const s=this.style('stroke'),m=this.matrix,scale=Math.sqrt(Math.abs(m[0]*m[3]-m[1]*m[2]));
    this.emit(s.defs+`<path d="${this.path}" fill="none" ${s.attr} stroke-width="${this.s.lineWidth*scale}" stroke-linecap="${this.s.lineCap}" stroke-linejoin="${this.s.lineJoin}" stroke-dasharray="${this.dash.length?this.dash.map(x=>x*scale).join(' '):'none'}"/>`);}
  fillRect(x,y,w,h){const p=this.path,last=this.last;this.beginPath();this.rect(x,y,w,h);this.fill();this.path=p;this.last=last;}
  strokeRect(x,y,w,h){const p=this.path,last=this.last;this.beginPath();this.rect(x,y,w,h);this.stroke();this.path=p;this.last=last;}
  clearRect(x,y,w,h){if(x!==0||y!==0||w!==this.width||h!==this.height)throw Error('Only full-canvas clear supported');this.nodes=[];}
  clip(rule='nonzero'){const id='c'+serial++;this.clips.push({id,defs:`<defs><clipPath id="${id}"><path d="${this.path}" clip-rule="${rule}"/></clipPath></defs>`});}
  fillText(text,x,y){const s=this.style('fill'),size=Number(this.s.font.match(/([\d.]+)px/)?.[1]||10),weight=this.s.font.match(/\b([1-9]00)\b/)?.[1]||'400',anchor={left:'start',start:'start',center:'middle',right:'end',end:'end'}[this.s.textAlign];
    const dy=this.s.textBaseline==='middle'?size*.35:this.s.textBaseline==='top'?size*.8:0;
    this.emit(s.defs+`<text x="${x}" y="${y+dy}" transform="matrix(${this.matrix.join(' ')})" font-family="Bahnschrift,Segoe UI,sans-serif" font-size="${size}" font-weight="${weight}" text-anchor="${anchor}" ${s.attr}>${esc(text)}</text>`);}
  drawImage(source,...a){let sx=0,sy=0,sw=source.width,sh=source.height,dx,dy,dw,dh;
    if(a.length===2){[dx,dy]=a;dw=sw;dh=sh;}else if(a.length===4)[dx,dy,dw,dh]=a;else if(a.length===8)[sx,sy,sw,sh,dx,dy,dw,dh]=a;else throw Error('drawImage arity');
    this.emit(`<g transform="matrix(${this.matrix.join(' ')})"><svg x="${dx}" y="${dy}" width="${dw}" height="${dh}" viewBox="${sx} ${sy} ${sw} ${sh}" overflow="hidden">${source.nodes.join('')}</svg></g>`);
  }
  toSVG(){return `<svg xmlns="http://www.w3.org/2000/svg" width="${this.width}" height="${this.height}">${this.nodes.join('')}</svg>`;}
}
function color(value){if(typeof value!=='string')throw Error('Invalid color');const rgba=value.match(/^rgba?\(([^)]+)\)/);if(rgba){const a=rgba[1].split(',').map(Number);return {rgb:`rgb(${a.slice(0,3).join(',')})`,alpha:a[3]??1};}return {rgb:esc(value==='transparent'?'#000':value),alpha:value==='transparent'?0:1};}
module.exports={Canvas,resetIds:()=>{serial=0;}};
