/* EXPLAIN.marineFoodWeb.draw(ctx,V,{p:1,t:0,labels:true,alpha:1,
   highlight:'phyto'|'zoo'|'fish'|'predator', nodes?, edges?,sunlight:true}).
   Data-driven network; arrows ALWAYS food -> consumer. nodes are
   {id,x,y,icon:'phyto'|'zoo'|'fish'|'predator'|'microbe',label,sub?,lx,ly};
   edges are [sourceId,targetId]. Unknown icon = microbe, invalid edges skipped.
   Defaults depict selected pelagic links, not an exhaustive ecosystem or a
   biomass pyramid. Custom networks must supply scientifically valid links.
   icon(ctx,kind,x,y,t,color) is also reusable independently (no labels).
   defaults and anchor(id,V,nodes?) are exposed. */
(function () {
  'use strict';
  const {oceanHelpers:H,kit:K,parts:P}=window.EXPLAIN, F=window.FLAT, C=F.C;
  const defaults={nodes:[
    {id:'phyto',x:175,y:410,icon:'phyto',label:'Phytoplankton',sub:'Photosynthesis',lx:60,ly:565},
    {id:'zoo',x:470,y:280,icon:'zoo',label:'Zooplankton',lx:320,ly:165},
    {id:'fish',x:770,y:430,icon:'fish',label:'Small fish',sub:'e.g. anchovy',lx:650,ly:565},
    {id:'predator',x:1060,y:285,icon:'predator',label:'Top predators',sub:'e.g. tuna',lx:930,ly:150},
  ],edges:[['phyto','zoo'],['phyto','fish'],['zoo','fish'],['fish','predator']]};
  function icon(ctx,kind,x,y,t,color) {
    ctx.save();ctx.translate(x,y+Math.sin(t*1.3+x)*3);
    if(kind==='phyto') {
      for(let i=0;i<5;i++) {
        const a=i/5*F.TAU,cx=Math.cos(a)*24,cy=Math.sin(a)*24;
        K.marker(ctx,{...H.ellipseInk,x:cx,y:cy,rx:17,ry:23,
      fill:color});H.dot(ctx,cx,cy,7,C.tealDk);
        for(let j=0;j<3;j++){const b=a+j*2;H.path(ctx,[[cx,cy],[cx+25*Math.cos(b),cy+25*Math.sin(b)]],C.tealLt,2);}
      }
    } else if(kind==='fish'||kind==='predator') {
      const s=kind==='predator'?1.35:0.9;ctx.scale(s,s);
      ctx.beginPath();ctx.moveTo(62,0);ctx.quadraticCurveTo(15,-46,-45,-10);ctx.lineTo(-73,-32);ctx.lineTo(-65,0);ctx.lineTo(-73,32);ctx.lineTo(-45,10);ctx.quadraticCurveTo(15,46,62,0);ctx.closePath();ctx.fillStyle=color;P.leaf(ctx,String("shape"),'region',()=> (ctx.fill()));
      H.path(ctx,[[0,-23],[-10,-48],[25,-20]],color,1,true,true);
      H.path(ctx,[[4,15],[-4,36],[28,18]],color,1,true,true);
      H.path(ctx,[[25,-15],[20,0],[25,15]],C.tealDk,3);H.dot(ctx,42,-6,4,C.ink);
      H.path(ctx,[[59,3],[48,5]],C.tealDk,2);
    } else if(kind==='zoo') {
      K.marker(ctx,{...H.ellipseInk,x:0,y:0,rx:20,ry:48,
      fill:color});H.dot(ctx,0,-25,8,C.tealDk);
      for(let i=0;i<5;i++)for(const s of [-1,1])H.path(ctx,[[s*12,-18+i*12],[s*(35+i*3),-26+i*14],[s*45,-18+i*14]],C.tealLt,3);
      H.path(ctx,[[-8,-35],[-33,-65],[-60,-72]],C.tealLt,3);H.path(ctx,[[8,-35],[33,-65],[60,-72]],C.tealLt,3);
    } else { K.marker(ctx,{...H.ellipseInk,x:0,y:0,rx:40,ry:22,
      fill:color});H.dot(ctx,-8,0,8,C.tealDk);H.path(ctx,[[38,0],[55,12],[70,4]],C.tealLt,3); }
    ctx.restore();
  }
  const validNodes=o=>(Array.isArray(o.nodes)?o.nodes:defaults.nodes).filter(n=>n&&typeof n.id==='string'&&Number.isFinite(n.x)&&Number.isFinite(n.y));
  function draw(ctx,V,options={}) {
    const o=K.state(options,{labels:'boolean'}), nodes=validNodes(o), edges=Array.isArray(o.edges)?o.edges:defaults.edges;
    return K.view(ctx,{view:V,alpha:o.alpha,skip:P.build(o.p)<=0||o.alpha<=0},()=>{
    H.title(ctx,o,o.title || 'Marine food web · from producers to predators');
    edges.forEach((e,i)=> { return P.part(ctx,String(e[0]+'-to-'+e[1]),'edge',()=>{
      if(!Array.isArray(e))return;const a=nodes.find(n=>n.id===e[0]),b=nodes.find(n=>n.id===e[1]);if(!a||!b||a===b)return;
      const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);if(d<150)return;
      const start=[a.x+dx/d*78,a.y+dy/d*78],end=[b.x-dx/d*92,b.y-dy/d*92];
      const p=Math.min(P.progress(H.progress(o,nodes.indexOf(a),nodes.length)),P.progress(H.progress(o,nodes.indexOf(b),nodes.length)));
      H.item(ctx,o,i,edges.length,(a.x+b.x)/2,(a.y+b.y)/2,()=>H.flow(ctx,[start,[(start[0]+end[0])/2,(start[1]+end[1])/2+20],end],p,o.t,C.amber,{energy:true,width:5,count:3}));
    }); });
    nodes.forEach((n,i)=> { return P.part(ctx,String(n.id),'node',()=>{
      H.item(ctx,o,i,nodes.length,n.x,n.y,()=>icon(ctx,n.icon,n.x,n.y,o.t,H.color(o,n.id,n.icon==='predator'?C.blue:C.teal)));
      H.cardName(ctx,o,n.id,[n.x,n.y],[H.num(n.lx,n.x),H.num(n.ly,n.y+100)],String(n.label||n.id),n.sub,'right',i,nodes.length);
    }); });
    const producer=nodes.find(n=>n.id==='phyto');
    if(o.sunlight!==false&&producer) {
      P.part(ctx,String("sunlight"),'region',()=> (H.item(ctx,o,0,1,producer.x,230,p=> {
        F.glow(ctx,producer.x,230,48,C.amber,0.35);H.dot(ctx,producer.x,230,21,C.amber);
        H.flow(ctx,[[producer.x,265],[producer.x,producer.y-82]],p,o.t,C.amber,{energy:true,count:3});
      })));
      H.text(ctx,o,'Sunlight',65,175,{size:36});
    }
    H.note(ctx,o,'Selected links; arrows run from food to consumer.');});
  }
  const anchor=(id,V,nodes=defaults.nodes)=> {const n=nodes.find(n=>n.id===id);return F.pt(n?[n.x,n.y]:[640,360],H.view(V));};
  K.register('marineFoodWeb',{draw,icon,defaults,anchor});
})();
