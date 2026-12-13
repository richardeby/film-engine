/* EXPLAIN.playfair.draw(ctx,V,{p,t,labels,alpha,highlight,key,pair})
   make({key='MONARCHY',pair='HI'}) -> square, input/output coordinates and rule.
   square(key) merges J into I, removes key duplicates, then fills A-Z without J.
   pair must already be two different prepared letters (J becomes I).
   No silent digraph padding: repeated/odd letters require caller preparation.
   highlight 0|1 selects an input letter; t animates flow along its rule arrow. */
(function () {
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,C=F.C,H=EX.cipherKit,K=EX.kit;
  const norm=s=>H.letters(s).replace(/J/g,'I');
  const square=key=>Array.from(new Set(norm(key)+H.AZ.replace('J',''))).join('');
  function make(o={}) { return H.result(()=>{
    const key=norm(o.key===undefined?'MONARCHY':o.key),s=square(key),pair=norm(o.pair===undefined?'HI':o.pair);
    H.require(pair.length===2&&pair[0]!==pair[1],'Use two different prepared letters.');
    const pos=Array.from(pair,c=>{const i=s.indexOf(c);return [Math.floor(i/5),i%5];});
    let out,rule;
    if(pos[0][0]===pos[1][0]){rule='row';out=pos.map(([r,c])=>[r,(c+1)%5]);}
    else if(pos[0][1]===pos[1][1]){rule='column';out=pos.map(([r,c])=>[(r+1)%5,c]);}
    else{rule='rectangle';out=[[pos[0][0],pos[1][1]],[pos[1][0],pos[0][1]]];}
    return {key,square:s,pair,pos,out,rule,cipher:out.map(([r,c])=>s[r*5+c]).join('')};
  }); }
  function draw(ctx,V,o={}) {
    if(!H.begin(ctx,V,o))return;const m=make(o),t=K.num(o.t);
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx,o,'Playfair cipher','A 5 x 5 key square; I and J share one cell.')));
    if(m.error||m.key.length>12){H.error(ctx,o,m.error||'View: use a key of at most 12 letters.');H.end(ctx);return;}
    const x=80,y=190,cell=78,active=H.index(o.highlight,2,Math.floor(t*0.6)%2);
    for(let i=0;i<25;i++) { const _partC1778 = window.EXPLAIN.parts.begin(ctx, 'cell-'+m.square[i], 'cell', undefined); try {
      const inp=m.pos.some(([r,c])=>r*5+c===i),out=m.out.some(([r,c])=>r*5+c===i);
      window.EXPLAIN.parts.leaf(ctx, "tile", 'mark', () => (H.tile(ctx,m.square[i],x+(i%5)*cell,y+Math.floor(i/5)*cell,68,68,window.EXPLAIN.parts.progress(H.build(o,i,25)),out?C.blue:C.tealDk,inp,t)));
    } finally { window.EXPLAIN.parts.end(_partC1778); } }
    const a=m.pos[active],b=m.out[active],from=[x+a[1]*cell+34,y+a[0]*cell+34],to=[x+b[1]*cell+34,y+b[0]*cell+34];
    // Wrap is routed outside the square, never drawn as motion in the wrong direction.
    let path=[from,to];
    if(m.rule==='row'&&b[1]===0)path=[from,[490,from[1]],[490,165],[55,165],[55,to[1]],to];
    if(m.rule==='column'&&b[0]===0)path=[from,[from[0],605],[515,605],[515,170],[to[0],170],to];
    window.EXPLAIN.parts.fragment(ctx, "rule", 'edge', null, () => (F.arrow(ctx,path,window.EXPLAIN.parts.progress(F.ease.out(window.EXPLAIN.parts.progress(K.unit(window.EXPLAIN.parts.progress(o.p))))),{color:C.coral,width:4,head:10,smooth:false})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.label(ctx,o,'Key: '+(m.key||'(alphabet)'),610,205)));
    window.EXPLAIN.parts.fragment(ctx, "input-pair", 'card', null, () => (H.tile(ctx,m.pair,610,250,165,82,window.EXPLAIN.parts.progress(H.build(o,0,2)),C.tealDk,true,t)));
    window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx,[[795,291],[925,291]],o)));
    window.EXPLAIN.parts.fragment(ctx, "output-pair", 'card', null, () => (H.tile(ctx,m.cipher,945,250,165,82,window.EXPLAIN.parts.progress(H.build(o,1,2)),C.blue,true,t)));
    const desc={row:['Same row','Step right; wrap at edge.'],column:['Same column','Step down; wrap at edge.'],rectangle:['Rectangle rule','Same row, other column.']}[m.rule];
    window.EXPLAIN.parts.fragment(ctx, "rule", 'edge', null, () => (H.callout(ctx,o,{x:to[0],y:to[1],lx:610,ly:430,text:desc[0],sub:desc[1],color:C.coral})));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Input is a prepared pair.',610,580)));
    window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.annotation(ctx,o,'Prepare pairs first; X is a common filler.',60,680)));
    H.end(ctx);
  }
  K.register('playfair',{draw,make,square});
})();
