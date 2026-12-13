/* EXPLAIN.proseDialogue.draw(ctx,V,{p,t,alpha,labels,highlight,mode,lines,title,note}).
   mode: 'tag' (default) | 'beat'. lines: at most 2 {tokens:[{id,text}],caption}.
   Token ids: quotation, speech, punctuation, tag, beat; highlight any id.
   Supply correctly punctuated tokens: this is an annotator, not a grammar engine.
   At most 12 tokens/line; custom lines exceeding 1000 px are clipped as a unit.
   Defaults illustrate US publishing punctuation. Tags and beats are alternatives. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F=window.FLAT, EX=window.EXPLAIN,K=EX.kit, H=EX.story2, C=F.C;
  const q=(speech,end,tail,role)=>[
    {id:'quotation',text:'“'},{id:'speech',text:speech},{id:'punctuation',text:end},
    {id:'quotation',text:'”'},{id:role,text:' '+tail}
  ];
  const defaults={
    tag:[{tokens:q('Wait',',','Mara said.','tag'),caption:'A tag belongs to the same sentence.'},
      {tokens:q('Why','?','she asked.','tag'),caption:'Keep ? or !'}],
    beat:[{tokens:q('Wait','.','Mara raised a hand.','beat'),caption:'The beat is a separate sentence.'},
      {tokens:q('All right',',','Ivo said.','tag'),caption:'New paragraph'}]
  };
  function line(ctx,tokens,x,y,p,o) {
    const bounds={}; let cursor=x;
    ctx.save(); ctx.beginPath(); ctx.rect(x-5,y-48,1010,64); if(!R.enabled(ctx))ctx.clip();
    H.list(tokens,[],12).forEach(tok=>{ return R.part(ctx,String(tok.id),'group',()=>{
      const s=H.str(tok.text); ctx.font=F.font(42,400); const w=ctx.measureText(s).width;
      if(!bounds[tok.id]) bounds[tok.id]=[cursor,y-19,w];
      R.leaf(ctx,String("label"),'label',()=> (F.label(ctx,s,cursor,y,p,{size:42,weight:400,color:K.hot(o.highlight,{id:tok.id})?C.coral:tok.id==='tag'||tok.id==='beat'?C.tealLt:C.text})));
      cursor+=w;
    }); });
    ctx.restore(); bounds.end=[Math.min(x+1000,cursor),y-18,0]; return bounds;
  }
  function draw(ctx,V,options) {
    const o=K.state(options,{labels:'boolean'}),mode=o.mode==='beat'?'beat':'tag', lines=H.list(o.lines,defaults[mode],2);
    return K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(o.p)||!o.alpha},()=>{
    H.title(ctx,o,'Dialogue in prose',mode==='tag'?'Quotation marks and speech tags':'Action beats and paragraph breaks');
    lines.forEach((item,i)=>{ return R.part(ctx,String('paragraph-'+(i+1)),'group',()=>{
      const y=i?552:242,p=R.progress(K.progress(o.p,{i,n:2,spread:.48}));
      H.group(ctx,p,640,y,()=>{
        K.box(ctx,{x:80,y:y-62,w:1120,h:98,fill:C.navy,stroke:C.dusk,radius:22,isolate:false,part:H.boxPart});
        const b=line(ctx,item.tokens,145,y,p,o);
        if(i===0) {
          const a=b.quotation||[145,y-19,0], role=mode==='tag'?'tag':'beat',r=b[role]||b.end;
          // Anchor below the glyphs: the kit's dot must not cover a quote/comma.
          K.path(ctx,{points:[[a[0],y+9],[a[0]+18,y+9]],stroke:C.amber,width:2,dash:[],part:H.linePart});
          K.path(ctx,{points:[[r[0]+6,y+9],[Math.min(1140,r[0]+r[2]),y+9]],stroke:C.coral,width:2,dash:[],part:H.linePart});
          H.callout(ctx,o,{x:a[0]+9,y:y+30,lx:100,ly:350,text:'Quotation marks',width:400,p});
          H.callout(ctx,o,{x:Math.min(1130,r[0]+r[2]*0.55),y:y+30,lx:710,ly:350,
            text:mode==='tag'?'Dialogue tag':'Action beat',sub:mode==='tag'?'Names the speaker':'Shows an action',width:470,p,color:C.coral});
          if(o.labels) H.text(ctx,item.caption,100,467,1080,{p});
        } else {
          // Leader stays below the example; it lands on punctuation or paragraph edge.
          const a=mode==='tag'?(b.punctuation||b.end):b.end;
          H.callout(ctx,o,{x:a[0]+a[2]*0.5,y:y+30,lx:780,ly:612,text:H.str(item.caption),width:400,p});
        }
      });
    }); });
    H.footer(ctx,o,'US convention shown; new speaker, new paragraph.'); });
  }
  K.register('proseDialogue',{draw,defaults});
})();
