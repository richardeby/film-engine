/* EXPLAIN.electronicsSafety.draw(ctx,V,{p,t,alpha,labels,highlight,focus})
   focus:'overview' (default) | 'stop'. Four movable hazard cards, or a stop card.
   t animates a warning emphasis only. No voltage threshold or discharge procedure.
   Scope: isolated, current-limited low-voltage hobby work; not mains repair. */
(function(){
  'use strict';const EX=window.EXPLAIN,H=EX.electronicsKit,C=window.FLAT.C;
  const hazards=[
    ['mains','Mains voltage',['Do not open mains gear.','Unplugging is not proof','that it is safe inside.']],
    ['capacitors','Stored charge',['Capacitors can stay charged.','Do not short the terminals.','Unsure? Stop and get help.']],
    ['static','Static damage',['Handle boards by the edges.','Use proper ESD protection','only on de-energized work.']],
    ['limits','Know when to stop',['Heat, smoke, damaged cells?','Stop; disconnect if safe.','Ask a qualified repairer.']]
  ];
  function draw(ctx,V,options={}){return H.stage(ctx,V,options,o=>{
    const stop=o.focus==='stop';
    H.title(ctx,o,'Safety before the circuit','Low voltage only • isolated, current-limited supply');
    if(stop){
      H.part(ctx,o,'stop','card',(_,col)=>{
        H.box(ctx,100,180,1080,430,col(C.indigo));
        H.part(ctx,o,'warning','mark',()=>{H.dot(ctx,185,265,45+2*Math.sin(o.t*2),C.coral);H.text(ctx,o,'mark','!',185,280,{align:'center',size:52});});
        H.text(ctx,o,'heading','STOP if the energy source is uncertain',270,240,{size:38});
        ['Mains or charged capacitors: get qualified help.',
         'Never probe mains or deliberately short a capacitor.',
         'Even low voltage can cause burns and battery fires.',
         'No ESD wrist strap while working on energized equipment.'].forEach((s,i)=>H.text(ctx,o,'rule-'+i,s,145,340+i*65));
      });
    }else hazards.forEach(([id,title,lines],i)=>{
      const x=56+(i%2)*600,y=160+Math.floor(i/2)*230;
      H.part(ctx,o,id,'card',(_,col)=>{
        H.box(ctx,x,y,568,206,col(C.indigo));
        H.part(ctx,o,'icon','mark',()=>{
          const cx=x+38,cy=y+40;
          if(id==='mains')H.poly(ctx,[[cx+8,cy-23],[cx-17,cy+5],[cx,cy+5],[cx-8,cy+25],[cx+20,cy-5],[cx+3,cy-5]],C.coral);
          else if(id==='capacitors'){H.line(ctx,[[cx-6,cy-18],[cx-6,cy+18]],C.amber,5);H.line(ctx,[[cx+6,cy-18],[cx+6,cy+18]],C.amber,5);}
          else if(id==='static')H.line(ctx,[[cx-20,cy+15],[cx-5,cy-10],[cx+5,cy+12],[cx+20,cy-15]],C.amber,4);
          else {H.dot(ctx,cx,cy,23+Math.sin(o.t*2),C.coral);H.text(ctx,o,'mark','!',cx,cy+12,{align:'center'});}
        });
        (H.text(ctx,o,'heading',title,x+88,y+52,{size:38}));
        lines.forEach((s,j)=>H.text(ctx,o,'rule-'+j,s,x+24,y+102+j*43));
      });
    });
    H.note(ctx,o,'Do not work alone on unfamiliar equipment; this pack excludes mains repair.');
    return {focus:stop?'stop':'overview'};
  });}
  H.register('electronicsSafety',{draw});
})();
