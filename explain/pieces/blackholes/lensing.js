/* EXPLAIN.blackholesLensing.draw(ctx,V,{p,t,alpha,labels,title,highlight,
   mode:'paths'|'ring',parts,only,except}).
   Aligned distant source + point lens: weak-deflection thin-lens illustration.
   Paths bend at the lens plane (approximation); ring is observer sky view.
   Parts source, lens/{horizon,caption}, rays/{upper,lower}, observer;
   ring mode image/{ring,caption}, alignment, model-note. No strong-field ray trace.
   t moves light markers on the two source-to-observer paths. */
(function(){'use strict';const EX=window.EXPLAIN,F=window.FLAT,C=F.C,K=EX.blackholesKit,R=EX.kit;
  function draw(ctx,V,o={}){K.stage(ctx,V,o,s=>{const ring=s.mode==='ring';
    K.heading(ctx,s,'Light bent by a black hole',ring?'Observer sky view · exact source–lens alignment':'Side view · source behind the lens');
    if(!ring){
      K.group(ctx,s,'source',a=>{K.part(ctx,a,'light','mark',(q,h)=>{F.glow(ctx,150,360,42,h?C.coral:C.amber,.5);K.ellipse(ctx,150,360,15,15,C.amberCore);});K.text(ctx,a,'caption','Source',150,510,{align:'center'});});
      K.group(ctx,s,'lens',a=>{K.part(ctx,a,'horizon','region',(q,h)=>K.ellipse(ctx,640,360,48,48,C.ink,h?C.coral:C.tealLt));K.text(ctx,a,'caption','Black-hole lens',640,510,{align:'center'});});
      K.group(ctx,s,'rays',a=>{for(const [id,sign] of [['upper',-1],['lower',1]])K.part(ctx,a,id,'edge',(q,h)=>{
        const pts=[[170,360],[640,360+sign*150],[1110,360]];K.arrow(ctx,pts,h?C.coral:C.amber,q,4);
        const pos=F.at(F.poly(pts),F.mod(s.t*.2+(sign<0?0:.5),1));K.ellipse(ctx,pos[0],pos[1],6,6,C.amberCore);});});
      K.group(ctx,s,'observer',a=>{K.part(ctx,a,'detector','mark',(q,h)=>{K.line(ctx,[[1130,330],[1130,390]],h?C.coral:C.blueLt,12);K.line(ctx,[[1130,360],[1165,360]],C.blueLt,7);});K.text(ctx,a,'caption','Observer',1115,510,{align:'center'});});
      K.note(ctx,s,'Weak-field thin-lens MODEL: bend at one plane.',630);
      K.note(ctx,s,'Two of many paths shown; angles and distances exaggerated.');
    }else{
      K.group(ctx,s,'image',a=>{K.part(ctx,a,'ring','region',(q,h)=>K.ellipse(ctx,430,367,157,157,null,h?C.coral:C.amber,18));
        K.text(ctx,a,'caption','Einstein ring',430,590,{align:'center',color:C.amber});
        K.part(ctx,a,'lens-position','mark',(q,h)=>{K.line(ctx,[[420,367],[440,367]],h?C.coral:C.tealLt,3);K.line(ctx,[[430,357],[430,377]],C.tealLt,3);});});
      K.group(ctx,s,'alignment',a=>{K.text(ctx,a,'source','Background source’s image',680,235);
        K.text(ctx,a,'symmetry','Symmetry makes a full ring',680,301,{color:C.textDim});K.text(ctx,a,'cross','Cross: lens direction',680,397,{color:C.tealLt});
        K.text(ctx,a,'offset','Off-axis: no full ring',680,493,{color:C.textDim});});
      K.note(ctx,s,'Ideal aligned point-lens MODEL; no angular size is specified.',630);
      K.note(ctx,s,'Different from a black-hole shadow or EHT bright ring.');
    }
  });}R.register('blackholesLensing',{draw});
})();
