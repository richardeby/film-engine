/* EXPLAIN.writingSystems.draw(ctx, V, o)
   p,t,alpha,labels,highlight (type ID); page:0 (3 types) | 1 (2 types).
   data:[{id,label,script,glyph,reading,lines:[line,line],rtl?}] for reuse.
   Three rows/page, 36px labels, 60px symbols. labels:false retains symbols.
   Native glyphs need locally installed Arabic, Devanagari and CJK fallback fonts.
   Typology is simplified; whole scripts need not belong to only one category. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const systems = [
    { id: 'alphabet', label: 'Alphabet', script: 'Latin · Spanish', glyph: 'b  a', reading: '/b/  /a/', lines: ['Letters for consonants', 'and vowels'] },
    { id: 'abjad', label: 'Abjad', script: 'Arabic', glyph: 'كتب', reading: 'e.g. kataba', rtl: true, lines: ['Consonants; short vowels', 'usually omitted'] },
    { id: 'abugida', label: 'Abugida', script: 'Devanagari', glyph: 'क   कि', reading: 'ka → ki (translit.)', lines: ['Base has an inherent vowel;', 'marks change the vowel'] },
    { id: 'syllabary', label: 'Syllabary', script: 'Japanese kana', glyph: 'か', reading: '/ka/ · one mora', lines: ['Basic signs for syllables;', 'kana units are morae'] },
    { id: 'logographic', label: 'Logographic', script: 'Chinese', glyph: '山', reading: 'shān: “mountain”', lines: ['Morphemes + syllables;', 'not just pictures of ideas'] },
  ];
  function draw(ctx, V, options) {
    const o=K.state(H.mechanism(options, 'build', !(options && options.page)));
    o.p=R.build(o.p);
    K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(o.p),scaleMin:0,
      skip:o.p<=0||o.alpha<=0||K.number(V?.s,{fallback:1})<=0},()=>{
      const data = (Array.isArray(o.data) ? o.data : systems).filter((d) => d && typeof d.glyph === 'string' && Array.isArray(d.lines));
      const page = F.clamp(Math.floor(K.number(o.page)), 0, Math.max(0, Math.ceil(data.length / 3) - 1));
      const rows = data.slice(page * 3, page * 3 + 3);
      H.heading(ctx, o, 'Writing systems: what does a sign represent?', 'Examples of mappings, not rigid boxes for entire scripts');
      rows.forEach((d, i) => R.part(ctx,String(d.id),'group',()=> (H.item(ctx, o, i, rows.length, 56, 162 + i * 154, (q) => {
        const hi = K.hot(o.highlight,{id:d.id}), start=1.2+i*4.2, arrival=start+2.8;
        H.box(ctx, 0, 0, 1168, 138, i % 2 ? C.blue : C.teal, hi);
        K.callout(ctx,{text:d.label,x:20,y:35,lx:45,ly:41,p:(Object.assign({}, o, { p: q })).p,t:(Object.assign({}, o, { p: q })).t,labels:(Object.assign({}, o, { p: q })).labels,color:C.tealLt,role:'name',part:{id:'callout',kind:'label',mode:'leaf'}, color: hi ? C.coral : C.tealLt });
        H.text(ctx, d.script, 24, 112, q, { color: C.textDim, weight: 400 });
        ctx.save(); ctx.direction = d.rtl ? 'rtl' : 'ltr';
        H.text(ctx, d.glyph, 465, 61, q, { size: 60, align: 'center', color: C.amberCore }); ctx.restore();
        {
          H.text(ctx, d.reading, 465, 113, q, { align: 'center', weight: 400, color:H.resultColor(o.clock,arrival) });
          d.lines.slice(0, 2).forEach((s, j) => R.part(ctx,String(s),'group',()=> (H.text(ctx, s, 676, 49 + j * 53, q, { weight: 400 }))));
        }
        // A sign is read into a sound value; the same cue then carries that
        // value down to the reading. The abugida's mark changes ka into ki.
        (Number.isFinite(o.clock) && window.EXPLAIN.motion.mover(ctx,o.clock,{start:start,end:start+1.4,sample:H.deliverySample(ctx,start,start+1.4,d.id==='abugida'?[[405,68],[525,68]]:[[370,68],[465,68]],d.id==='abugida'?'ka':undefined)}));
        (Number.isFinite(o.clock) && window.EXPLAIN.motion.arrival(ctx,F.seg(o.clock,start+1.4,(start+1.4)+.3),[345,17,240,62]));
        const result = d.id==='alphabet'?'/b/  /a/':d.id==='abjad'?'kataba':d.id==='abugida'?'ki':d.reading;
        (Number.isFinite(o.clock) && window.EXPLAIN.motion.mover(ctx,o.clock,{start:start+1.8,end:arrival,sample:H.deliverySample(ctx,start+1.8,arrival,[[d.id==='abugida'?525:465,68],[465,97]],result)}));
        (Number.isFinite(o.clock) && window.EXPLAIN.motion.arrival(ctx,F.seg(o.clock,arrival,(arrival)+.3),[320,83,290,48]));
        H.receipt(ctx,o.clock,arrival,345,125,240);
      }))));
      H.note(ctx, o, page === 0 ? 'Simplified: spellings and pronunciations are not one-to-one.'
        : 'Japanese mixes kana + kanji; Chinese is morphosyllabic.');
    });
  }
  K.register('writingSystems',{ draw, systems });
})();
