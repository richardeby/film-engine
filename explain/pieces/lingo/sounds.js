/* EXPLAIN.sounds.draw(ctx, V, o)
   p,t,alpha,labels,highlight (IPA symbol, or consonant cell ID 'row:column').
   mode:'vowels' (default) | 'consonants'.
   vowels:[{id,symbol,x,y}] accepts local chart coordinates.
   columns:[{id,lines:[...]}], rows:[{id,label,cells:[string,...]}] replace
   the consonant grid (max 5 columns, 3 rows). Blank cells mean not included.
   Vowel positions are conventional phonetic reference positions, not measured
   tongue coordinates. Consonants are a SELECTED pulmonic chart, not the full IPA.
   Symbols need a local IPA-capable fallback font; no audio is synthesized. */
(function () {
  'use strict';
  const K=window.EXPLAIN.kit;
  const R=window.EXPLAIN.parts;
  const F = window.FLAT, H = window.EXPLAIN.lingo, C = F.C;
  const vowels = [];
  const pair = (a, b, x, y) => {
    if (a) vowels.push({ id: a, symbol: a, x: x - 27, y });
    if (b) vowels.push({ id: b, symbol: b, x: x + 27, y });
  };
  pair('i', 'y', 360, 210); pair('ɨ', 'ʉ', 680, 210); pair('ɯ', 'u', 1040, 210);
  pair('ɪ', 'ʏ', 445, 265); pair('', 'ʊ', 940, 265);
  pair('e', 'ø', 420, 320); pair('ɘ', 'ɵ', 720, 320); pair('ɤ', 'o', 1040, 320);
  pair('ə', '', 771, 375);
  pair('ɛ', 'œ', 480, 430); pair('ɜ', 'ɞ', 760, 430); pair('ʌ', 'ɔ', 1040, 430);
  pair('æ', '', 537, 485); pair('ɐ', '', 817, 485);
  pair('a', 'ɶ', 540, 540); pair('ɑ', 'ɒ', 1040, 540);
  const columns = [
    { id: 'bilabial', lines: ['Bilabial'] }, { id: 'labiodental', lines: ['Labio-', 'dental'] },
    { id: 'alveolar', lines: ['Alveolar'] }, { id: 'velar', lines: ['Velar'] }, { id: 'glottal', lines: ['Glottal'] },
  ];
  const rows = [
    { id: 'stop', label: 'Stop', cells: ['p b', '', 't d', 'k ɡ', 'ʔ'] },
    { id: 'nasal', label: 'Nasal', cells: ['m', '', 'n', 'ŋ', ''] },
    { id: 'fricative', label: 'Fricative', cells: ['', 'f v', 's z', 'x ɣ', 'h'] },
  ];
  function draw(ctx, V, options) {
    const o=K.state(H.mechanism(options, 'build', !options || options.mode !== 'consonants'));
    o.p=R.build(o.p);
    K.view(ctx,{view:V,alpha:o.alpha*F.ease.out(o.p),scaleMin:0,
      skip:o.p<=0||o.alpha<=0||K.number(V?.s,{fallback:1})<=0},()=>{
      if (o.mode === 'consonants') {
        H.heading(ctx, o, 'Consonants: place × manner', 'Selected pulmonic consonants; not the complete IPA chart');
        const cols = (Array.isArray(o.columns) ? o.columns : columns).filter((d) => d && Array.isArray(d.lines)).slice(0, 5);
        const rs = (Array.isArray(o.rows) ? o.rows : rows).filter((d) => d && Array.isArray(d.cells)).slice(0, 3);
        cols.forEach((c, i) => { return R.part(ctx,String(c.id),'group',()=>{
          c.lines.slice(0, 2).forEach((s, j) => R.part(ctx,String(s),'group',()=> (H.text(ctx, s, 350 + i * 188, 180 + 42 * j, o.p, { align: 'center' }))));
        }); });
        rs.forEach((r, j) => { return R.part(ctx,String(r.id),'group',()=>{
          H.text(ctx, r.label, 56, 306 + j * 104, o.p);
          cols.forEach((c, i) => R.part(ctx,String(c.id),'group',()=> (H.item(ctx, o, j * cols.length + i, rs.length * cols.length, 350 + i * 188, 292 + j * 104, (q) => {
            const symbol = r.cells[i] || '', hi = K.hot(o.highlight,{id:r.id + ':' + c.id});
            H.box(ctx, -84, -41, 168, 82, j % 2 ? C.blue : C.teal, hi);
            if (symbol) H.text(ctx, symbol, 0, 19, q, { size: 48, align: 'center', color: hi ? C.amberCore : C.text });
          }))));
        }); });
        K.callout(ctx,{text:'Pairs: voiceless → voiced',x:350,y:552,lx:300,ly:609,p:o.p,t:o.t,labels:o.labels,color:C.tealLt,part:{id:'callout',kind:'label',mode:'leaf'}});
        H.note(ctx, o, 'Singles: see facts. Blank cells = omitted from this selection.');
      } else {
        H.heading(ctx, o, 'IPA vowels: a phonetic reference map', 'Front → back; close → open. Positions are schematic.');
        const heights = ['Close', 'Near-close', 'Close-mid', 'Mid', 'Open-mid', 'Near-open', 'Open'];
        const top = 210, bottom = 540;
        // A lookup pauses long enough to read its coordinates, then the same
        // 28px carrier moves on. Short pair hops change rounding, not position.
        const stops=[
          {id:'i',point:[333,210],from:[333,182],start:1.2,end:2.2,until:3.5,reading:'close front unrounded',front:true},
          {id:'y',point:[387,210],from:[333,210],start:3.5,end:4.2,until:5.5,reading:'close front rounded',front:true},
          {id:'u',point:[1067,210],from:[387,210],start:5.5,end:7,until:8.4,reading:'close back rounded',front:false},
          {id:'a',point:[513,540],from:[1067,210],start:8.4,end:10.2,until:11.6,reading:'open front unrounded',front:true},
          {id:'ɶ',point:[567,540],from:[513,540],start:11.6,end:12.3,until:14.4,reading:'open front rounded',front:true}
        ];
        const strength=s=>F.smooth(F.seg(o.clock,s.end,s.end+.3))*(1-F.smooth(F.seg(o.clock,s.until-.3,s.until)));
        const stop=stops.find(s=>o.clock>=s.end&&o.clock<s.until), reading=stop?strength(stop):0;
        for (let i = 0; i < 7; i++) {
          const y = top + i * 55, x = F.lerp(360, 540, i / 6);
          K.path(ctx,{points:[[x, y], [1040, y]],p:F.ease.out(o.p),trim:true,stroke:F.rgba(C.blueLt, i % 2 ? 0.15 : 0.3),width:2,dash:[5, 10],part:H.pathPart});
          H.text(ctx, heights[i], 56, y + 12, o.p, { weight: 400 });
        }
        K.path(ctx,{points:[[360, top], [540, bottom], [1040, bottom], [1040, top], [360, top]],p:F.ease.out(o.p),trim:true,stroke:C.tealLt,part:H.pathPart});
        K.path(ctx,{points:[[680, top], [790, bottom]],p:F.ease.out(o.p),trim:true,stroke:F.rgba(C.blueLt, 0.35),width:2,part:H.pathPart});
        ['Front', 'Central', 'Back'].forEach((s, i) => R.part(ctx,String(s),'group',()=> (H.text(ctx, s, [360, 710, 1040][i], 165, o.p, { align: 'center' }))));
        if(reading>0)R.part(ctx,stop.id,'group',()=>{
          // Paint behind the symbols: the lit row and side intersect at the
          // reference position, shared by the unrounded/rounded pair.
          const y=stop.point[1], left=F.lerp(360,540,(y-top)/(bottom-top));
          ctx.save();ctx.globalAlpha*=reading;
          K.path(ctx,{points:[[left,y],[1040,y]],p:F.ease.out(1),trim:true,stroke:C.amberCore,width:4,part:H.pathPart});
          K.path(ctx,{points:stop.front?[[360,top],[540,bottom]]:[[1040,top],[1040,bottom]],p:F.ease.out(1),trim:true,stroke:C.amberCore,width:4,part:H.pathPart});
          ctx.restore();
        });
        const data = (Array.isArray(o.vowels) ? o.vowels : vowels).filter((v) => v && Number.isFinite(v.x) && Number.isFinite(v.y) && typeof v.symbol === 'string');
        data.forEach((v, i) => R.part(ctx,String(v.id),'group',()=> (H.item(ctx, o, i, data.length, v.x, v.y, (q) => {
          const hi = K.hot(o.highlight,{id:v.id});
          H.dot(ctx, 0, 0, 24, C.navy);
          if (hi) {
            R.leaf(ctx,String("glow"),'mark',()=> (F.glow(ctx, 0, 0, 38, C.amber, hi * (0.22 + 0.05 * Math.sin(o.t * 3)))));
            ctx.strokeStyle = C.coral; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 25, 0, F.TAU); R.leaf(ctx,String("shape"),'region',()=> (ctx.stroke()));
          }
          H.text(ctx, v.symbol, 0, 14, q, { size: 42, align: 'center', color: hi ? C.amberCore : stop&&stop.id===v.id?F.mixHex(C.text,C.amberCore,reading):C.text });
        }))));
        // Coordinate lookup: rounding, frontness, then height. This cursor is
        // a reference-map lookup, not a measured tongue trajectory.
        stops.forEach(s=>R.part(ctx,s.id,'group',()=>{
          (Number.isFinite(o.clock) && window.EXPLAIN.motion.mover(ctx,o.clock,{start:s.start,end:s.end,sample:H.deliverySample(ctx,s.start,s.end,[s.from,s.point],undefined)}));
          (Number.isFinite(o.clock) && window.EXPLAIN.motion.arrival(ctx,F.seg(o.clock,s.end,(s.end)+.3),[s.point[0]-29,s.point[1]-29,58,58]));
          H.receipt(ctx,o.clock,s.end,s.point[0]-20,s.point[1]+25,40);
        }));
        // Reuse the annotation band; no pill obscures the complete vowel map.
        // The pair explanation returns smoothly, exactly as authored, at rest.
        ctx.save();ctx.globalAlpha*=1-reading;
        K.callout(ctx,{text:'In pairs: unrounded left · rounded right',x:540,y:568,lx:260,ly:621,p:o.p,t:o.t,labels:o.labels,color:C.tealLt,part:{id:'callout',kind:'label',mode:'leaf'}});
        ctx.restore();
        if(reading>0 && o.labels)R.part(ctx,stop.id,'group',()=>{
          ctx.save();ctx.font=F.font(36);
          const width=ctx.measureText(stop.reading).width+32, x=640, y=605;
          ctx.fillStyle=C.amber;ctx.strokeStyle=C.amberCore;ctx.lineWidth=1.5;
          ctx.beginPath();F.rrect(ctx,x-width*reading/2,y-23*reading,width*reading,46*reading,23*reading);
          ctx.fill();ctx.stroke();ctx.clip();
          F.label(ctx,stop.reading,x,y+12,1,{size:36,align:'center',color:C.ink,shadow:false});
          ctx.restore();
        });
        H.note(ctx, o, 'Reference qualities; a language uses its own vowel inventory.');
      }
    });
  }
  K.register('sounds',{ draw, vowels, columns, rows });
})();
