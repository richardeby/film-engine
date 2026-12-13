/* EXPLAIN.aiTokens.draw(ctx,V,{mode:'tokens'|'embedding',p,t,labels,highlight,
     tokens,points})
   tokens: 1..8 strings; sentence is their exact concatenation. Spaces display
     as middle dots inside boxes. This is a supplied split, not a tokenizer.
   points: [{text,x,y,lx?,ly?}], normalized x,y in [0,1]; lx,ly are optional
     local-pixel callout baselines. Default points are illustrative, hand-placed
     semantic groups, NOT measured vectors or a fitted projection.
   highlight is a token/point index (default floor(t) modulo item count).
   Long supplied tokens need caller-authored grouping; see ASSETS-AI.md. */
(function(){
  'use strict';
  const F=window.FLAT,EX=window.EXPLAIN,H=EX.aiHelpers,C=F.C;
  const TOKENS=['The',' play','ful',' cat',' naps','.'];
  const POINTS=[
    {text:'cat',x:.18,y:.70,lx:190,ly:240}, {text:'dog',x:.34,y:.78,lx:505,ly:220},
    {text:'kitten',x:.26,y:.44,lx:220,ly:490}, {text:'bus',x:.68,y:.35,lx:735,ly:470},
    {text:'car',x:.81,y:.60,lx:1025,ly:290}, {text:'truck',x:.87,y:.16,lx:1050,ly:555}
  ];
  function split(ctx,o,S){
    const tokens=Array.isArray(o.tokens)&&o.tokens.length?o.tokens.slice(0,8).map(String):TOKENS;
    const shown=tokens.map(s=>s.replace(/ /g,'\u00b7')), P=EX.parts, time=S.clock;
    P.leaf(ctx, "title", 'title', () => H.heading(ctx,'Text becomes tokens','An illustrative split \u2022 tokenizers can split differently',S));
    ctx.font=F.font(38);
    const widths=shown.map(s=>Math.max(64,ctx.measureText(s).width+32)),total=widths.reduce((a,b)=>a+b,0)+(tokens.length-1)*14;
    let x=(1280-total)/2; const centers=[], lefts=[];
    widths.forEach(w=>{lefts.push(x);centers.push(x+w/2);x+=w+14;});
    ctx.font=F.font(44);
    const sentence=tokens.join(''),sentenceX=640-ctx.measureText(sentence).width/2;
    const source=tokens.map((v,i)=>sentenceX+ctx.measureText(tokens.slice(0,i).join('')).width+ctx.measureText(v).width/2);
    const span=12/tokens.length;
    P.leaf(ctx, "caption", 'label', () => H.label(ctx,sentence,640,238,1,{size:44,align:'center'}));
    tokens.forEach((token,i)=>{const node=P.begin(ctx,'token-'+(i+1),'card');try{
      const x=lefts[i],w=widths[i],start=1.5+i*span,arrival=start+span*.66;
      const fill=F.smooth(F.seg(time,arrival,arrival+span*.22));
      P.leaf(ctx,"box",'card',()=>{
        H.box(ctx,x,330,w,90,1,F.mixHex(C.tealDk,C.teal,fill));
        EX.motion.arrival(ctx,F.seg(time,arrival,(arrival)+.3),[x,330,w,90]);
      });
      P.leaf(ctx,"path",'edge',()=>H.path(ctx,[[x+14,407],[x+14+(w-28)*fill,407]],1,C.amber,4,[],fill));
      P.leaf(ctx,"caption",'label',()=>H.label(ctx,shown[i],x+w/2,385,1,{size:38,align:'center'}));
      P.leaf(ctx,"arrow",'edge',()=>{
        // Quiet rails replace the six arrowheads; the carrier supplies direction.
        H.path(ctx,[[source[i],266],[x+w/2,316]],1,C.blueLt,2,[],.25);
        EX.motion.mover(ctx,time,{start:start,end:arrival,path:[[source[i],266],[x+w/2,316]]});
      });
    }finally{P.end(node);}});
    P.leaf(ctx,"caption",'label',()=>H.callout(ctx,S,{x:centers[Math.min(2,centers.length-1)],y:420,lx:120,ly:555,text:'A token may be a word part'}));
    P.leaf(ctx,"note",'label',()=>H.note(ctx,'Spaces shown as dots \u2022 supplied tokens rejoin exactly',S));
    return {tokens,sentence,width:total};
  }
  function embedding(ctx,o,S){
    const raw=Array.isArray(o.points)&&o.points.length?o.points.slice(0,12):POINTS;
    const points=raw.filter(q=>q&&Number.isFinite(q.x)&&Number.isFinite(q.y));
    const hi=H.int(o.highlight,points.length?Math.floor(F.mod(S.t,points.length)):0,0,Math.max(0,points.length-1));
    window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.heading(ctx,'Embeddings: nearby meanings','Illustrative 2D projection • hand-placed example',S)));
    window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx,[[130,185],[130,580],[1160,580]],window.EXPLAIN.parts.progress(S.p),C.blueLt,3,[],0.6)));
    for(let i=1;i<5;i++){ const _partC2841 = window.EXPLAIN.parts.begin(ctx, 'grid-line-'+i, 'axis', undefined); try {window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx,[[130+i*206,190],[130+i*206,580]],window.EXPLAIN.parts.progress(S.p),C.blueLt,1,[],0.12)));window.EXPLAIN.parts.leaf(ctx, "path", 'edge', () => (H.path(ctx,[[130,580-i*78],[1160,580-i*78]],window.EXPLAIN.parts.progress(S.p),C.blueLt,1,[],0.12)));} finally { window.EXPLAIN.parts.end(_partC2841); } }
    points.forEach((q,i)=>{ const _partC3007 = window.EXPLAIN.parts.begin(ctx, 'embedding-' + (q.id == null ? q.text || (i+1) : q.id), 'node', undefined); try {
      const x=160+F.clamp(q.x)*940,y=550-F.clamp(q.y)*340,p=window.EXPLAIN.parts.progress(H.part(window.EXPLAIN.parts.progress(S.p),i,points.length)),hot=i===hi;
      if(hot){window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (F.arrow(ctx,[[130,580],[x,y]],window.EXPLAIN.parts.progress(p),{color:C.amber,width:3})));window.EXPLAIN.parts.leaf(ctx, "glow", 'mark', () => (F.glow(ctx,x,y,50,C.amber,p*(.35+.06*Math.sin(S.t*3)))));}
      window.EXPLAIN.parts.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,y,12,p,hot?C.amber:C.tealLt)));
      window.EXPLAIN.parts.leaf(ctx, "caption", 'label', () => (H.nameCall(ctx,S,{x,y,lx:H.num(q.lx,x+24),ly:H.num(q.ly,y-30),text:String(q.text||'token'),p,color:hot?C.amber:C.tealLt})));
    } finally { window.EXPLAIN.parts.end(_partC3007); } });
    {window.EXPLAIN.parts.leaf(ctx, "projection-1", 'label', () => (H.label(ctx,'projection 1',1130,628,window.EXPLAIN.parts.progress(S.p),{align:'right'})));window.EXPLAIN.parts.leaf(ctx, "projection-2", 'label', () => (H.label(ctx,'projection 2',64,178,window.EXPLAIN.parts.progress(S.p))));}
    window.EXPLAIN.parts.leaf(ctx, "note", 'label', () => (H.note(ctx,'Real embeddings have many dimensions • context can matter',S)));
    return points;
  }
  function draw(ctx,V,o={}){const S=o.mode==='embedding'?H.state(o):H.mechanism(o);if (window.EXPLAIN.parts.build(window.EXPLAIN.parts.progress(S.p)) <= 0)return;H.begin(ctx,V);const result=o.mode==='embedding'?embedding(ctx,o,S):split(ctx,o,S);H.end(ctx);return result;}
  H.register('aiTokens',{draw,defaultTokens:TOKENS,defaultPoints:POINTS});
})();
