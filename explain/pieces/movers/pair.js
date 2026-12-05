/* EXPLAIN.moverPair.draw(ctx,V,o) -> FIGURE pair result {a,b,views,poses,order,patched}.
   V={ox,oy,s}; o: {move:'handshake',x:640,y:600,height:300,view:'side'|'3q'|'front'|angle,
   facing:1,cast:[idA,idB]|id,wardrobe,seed:1,t,bpm:120,beat,cues,p:1,alpha:1,
   look:'figure',labels:true,label,highlight,parts,only,except,gap,patch:true}.
   Thin FIGURE pair wrapper. Parts: pair, a/person/*, b/person/*, including each person's shadow.
   Contact patches are FIGURE's native approximation, not a merged painter. */
(function(){
  'use strict';
  const EX=window.EXPLAIN,F=window.FIGURE,H=EX.moversHelpers,P=EX.parts;
  function draw(ctx,V,o={}) {
    const beat=H.beat(o),name=o.move||'handshake';if(!F.moves[name]?.pair)throw new Error('movers: not a pair move '+name);
    const styles=['a','b'].map((role,i)=>({...H.style({...o,cast:Array.isArray(o.cast)?o.cast[i]:o.cast,seed:(o.seed??1)+i}),partScope:H.scope({...o,_scale:V.s},role+'/person','pair')}));
    const view=H.view(V,o),phase=beat/F.moves[name].beats;
    const result=P.part(ctx,'pair','group',()=>{
      H.pairShadows(ctx,name,phase,styles,view,{gap:o.gap,seed:o.seed??1});
      return F.drawPair(ctx,name,phase,styles.map(s=>({...s,shadow:0})),view,{gap:o.gap,patch:o.patch,opts:{seed:o.seed??1}});
    });
    H.label(ctx,V,o);return result;
  }
  H.register('moverPair',{draw,beat:H.beat});
})();
