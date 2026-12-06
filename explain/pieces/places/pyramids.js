/* Giza plateau: distant pyramids and Sphinx, open shared sand-and-stone floor. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#8acbd9',wall:'#d2ac70',horizon:'#d8c398',floor:'#d8b87b',shade:'#826851',shadow:'#675b55',rim:'#fff0b5',haze:'#d6d9bf',light:'#fff1bb',accent:'#bd945e',trim:'#8a6b4b',pyramids:'#dab478',sphinx:'#c4a16a',ridges:'#b69868',stones:'#b89562',blocks:'#b79564',air:'#ffe0a3'},
    dusk:{keySide:-1,far:'#d99694',wall:'#bc8f77',horizon:'#c69b92',floor:'#c49a78',shade:'#775773',shadow:'#68516b',rim:'#ffd19a',haze:'#d8afb0',light:'#ffdda1',accent:'#c08e69',trim:'#795a60',pyramids:'#c39778',sphinx:'#b58a71',ridges:'#a47f73',stones:'#ae8067',blocks:'#ab7f68',air:'#fbd1a4'},
    night:{keySide:-1,far:'#273d66',wall:'#646e80',horizon:'#6c7c95',floor:'#899084',shade:'#354a68',shadow:'#2d3f5b',rim:'#d8e4cd',haze:'#7d95ac',light:'#e4e6c7',accent:'#9e9b80',trim:'#4e5d6e',pyramids:'#9c9d86',sphinx:'#90917f',ridges:'#687b88',stones:'#7b837f',blocks:'#777f77',air:'#b9c7c4'}
  };
  const base=H.base(true,'yard',{pools:[[870,520,330,82]]});
  // Replace only the floor's material paint. H.register still owns the exact
  // shared floor rectangle, perspective, marks, heights and parts behaviour.
  base.find(part=>part.id==='floor').draw=(g,k)=>{
    const c=g.ctx,rand=F.rng(g.seed+9);
    H.panel(c,0,430,1280,290,k,0);
    // Broken, gently curved wind ripples: no spanning seams or regular grid.
    for(let i=0;i<38;i++){
      const x=22+rand()*1050,y=447+rand()*256,scale=.42+(y-430)/290;
      const w=(46+rand()*105)*scale,bend=(3+rand()*5)*scale;
      c.save();c.globalAlpha*=.13+rand()*.1;
      for(const [offset,col,width]of [[0,g.C.shade,1.6],[2.5*scale,g.C.rim,1.1]]){
        c.beginPath();c.moveTo(x,y+offset);
        c.bezierCurveTo(x+w*.32,y-bend+offset,x+w*.68,y+bend*.6+offset,x+w,y-bend*.2+offset);
        c.strokeStyle=H.mix(k,col,.55);c.lineWidth=width*scale;c.stroke();
      }
      c.restore();
    }
    // Low limestone chips and grains lie in the sand; their size increases
    // toward the foreground without changing the stage's floor perspective.
    for(let i=0;i<72;i++){
      const x=12+rand()*1240,y=446+rand()*259,scale=.35+(y-430)/290;
      const w=(1.5+rand()*5)*scale,h=(.7+rand()*2)*scale;
      c.save();c.globalAlpha*=i%5===0?.55:.27;
      H.poly(c,[[x,y],[x+w*.35,y-h],[x+w,y-h*.45],[x+w*.8,y+h*.5],[x+w*.15,y+h*.6]],H.mix(k,i%3?g.C.shade:g.C.rim,.36));
      if(i%5===0)H.line(c,[[x,y],[x+w*.35,y-h],[x+w,y-h*.45]],H.mix(k,g.C.rim,.48),.8*scale);
      c.restore();
    }
    H.pool(c,870,520,330,82,g.C.light,g.time==='day'?.3:.48);
    if(g.time!=='day')H.pool(c,870,580,330*.62,82*.6,g.C.light,.21);
    H.pool(c,70,465,220,45,g.C.shadow,.36);H.pool(c,1200,465,220,45,g.C.shadow,.36);
  };
  base[0].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);H.glow(c,1050,98,140,g.C.light,.3);H.oval(c,1050,98,34,34,g.C.light);g.part('horizon',g.C.horizon,a=>H.poly(c,[[0,350],[230,330],[438,352],[670,325],[880,339],[1070,320],[1280,338],[1280,440],[0,440]],a));};
  base[1].draw=(g,k)=>H.poly(g.ctx,[[0,383],[220,365],[505,390],[840,368],[1080,378],[1280,361],[1280,430],[0,430]],H.grad(g.ctx,0,361,1280,69,k));
  H.register('placePyramids',PALETTES,{plateau:[650,555,1],stones:[1010,550,-1],view:[420,485,1]},base.concat([
    {id:'pyramids',draw:(g,k)=>{const c=g.ctx;[[985,264,154,139],[804,144,229,260],[383,84,307,326]].forEach(([x,y,w,h],j)=>g.part('mass-'+j,k,a=>{
      const bottom=y+h,left=x-w,right=x+w*.85,seam=x+w*.14;
      H.poly(c,[[left,bottom],[x,y],[seam,bottom]],H.mix(a,g.C.shade,.25));H.poly(c,[[x,y],[right,bottom],[seam,bottom]],H.grad(c,x,y,w,h,a));H.line(c,[[x,y],[right,bottom]],H.mix(a,g.C.rim,.35),2);
      for(let i=1;i<17;i++){const u=i/17,yy=y+h*u;H.line(c,[[x-w*u,yy],[x+w*.85*u,yy]],H.mix(a,g.C.shade,.2),1);for(let n=0;n<5;n++){const xx=x-w*u+(w*1.85*u)*(n+.5+(i%2)*.25)/6;H.line(c,[[xx,yy],[xx+1,yy+Math.min(6,h/17)]],H.mix(a,g.C.shade,.15),1);}}
      if(j===1)H.poly(c,[[x,y],[x+38,y+44],[x-38,y+44]],H.mix(a,g.C.rim,.27));
    }));}},
    {id:'sphinx',draw:(g,k)=>{const c=g.ctx;g.part('silhouette',k,a=>{
      H.shadow(c,1029,419,139,9,g.C.shadow);H.poly(c,[[896,414],[917,395],[955,390],[984,395],[993,376],[989,354],[998,340],[1017,337],[1031,348],[1032,363],[1024,380],[1039,401],[1112,406],[1137,419]],H.grad(c,896,337,241,82,a));
      H.poly(c,[[993,351],[984,382],[1007,390],[1024,377],[1033,351],[1015,341]],H.mix(a,g.C.rim,.12));
      H.line(c,[[1001,350],[1017,346],[1022,368],[1010,380]],H.mix(a,g.C.shade,.2),3);
      H.slab(c,1021,410,116,8,a);H.line(c,[[1041,408],[1126,413]],H.mix(a,g.C.shade,.2),2);
      // Headdress and reclining body only: deliberately no facial features.
    });}},
    {id:'ridges',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<4;i++){c.save();c.globalAlpha*=.22;H.line(c,[[0,449+i*49],[190,445+i*48],[375,457+i*48],[560,450+i*47]],k,2);H.line(c,[[793,472+i*51],[974,463+i*50],[1280,480+i*50]],k,2);c.restore();}}},
    {id:'stones',draw:(g,k)=>{const c=g.ctx;[[1050,494,47,18],[1141,473,73,25],[1186,532,40,13],[163,466,45,14]].forEach(([x,y,w,h],i)=>g.part('stone-'+i,k,a=>{H.slab(c,x,y,w,h,a);H.line(c,[[x+12,y+3],[x+w*.55,y+5],[x+w*.7,y+h]],g.C.trim,1.3);}));}},
    {id:'air',draw:(g,k)=>{const c=g.ctx,rand=F.rng(g.seed+501);g.part('sand',k,a=>{for(let i=0;i<27;i++){const x=F.mod(rand()*1480+g.t*13,1480)-100,y=446+rand()*205;c.save();c.globalAlpha*=.13+rand()*.12;H.line(c,[[x,y],[x+16+rand()*29,y-2]],a,1.3);c.restore();}});g.part('heat',g.C.haze,a=>{for(let i=0;i<8;i++){const x=80+i*151,y=402+Math.sin(g.t*1.1+i)*4;c.save();c.globalAlpha*=g.time==='night'?.035:.12;H.oval(c,x,y,100,2+Math.sin(g.t+i)*.6,a);c.restore();}});}},
    {id:'blocks',layer:'front',draw:(g,k)=>{const c=g.ctx;[[8,676,132,44],[1177,659,88,61],[1128,700,51,20]].forEach(([x,y,w,h],i)=>g.part('block-'+i,k,a=>{H.slab(c,x,y,w,h,a);H.line(c,[[x+w*.5,y],[x+w*.43,y+13],[x+w*.57,y+28]],g.C.shade,2);H.line(c,[[x+8,y+9],[x+w*.3,y+9]],g.C.rim,2);}));}}
  ]));
})();
