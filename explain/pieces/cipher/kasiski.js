/* EXPLAIN.kasiski.draw(ctx,V,{p,t,labels,alpha,highlight,ciphertext,gram})
   examine(ciphertext,gram='LXF') finds overlapping occurrences (zero-based),
   adjacent gaps, gcd and divisors >=2. Display uses one-based positions.
   Default is an explicitly constructed Vigenere sample with key LEM.
   Up to 3 occurrence cards are shown, but gcd uses all gaps. draw requires >=2.
   This proposes key-length candidates, not a unique or guaranteed answer. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit,K=EX.kit;
  const SAMPLE='ATTACKATDAWNATTACKATNOONXXXXXXATTACK';
  function examine(ciphertext,gram='LXF'){return H.result(()=>{
    const text=H.letters(ciphertext),g=H.letters(gram);
    H.require(text.length<=4096,'Use at most 4096 letters.');
    H.require(g.length>=2&&g.length<=6,'Choose a repeated group of 2 to 6 letters.');
    const positions=[];for(let i=0;i<=text.length-g.length;i++)if(text.slice(i,i+g.length)===g)positions.push(i);
    H.require(positions.length>=2,'The chosen group needs two occurrences.');
    const gaps=positions.slice(1).map((p,i)=>p-positions[i]),gcd=gaps.reduce(H.gcd),factors=[];
    for(let d=2;d<=gcd;d++)if(gcd%d===0)factors.push(d);
    return {text,gram:g,positions,gaps,gcd,factors};
  });}
  function make(o={}){return examine(o.ciphertext===undefined?EX.vigenere.encrypt(SAMPLE,'LEM'):o.ciphertext,o.gram===undefined?'LXF':o.gram);}
  function draw(ctx,V,o={}){
    if(!H.begin(ctx,V,o))return;const m=make(o),t=K.num(o.t);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Kasiski examination',o.ciphertext===undefined?'Constructed Vigenere sample; repeated group LXF':'Repeated ciphertext groups suggest key periods')));
    if(m.error){H.error(ctx,o,m.error);H.end(ctx);return;}
    const count=Math.min(3,m.positions.length),active=H.index(o.highlight,count,Math.floor(t*0.6)%count),xs=count===2?[230,850]:[100,500,900];
    for(let i=0;i<count;i++){ const _partC1909 = window.EXPLAIN.parts.begin(ctx, 'occurrence-'+(m.positions[i]+1), 'card', undefined); try {
      window.EXPLAIN.parts.leaf(ctx, "tile", 'mark', () => (H.tile(ctx,m.gram,xs[i],230,265,85,window.EXPLAIN.parts.progress(H.build(o,i,count)),C.blue,i===active,t)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'Position '+(m.positions[i]+1),xs[i]+132,370,{align:'center'})));
      if(i<count-1){
        window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[xs[i]+265,273],[xs[i+1]-15,273]],o,i,count-1)));
        window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,String(m.gaps[i]),(xs[i]+265+xs[i+1])/2,207,{align:'center',color:C.amber})));
      }
    } finally { window.EXPLAIN.parts.end(_partC1909); } }
    window.EXPLAIN.parts.link(ctx, 'caption', 'label', 'occurrence-'+(m.positions[active]+1), () => (H.callout(ctx,o,{x:xs[active]+132,y:315,lx:60,ly:455,text:'Same group: '+m.gram,sub:'Gaps measured in letters'})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "gcd-result") ? H.label(ctx,o,'GCD of gaps = '+m.gcd,655,455,{color:C.amber}) : undefined)));
    const factors=m.factors.length?m.factors.join(', '):'none above 1';
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => ((H.annotationEnabled(o, "factor-advice") ? H.label(ctx,o,'Test factors: '+(factors.length>22?factors.slice(0,20)+'...':factors),655,525) : undefined)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,m.positions.length>3?'First 3 matches shown; all gaps used.':'Candidates, not a proven key length.',60,622)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Chance repeats occur; confirm with more evidence.',60,679)));
    H.end(ctx);
  }
  K.register('kasiski',{draw,make,examine,SAMPLE});
})();
