/* EXPLAIN.placeSnowPass: native shared y=430 floor, snow-covered pass.
   Blank wooden waymarker, frozen stream, layered peaks, stateless snowfall. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#94c8e1',horizon:'#83a8c4',wall:'#d1e3e8',floor:'#e0e9e5',shade:'#6381a5',shadow:'#526f91',rim:'#fff5d3',haze:'#c3dde6',light:'#fff5d5',accent:'#adc7da',peaks:'#91b0c8',snow:'#f2f4e9',pines:'#477d81',signpost:'#ad805c',stream:'#8ac3d5',trail:'#c6d5da',air:'#ffffff',frontPines:'#32656c',rocks:'#8196a7'},
    dusk:{keySide:-1,far:'#bf9fc2',horizon:'#8d90b7',wall:'#cbc8df',floor:'#dbd4e2',shade:'#766b9a',shadow:'#60577f',rim:'#ffdcbd',haze:'#c4bad8',light:'#ffe4c8',accent:'#aea9d0',peaks:'#9998b9',snow:'#efdde4',pines:'#5d748b',signpost:'#a37b70',stream:'#a0b7d9',trail:'#bab9d2',air:'#fff0ee',frontPines:'#465875',rocks:'#8c85a2'},
    night:{keySide:-1,far:'#233959',horizon:'#405a83',wall:'#6c86a9',floor:'#93a9c4',shade:'#34466e',shadow:'#2c3d60',rim:'#cbdfe9',haze:'#7d99bb',light:'#e1eaf0',accent:'#a6bdd1',peaks:'#567397',snow:'#b5cddd',pines:'#31566d',signpost:'#7d7c85',stream:'#729ebd',trail:'#839bb8',air:'#d6e7f2',frontPines:'#25425c',rocks:'#566d8d'}
  };
  function pine(g,x,y,s,k){const c=g.ctx;H.line(c,[[x,y],[x,y-145*s]],g.C.signpost,8*s);for(let j=0;j<4;j++){const top=y-(171-j*32)*s,w=(26+j*12)*s,base=top+(61+j*5)*s;H.poly(c,[[x,top],[x-w,base],[x+5*s,base-6*s],[x+w,base]],H.grad(c,x-w,top,w*2,base-top,k));H.poly(c,[[x,top],[x-w*.79,base-13*s],[x-6*s,base-19*s],[x+4*s,base-13*s],[x+w*.75,base-16*s]],g.C.snow);}}
  H.register('placeSnowPass',PALETTES,{trail:[455,553,1],signpost:[1028,533,-1],pines:[268,510,1]},[
    {id:'far',draw:(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);H.glow(c,1015,85,108,g.C.light,.27);H.oval(c,1015,85,27,27,g.C.light);g.part('horizon',g.C.horizon,a=>H.poly(c,[[0,236],[125,132],[220,193],[379,62],[535,198],[669,121],[823,224],[973,170],[1135,213],[1280,136],[1280,430],[0,430]],a));}},
    {id:'wall',draw:(g,k)=>H.panel(g.ctx,0,308,1280,122,k,0)},
    {id:'floor',draw:(g,k)=>{
      const c=g.ctx,rand=F.rng(g.seed+9);
      H.box(c,0,430,1280,290,H.grad(c,0,430,1280,290,k,.15,.13));
      // Low, soft drifts: all relief is painted on the unchanged stage plane.
      for(const [x,y,w,h] of [[-50,492,360,30],[914,474,390,23],[387,658,440,35],[960,686,430,24]]){
        c.beginPath();c.moveTo(Math.max(0,x),y);c.bezierCurveTo(Math.min(1280,x+w*.24),y-h,Math.min(1280,x+w*.57),y-h,Math.min(1280,x+w*.83),y-h*.2);c.bezierCurveTo(Math.min(1280,x+w),y+h*.18,Math.min(1280,x+w),y+h*.48,Math.max(0,x),y+h*.8);c.closePath();c.fillStyle=H.grad(c,x,y-h,w,h*1.8,H.mix(k,g.C.snow,.4),.08,.08);c.fill();
      }
      for(let i=0;i<36;i++){
        const x=25+rand()*1230,y=440+rand()*266,w=3+rand()*11;
        c.beginPath();c.moveTo(x-w,y);c.quadraticCurveTo(x,y-2,x+w,y-1);c.strokeStyle=H.mix(k,i%3?g.C.snow:g.C.shade,i%3?.38:.09);c.lineWidth=1;c.stroke();
      }
    }},
    {id:'peaks',draw:(g,k)=>{const c=g.ctx;[[57,49,325,332],[460,94,300,288],[925,26,360,357]].forEach(([x,y,w,h],i)=>g.part('summit-'+i,k,a=>{H.poly(c,[[x-w*.6,y+h],[x,y],[x+w*.66,y+h]],H.grad(c,x-w*.6,y,w*1.26,h,a));H.poly(c,[[x,y],[x+w*.66,y+h],[x+32,y+h],[x+43,y+157]],H.mix(a,g.C.shade,.36));H.poly(c,[[x,y],[x-w*.23,y+h*.39],[x-19,y+h*.29],[x+5,y+h*.38],[x+26,y+h*.29],[x+w*.23,y+h*.35]],g.C.snow);H.line(c,[[x+12,y+120],[x-18,y+190],[x+5,y+232]],H.mix(a,g.C.rim,.4),3);}));H.poly(c,[[0,365],[190,331],[381,368],[531,354],[729,391],[963,350],[1141,354],[1280,380],[1280,430],[0,430]],g.C.snow);}},
    {id:'stream',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[740,367],[761,367],[804,386],[827,404],[976,420],[1050,430],[927,430],[789,416],[767,393]],H.grad(c,740,367,310,63,k));H.line(c,[[746,369],[788,390],[801,411],[944,426]],g.C.light,3);H.line(c,[[811,397],[800,406],[827,409],[820,418]],g.C.shade,1.5);H.line(c,[[902,415],[889,421],[908,425]],g.C.shade,1);}},
    {id:'pines',draw:(g,k)=>{[[51,427,1.18],[181,408,.79],[334,373,.42],[1102,415,1.05],[1235,428,1.4],[974,367,.46],[860,365,.29]].forEach(([x,y,s],i)=>g.part('tree-'+i,k,a=>pine(g,x,y,s,a)));}},
    {id:'trail',draw:(g,k)=>{
      // Packed snow follows the review walk: entrance, trail mark, signpost.
      const c=g.ctx,rand=F.rng(g.seed+61);
      c.beginPath();c.moveTo(0,644);c.bezierCurveTo(155,617,293,551,455,536);c.bezierCurveTo(645,517,851,524,1057,518);c.quadraticCurveTo(1080,530,1051,549);c.bezierCurveTo(833,558,637,553,460,575);c.bezierCurveTo(274,594,149,677,0,699);c.closePath();c.fillStyle=H.mix(k,g.C.floor,.32);c.fill();
      for(let i=0;i<28;i++){
        const u=i/27,x=28+u*1010,y=x<455?674-(x/455)*121:553-(x-455)*20/573,yy=y+(i%2?5:-5)+(rand()-.5)*3,s=1.1-(553-Math.min(y,553))*.001;
        H.oval(c,x,yy,7*s,3*s,H.mix(k,g.C.shade,.18));
        H.line(c,[[x-5*s,yy+2*s],[x+4*s,yy+2*s]],H.mix(g.C.snow,k,.34),1.3);
      }
    }},
    {id:'signpost',draw:(g,k)=>{const c=g.ctx;H.shadow(c,1130,496,41,9,g.C.shadow);H.panel(c,1123,311,13,187,k,2);g.part('arrows',k,a=>{H.poly(c,[[1051,334],[1167,334],[1187,349],[1167,364],[1051,364]],H.grad(c,1051,334,136,30,a));H.poly(c,[[1076,382],[1094,367],[1192,367],[1192,397],[1094,397]],H.grad(c,1076,367,116,30,a));H.line(c,[[1053,333],[1168,333],[1183,344]],g.C.snow,6);H.line(c,[[1093,367],[1191,367]],g.C.snow,6);H.oval(c,1130,349,2,2,g.C.shadow);H.oval(c,1130,383,2,2,g.C.shadow);});H.oval(c,1130,498,26,7,g.C.snow);}},
    {id:'rocks',draw:(g,k)=>{const c=g.ctx;for(const [x,y,s] of [[110,500,1],[1226,554,.8],[352,442,.38]]){H.poly(c,[[x-32*s,y],[x-25*s,y-24*s],[x+9*s,y-36*s],[x+34*s,y-10*s],[x+39*s,y]],H.grad(c,x-32*s,y-36*s,71*s,36*s,k));H.poly(c,[[x-25*s,y-24*s],[x+9*s,y-36*s],[x+30*s,y-14*s],[x+3*s,y-20*s],[x-8*s,y-15*s]],g.C.snow);}}},
    {id:'air',draw:(g,k)=>{const c=g.ctx,rand=F.rng(g.seed+287);for(let i=0;i<65;i++){const sx=rand()*1400,sy=rand()*790,s=1+rand()*2.3,x=F.mod(sx+g.t*(6+s*2)+Math.sin(g.t*.5+i)*7,1400)-60,y=F.mod(sy+g.t*(12+s*5),790)-35;c.save();c.globalAlpha*=.35+s*.13;H.oval(c,x,y,s,s*.8,k);c.restore();}}},
    {id:'frontPines',layer:'front',draw:(g,k)=>{g.part('west',k,a=>pine(g,-20,777,1.75,a));g.part('east',k,a=>pine(g,1310,778,1.9,a));}}
  ]);
})();
