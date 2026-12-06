/* Original dream stage: the common floor is the main island's continuous top. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{far:'#bbdce9',wall:'#d6c5e3',floor:'#a2c7b2',trim:'#536c8d',shade:'#4e6385',shadow:'#405778',rim:'#fff0cd',haze:'#e8e1ee',light:'#fff0c4',accent:'#eeaf9c',islands:'#b09ec3',stairs:'#f0d9b9',door:'#ce7b9a',water:'#92e0e0',clocks:'#ecc591',clouds:'#f7eeee',air:'#fff8dc',foreground:'#8a93b4'},
    dusk:{far:'#cb91ac',wall:'#b9a0d1',floor:'#9c9eaa',trim:'#66557d',shade:'#60496f',shadow:'#473d64',rim:'#ffe6bb',haze:'#e6bad2',light:'#ffdab0',accent:'#eec6b4',islands:'#a284b1',stairs:'#eab9a4',door:'#bb6999',water:'#aac8e8',clocks:'#e6ab86',clouds:'#f4c4d3',air:'#ffe3b9',foreground:'#8b739d'},
    night:{far:'#30395e',wall:'#575078',floor:'#536c7f',trim:'#283750',shade:'#283656',shadow:'#202d4a',rim:'#d4e6ff',haze:'#7c759e',light:'#f5e0b8',accent:'#bf94cb',islands:'#66628c',stairs:'#a6a4c3',door:'#ac79b2',water:'#91d7e9',clocks:'#d4b68c',clouds:'#9693bb',air:'#cce2f0',foreground:'#515779'}
  };
  function island(g,x,y,w,col){const c=g.ctx;H.poly(c,[[x-w/2,y],[x-w*.34,y+24],[x-w*.16,y+69],[x+w*.04,y+91],[x+w*.21,y+41],[x+w*.45,y+18],[x+w/2,y]],H.grad(c,x-w/2,y,w,90,col));H.poly(c,[[x-w*.32,y+18],[x,y+35],[x+w*.04,y+91],[x-w*.16,y+69]],H.mix(col,g.C.shade,.3));H.oval(c,x,y,w/2,13,g.C.floor);H.line(c,[[x-w*.4,y-3],[x+w*.38,y-3]],H.mix(g.C.floor,g.C.rim,.4),3);}
  const base=H.base(false,'tile',{pools:[[490,520,270,100],[1010,500,170,50]]});
  base[0].draw=(g,k)=>H.panel(g.ctx,0,0,1280,440,k,0);
  base[1].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,345,1280,85,k,0);H.poly(c,[[0,363],[160,320],[310,375],[505,333],[760,382],[1010,331],[1280,367],[1280,430],[0,430]],H.mix(k,g.C.haze,.4));};
  // Replace only the floor's material paint. Its opaque footprint, part ID,
  // perspective and registered marks retain the shared y=430..720 convention.
  base[2].draw=(g,k)=>{
    const c=g.ctx,rand=F.rng(g.seed+9),grass=H.mix(k,'#659b73',.32),earth=H.mix(k,'#9b805e',.42);
    H.box(c,0,430,1280,290,H.grad(c,0,430,1280,290,grass));
    // Irregular earth openings among low, soft turf; no seams or repeated grid.
    c.save();c.globalAlpha*=.28;
    for(let i=0;i<14;i++){
      const x=65+rand()*1150,y=461+rand()*228,s=.45+(y-430)/290,rx=(28+rand()*76)*s,ry=(7+rand()*17)*s;
      c.fillStyle=H.mix(earth,i%3?grass:g.C.shade,i%3?.12:.17);c.beginPath();
      c.moveTo(x-rx,y);c.bezierCurveTo(x-rx*.8,y-ry,x-rx*.25,y-ry*.65,x+rx*.15,y-ry);
      c.bezierCurveTo(x+rx*.65,y-ry*1.1,x+rx,y-ry*.3,x+rx*.9,y+ry*.2);
      c.bezierCurveTo(x+rx*.55,y+ry,x-rx*.15,y+ry*.6,x-rx*.65,y+ry*.45);
      c.bezierCurveTo(x-rx,y+ry*.3,x-rx*1.1,y+ry*.1,x-rx,y);c.closePath();c.fill();
    }
    c.restore();
    // A shallow haze feather softens the island's rear lip inside its footprint.
    const edge=c.createLinearGradient(0,430,0,451);
    edge.addColorStop(0,H.mix(g.C.wall,g.C.haze,.4));edge.addColorStop(1,'transparent');
    H.box(c,0,430,1280,21,edge);
    c.save();c.globalAlpha*=.38;
    for(let i=0;i<125;i++){
      const x=9+rand()*1262,y=448+rand()*264,s=.4+(y-430)/290;
      const col=H.mix(grass,i%3?g.C.shade:g.C.rim,i%3?.24:.35);
      if(i%4===0)H.oval(c,x,y,(1.5+rand()*2)*s,.85*s,H.mix(earth,g.C.shade,.2));
      else {const h=(3+rand()*5)*s;H.line(c,[[x-3*s,y-h*.65],[x,y],[x+2*s,y-h],[x+4*s,y-h*.35]],col,1.1*s);}
    }
    c.restore();
    // Keep the existing lighting positions, diffused into turf rather than strips.
    for(const [x,y,rx,ry] of [[490,520,270,100],[1010,500,170,50]]){
      H.pool(c,x,y,rx,ry,g.C.light,g.time==='day'?.3:.48);
      if(g.time!=='day')H.pool(c,x,y+60,rx*.62,ry*.6,g.C.light,.21);
    }
    H.pool(c,70,465,220,45,g.C.shadow,.36);H.pool(c,1200,465,220,45,g.C.shadow,.36);
  };
  H.register('placeDreamscape',PALETTES,{stairs:[374,505,1],door:[890,494,-1],edge:[1090,578,-1]},base.concat([
    {id:'clouds',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<7;i++){const x=F.mod(i*227+g.t*4+g.seed,1530)-120,y=55+(i%3)*96;c.save();c.globalAlpha*=.55;H.oval(c,x,y,86,17,k);H.oval(c,x-25,y-10,45,18,k);H.oval(c,x+30,y-8,37,17,k);c.restore();}}},
    {id:'islands',draw:(g,k)=>{[[146,194,194],[710,143,163],[1110,245,228],[530,278,100]].forEach(([x,y,w],i)=>g.part('island-'+i,k,a=>{island(g,x,y+Math.sin(g.t*.28+i)*5,w,a);const yy=y+Math.sin(g.t*.28+i)*5;H.line(g.ctx,[[x,yy-4],[x,yy-47]],g.C.trim,4);H.oval(g.ctx,x+3,yy-50,25,18,g.C.accent);}));}},
    {id:'stairs',draw:(g,k)=>{const c=g.ctx;for(let i=11;i>=0;i--){const x=201+i*19,y=412-i*22;g.part('step-'+i,k,a=>{H.slab(c,x,y,86,14,a);H.line(c,[[x+6,y+12],[x+80,y+12]],H.mix(a,g.C.shade,.22),2);});}H.slab(c,191,430,112,9,k);}},
    {id:'door',draw:(g,k)=>{const c=g.ctx;H.shadow(c,914,434,73,12,g.C.shadow);H.slab(c,840,223,19,207,k);H.slab(c,977,223,19,207,k);H.slab(c,831,212,174,24,k);H.slab(c,838,428,161,10,k);H.line(c,[[866,417],[866,245],[968,245],[968,417]],g.C.light,3);H.glow(c,916,333,94,g.C.light,.16);H.oval(c,983,335,5,5,g.C.light);}},
    {id:'water',draw:(g,k)=>{const c=g.ctx;g.part('upfall',k,a=>{H.oval(c,1121,434,80,9,a);c.save();c.globalAlpha*=.35;H.poly(c,[[1088,432],[1103,251],[1142,251],[1150,432]],a);c.restore();for(let i=0;i<20;i++){const yy=258+F.mod(i*11-g.t*33+g.seed,174),x=1100+(i%5)*10;H.line(c,[[x,yy],[x+2,yy-15]],H.mix(a,g.C.rim,.4),3);}H.glow(c,1121,429,67,a,.24);});}},
    {id:'clocks',draw:(g,k)=>{const c=g.ctx;[[595,130,37],[1053,101,48],[94,323,31]].forEach(([x,y,r],i)=>g.part('clock-'+i,k,a=>{c.save();c.translate(x,y);c.rotate(g.t*.06+i*.3);H.oval(c,0,0,r,r,g.C.trim);H.oval(c,0,0,r-5,r-5,a);for(let j=0;j<8;j++){const b=j*F.TAU/8;H.oval(c,Math.cos(b)*(r-11),Math.sin(b)*(r-11),1.8,1.8,g.C.trim);}const b=g.t*.13+i;H.line(c,[[Math.cos(b)*r*.52,Math.sin(b)*r*.52],[0,0],[Math.cos(b+2)*r*.72,Math.sin(b+2)*r*.72]],g.C.trim,3);H.oval(c,0,0,3,3,g.C.light);c.restore();}));}},
    {id:'air',draw:(g,k)=>H.dust(g,k)},
    {id:'foreground',layer:'front',draw:(g,k)=>{const c=g.ctx,y=669+Math.sin(g.t*.4)*4;g.part('rock',k,a=>island(g,1215,y,171,a));g.part('wisp',g.C.clouds,a=>{c.save();c.globalAlpha*=.65;H.oval(c,1170+Math.sin(g.t*.3)*12,y+18,95,12,a);H.oval(c,1240,y+23,65,9,a);c.restore();});}}
  ]));
})();
