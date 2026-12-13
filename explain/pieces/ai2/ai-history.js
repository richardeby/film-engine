/* EXPLAIN.aiHistory.draw(ctx, V, {p,t,alpha,labels,highlight,era,events,title})
   era: 'early' (default) | 'modern'. highlight: event id/index or {id:0..1}.
   events: 1..3 {id,date:[up to 2 lines],title:[up to 2 lines],detail:[up to
   2 lines],kind:'people'|'rules'|'pause'|'grid'|'attention'|'text'}.
   Reusable categorical timeline; spacing NEVER encodes elapsed years.
   Custom entries replace an era; callers own their factual content.
   All coordinates are in the shared 1280x720 design. See ASSETS-AI2.md. */
(function () {
  'use strict';
    const R=window.EXPLAIN.parts;
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit, H = EX.ai2, C = F.C;
  const ERAS = {
    early: [
      { id:'dartmouth', date:['1956'], title:['Dartmouth'], detail:['AI workshop'], kind:'people' },
      { id:'expert', date:['1960s–80s'], title:['Expert systems'], detail:['Rules + knowledge'], kind:'rules' },
      { id:'winters', date:['1970s; late','1980s–90s'], title:['AI winters'], detail:['Funding setbacks'], kind:'pause' },
    ],
    modern: [
      { id:'alexnet', date:['2012'], title:['AlexNet'], detail:['Image recognition'], kind:'grid' },
      { id:'transformer', date:['2017'], title:['Transformer'], detail:['Attention layers'], kind:'attention' },
      { id:'llm', date:['2018–2020'], title:['LLM scaling'], detail:['GPT, BERT, GPT-3'], kind:'text' },
    ],
  };
  function symbol(ctx, x, y, kind, p, t) { p=R.progress(p);
    if (kind === 'people') [-46,0,46].forEach((dx,i) => R.part(ctx, String('46-0-46-' + (i + 1)), 'group', () => (R.leaf(ctx, "person", 'mark', () => (H.person(ctx,x+dx,y+(i===1?-12:4),R.progress(F.stagger(p,i,3))))))));
    else if (kind === 'pause') {
      R.leaf(ctx, "box", 'card', () => (H.box(ctx,x-45,y-40,30,80,p,{fill:C.blue,color:C.blueLt})));
      R.leaf(ctx, "box", 'card', () => (H.box(ctx,x+15,y-40,30,80,p,{fill:C.blue,color:C.blueLt})));
    } else if (kind === 'grid') {
      for (let r=0;r<3;r++) for(let c=0;c<4;c++) { const _partC1717=R.begin(ctx,'cell-'+r+'-'+c,'cell',undefined); try {R.leaf(ctx, "box", 'card', () => (H.box(ctx,x-66+c*34,y-45+r*32,26,24,R.progress(F.stagger(p,r*4+c,12)),{fill:(r+c)%3?C.teal:C.blue})));} finally {R.end(_partC1717);}}
    } else if (kind === 'text') {
      R.leaf(ctx, "paper", 'card', () => (H.paper(ctx,x-52,y-50,104,100,p)));
      R.leaf(ctx, "flow", 'edge', () => (H.flow(ctx,[[x-30,y+14],[x+28,y+14]],p,t)));
    } else R.leaf(ctx, "model", 'mark', () => (H.model(ctx,x,y,p,t,kind === 'attention')));
  }
  function draw(ctx,V,options) {
    const o=K.state((!options?.era||options.era==='early')&&!options?.events?H.calm(options):options);
    K.view(ctx,{view:V,alpha:o.alpha,skip:!R.build(R.progress(o.p))||!o.alpha},()=>{
      const modern = o.era === 'modern';
      const custom = Array.isArray(o.events) && o.events.length > 0;
      const data = custom ? o.events.slice(0,3) : ERAS[modern?'modern':'early'];
      // Establish the timeline, then build the early events chronologically.
      const winterStory=!modern&&!custom, stage=()=>1;
      R.leaf(ctx, "title", 'title', () => (H.title(ctx,H.str(o.title,modern?'AI history: deep learning and language':'AI history: ideas, rules and setbacks'),winterStory?{...o,p:stage(0,.10)}:o)));
      R.leaf(ctx, "line", 'edge', () => (H.line(ctx,[[115,365],[1165,365]],R.progress(winterStory?stage(.10,.18):o.p),C.blue,5)));
      data.forEach((raw,i) => { const _partC2474 = R.begin(ctx, String(raw && raw.id != null ? raw.id : 'event-'+(i+1)), 'card', undefined); try {
        const e = raw && typeof raw === 'object' ? raw : {}, x = data.length===1?640:220+i*840/(data.length-1);
        const p=R.progress(winterStory?stage(...[[.20,.33],[.42,.55],[.64,.77]][i]):K.progress(o.p,{i,n:data.length,spread:.48,resolve:'none'})), hi=R.hot(e.id, K.hot(o.highlight,{id:e.id,index:i,arrays:'map'})), lx=x-160;
        R.leaf(ctx, "caption", 'label', () => (H.words(ctx,H.lines(e.date,['Undated']),x,171,p,{align:'center',color:C.textDim})));
        symbol(ctx,x,290,H.str(e.kind,'rules'),p,o.t);
        R.leaf(ctx, "dot", 'mark', () => (H.dot(ctx,x,365,13,hi?C.coral:C.tealLt,p)));
        if (hi) R.leaf(ctx, "ring", 'mark', () => (F.ring(ctx,x,365,18,37,F.mod(o.t*.42,1),C.coral,3,hi*p)));
        const title=H.lines(e.title,['Event']);
        R.leaf(ctx, "caption", 'label', () => (K.callout(ctx,{x,y:381,lx,ly:440,text:title[0],sub:title[1],p:R.progress(p),color:hi?C.coral:C.amber,t:o.t,labels:o.labels,role:'name',bare:{sub:true},part:{id:'caption',kind:'label',mode:'leaf'}})));
        if(o.labels) R.leaf(ctx, "caption", 'label', () => (H.words(ctx,H.lines(e.detail,[]),lx,550,winterStory?stage(...[[.31,.39],[.53,.61],[.75,.83]][i]):p,{color:C.textDim})));
      } finally { R.end(_partC2474); } });
      if(winterStory)R.fragment(ctx,'winters','card',null,()=>{
        // The historical line is context, not a causal arrow. Setbacks reduce
        // the illustrative funding bar twice; no dates or measured amounts added.
        const time=o.playTime;
        const reduction=.28*H.easeAt(time,5,6.2)+.28*H.easeAt(time,11,12.2);
        H.line(ctx,[[920,603],[1190,603]],1,C.blue,16);
        H.line(ctx,[[920,603],[920+270*(1-reduction),603]],1,C.tealLt,16);
        for(const start of [2,8]){
          R.leaf(ctx,'causal-token','mark',()=>EX.motion.mover(ctx,time,{start:start,end:start+3,path:[[1050,573],[1180,573],[1180,603],[1100,603]]}));
          R.leaf(ctx,'arrival','mark',()=>EX.motion.arrival(ctx,window.FLAT.seg(time,start+3,(start+3)+.3),[910,584,290,38]));
        }
      });
      R.leaf(ctx, "note", 'label', () => (H.note(ctx,custom?['Simplified selection; spacing is not elapsed time.']
        :modern?['Selected scaling examples; LLMs existed earlier.','Simplified selection; spacing is not elapsed time.']
        :['Eras overlap; winter boundaries are approximate.','Simplified selection; spacing is not elapsed time.'],winterStory?{...o,p:stage(.87,.97)}:o)));
    });
  }
  K.register('aiHistory',{draw});
})();
