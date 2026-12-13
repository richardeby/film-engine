/* EXPLAIN.blackholesEHT.draw(ctx,V,{p,t,alpha,labels,title,highlight,
   target:'m87'|'sgrA',parts,only,except}). Original schematic, NEVER an image copy.
   Parts observation/{bright-ring,shadow,caption}, identification, explanation.
   2019/2022 are publication years; both observing campaigns here were April 2017.
   t gently pulses an annotation marker, never animates purported observation data.
   The ring's brightness pattern, orientation and size are invented schematic design. */
(function(){'use strict';const EX=window.EXPLAIN,F=window.FLAT,C=F.C,K=EX.blackholesKit,R=EX.kit;
  function draw(ctx,V,o={}){K.stage(ctx,V,o,s=>{const sgr=s.target==='sgrA';
    K.heading(ctx,s,'Event Horizon Telescope',sgr?'Sgr A* · first image published 2022':'M87* · first image published 2019');
    K.group(ctx,s,'observation',a=>{
      K.part(ctx,a,'bright-ring','region',(q,h)=>{for(let j=0;j<80;j++){const start=j*F.TAU/80,bright=.35+.65*(.5+.5*Math.cos(start-2.2));
        ctx.beginPath();ctx.arc(370,355,137,start,start+F.TAU/80+.002);ctx.strokeStyle=F.rgba(h?C.coral:C.amber,bright);ctx.lineWidth=39;ctx.stroke();}});
      K.part(ctx,a,'shadow','region',(q,h)=>{K.ellipse(ctx,370,355,112,112,C.ink);if(h)K.ellipse(ctx,370,355,112,112,null,C.coral,3);});
      K.text(ctx,a,'caption','Original schematic',370,570,{align:'center'});
      K.text(ctx,a,'not-data','Not observation pixels',370,614,{align:'center',color:C.textDim});
    });
    K.group(ctx,s,'identification',a=>{K.text(ctx,a,'galaxy',sgr?'Milky Way centre':'Giant elliptical galaxy M87',650,190);
      K.text(ctx,a,'observed','Observed in April 2017',650,239,{color:C.textDim});});
    K.group(ctx,s,'explanation',a=>{K.text(ctx,a,'ring-label','Bright ring: light from hot gas',650,325,{color:C.amber});
      K.text(ctx,a,'bending','Gravity bends its light',650,370,{color:C.textDim});
      K.text(ctx,a,'shadow-label','Dark centre: a shadow',650,464);K.text(ctx,a,'boundary','Not the horizon’s surface',650,509,{color:C.textDim});
      K.part(ctx,a,'pointer','mark',(q,h)=>{K.line(ctx,[[620,327],[525,327]],h?C.coral:C.amber,3,q);K.ellipse(ctx,525,327,4+Math.sin(s.t*2)*.7,4+Math.sin(s.t*2)*.7,C.amber);});});
    K.note(ctx,s,'SCHEMATIC · no measured size, spin or brightness.');
  });}R.register('blackholesEHT',{draw});
})();
