/* EXPLAIN.venona.draw(ctx,V,{p,t,labels,highlight,alpha,reveal=0.75,
     mode:'reused'|'unique',title,subtitle}). Conceptual key-reuse comparison,
   no real ciphertext or cryptanalytic procedure. reveal never fills all gaps.
   highlight ids: messages, pad, reading. Unique mode forces recovery to zero. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.intel2, C = F.C,K=EX.kit;
  function draw(ctx, V, o) {
    H.scene(ctx, V, H.mechanism(o), s => {
      const time = s.clock;
      const reused = s.mode !== 'unique', reveal = reused ? K.unit(s.reveal, 0.75) : 0;
      H.heading(ctx, s, s.title || 'Venona · why pad reuse mattered',
        s.subtitle || 'Soviet messages · schematic symbols, not real ciphertext');
      for (let i = 0; i < 2; i++) { const _part717=window.EXPLAIN.parts.begin(ctx,String('message-'+(i+1)),'group');try{
        const y = 270 + i * 200, q = window.EXPLAIN.parts.progress(F.stagger(s.p, i, 3));
        window.EXPLAIN.parts.part(ctx,String("message"),'region',()=> (H.part(ctx, s.p, i, 3, 210, y + 60, () => {
          H.paper(ctx, 80, y, 270, 125);
          for (let j = 0; j < 8; j++) H.box(ctx, 100 + j * 28, y + 86, 17, 17, j % 3 ? C.blue : C.blueLt);
        })));
        window.EXPLAIN.parts.part(ctx,String("pad"),'region',()=> (H.part(ctx, s.p, i + 1, 4, 600, y + 62, () => {
          H.box(ctx, 470, y + 20, 240, 85, C.indigo, H.hit(s.highlight, 'pad') ? C.coral : C.blueLt);
          for (let j = 0; j < 7; j++) {
            const pattern = reused || i === 0 ? j : (j + 3) % 7;
            H.box(ctx, 486 + j * 31, y + 37, 20, 26 + pattern % 3 * 8, pattern % 2 ? C.tealLt : C.blue);
          }
        })));
        H.line(ctx, [[350, y + 62], [460, y + 62]], C.blueLt, 3, F.ease.out(q));
        window.EXPLAIN.parts.leaf(ctx,String("arrow"),'edge',()=> (F.arrow(ctx, [[722, y + 62], [865, y + 62], [892, 405]], q, { color: reused ? C.amber : C.blue, width: 3 })));
        // Retain the authored final trace as stationary context.
        if (reused) H.packet(ctx, [[722, y + 62], [865, y + 62], [892, 405]], s.t, q, i * 0.5);
      }finally{window.EXPLAIN.parts.end(_part717);}}
      window.EXPLAIN.parts.part(ctx,String("reading"),'region',()=> (H.part(ctx, s.p, 2, 3, 1035, 420, () => {
        H.box(ctx, 900, 270, 300, 325, C.indigo, H.hit(s.highlight, 'reading') ? C.coral : C.blueLt);
        for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
          const known = reused && ((i * 3 + j) % 5 < 3) && reveal >= (i + 1) / 7;
          const grow = H.effect(time, 5 + Math.floor(i / 2) * 4, 6 + Math.floor(i / 2) * 4);
          // The complete matrix is always present. Arrivals recover only the
          // existing known fragments; dark gaps remain even after all rounds.
          if (!known || grow < 1) H.box(ctx, 922 + j * 88, 297 + i * 46, 68, 21, C.dusk);
          if (known && grow > 0) {
            ctx.save();ctx.beginPath();ctx.rect(922+j*88,297+i*46,68*grow,21);ctx.clip();
            if(grow<1) H.box(ctx,922+j*88,297+i*46,68,21,C.tealLt);
            ctx.restore();
            if(grow===1) H.box(ctx,922+j*88,297+i*46,68,21,C.tealLt);
          }
        }
      })));
      if (reused) window.EXPLAIN.parts.part(ctx,'reading','region',()=>{
        for(let round=0;round<3;round++){
          const start=2+round*4, row=round%2, y=332+row*200;
          // Compare both matching pad patterns before bringing the relationship
          // to the reading panel. Only one carrier exists in each round.
          EX.motion.mover(ctx,time,{start:start,end:start+3,path:[[350,y],[590,y],[590,532-row*200],[865,532-row*200],[892,405]]});
          EX.motion.arrival(ctx,F.seg(time,start+3,(start+3)+.3),[900,270,300,325]);
        }
      });
      H.nameCall(ctx, s, 'messages', 200, 270, 70, 205, 'Ciphertexts');
      H.nameCall(ctx, s, 'pad', 590, 290, 465, 205, reused ? 'Reused pad' : 'Fresh pads');
      H.nameCall(ctx, s, 'reading', 1020, 270, 902, 205, reused ? 'Partial reading' : 'No reuse link');
      H.note(ctx, s, reused ? 'Reuse exposed relationships; many messages stayed unread.'
        : 'Secure one-time pads: random, secret and never reused.');
    });
  }
  EX.venona = { draw }; window.EXPLAIN.parts.attach(EX.venona,'venona'); EX.pieces.venona = EX.venona;
})();
