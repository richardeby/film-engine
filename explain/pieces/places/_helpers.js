/* Places pack shared kit: EXPLAIN.placesHelpers. Requires flat.js, film.js,
   parts.js. 1280x720 design units; floor y=430..720. No DOM, clocks or assets.
   All animation is a pure function of t and seed. No text is drawn.
   Part colours accept CSS colours; hex colours retain the shaded variations.
   Optional layout keys are exact part IDs (false hides that subtree).
   Marks describe the authored floor, not arbitrary user-transformed furniture. */
(function () {
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,H=EX.placesHelpers={};
  H.num=(x,d=0)=>Number.isFinite(x)?x:d;
  // Per-draw material world, including capture contexts; no frame history.
  const worlds=new WeakMap();
  H.tone=(c,key,fallback)=>worlds.get(c)?.[key]||fallback;
  H.mix=(a,b,q)=>/^#[\da-f]{6}$/i.test(a)?F.mixHex(a,b,q):a;
  H.box=(c,x,y,w,h,col,r=0)=>{c.fillStyle=col;c.beginPath();F.rrect(c,x,y,w,h,r);c.fill();};
  H.poly=(c,pts,col)=>{c.fillStyle=col;c.beginPath();F.line(c,pts);c.closePath();c.fill();};
  H.line=(c,pts,col,w=3)=>{c.strokeStyle=col;c.lineWidth=w;c.beginPath();F.line(c,pts);c.stroke();};
  H.oval=(c,x,y,rx,ry,col)=>{c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,F.TAU);c.fill();};
  H.grad=(c,x,y,w,h,col,light=.19,dark=.29)=>{
    const right=H.tone(c,'keySide',1)<0;const g=c.createLinearGradient(right?x+w:x,y,right?x+w*.45:x+w*.55,y+h);g.addColorStop(0,H.mix(col,H.tone(c,'rim','#ffe6ac'),light));g.addColorStop(.42,col);g.addColorStop(1,H.mix(col,H.tone(c,'shade','#233f68'),dark));return g;
  };
  H.panel=(c,x,y,w,h,col,r=6)=>{H.box(c,x,y,w,h,H.grad(c,x,y,w,h,col),r);if(w>35&&h>24){c.save();c.globalAlpha*=.38;const edge=H.tone(c,'keySide',1)<0?x+w-3:x+3;H.line(c,[[edge,y+h-4],[edge,y+4],[edge===x+3?x+w-4:x+4,y+4]],H.mix(col,H.tone(c,'rim','#ffe6ac'),.5),1.4);c.restore();}};
  H.glow=(c,x,y,r,col,a=.22)=>{c.save();c.globalAlpha*=a;const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,col);g.addColorStop(1,'transparent');H.oval(c,x,y,r,r,g);c.restore();};
  H.pool=(c,x,y,rx,ry,col,a=.3)=>{c.save();c.translate(x,y);c.scale(1,ry/rx);H.glow(c,0,0,rx,col,a);c.restore();};
  H.shadow=(c,x,y,rx,ry,col)=>H.pool(c,x+9*H.tone(c,'keySide',1),y+3,rx*1.15,ry*1.5,H.mix(col,H.tone(c,'shadow','#263967'),.72),.5);
  H.slab=(c,x,y,w,h,col)=>{if(y>=430)H.shadow(c,x+w*.52,y+h+5,w*.56,Math.max(6,h*.12),H.tone(c,'shadow','#243d68'));H.poly(c,[[x,y],[x+14,y-12],[x+w+14,y-12],[x+w,y]],H.mix(col,'#ffffff',.28));H.panel(c,x,y,w,h,col,2);H.poly(c,[[x+w,y],[x+w+14,y-12],[x+w+14,y+h-12],[x+w,y+h]],H.mix(col,'#15202c',.25));};
  H.wheel=(c,x,y,r,col)=>{H.oval(c,x,y,r,r,H.mix(col,'#15202c',.72));H.oval(c,x,y,r*.5,r*.5,col);H.oval(c,x,y,r*.17,r*.17,H.mix(col,'#ffffff',.4));};
  H.plant=(g,x,y,s,col)=>{const c=g.ctx;H.panel(c,x-19*s,y-40*s,38*s,40*s,g.C.pot,5);H.line(c,[[x,y-40*s],[x,y-124*s]],col,4*s);for(let i=0;i<5;i++){const d=i%2?-1:1,yy=y-(59+i*14)*s;H.poly(c,[[x,yy],[x+d*33*s,yy-28*s],[x+d*38*s,yy-7*s],[x,yy+7*s]],H.mix(col,'#ffffff',i*.05));}};
  H.window=(g,x,y,w,h,col)=>{const c=g.ctx;H.panel(c,x-9,y-9,w+18,h+18,g.C.trim,4);H.panel(c,x,y,w,h,col,1);
    // Hazy distant roofline and swaying leaves stay inside the pane geometry.
    c.save();c.globalAlpha*=.4;for(let i=0;i<5;i++){const hh=h*(.16+.09*Math.sin(i*2+x));H.box(c,x+1+i*w/5,y+h-hh,w/5-2,hh,H.mix(col,g.C.haze,.55));}c.restore();
    c.save();c.globalAlpha*=.32;for(let i=0;i<4;i++){const xx=x+w*(.15+i*.22)+Math.sin(g.t*.85+i)*3,yy=y+h*.78-i%2*h*.08;H.oval(c,xx,yy,w*.07,h*.045,H.mix(col,g.C.shade,.4));}c.restore();
    H.poly(c,[[x+4,y+4],[x+w*.55,y+4],[x+4,y+h*.72]],H.mix(col,g.C.rim,.15));H.line(c,[[x+w/2,y],[x+w/2,y+h]],g.C.trim,7);H.line(c,[[x,y+h*.56],[x+w,y+h*.56]],g.C.trim,6);H.slab(c,x-15,y+h,w+30,9,g.C.trim);
    H.glow(c,x+w*.45,y+h*.38,Math.max(w,h)*.65,col,g.time==='day'?.08:.17);
  };
  H.lamp=(g,x,y,col)=>{const c=g.ctx;H.line(c,[[x,0],[x,y]],g.C.trim,3);H.poly(c,[[x-27,y+19],[x-16,y],[x+16,y],[x+27,y+19]],g.C.fixture);H.oval(c,x,y+19,26,5,col);H.glow(c,x,y+27,120,col,g.time==='day'?.27:.6);};
  H.steam=(g,x,y,col)=>{const c=g.ctx;for(let i=0;i<3;i++){const u=F.mod(g.t*.18+i/3,1);c.save();c.globalAlpha*=Math.sin(u*Math.PI)*.34;H.line(c,[[x+Math.sin(u*8+i)*4,y-u*52],[x+Math.sin(u*8+i+1)*7,y-u*52-13],[x+Math.sin(u*8+i+2)*4,y-u*52-24]],col,3);c.restore();}};
  H.fan=(g,x,y,r,col)=>{const c=g.ctx;H.oval(c,x,y,r,r,H.mix(col,'#15202c',.3));c.save();c.translate(x,y);c.rotate(g.t*.7);for(let i=0;i<3;i++){c.rotate(F.TAU/3);H.poly(c,[[0,0],[r*.3,-r*.72],[r*.77,-r*.42],[r*.52,0]],col);}c.restore();H.oval(c,x,y,r*.18,r*.18,g.C.trim);};
  H.shelf=(g,x,y,w,rows,col)=>{const c=g.ctx;H.box(c,x,y,8,rows*63+10,col);H.box(c,x+w-8,y,8,rows*63+10,col);for(let j=0;j<rows;j++){g.part('level-'+j,col,k=>{H.slab(c,x-5,y+55+j*63,w+10,8,k);for(let i=0;i<4;i++)H.panel(c,x+17+i*(w-30)/4,y+12+j*63,(w-45)/4,41,H.mix(k,i%2?'#ffffff':'#c67b4c',.28),3);});}};
  H.dust=(g,col)=>{const rand=F.rng(g.seed+71),c=g.ctx;for(let i=0;i<28;i++){const x=rand()*1180+40,y=rand()*390+80,r=1.2+rand()*2;c.save();c.globalAlpha*=.28+.16*Math.sin(g.t*.8+i);H.oval(c,x+Math.sin(g.t*.43+i)*22,y+Math.sin(g.t*.57+i)*12,r,r,col);c.restore();}};
  H.floor=(g,col,kind='tile',light={})=>{const c=g.ctx;H.panel(c,0,430,1280,290,col,0);
    const rand=F.rng(g.seed+9);c.save();c.globalAlpha*=.2;
    for(let i=0;i<9;i++){const x=i*180-80;H.line(c,[[640+(x-640)*.72,430],[x,720]],g.C.shade,1.5);}
    for(const y of kind==='wood'?[455,484,520,562,611,668]:[478,543,625])H.line(c,[[0,y],[1280,y]],g.C.shade,2);
    for(let i=0;i<(kind==='wood'?65:90);i++){const x=rand()*1280,y=442+rand()*275;H.line(c,[[x,y],[x+(kind==='wood'?20+rand()*65:2+rand()*6),y]],i%2?g.C.rim:g.C.shade,kind==='wood'?1:2);}c.restore();
    if(kind==='rubber'){c.save();c.globalAlpha*=.18;for(let i=0;i<13;i++)H.line(c,[[i*110,430],[i*110-120,720]],g.C.rim,1);c.restore();}
    if(kind==='carpet'){c.save();c.globalAlpha*=.12;for(let i=0;i<100;i++){const x=rand()*1280,y=440+rand()*275;H.line(c,[[x,y],[x+8,y+3],[x+12,y]],g.C.rim,1);}c.restore();}
    // Floor pools precede furniture. Same fixture positions at all times of day.
    const pools=light.pools||[[600,545,300,85]];
    for(const [x,y,rx,ry] of pools){H.pool(c,x,y,rx,ry,g.C.light,g.time==='day'?.3:.48);if(g.time!=='day'){H.pool(c,x,y+60,rx*.62,ry*.6,g.C.light,.21);c.save();c.globalAlpha*=.14;for(let i=0;i<7;i++)H.line(c,[[x-rx*.4+i*7,y+28+i*9],[x+rx*.4-i*7,y+28+i*9]],g.C.light,2);c.restore();}}
    if(light.window){const [x,y,w]=light.window,d=light.fromRight?-1:1;c.save();c.globalAlpha*=g.time==='day'?.27:.10;const grad=c.createLinearGradient(x,430,x+d*500,720);grad.addColorStop(0,g.C.light);grad.addColorStop(1,'transparent');H.poly(c,[[x+d*90,430],[x+w+d*90,430],[x+w+d*420,720],[x+d*320,720]],grad);c.restore();}
    H.pool(c,70,465,220,45,g.C.shadow,.36);H.pool(c,1200,465,220,45,g.C.shadow,.36);
  };
  H.base=(outdoor=false,kind='tile',light={})=>[
    {id:'far',draw:(g,col)=>{const c=g.ctx;H.panel(c,0,0,1280,440,col,0);if(outdoor){H.glow(c,1020,125,140,g.C.light,.4);H.oval(c,1020,125,39,39,g.C.light);g.part('horizon',g.C.horizon,k=>{for(let i=0;i<11;i++)H.panel(c,i*128-20,295-Math.sin(i*2)*33,145,145,H.mix(k,g.C.haze,.32),3);});}else H.poly(c,[[0,0],[1280,0],[1180,48],[100,48]],H.mix(col,'#ffffff',.1));}},
    {id:'wall',draw:(g,col)=>{const c=g.ctx;if(outdoor){H.panel(c,0,343,1280,87,col,0);H.line(c,[[0,350],[1280,350]],H.mix(col,'#ffffff',.2),4);}else{H.panel(c,0,48,1280,382,col,0);H.poly(c,[[0,48],[90,77],[90,430],[0,473]],H.mix(col,'#15202c',.1));H.poly(c,[[1190,77],[1280,48],[1280,473],[1190,430]],H.mix(col,'#15202c',.15));H.box(c,0,418,1280,12,g.C.trim);if(light.window){const [x,y,w]=light.window;c.save();c.globalAlpha*=g.time==='day'?.19:.07;const beam=c.createLinearGradient(x,y,x+240,430);beam.addColorStop(0,g.C.light);beam.addColorStop(1,'transparent');H.poly(c,[[x,y],[x+w,y],[x+w+160,430],[x+70,430]],beam);c.restore();}H.glow(c,light.wallX||850,240,280,g.C.light,g.time==='day'?.09:.13);}}},
    {id:'floor',draw:(g,col)=>H.floor(g,col,kind,light)}
  ];
  H.register=function(name,palettes,spots,definitions){
    const markData=Object.assign({center:[640,610,1],left:[300,590,1],right:[980,590,-1],back:[640,475,1]},spots);
    // Add floor contacts only; keep every existing mark and all paint untouched.
    const entries={placeClassroom:{entrance:[1143,465,-1],door:[1143,465,-1],studentLeft:[239,700,1],studentRight:[1011,700,-1]},
      placeWarehouse:{entrance:[641,482,1],door:[641,482,1]},
      placeStreet:{entrance:[417,477,1],doorLeft:[417,477,1],doorRight:[866,481,-1]},
      placeOffice:{entrance:[1230,580,-1],door:[1230,580,-1]}};
    for(const [id,m] of Object.entries(entries[name]||{entrance:[80,660,1]}))if(!markData[id])markData[id]=m;
    const api={
      meta:{marks:Object.keys(markData),parts:definitions.map(d=>d.id),front:definitions.filter(d=>d.layer==='front').map(d=>d.id),floor:{x:0,y:430,w:1280,h:290},design:{width:1280,height:720}},
      palettes,
      marks(V={},o={}){const s=Math.max(.001,H.num(V.s,1)),ox=H.num(V.ox),oy=H.num(V.oy),out={};for(const [id,m] of Object.entries(markData)){out[id]={x:ox+m[0]*s,y:oy+m[1]*s,height:(180+(m[1]-430)*.38)*s,depth:(720-m[1])*s,facing:m[2]||1};}return out;},
      floor(V={},o={}){
        const s=Math.max(.001,H.num(V.s,1)),ox=H.num(V.ox),oy=H.num(V.oy);
        const front=180+290*.38,camera=1.75/.38;
        const height=depth=>{if(!Number.isFinite(depth)||depth<=-camera)throw new RangeError('places: depth outside floor perspective');return front/(1+depth/camera)*s;};
        const toFloor=point=>{const x=(point[0]-ox)/s,y=(point[1]-oy)/s,h=180+(y-430)*.38;
          if(!Number.isFinite(x)||!Number.isFinite(y)||h<=0)throw new RangeError('places: screen point outside floor perspective');
          return [(x-640)*1.75/h,camera*(front/h-1)];};
        const fromFloor=point=>{const h=height(point[1])/s;if(!Number.isFinite(point[0]))throw new TypeError('places: finite floor x required');
          return [ox+(640+point[0]*h/1.75)*s,oy+(430+(h-180)/.38)*s];};
        return {toFloor,fromFloor,height,metres:1.75};
      },
      draw(ctx,V={},o={}){
        const time=['day','dusk','night'].includes(o.time)?o.time:'day',C=palettes[time],p=F.clamp(H.num(o.p,1));
        const g={ctx,C,time,t:H.num(o.t),seed:H.num(o.seed,42),path:'',colour:null};
        g.part=(id,col,paint)=>{const path=g.path?g.path+'/'+id:id;if(o.layout&&o.layout[path]===false)return;P.part(ctx,id,'group',()=>{const old=g.path;g.path=path;ctx.save();try{ctx.globalAlpha*=F.ease.out(P.progress(1));const material=o.colors&&o.colors[path]||col;paint(g.front?H.mix(material,C.shade,.23):material);}finally{ctx.restore();g.path=old;}});};
        const priorWorld=worlds.get(ctx);worlds.set(ctx,C);
        ctx.save();try{ctx.translate(H.num(V.ox),H.num(V.oy));const s=Math.max(.001,H.num(V.s,1));ctx.scale(s,s);ctx.globalAlpha*=F.clamp(H.num(o.alpha,1));ctx.lineCap='round';ctx.lineJoin='round';
          definitions.forEach((d,i)=>{const layer=d.layer||'back';if(o.layer&&o.layer!=='all'&&o.layer!==layer)return;if(o.layout&&o.layout[d.id]===false)return;
            P.part(ctx,d.id,'group',()=>{g.path=d.id;g.front=layer==='front';const q=F.ease.out(P.progress(F.stagger(p,i,definitions.length,.7)));ctx.save();try{ctx.globalAlpha*=q;if(g.front)ctx.filter='blur(0.65px)';ctx.translate(0,(1-q)*(d.id==='far'||d.id==='floor'?0:12));const col=o.colors&&o.colors[d.id]||C[d.id]||C.accent;const selected=o.highlight===true||o.highlight===d.id||Array.isArray(o.highlight)&&o.highlight.includes(d.id)||typeof o.highlight==='number'&&o.highlight>0;d.draw(g,selected?H.mix(col,C.rim,.3):g.front?H.mix(col,C.shade,.23):col);}finally{ctx.restore();g.path='';}});
          });
        }finally{ctx.restore();if(priorWorld)worlds.set(ctx,priorWorld);else worlds.delete(ctx);}
      }
    };
    P.attach(api,name,2);EX[name]=api;EX.pieces[name]=api;return api;
  };
})();
