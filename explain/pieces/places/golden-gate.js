/* Golden Gate from a hillside footpath; red suspension towers above rolling fog. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#87cbdc',wall:'#408d9f',horizon:'#699a93',floor:'#bcaa7c',shade:'#345e73',shadow:'#294d65',rim:'#fff0b4',haze:'#c3dde0',light:'#fff0b9',accent:'#d45e3e',trim:'#506b6b',bridge:'#d35639',water:'#85c2ca',path:'#dbc499',bench:'#a17b50',grasses:'#6e9659',railing:'#597676',air:'#edf6df'},
    dusk:{keySide:-1,far:'#dca6b4',wall:'#687f9f',horizon:'#707e96',floor:'#ad9686',shade:'#494d78',shadow:'#394464',rim:'#ffd39d',haze:'#d2bdce',light:'#ffdfaa',accent:'#d27264',trim:'#625e76',bridge:'#d56b58',water:'#a8a7c1',path:'#c6ac97',bench:'#9e7b68',grasses:'#798576',railing:'#666c80',air:'#e8d4de'},
    night:{keySide:-1,far:'#253d66',wall:'#315a79',horizon:'#344e69',floor:'#64777b',shade:'#273b5c',shadow:'#20344e',rim:'#ffdc9b',haze:'#8caac1',light:'#ffe0a1',accent:'#b96d51',trim:'#385268',bridge:'#b6614c',water:'#57879f',path:'#8c958c',bench:'#7b7766',grasses:'#42665d',railing:'#3b596d',air:'#9cb9cf'}
  };
  const base=H.base(true,'yard',{pools:[[780,545,290,75]]});
  base[0].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);H.glow(c,1050,92,150,g.C.light,.3);H.oval(c,1050,92,31,31,g.C.light);g.part('horizon',g.C.horizon,a=>{H.poly(c,[[0,258],[120,202],[230,223],[355,276],[496,291],[631,309],[0,393]],a);H.poly(c,[[883,311],[1022,268],[1118,217],[1180,231],[1280,181],[1280,429],[883,429]],a);});};
  base[1].draw=(g,k)=>{const c=g.ctx;H.panel(c,0,318,1280,112,k,0);H.poly(c,[[0,393],[157,370],[301,401],[480,430],[0,430]],g.C.horizon);H.poly(c,[[972,430],[1110,394],[1280,379],[1280,430]],g.C.horizon);};
  H.register('placeGoldenGate',PALETTES,{path:[580,585,1],overlook:[785,480,-1],bench:[1050,570,-1]},base.concat([
    {id:'water',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<22;i++){const x=F.mod(i*83+Math.sin(g.t*.35+i)*15,1280),y=333+(i%6)*13;c.save();c.globalAlpha*=.32;H.line(c,[[x,y],[x+28+i%4*13,y]],k,1.6);c.restore();}}},
    {id:'bridge',draw:(g,k)=>{const c=g.ctx;
      g.part('towers',k,a=>{for(const x of [374,899]){
        H.slab(c,x-27,329,87,15,g.C.trim);
        for(const d of [-1,1]){H.panel(c,x+d*28-7,76,14,255,a,1);H.box(c,x+d*28-10,71,20,9,a,1);H.line(c,[[x+d*28+4,85],[x+d*28+4,323]],H.mix(a,g.C.rim,.35),2);}
        for(const y of [100,150,204,260]){H.panel(c,x-26,y,52,8,a,1);H.line(c,[[x-23,y+9],[x,y+23],[x+23,y+9]],a,5);}
      }});
      g.part('cables',k,a=>{
        const cable=x=>x<374?87+(1-Math.pow((374-x)/374,2))*0+180*Math.pow((374-x)/374,1.5):x>899?87+180*Math.pow((x-899)/381,1.5):87+162*(1-Math.pow((x-636.5)/262.5,2));
        const pts=[];for(let x=0;x<=1280;x+=4)pts.push([x,cable(x)]);H.line(c,pts,a,4);
        for(let x=10;x<1280;x+=22)H.line(c,[[x,cable(x)],[x,284]],H.mix(a,g.C.rim,.15),1.6);
      });
      g.part('deck',k,a=>{H.panel(c,0,282,1280,12,a,0);H.line(c,[[0,281],[1280,281]],H.mix(a,g.C.rim,.35),2);for(let x=0;x<1280;x+=24)H.line(c,[[x,294],[x+12,302],[x+24,294]],a,2);if(g.time!=='day')for(let x=8;x<1280;x+=45)H.oval(c,x,283,1.8,1.8,g.C.light);});
    }},
    {id:'air',draw:(g,k)=>{const c=g.ctx;g.part('fog',k,a=>{for(let j=0;j<3;j++){const offset=F.mod(g.t*(5+j*2)+g.seed*3+j*97,280);c.save();c.globalAlpha*=.12+j*.055;for(let i=-2;i<7;i++)H.oval(c,i*270+offset,330+j*24+Math.sin(i+j+g.t*.2)*5,186,17+j*5,a);c.restore();}});}},
    {id:'path',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[604,430],[824,430],[1020,720],[242,720]],H.grad(c,242,430,778,290,k));H.line(c,[[604,432],[242,720]],H.mix(k,g.C.rim,.32),4);H.line(c,[[824,432],[1020,720]],g.C.trim,3);}},
    {id:'bench',draw:(g,k)=>{const c=g.ctx;H.shadow(c,1129,522,80,12,g.C.shadow);for(const x of [1068,1195])H.line(c,[[x,476],[x,532]],g.C.trim,6);for(let i=0;i<3;i++)H.panel(c,1055,465+i*12,156,8,k,2);H.slab(c,1050,510,166,10,k);}},
    {id:'grasses',layer:'front',draw:(g,k)=>{const c=g.ctx;for(const start of [0,1104]){H.poly(c,[[start,720],[start+22,677],[start+83,682],[start+174,720]],k);for(let i=0;i<20;i++){const x=start+i*8,y=716;H.line(c,[[x,y],[x-8+Math.sin(g.t*.8+i)*3,y-25-i%4*8]],k,3);H.line(c,[[x,y],[x+12,y-19-i%3*9]],H.mix(k,g.C.rim,.2),2);}}}},
    {id:'railing',layer:'front',draw:(g,k)=>{const c=g.ctx;for(const x of [17,155,1127,1265])H.panel(c,x,628,10,92,k,2);H.line(c,[[0,645],[181,668]],k,10);H.line(c,[[1103,668],[1280,645]],k,10);H.line(c,[[0,681],[181,704]],k,5);H.line(c,[[1103,704],[1280,681]],k,5);}}
  ]));
})();
