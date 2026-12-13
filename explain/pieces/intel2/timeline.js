/* EXPLAIN.intel2Timeline.draw(ctx, V, {p,t,labels,highlight,alpha,
     start=1945,end=1992,events=EVENTS,title,subtitle,note}).
   Reusable date-proportional timeline. EVENTS contains explicit callout slots;
   custom events (max 6) use {id,year,text,sub,lx,ly,side}. See FACTS-INTEL2.md. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, H = EX.intel2,K=EX.kit;
  const EVENTS = [
    { id: 'wwii', year: 1945, text: '1945', sub: 'WWII ends', lx: 60, ly: 215 },
    { id: 'venona', year: 1946, text: '1946 · Venona', sub: 'First breaks', lx: 220, ly: 490 },
    { id: 'u2', year: 1960 + 121 / 366, text: '1960 · U-2', sub: 'Shot down over USSR', lx: 415, ly: 215 },
    { id: 'cuba', year: 1962 + 286 / 365, text: '1962 · Cuba', sub: 'Photo evidence', lx: 700, ly: 490 },
    { id: 'ussr', year: 1991 + 359 / 365, text: '1991', sub: 'USSR dissolves', lx: 1210, ly: 215, side: 'left' },
  ];
  function draw(ctx, V, o) {
    H.scene(ctx, V, o, s => {
      H.heading(ctx, s, s.title || 'Cold War intelligence', s.subtitle || 'Selected events · 1945–1991');
      // 1992 is the boundary immediately after the full 1991 calendar year.
      H.timeline(ctx, s, K.num(s.start, 1945), K.num(s.end, 1992), Array.isArray(s.events) ? s.events : EVENTS);
      H.note(ctx, s, s.note || 'Venona began in 1943; its first breaks came in 1946.');
    });
  }
  EX.intel2Timeline = { draw, EVENTS }; window.EXPLAIN.parts.attach(EX.intel2Timeline,'intel2Timeline'); EX.pieces.intel2Timeline = EX.intel2Timeline;
})();
