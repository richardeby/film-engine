/* EXPLAIN.naturalSelection.draw(ctx, V, {p,t,labels,highlight,stage:0..3}).
   A four-stage hypothetical beetle example: variation, selection, inheritance,
   later generations. stage continuously reveals each next panel, never changes
   an individual's colour. Default stage=3. highlight: variation|selection|
   inheritance|time. snapshots() exposes exact illustrative counts. */
(function () {
  'use strict';
  const F = window.FLAT, C = F.C, H = window.EXPLAIN.bio2,K=window.EXPLAIN.kit;
  const DATA = [
    { id: 'variation', label: '1  Variation', light: 6, dark: 6, caption: '6 light : 6 dark' },
    { id: 'selection', label: '2  Selection', light: 2, dark: 6, caption: '2 light : 6 dark' },
    { id: 'inheritance', label: '3  Inheritance', light: 3, dark: 9, caption: '3 light : 9 dark' },
    { id: 'time', label: '4  Over time', light: 1, dark: 11, caption: '1 light : 11 dark' },
  ];
  function draw(ctx, V, options = {}) {
    H.draw(ctx, V, options, (o) => {
      const time = K.number(o.t, { min: 0, max: 16 }), M = window.EXPLAIN.motion;
      // Keep the complete plate still. These are successive populations, not
      // individuals changing colour; each arrival causes one loss or birth.
      o = { ...o, p: 1, t: 16, stage:3 };
      const beats = [
        { k:1, i:2, start:1.2, at:2.5, path:[[260,303],[300,303],[300,388],[342,388],[367,388],[367,269],[568,269],[568,303]] },
        { k:1, i:3, start:2.9, at:3.6, path:[[568,303],[568,337],[404,337],[404,371]] },
        { k:1, i:4, start:4.0, at:4.7, path:[[404,371],[486,371]] },
        { k:1, i:5, start:5.1, at:5.8, path:[[486,371],[568,371]] },
        { k:2, i:2, start:6.2, at:7.6, path:[[486,303],[614,303],[614,388],[650,388],[675,388],[675,269],[876,269],[876,303]] },
        { k:2, i:9, start:8.0, at:8.6, path:[[712,371],[745,405],[745,473],[712,507]] },
        { k:2, i:10, start:9.0, at:9.6, path:[[794,371],[827,405],[827,473],[794,507]] },
        { k:2, i:11, start:10.0, at:10.6, path:[[876,371],[903,405],[903,473],[876,507]] },
        { k:3, i:8, start:11.0, at:12.2, path:[[876,507],[922,507],[922,388],[958,388],[983,388],[983,405],[1184,405],[1184,439]] },
        { k:3, i:9, start:12.6, at:13.0, path:[[1020,371],[1053,405],[1053,473],[1020,507]] },
        { k:3, i:10, start:13.4, at:13.8, path:[[1102,371],[1135,405],[1135,473],[1102,507]] },
        { k:3, i:11, start:14.2, at:14.6, path:[[1184,371],[1211,405],[1211,473],[1184,507]] },
      ];
      const stage = F.clamp(K.num(o.stage, 3), 0, 3);
      window.EXPLAIN.parts.leaf(ctx, "title", 'title', () => (H.title(ctx, o, 'Natural selection', 'Heritable colour variation in a hypothetical beetle population')));
      DATA.forEach((d, k) => { return window.EXPLAIN.parts.part(ctx, d.id, 'group', () => {
        const q = k === 0 ? 1 : F.clamp(stage - k + 1), p = H.build(o, k, 4) * q;
        const x = 48 + k * 308, a = Object.assign({}, o, { p });
        // Descendant totals are computed from the births, never a premature
        // claim that the unfinished population already has its final ratio.
        const births=beats.filter(b=>b.k===k);
        const light=d.light-births.filter(b=>b.i<d.light).reduce((n,b)=>n+1-F.smooth(F.seg(time,b.at,b.at+.4)),0);
        const dark=d.dark-births.filter(b=>b.i>=d.light).reduce((n,b)=>n+1-F.smooth(F.seg(time,b.at,b.at+.4)),0);
        const caption=k<2?d.caption:Math.round(light)+' light : '+Math.round(dark)+' dark';
        window.EXPLAIN.parts.leaf(ctx, d.id, 'group', () => (H.pop(ctx, x + 130, 385, p, () => {
          window.EXPLAIN.parts.leaf(ctx, d.id, 'mark', () => (H.box(ctx, -130, -137, 260, 292, C.navy, H.level(o, d.id) ? C.coral : C.dusk)));
          // Soil marks are decorative; colours represent light/dark variants.
          for (let j = 0; j < 18; j++) window.EXPLAIN.parts.leaf(ctx, "oval", 'mark', () => (H.oval(ctx, -112 + (j % 6) * 44, -116 + Math.floor(j / 6) * 110, 3, 2, C.dusk)));
          for (let i = 0; i < 12; i++) {
            const xx = -82 + (i % 3) * 82, yy = -82 + Math.floor(i / 3) * 68;
            const beat = beats.find(b => b.k === k && b.i === i);
            const growth = beat ? F.smooth(F.seg(time, beat.at, beat.at + .4)) : 1;
            // Survival preserves each individual's original slot and colour.
            if (k === 1 && i >= 2 && i < 6) {
              // Loss marks are results, while all stage rails stay complete.
              window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx - 10 * growth, yy - 10 * growth], [xx + 10 * growth, yy + 10 * growth]], C.textDim, 3)));
              window.EXPLAIN.parts.leaf(ctx, "line", 'edge', () => (H.line(ctx, [[xx - 10 * growth, yy + 10 * growth], [xx + 10 * growth, yy - 10 * growth]], C.textDim, 3)));
            } else {
              const light = k === 1 ? i < 6 : i < d.light;
              window.EXPLAIN.parts.leaf(ctx, "beetle", 'mark', () => (H.beetle(ctx, xx, yy, 0.62 * growth, light ? C.tealLt : C.tealDk, o.t, i)));
            }
          }
        })));
        window.EXPLAIN.parts.leaf(ctx, "label-label", 'label', () => (H.cardName(ctx, a, d.id, x + 130, 255, x, 202, d.label)));
        window.EXPLAIN.parts.leaf(ctx, "label-caption", 'label', () => (H.content(ctx, a, caption, x + 130, 587, { align: 'center' })));
        if (k > 0) window.EXPLAIN.parts.leaf(ctx, "arrow", 'edge', () => (H.arrow(ctx, a, [[x - 39, 388], [x - 14, 388]])));
      }); });
      window.EXPLAIN.parts.leaf(ctx, "label-dark-beetles-survive-better-here-offspring-inherit-colour", 'label', () => (H.note(ctx, o, 'Dark beetles survive better here; offspring inherit colour.', 640)));
      window.EXPLAIN.parts.leaf(ctx, "label-illustrative-counts-generations-replace-one-another-no-recolouri", 'label', () => (H.note(ctx, o, 'Illustrative counts; generations replace one another. No recolouring.')));
      for (const beat of beats) {
        M.mover(ctx, time, { start:beat.start, end:beat.at, path:beat.path });
        const [x,y] = beat.path[beat.path.length - 1];
        M.arrival(ctx, F.seg(time, beat.at, beat.at + .4), { x, y, r:31 });
      }
    });
  }
  K.register('naturalSelection', { draw, snapshots: () => DATA.map((d) => Object.assign({}, d)) });
})();
