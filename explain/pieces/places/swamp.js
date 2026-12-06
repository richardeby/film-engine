/* EXPLAIN.placeSwamp: shared places floor/parts/marks contract, 1280 x 720.
   Cypress lagoon behind a broad wooden boardwalk. No text or external assets. */
(function(){
  'use strict';const H=window.EXPLAIN.placesHelpers,F=window.FLAT;
  const PALETTES={
    day:{keySide:-1,far:'#a8d6ba',horizon:'#6a9e86',wall:'#275e62',floor:'#ac8659',shade:'#25485c',shadow:'#183e48',rim:'#ffe3a0',haze:'#b4d6be',light:'#fff0bc',accent:'#c89957',cypress:'#52694a',canopy:'#387554',moss:'#92b477',lilies:'#83af60',dock:'#bc985e',stump:'#846546',reeds:'#35694c',air:'#d1e1cb',fireflies:'#eaff9b',flower:'#e6b2b0'},
    dusk:{keySide:-1,far:'#bd9b99',horizon:'#627b85',wall:'#294e59',floor:'#927060',shade:'#333956',shadow:'#203244',rim:'#ffd09a',haze:'#b8a9b8',light:'#efce9c',accent:'#c79260',cypress:'#4c5557',canopy:'#365d5b',moss:'#8b9b76',lilies:'#78996b',dock:'#ac825d',stump:'#7b5d50',reeds:'#304f50',air:'#c4becd',fireflies:'#efff92',flower:'#e3a4b7'},
    night:{keySide:-1,far:'#233d58',horizon:'#315963',wall:'#163d49',floor:'#5f655c',shade:'#182c48',shadow:'#142b3c',rim:'#a9d2c7',haze:'#5a7b8e',light:'#c6dfc7',accent:'#8a9777',cypress:'#344b4e',canopy:'#244e4b',moss:'#627e72',lilies:'#527f64',dock:'#7c8070',stump:'#5b6257',reeds:'#204647',air:'#90b8c2',fireflies:'#e6ff93',flower:'#bc9dc5'}
  };
  const parts=[
    {id:'far',draw:(g,k)=>{const c=g.ctx;H.panel(c,0,0,1280,440,k,0);H.glow(c,955,105,180,g.C.light,.27);H.oval(c,955,105,32,32,g.C.light);g.part('horizon',g.C.horizon,a=>{for(let i=0;i<18;i++){const x=i*79-20,h=100+50*Math.sin(i*2.3);H.line(c,[[x,350],[x+6,160-h*.35]],a,9);H.oval(c,x,190-h*.35,63,h*.46,a);H.poly(c,[[x-13,350],[x+4,270],[x+22,350]],a);}});}},
    {id:'wall',draw:(g,k)=>{const c=g.ctx;H.panel(c,0,335,1280,95,k,0);for(let i=0;i<24;i++){const x=28+i*54,y=355+(i%4)*17;H.line(c,[[x+Math.sin(g.t*.35+i)*5,y],[x+30+Math.sin(g.t*.35+i)*5,y]],H.mix(k,g.C.haze,.32),2);}for(let i=0;i<9;i++)H.poly(c,[[i*156,338],[i*156+10,399],[i*156+31,341]],H.mix(k,g.C.horizon,.4));}},
    {id:'floor',draw:(g,k)=>{
      // Surface paint only: the shared y=430..720 floor and its marks stay fixed.
      const c=g.ctx,rand=F.rng(g.seed+9),edge=y=>100-(y-430)*78/290;
      H.box(c,0,430,1280,290,H.grad(c,0,430,1280,290,g.C.wall,.08,.16));
      for(let i=0;i<28;i++){
        const y=438+rand()*274,w=edge(y),x=6+rand()*Math.max(1,w-32),len=8+rand()*13;
        H.line(c,[[x,y],[x+len,y]],H.mix(g.C.wall,g.C.haze,.25),1.3);
        H.line(c,[[1280-x-len,y+2],[1280-x,y+2]],H.mix(g.C.wall,g.C.haze,.25),1.3);
      }
      const rows=[430,446,464,484,507,533,562,594,629,668,720];
      for(let i=0;i<rows.length-1;i++){
        const y=rows[i],b=rows[i+1],l=edge(y),lb=edge(b),col=H.mix(k,i%3===0?g.C.shade:g.C.rim,.035+rand()*.065);
        H.poly(c,[[l,y],[1280-l,y],[1280-lb,b],[lb,b]],H.grad(c,l,y,1280-l*2,b-y,col,.1,.12));
        if(i)H.line(c,[[l,y],[1280-l,y]],H.mix(k,g.C.shadow,.55),2);
        H.line(c,[[l+2,y+3],[1278-l,y+3]],H.mix(col,g.C.rim,.28),1);
        for(let j=0;j<7;j++){
          const x=l+24+rand()*(1030-l),yy=y+6+rand()*Math.max(1,b-y-12),length=30+rand()*95;
          c.beginPath();c.moveTo(x,yy);c.bezierCurveTo(x+length*.3,yy-2,x+length*.65,yy+3,x+length,yy);
          c.strokeStyle=H.mix(col,j%2?g.C.shade:g.C.rim,.22);c.lineWidth=.9;c.stroke();
        }
        if(i%3===1){const x=230+rand()*800,yy=(y+b)/2;H.oval(c,x,yy,12,2.5,H.mix(col,g.C.shade,.32));H.line(c,[[x-25,yy],[x-12,yy-3],[x+10,yy-3],[x+28,yy]],H.mix(col,g.C.shade,.18),1);}
      }
      // Narrow edge timbers frame the water, without any lengthwise floor grid.
      H.line(c,[[100,431],[22,719]],H.mix(k,g.C.rim,.23),4);
      H.line(c,[[1180,431],[1258,719]],H.mix(k,g.C.shadow,.34),4);
    }},
    {id:'cypress',draw:(g,k)=>{const c=g.ctx;[[100,389,1.1],[1170,393,1.2],[330,355,.66]].forEach(([x,y,s],i)=>g.part('tree-'+i,k,a=>{H.poly(c,[[x-45*s,y],[x-13*s,y-87*s],[x-20*s,y-275*s],[x+6*s,y-280*s],[x+21*s,y-92*s],[x+59*s,y]],H.grad(c,x-40*s,y-280*s,90*s,280*s,a));H.line(c,[[x,y-155*s],[x-63*s,y-219*s],[x-103*s,y-227*s]],a,18*s);H.line(c,[[x+3*s,y-193*s],[x+72*s,y-260*s],[x+126*s,y-263*s]],a,15*s);for(let j=0;j<5;j++)H.line(c,[[x+(j-2)*7*s,y-8*s],[x+(j-2)*4*s,y-135*s]],H.mix(a,g.C.shade,.35),2*s);for(let j=0;j<4;j++)H.poly(c,[[x-72*s+j*44*s,y+8],[x-64*s+j*44*s,y-34*s],[x-52*s+j*44*s,y+8]],a);}));}},
    {id:'canopy',draw:(g,k)=>{const c=g.ctx;[[95,72,1.1],[1168,52,1.2],[331,154,.65]].forEach(([x,y,s],i)=>g.part('crown-'+i,k,a=>{for(let j=0;j<7;j++)H.oval(c,x+(j-3)*40*s,y+Math.sin(j*2)*21*s,(61+j%2*13)*s,37*s,H.mix(a,g.C.rim,(j%3)*.05));}));}},
    {id:'moss',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<35;i++){const x=i<17?12+i*22:930+(i-17)*22,y=110+Math.sin(i*1.9)*30,len=30+(i%5)*12,sway=Math.sin(g.t*.45+i)*4;H.line(c,[[x,y],[x-5+sway,y+len*.5],[x+3+sway,y+len],[x+9+sway,y+len*.75]],H.mix(k,g.C.shade,i%3*.12),3);}}},
    {id:'lilies',draw:(g,k)=>{const c=g.ctx;[[230,390,26],[431,375,22],[675,401,31],[1000,379,26],[1118,413,20]].forEach(([x,y,r],i)=>g.part('pad-'+i,k,a=>{H.oval(c,x,y+4,r+3,8,g.C.shadow);H.oval(c,x,y,r,8,a);H.poly(c,[[x,y],[x+r,y-4],[x+r,y+2]],g.C.wall);H.line(c,[[x-r*.6,y-1],[x,y-1]],H.mix(a,g.C.rim,.3),1.5);if(i%2===0){for(let j=-1;j<=1;j++)H.oval(c,x+4*j,y-6-Math.abs(j)*2,4,6,g.C.flower);H.oval(c,x,y-7,3,3,g.C.light);}}));}},
    {id:'dock',draw:(g,k)=>{const c=g.ctx;H.poly(c,[[786,490],[821,375],[925,375],[970,490]],H.grad(c,786,375,184,115,k));for(let i=0;i<10;i++){const y=378+i*12;H.line(c,[[821-(y-375)*35/115,y],[925+(y-375)*45/115,y]],g.C.shadow,2);}for(const x of [813,933]){H.panel(c,x,358,12,57,k,2);H.oval(c,x+6,358,6,3,g.C.rim);}H.line(c,[[786,491],[970,491]],g.C.rim,3);}},
    {id:'stump',draw:(g,k)=>{const c=g.ctx;H.shadow(c,1150,499,52,10,g.C.shadow);H.poly(c,[[1105,493],[1117,425],[1168,418],[1190,495]],H.grad(c,1105,418,85,80,k));H.oval(c,1142,424,29,10,H.mix(k,g.C.rim,.42));for(let i=0;i<3;i++){c.strokeStyle=g.C.shade;c.lineWidth=1.5;c.beginPath();c.ellipse(1142,424,8+i*7,3+i*2,0,0,F.TAU);c.stroke();}H.line(c,[[1125,436],[1119,484]],g.C.shade,3);H.line(c,[[1160,436],[1173,487]],g.C.shade,4);}},
    {id:'air',draw:(g,k)=>{const c=g.ctx;for(let i=0;i<6;i++){const x=F.mod(i*249+g.t*11+g.seed,1570)-145;H.pool(c,x,306+i%3*39,155,17,k,.15);}if(g.time!=='day'){const rand=F.rng(g.seed+93);for(let i=0;i<25;i++){const x=80+rand()*1120+Math.sin(g.t*.7+i)*12,y=235+rand()*175+Math.cos(g.t*.8+i)*8;c.save();c.globalAlpha*=.35+.6*(.5+.5*Math.sin(g.t*1.2+i));H.glow(c,x,y,11,g.C.fireflies,.45);H.oval(c,x,y,2,2,g.C.fireflies);c.restore();}}}},
    {id:'reeds',layer:'front',draw:(g,k)=>{const c=g.ctx;for(const side of [0,1])g.part('bank-'+side,k,a=>{for(let i=0;i<15;i++){const x=side?1182+i*8:8+i*7,y=710+i%3*5,h=50+i%5*17,sway=Math.sin(g.t*.6+i)*3;H.line(c,[[x,y],[x-7+sway,y-h]],a,3);H.poly(c,[[x,y],[x-29,y-h*.7],[x-12,y-h*.44]],H.mix(a,g.C.rim,.13));if(i%3===0)H.line(c,[[x-7+sway,y-h],[x-8+sway,y-h-17]],g.C.stump,7);}});}}
  ];
  H.register('placeSwamp',PALETTES,{boardwalk:[460,555,1],dock:[866,475,-1],stump:[1070,533,-1]},parts);
})();
