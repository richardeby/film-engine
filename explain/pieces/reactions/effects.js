/* Reactions: twelve ordinary flat library pieces, EXPLAIN.react<Name>.draw(ctx,V,o).
   Names: Burst, Dust, SpeedLines, Sweat, Pop, Question, Idea, Sparkle, Steam, Gloom, Shock, Zzz.
   V maps local design pixels; origin is the attachment point. o: t=0 (seconds since fire),
   duration=piece.duration, p=1, alpha=1, seed=1, size=1, labels=false, parts, only, except,
   highlight (true, amount, part ID or IDs). No annotation text. ! and ? are geometric symbols;
   Zzz uses three rising lowercase z letters (legacy part ID: bubbles). Named parts remain queryable at every life stage.
   Peak is duration*.2, fade sample duration*.8. Nothing persists between draws. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FLAT,P=EX.parts,C=F.C;
  const durations={burst:.6,dust:.8,speedLines:.65,sweat:1.1,pop:.8,question:1.2,
    idea:.85,sparkle:1,steam:1.1,gloom:1.3,shock:.7,zzz:1.5};
  const names={burst:['core','rays'],dust:['puffs','grains'],speedLines:['trails'],
    sweat:['drops'],pop:['stem','dot'],question:['hook','dot'],idea:['flash','rays'],
    sparkle:['stars'],steam:['puffs','jets'],gloom:['cloud','rain'],shock:['tremble'],zzz:['bubbles']};
  const symbolRim=c=>{c.strokeStyle=C.amberCore;c.lineWidth=5.7;c.stroke();};
  const poly=(c,pts,rim=false)=>{c.beginPath();pts.forEach((q,i)=>c[i?'lineTo':'moveTo'](...q));c.closePath();if(rim)symbolRim(c);c.fill();};
  const oval=(c,x,y,rx,ry,rim=false)=>{c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(rim)symbolRim(c);c.fill();};
  const line=(c,pts)=>{c.beginPath();pts.forEach((q,i)=>c[i?'lineTo':'moveTo'](...q));c.stroke();};
  const star=(c,x,y,r)=>poly(c,[[x,y-r],[x+r*.25,y-r*.25],[x+r,y],[x+r*.25,y+r*.25],
    [x,y+r],[x-r*.25,y+r*.25],[x-r,y],[x-r*.25,y-r*.25]]);
  function paint(c,type,id,u,rng){
    const spread=F.ease.out(Math.min(1,u/.35));
    c.lineCap='round';c.lineJoin='round';c.lineWidth=7;
    if(type==='burst'){
      if(id==='core'){const pts=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,r=(i%2?15:35)*( .8+.2*spread);pts.push([Math.cos(a)*r,Math.sin(a)*r]);}poly(c,pts);}
      else for(let i=0;i<8;i++){const a=i*Math.PI/4+.08,r=39+17*u;line(c,[[Math.cos(a)*r,Math.sin(a)*r],[Math.cos(a)*(r+16),Math.sin(a)*(r+16)]]);}
    } else if(type==='dust'){
      for(let i=0;i<(id==='puffs'?5:7);i++){const x=(i-(id==='puffs'?2:3))*(18+12*spread),y=-7-22*u-(i%2)*8;
        oval(c,x,y,id==='puffs'?14+7*spread:3,id==='puffs'?9+7*spread:3);}
    } else if(type==='speedLines'){
      for(let i=0;i<5;i++){const y=-48+i*24,x=-95-(i%2)*18-12*u;poly(c,[[x,y-4],[x+65+24*(i%2),y],[x,y+4]]);}
    } else if(type==='sweat'){
      for(let i=0;i<4;i++){const side=i%2?1:-1,x=side*(43+17*u),y=-34+Math.floor(i/2)*40+25*u;
        c.beginPath();c.moveTo(x,y-19);c.bezierCurveTo(x-20,y+5,x-10,y+18,x,y+18);c.bezierCurveTo(x+16,y+18,x+15,y+4,x,y-19);c.fill();}
    } else if(type==='pop'){
      if(id==='stem')poly(c,[[-10,-112],[12,-112],[8,-62],[-6,-62]],true);else oval(c,1,-45,9,9,true);
    } else if(type==='question'){
      if(id==='hook'){const fill=c.strokeStyle;c.beginPath();c.moveTo(-22,-102);c.bezierCurveTo(-18,-128,27,-127,27,-101);c.bezierCurveTo(27,-83,0,-85,0,-64);
        c.strokeStyle=C.amberCore;c.lineWidth=15.7;c.stroke();c.strokeStyle=fill;c.lineWidth=10;c.stroke();}
      else oval(c,0,-44,7,7,true);
    } else if(type==='idea'){
      if(id==='flash')star(c,0,-77,27);else for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6;line(c,[[Math.cos(a)*38,-77+Math.sin(a)*38],[Math.cos(a)*54,-77+Math.sin(a)*54]]);}
    } else if(type==='sparkle'){
      for(let i=0;i<7;i++){const a=Math.PI+i*Math.PI/6,x=Math.cos(a)*(64+22*u),y=-22+Math.sin(a)*(62+18*u);star(c,x,y,10+8*rng());}
    } else if(type==='steam'){
      for(const s of [-1,1]){if(id==='puffs'){for(let i=0;i<3;i++)oval(c,s*(48+10*i+10*u),-35-i*20-22*u,14+4*i,12+4*i);}
        else line(c,[[s*32,-15],[s*45,-28],[s*42,-44]]);}
    } else if(type==='gloom'){
      if(id==='cloud'){oval(c,0,-69+10*u,41,16);oval(c,-23,-77+10*u,22,18);oval(c,12,-81+10*u,26,21);}
      else for(let i=0;i<3;i++)line(c,[[-23+i*23,-48+12*u],[-29+i*23,-31+12*u]]);
    } else if(type==='shock'){
      for(const s of [-1,1])for(let j=0;j<2;j++){const x=s*(48+j*18)+Math.sin(u*45+j)*3;
        line(c,[[x,-39],[x+s*7,-20],[x-s*3,0],[x+s*7,20],[x,39]]);}
    } else if(type==='zzz'){
      c.textAlign='center';c.textBaseline='middle';
      c.strokeStyle=C.amberCore;c.lineWidth=5.7;
      for(let i=0;i<3;i++){const x=34+i*21,y=-38-i*28-20*u;
        c.font=F.font((16+i*8)*(1+.25*u),700);c.strokeText('z',x,y);c.fillText('z',x,y);}
    }
  }
  for(const type of Object.keys(durations)){
    const name='react'+type[0].toUpperCase()+type.slice(1);
    if(EX[name]||EX.pieces[name])throw new Error('reactions name collision: '+name);
    const api={duration:durations[type],peak:.2,partNames:names[type].slice(),draw(ctx,V={ox:0,oy:0,s:1},o={}){
      const duration=o.duration??durations[type],t=o.t??0,size=o.size??1;
      if(![t,duration,size,V.ox,V.oy,V.s,o.p??1,o.alpha??1].every(Number.isFinite)||duration<=0||size<=0||V.s<=0)throw new RangeError('reactions: finite time/view and positive duration/size required');
      const u=t/duration,life=u<0||u>=1?0:Math.min(1,u/.2)*(1-F.smooth(F.seg(u,.55,1)));
      ctx.save();try{ctx.translate(V.ox,V.oy);ctx.scale(V.s*size,V.s*size);
        for(const id of names[type])P.part(ctx,id,'mark',()=>{
          const build=F.ease.out(F.clamp(P.progress(o.p??1)));
          const hot=o.highlight===true||typeof o.highlight==='number'&&o.highlight>0||o.highlight===id||Array.isArray(o.highlight)&&o.highlight.includes(id);
          const color=P.hot(id,hot)?C.coral:({dust:C.amberCore,sweat:C.blueLt,steam:C.text,gloom:C.dusk,shock:C.blue,zzz:C.teal}[type]||C.amber);
          ctx.save();try{ctx.globalAlpha*=F.clamp(o.alpha??1)*life*build;
            ctx.fillStyle=color;ctx.strokeStyle=color;ctx.scale(.85+.15*build,.85+.15*build);
            // Reset the PRNG for each draw, independent of filtering and frame order.
            paint(ctx,type,id,F.clamp(u),F.rng(o.seed??1));
          }finally{ctx.restore();}
        });
      }finally{ctx.restore();}
    }};
    P.attach(api,name);EX[name]=EX.pieces[name]=api;
  }
})();
