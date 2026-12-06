/* EXPLAIN.placeDesert: native places helpers, open sand floor at y=430.
   Red mesas, wind-carved dunes and an abstract circling hawk; no text. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#88c7dd',horizon:'#c88464',wall:'#ebbb70',floor:'#e1b574',shade:'#7b5570',shadow:'#865d65',rim:'#fff0b8',haze:'#e6c4a3',light:'#fff0ba',accent:'#d9904d',mesas:'#b85c43',dunes:'#f2cf88',cacti:'#498a73',wash:'#b78760',rocks:'#b97455',sagebrush:'#819877',air:'#fbe0a6',hawk:'#694f55'},
    dusk:{keySide:-1,far:'#c78faa',horizon:'#a06c88',wall:'#cc937d',floor:'#c59379',shade:'#624d77',shadow:'#61485e',rim:'#ffd6a7',haze:'#cea6b4',light:'#ffd5a2',accent:'#ce835f',mesas:'#995361',dunes:'#e8b08c',cacti:'#57787f',wash:'#a27474',rocks:'#a56665',sagebrush:'#7d8887',air:'#f5c8a9',hawk:'#57465e'},
    night:{keySide:-1,far:'#29395e',horizon:'#62526e',wall:'#857c91',floor:'#8d8190',shade:'#35415f',shadow:'#36405a',rim:'#ccd9e9',haze:'#777d9c',light:'#e0e4e9',accent:'#ac968a',mesas:'#635370',dunes:'#a095a2',cacti:'#416975',wash:'#696579',rocks:'#78657c',sagebrush:'#617889',air:'#b4b4c8',hawk:'#a5a8b9'}
  };
  function cactus(g,x,y,s,k){const c=g.ctx;H.line(c,[[x,y],[x,y-134*s]],H.mix(k,g.C.shade,.24),24*s);H.line(c,[[x-3*s,y-4],[x-3*s,y-134*s]],k,17*s);H.line(c,[[x,y-53*s],[x-39*s,y-53*s],[x-39*s,y-101*s]],k,15*s);H.line(c,[[x,y-88*s],[x+34*s,y-88*s],[x+34*s,y-126*s]],k,13*s);for(const dx of [-4,4])H.line(c,[[x+dx*s,y-7],[x+dx*s,y-128*s]],H.mix(k,g.C.rim,.32),1.5*s);for(let j=0;j<7;j++)H.line(c,[[x+10*s,y-(j*16+12)*s],[x+15*s,y-(j*16+15)*s]],g.C.rim,1);}
  H.register('placeDesert',PALETTES,{dune:[475,520,1],cactus:[1025,540,-1],rocks:[247,530,1]},[
    {id:'far',draw:(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);H.glow(c,1014,100,123,g.C.light,.3);H.oval(c,1014,100,34,34,g.C.light);g.part('horizon',g.C.horizon,a=>H.poly(c,[[0,291],[145,262],[256,294],[381,267],[524,300],[697,271],[869,292],[1083,254],[1280,295],[1280,430],[0,430]],a));}},
    {id:'wall',draw:(g,k)=>H.panel(g.ctx,0,310,1280,120,k,0)},
    {id:'floor',draw:(g,k)=>{
      const c=g.ctx,rand=F.rng(g.seed+9);
      H.box(c,0,430,1280,290,H.grad(c,0,430,1280,290,k,.13,.12));
      // Broad shallow sand folds, with broken wind-ripple bands instead of joints.
      c.beginPath();c.moveTo(0,502);c.bezierCurveTo(220,444,355,477,546,526);c.bezierCurveTo(310,490,175,511,0,557);c.closePath();c.fillStyle=H.mix(k,g.C.rim,.17);c.fill();
      c.beginPath();c.moveTo(720,627);c.bezierCurveTo(934,557,1095,557,1280,588);c.lineTo(1280,654);c.bezierCurveTo(1060,604,914,600,720,627);c.closePath();c.fillStyle=H.mix(k,g.C.shade,.075);c.fill();
      for(let i=0;i<13;i++){
        const x=28+rand()*1000,y=450+rand()*206,w=70+rand()*135,s=(y-430)/290;
        for(let j=0;j<3+i%3;j++){
          const yy=y+j*(3+s*4),inset=j*5;
          c.beginPath();c.moveTo(x+inset,yy);c.bezierCurveTo(x+w*.3,yy-5-s*4,x+w*.7,yy-6-s*4,x+w-inset,yy-1);
          c.strokeStyle=H.mix(k,j%2?g.C.rim:g.C.shade,j%2?.23:.13);c.lineWidth=.9+s*.8;c.stroke();
        }
      }
      for(let i=0;i<24;i++){
        const x=20+rand()*1240,y=445+rand()*260,s=.6+(y-430)/290,w=(2+rand()*3)*s;
        H.oval(c,x+2,y+2,w+1,s,H.mix(k,g.C.shadow,.23));
        H.poly(c,[[x-w,y],[x-w*.4,y-2*s],[x+w*.6,y-2.5*s],[x+w,y],[x,y+s]],H.mix(k,g.C.rocks,.4));
        H.line(c,[[x-w*.4,y-2*s],[x+w*.5,y-2*s]],H.mix(k,g.C.rim,.5),.8);
      }
    }},
    {id:'mesas',draw:(g,k)=>{const c=g.ctx;[[44,177,290,137],[774,191,375,119]].forEach(([x,y,w,h],i)=>g.part('butte-'+i,k,a=>{H.poly(c,[[x-52,y+h],[x+18,y+39],[x+29,y],[x+w-44,y],[x+w-20,y+55],[x+w+50,y+h]],H.grad(c,x,y,w,h,a));H.poly(c,[[x+w-44,y],[x+w-20,y+55],[x+w+50,y+h],[x+w-55,y+h],[x+w-82,y+54]],H.mix(a,g.C.shade,.33));H.line(c,[[x+29,y],[x+w-44,y]],H.mix(a,g.C.rim,.38),5);for(let j=0;j<4;j++){const yy=y+45+j*23;H.line(c,[[x+20-j*12,yy],[x+w-34+j*9,yy]],H.mix(a,j%2?g.C.shade:g.C.rim,.25),3);}for(let j=0;j<6;j++)H.line(c,[[x+47+j*34,y+10],[x+44+j*34,y+42+j%3*14]],H.mix(a,g.C.shade,.25),3);}));}},
    {id:'dunes',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[0,355],[80,334],[187,321],[320,337],[488,382],[652,354],[812,333],[962,347],[1119,369],[1280,326],[1280,430],[0,430]],H.grad(c,0,320,1280,110,k));H.poly(c,[[0,355],[187,321],[320,337],[488,382],[310,363],[167,354],[0,396]],H.mix(k,g.C.shade,.18));H.poly(c,[[540,429],[718,382],[913,372],[1097,399],[1280,384],[1280,430]],H.mix(k,g.C.rim,.18));H.line(c,[[0,355],[80,334],[187,321],[320,337],[488,382]],H.mix(k,g.C.rim,.38),3);for(let i=0;i<8;i++)H.line(c,[[675+i*7,391+i*4],[764+i*12,377+i*4],[860+i*11,375+i*4]],H.mix(k,g.C.shade,.13),1.5);}},
    {id:'wash',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[0,449],[83,438],[158,444],[233,463],[269,483],[200,491],[131,475],[62,468],[0,480]],k);H.line(c,[[0,449],[83,438],[158,444],[233,463]],H.mix(k,g.C.rim,.45),4);for(let i=0;i<17;i++){const x=10+i*12,y=455+Math.sin(i*.3)*11;H.oval(c,x,y,5+i%3,2,g.C.rocks);}}},
    {id:'cacti',draw:(g,k)=>{[[1138,470,1.1],[156,414,.72],[691,408,.34]].forEach(([x,y,s],i)=>g.part('saguaro-'+i,k,a=>{H.shadow(g.ctx,x,y+3,33*s,8,g.C.shadow);cactus(g,x,y,s,a);}));}},
    {id:'rocks',draw:(g,k)=>{const c=g.ctx;[[172,499,1],[1220,548,.8],[42,557,.5]].forEach(([x,y,s],i)=>g.part('cluster-'+i,k,a=>{H.shadow(c,x,y+6,48*s,9,g.C.shadow);H.poly(c,[[x-43*s,y],[x-33*s,y-36*s],[x+7*s,y-49*s],[x+40*s,y-20*s],[x+45*s,y]],H.grad(c,x-43*s,y-49*s,88*s,49*s,a));H.poly(c,[[x+7*s,y-49*s],[x+40*s,y-20*s],[x+45*s,y],[x+9*s,y-8*s]],H.mix(a,g.C.shade,.3));H.line(c,[[x-33*s,y-36*s],[x+7*s,y-49*s],[x+29*s,y-29*s]],g.C.rim,2);H.oval(c,x+58*s,y+4,12*s,6*s,a);}));}},
    {id:'hawk',draw:(g,k)=>{const c=g.ctx,a=g.t*.22+g.seed*.03,x=621+Math.cos(a)*128,y=119+Math.sin(a)*22;c.save();c.translate(x,y);c.rotate(Math.sin(a)*.2);H.poly(c,[[-28,-4],[-14,-9],[0,-1],[17,-11],[33,-8],[14,-3],[2,4],[-3,12],[-7,11],[-5,3],[-17,-2]],k);c.restore();}},
    {id:'air',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<8;i++){const y=320+i*9,x=210+i*101;c.save();c.globalAlpha*=g.time==='day'?.19:.06;H.line(c,[[x,y+Math.sin(g.t*1.2+i)*2],[x+30,y-2+Math.sin(g.t*1.2+i+.7)*2],[x+65,y+Math.sin(g.t*1.2+i+1.4)*2]],k,3);c.restore();}}},
    {id:'sagebrush',layer:'front',draw:(g,k)=>{const c=g.ctx;for(const x of [32,1219])g.part('tuft-'+x,k,a=>{H.shadow(c,x,714,60,9,g.C.shadow);for(let i=0;i<9;i++){const dx=(i-4)*12,y=670-Math.sin(i)*13;H.line(c,[[x,721],[x+dx,y]],g.C.rocks,3);for(let j=0;j<3;j++)H.oval(c,x+dx+j*4-4,y+j*9,12,5,H.mix(a,g.C.rim,j*.09));}H.poly(c,[[x-40,720],[x-30,696],[x-7,689],[x+18,720]],H.grad(c,x-40,689,60,31,g.C.rocks));});}}
  ]);
})();
