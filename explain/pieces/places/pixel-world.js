/* Original square-built landscape. Shared floor, no game-derived objects. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#79c9df',wall:'#72b5ba',floor:'#b9b879',trim:'#355f71',shade:'#34627b',shadow:'#2b4f6a',rim:'#fff1b2',haze:'#a7d9d8',light:'#ffe699',accent:'#eea56f',hills:'#6c9e9d',trees:'#60ae86',trunk:'#a17a66',clouds:'#e5f4e7',sun:'#ffe39a',platforms:'#d29b7a',gate:'#ddbd85',tiles:'#d3cf95',air:'#f4f5c8',foreground:'#438378'},
    dusk:{keySide:-1,far:'#c994b0',wall:'#9e89ac',floor:'#a28e88',trim:'#534e78',shade:'#514568',shadow:'#3a3659',rim:'#ffe1b4',haze:'#c2a8c4',light:'#ffd6a1',accent:'#edac92',hills:'#8d86a7',trees:'#8a9d94',trunk:'#9f777c',clouds:'#efd3d4',sun:'#ffcb9a',platforms:'#c9978d',gate:'#d8af98',tiles:'#c9aba1',air:'#ffe5c4',foreground:'#637989'},
    night:{keySide:-1,far:'#263452',wall:'#3b4d70',floor:'#56677c',trim:'#26334c',shade:'#24334f',shadow:'#1c2b41',rim:'#d6e9ff',haze:'#617d98',light:'#c1e8ec',accent:'#b7a0cd',hills:'#4a6686',trees:'#4b8388',trunk:'#6d6d85',clouds:'#788aa7',sun:'#cce8ec',platforms:'#9e8c9e',gate:'#ae9dba',tiles:'#7b8d9f',air:'#bcd3e5',foreground:'#355569'}
  };
  const base=H.base(false,'tile',{pools:[[680,550,300,80]]});
  base[0].draw=(g,k)=>H.panel(g.ctx,0,0,1280,440,k,0);
  base[1].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,350,1280,80,k,0);for(let i=0;i<20;i++){const h=32*(1+(i*7)%4);H.panel(c,i*64,430-h,64,h,H.mix(k,g.C.haze,.3),0);}};
  function blocks(c,points,u,col){for(const [x,y] of points)H.panel(c,x*u,y*u,u,u,col,0);}
  H.register('placePixelWorld',PALETTES,{platform:[365,500,1],hill:[967,540,-1],gate:[684,488,1]},base.concat([
    {id:'tiles',draw:(g,k)=>{const c=g.ctx;c.save();c.globalAlpha*=.23;for(let y=440;y<720;y+=40)for(let x=0;x<1280;x+=40)if((x/40+y/40)%3<1)H.box(c,x,y,39,Math.min(39,720-y),k);c.restore();}},
    {id:'sun',draw:(g,k)=>{const c=g.ctx;H.panel(c,1016,58,80,80,k,0);H.box(c,1032,42,48,16,k);H.box(c,1032,138,48,16,k);H.box(c,1000,74,16,48,k);H.box(c,1096,74,16,48,k);H.box(c,1032,74,32,32,H.mix(k,g.C.rim,.45));}},
    {id:'clouds',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<5;i++){const x=F.mod(i*288+Math.floor((g.t*5+g.seed)/16)*16,1552)-176,y=64+i%3*64;H.box(c,x,y,144,32,k);H.box(c,x+32,y-16,80,16,k);H.box(c,x+64,y-32,32,16,k);}}},
    {id:'hills',draw:(g,k)=>{const c=g.ctx;[[0,144,6],[800,112,8]].forEach(([x,y,n],i)=>g.part('ridge-'+i,k,a=>{for(let j=0;j<n;j++){const h=(j<n/2?j+2:n-j+1)*32;H.panel(c,x+j*64,430-h,64,h,H.mix(a,g.C.haze,j%2*.15),0);H.box(c,x+j*64,430-h,64,8,g.C.trees);for(let q=0;q<Math.floor(h/48);q++)H.box(c,x+j*64+16,446-h+q*40,16,16,H.mix(a,g.C.shade,.15));}}));}},
    {id:'trees',draw:(g,k)=>{const c=g.ctx;[[128,430,1],[476,430,.75],[1136,430,1.2]].forEach(([x,y,s],i)=>g.part('tree-'+i,k,a=>{c.save();c.translate(x,y);c.scale(s,s);H.panel(c,-12,-128,24,128,g.C.trunk,0);H.box(c,0,-75,40,12,g.C.trunk);H.box(c,28,-105,12,42,g.C.trunk);blocks(c,[[-3,-9],[-2,-9],[-1,-9],[0,-9],[1,-9],[2,-9],[-4,-8],[-3,-8],[-2,-8],[-1,-8],[0,-8],[1,-8],[2,-8],[3,-8],[-3,-7],[-2,-7],[-1,-7],[0,-7],[1,-7],[2,-7],[-2,-6],[-1,-6],[0,-6],[1,-6]],16,a);H.box(c,-32,-144,32,16,H.mix(a,g.C.rim,.25));c.restore();}));}},
    {id:'platforms',draw:(g,k)=>{const c=g.ctx;[[263,290,144],[750,201,112],[460,146,80]].forEach(([x,y,w],i)=>g.part('ledge-'+i,k,a=>{H.panel(c,x,y,w,24,a,0);H.box(c,x+16,y+24,w-32,16,H.mix(a,g.C.shade,.2));H.box(c,x+32,y+40,w-64,16,H.mix(a,g.C.shade,.35));H.box(c,x,y,w,8,g.C.trees);for(let j=0;j<w/32;j++)H.box(c,x+j*32+8,y+12,8,8,g.C.light);}));}},
    {id:'gate',draw:(g,k)=>{const c=g.ctx;H.panel(c,600,270,32,160,k,0);H.panel(c,728,270,32,160,k,0);H.panel(c,600,254,160,32,k,0);H.box(c,616,238,128,16,k);H.box(c,648,222,64,16,k);for(const x of [608,736])for(let j=0;j<4;j++)H.box(c,x,302+j*32,16,8,g.C.platforms);H.box(c,648,258,64,12,g.C.light);}},
    {id:'air',draw:(g,k)=>{const c=g.ctx,rand=F.rng(g.seed+71);for(let i=0;i<22;i++){const x=Math.floor(rand()*80)*16,y=Math.floor(rand()*23)*16+32;c.save();c.globalAlpha*=.15+.18*(1+Math.sin(g.t*.5+i));H.box(c,x,y,3,3,k);c.restore();}}},
    {id:'foreground',layer:'front',draw:(g,k)=>{const c=g.ctx;[[0,672,176],[1112,672,168]].forEach(([x,y,w],i)=>g.part('bush-'+i,k,a=>{H.panel(c,x,y,w,48,a,0);H.panel(c,x+16,y-16,w-48,16,a,0);H.panel(c,x+48,y-32,48,16,a,0);for(let j=0;j<6;j++)H.box(c,x+j*24,y+8-(j%2)*16,12,12,H.mix(a,g.C.rim,.2));}));}}
  ]));
})();
