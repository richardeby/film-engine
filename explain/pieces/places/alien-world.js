/* Space batch: an original bioluminescent landscape, with the shared floor.
   Abstract spiral flora and faceted minerals; no borrowed fictional setting. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#6279bd',wall:'#7770ad',floor:'#7164a0',trim:'#394475',shade:'#34366e',shadow:'#353263',rim:'#ffe4ad',haze:'#a1add9',light:'#bdf8db',accent:'#bc84d2',moons:'#f0d9c4',planet:'#dba384',rings:'#f1d2a5',crystals:'#75dcd6',pool:'#5dcbd4',grove:'#7c6bb3',buds:'#c4fa99',ridges:'#58629b',air:'#dbf8af',foregroundPlants:'#705291'},
    dusk:{keySide:-1,far:'#794a91',wall:'#865a9e',floor:'#705586',trim:'#473465',shade:'#3d295e',shadow:'#30234d',rim:'#ffd1a1',haze:'#d395c5',light:'#ffd6b1',accent:'#db87bb',moons:'#ffe0a8',planet:'#e19093',rings:'#f3bd98',crystals:'#83cbe5',pool:'#a786e7',grove:'#875ea6',buds:'#f4cb85',ridges:'#64457f',air:'#fce3a1',foregroundPlants:'#765179'},
    night:{keySide:-1,far:'#151e43',wall:'#343460',floor:'#423566',trim:'#242849',shade:'#161d3d',shadow:'#151631',rim:'#90c6dd',haze:'#526b9c',light:'#70f2cf',accent:'#8e75be',moons:'#aab6d7',planet:'#6a5e96',rings:'#afa6cf',crystals:'#56dfde',pool:'#4bc6be',grove:'#4d4179',buds:'#a5ff9d',ridges:'#2d335b',air:'#b4ffd4',foregroundPlants:'#3c3b66'}
  };
  function plant(g,x,y,h,k){const c=g.ctx,pts=[];for(let i=0;i<=48;i++){const u=i/48;pts.push([x+Math.sin(u*Math.PI*5)*19*(1-u*.5),y-u*h]);}H.line(c,pts,g.C.trim,9);H.line(c,pts,k,5);for(let i=0;i<4;i++){const yy=y-h*(.22+i*.18),d=i%2?-1:1;H.poly(c,[[x,yy],[x+d*44,yy-31],[x+d*38,yy-7],[x,yy+7]],H.mix(k,g.C.buds,.25+i*.12));}H.glow(c,x,y-h,40,g.C.buds,g.time==='night'?.6:.25);H.oval(c,x,y-h,24,11,g.C.buds);H.oval(c,x,y-h-4,13,9,H.mix(g.C.buds,g.C.rim,.25));}
  function crystal(g,x,y,h,w,k){const c=g.ctx;H.shadow(c,x,y+4,w,8,g.C.shadow);H.poly(c,[[x-w,y-9],[x-w*.7,y-h*.72],[x,y-h],[x+w*.65,y-h*.68],[x+w,y],[x,y+7]],k);H.poly(c,[[x,y-h],[x+w*.65,y-h*.68],[x+w,y],[x,y+7]],H.mix(k,g.C.shade,.36));H.poly(c,[[x-w*.7,y-h*.72],[x,y-h],[x-5,y-4]],H.mix(k,g.C.rim,.4));H.line(c,[[x,y-h+8],[x-3,y-12]],g.C.light,2);}
  // Keep the shared floor extent and registration; replace only its surface paint.
  const base=H.base(false,'yard',{pools:[[240,500,150,50],[1000,510,170,60]]});
  base[2]={id:'floor',draw:(g,k)=>{
    const c=g.ctx,r=F.rng(g.seed+309);
    H.panel(c,0,430,1280,290,k,0);
    c.save();c.beginPath();c.rect(0,430,1280,290);c.clip();
    // Shallow sediment ripples: scattered ribbons, never courses or a grid.
    for(let i=0;i<21;i++){
      const x=r()*1280,y=445+r()*270,s=.45+(y-430)/290,w=(42+r()*89)*s,h=(3+r()*5)*s;
      c.save();c.globalAlpha*=.22;c.beginPath();c.moveTo(x-w,y);
      c.bezierCurveTo(x-w*.35,y-h,x+w*.25,y-h*.6,x+w,y+2);
      c.bezierCurveTo(x+w*.2,y+h*.25,x-w*.4,y+h*.3,x-w,y);
      c.fillStyle=H.mix(k,g.C.shade,.5);c.fill();
      c.beginPath();c.moveTo(x-w*.8,y-1);c.bezierCurveTo(x-w*.2,y-h,x+w*.3,y-h*.5,x+w*.8,y);
      c.strokeStyle=H.mix(k,g.C.rim,.4);c.lineWidth=1.8*s;c.stroke();c.restore();
    }
    // Sparse branching mineral veins, irregular in position, length and direction.
    for(let i=0;i<14;i++){
      const x=20+r()*1240,y=450+r()*255,s=.5+(y-430)/290,d=r()<.5?-1:1,w=(50+r()*90)*s;
      c.save();c.globalAlpha*=g.time==='night'?.35:.23;
      const vein=H.mix(k,g.C.pool,.65);
      H.line(c,[[x,y],[x+d*w*.26,y-6*s],[x+d*w*.49,y+3*s],[x+d*w*.72,y-10*s],[x+d*w,y-7*s]],vein,1.8*s);
      H.line(c,[[x+d*w*.49,y+3*s],[x+d*w*.55,y+13*s],[x+d*w*.78,y+17*s]],vein,1.1*s);c.restore();
    }
    for(let i=0;i<65;i++){
      const x=8+r()*1264,y=440+r()*273,s=.45+(y-430)/290,w=(1.6+r()*3.1)*s,lit=i%5===0;
      H.oval(c,x+1,y+2,w*1.3,w*.45,H.mix(k,g.C.shadow,.32));
      H.poly(c,[[x-w,y],[x-w*.5,y-w*.75],[x+w*.4,y-w],[x+w,y],[x,y+w*.3]],H.mix(k,lit?g.C.buds:g.C.rim,lit?.7:.22));
      if(lit)H.glow(c,x,y,w*4,g.C.buds,g.time==='night'?.28:.1);
    }
    // Diffuse ground illumination, without the kit's polished-floor reflection bars.
    for(const [x,y,rx,ry] of [[240,500,150,50],[1000,510,170,60]])H.pool(c,x,y,rx,ry,g.C.light,g.time==='day'?.22:.35);
    H.pool(c,70,465,220,45,g.C.shadow,.36);H.pool(c,1200,465,220,45,g.C.shadow,.36);
    c.restore();
  }};
  base[0]={id:'far',draw:(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);const r=F.rng(g.seed+33);for(let i=0;i<68;i++){const x=r()*1280,y=r()*320;H.oval(c,x,y,1,1,H.mix(k,g.C.light,.45));}}};
  base[1]={id:'wall',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[0,340],[85,303],[165,322],[265,285],[377,333],[460,301],[580,340],[674,300],[795,328],[900,299],[1035,332],[1130,285],[1280,331],[1280,430],[0,430]],H.grad(c,0,285,1280,145,k));H.poly(c,[[0,385],[180,367],[300,393],[490,371],[680,395],[850,369],[1070,388],[1280,363],[1280,430],[0,430]],H.mix(k,g.C.shade,.2));}};
  H.register('placeAlienWorld',PALETTES,{crystal:[350,520,1],pool:[920,535,-1],grove:[750,500,1]},base.concat([
    {id:'moons',draw:(g,k)=>{const c=g.ctx;for(const [x,y,r] of [[255,103,47],[428,165,25]]){H.oval(c,x,y,r,r,k);H.oval(c,x+12,y-8,r*.65,r*.83,H.mix(k,g.C.far,.35));H.oval(c,x-15,y+10,r*.18,r*.13,H.mix(k,g.C.shade,.22));H.oval(c,x-6,y-19,r*.13,r*.1,H.mix(k,g.C.shade,.17));}}},
    {id:'planet',draw:(g,k)=>{const c=g.ctx;c.save();c.translate(952,214);c.rotate(-.28);H.oval(c,0,0,158,42,g.C.rings);H.oval(c,0,0,132,28,g.C.far);H.oval(c,0,0,83,83,k);c.save();c.beginPath();c.ellipse(0,0,83,83,0,0,F.TAU);c.clip();for(let i=0;i<5;i++)H.line(c,[[-90,-48+i*24],[90,-35+i*24]],H.mix(k,g.C.rings,.2+i*.06),10);c.restore();c.beginPath();c.ellipse(0,0,149,36,0,0,Math.PI);c.strokeStyle=g.C.rings;c.lineWidth=9;c.stroke();c.restore();}},
    {id:'ridges',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<4;i++){const x=425+i*60;H.poly(c,[[x,428],[x+12,355-i%2*39],[x+28,326-i%2*35],[x+41,370],[x+54,428]],H.mix(k,g.C.haze,i*.05));}H.line(c,[[460,417],[472,360]],g.C.rim,2);}},
    {id:'crystals',draw:(g,k)=>{g.part('spire',k,a=>crystal(g,214,443,214,48,a));g.part('shards',k,a=>{crystal(g,136,450,111,31,a);crystal(g,280,454,142,32,a);crystal(g,177,468,67,23,a);});H.glow(g.ctx,214,337,94,k,g.time==='night'?.35:.1);}},
    {id:'pool',draw:(g,k)=>{const c=g.ctx;H.oval(c,1025,467,142,33,g.C.trim);H.oval(c,1025,463,131,27,k);H.oval(c,1025,458,103,18,H.mix(k,g.C.shade,.22));H.pool(c,1025,467,159,48,k,g.time==='night'?.6:.28);g.part('ripples',g.C.light,a=>{for(let i=0;i<3;i++){const u=F.mod(g.t*.13+i/3,1);c.save();c.globalAlpha*=Math.sin(u*Math.PI)*.55;c.beginPath();c.ellipse(1025,458,27+u*83,4+u*15,0,0,F.TAU);c.strokeStyle=a;c.lineWidth=1.8;c.stroke();c.restore();}});}},
    {id:'grove',draw:(g,k)=>{[[65,443,216],[728,430,123],[1192,449,238],[1103,429,158]].forEach(([x,y,h],i)=>g.part('stem-'+i,k,a=>plant(g,x,y,h,a)));}},
    {id:'air',draw:(g,k)=>{const c=g.ctx,r=F.rng(g.seed+88);for(let i=0;i<34;i++){const x=25+r()*1230,y=100+r()*370,sz=1.5+r()*2.8,xx=x+Math.sin(g.t*.22+i)*20,yy=y+Math.cos(g.t*.31+i)*14;c.save();c.globalAlpha*=.35+.25*Math.sin(g.t*.45+i);H.oval(c,xx,yy,sz,sz,k);if(i%4===0)H.glow(c,xx,yy,12,k,.45);c.restore();}}},
    {id:'foregroundPlants',layer:'front',draw:(g,k)=>{g.part('left',k,a=>{plant(g,6,717,119,a);plant(g,34,728,72,a);});g.part('right',k,a=>{plant(g,1236,721,166,a);plant(g,1168,729,89,a);});}}
  ]));
})();
