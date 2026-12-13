/* EXPLAIN.stringsBranes.draw(ctx,V,{p,t,alpha,labels,highlight,
   mode:'strings'|'dimensions',parts,only,except}). A D2-brane schematic with
   an open string ending on it and a closed string in the surrounding bulk;
   or p-brane dimensionality (0 point,1 curve,2 sheet). Not a claim our universe
   is a brane. Open-string endpoints stay on the drawn brane. t oscillates an
   illustrative transverse mode; no physical speed. Parts in strings mode:
   brane/{surface,grid,label}, open-string/{curve,end-left,end-right,label},
   bulk/{closed-string,label}; dimensions: brane-0/1/2. Plus title,note,status. */
(function () {
  'use strict';
  const EX = window.EXPLAIN, F = window.FLAT, C = F.C, K = EX.stringsKit,H=EX.kit;
  function sheet(ctx, q, x, y, w, h) {
    K.polygon(ctx, q, [[x, y + h], [x + w * 0.25, y], [x + w, y], [x + w * 0.75, y + h]], C.tealDk);
  }
  function draw(ctx, V, o = {}) {
    K.stage(ctx, V, o, s => {
      const dimensions = o.mode === 'dimensions';
      K.title(ctx, s, 'Branes: extended objects', dimensions ? 'A p-brane has p spatial dimensions; time is additional' :
        'Open strings can have endpoints attached to D-branes');
      if (dimensions) {
        ['Point', 'Curve', 'Sheet'].forEach((word, i) => K.part(ctx, s, 'brane-' + i, 'card', q => {
          const x = 56 + i * 402, cx = x + 182;
          K.box(ctx, q, x, 181, 364, 373);
          K.content(ctx, q, 'name', i + '-brane', cx, 236, { size: 42, align: 'center' });
          K.part(ctx, q, 'shape', 'region', r => {
            if (!i) K.dot(ctx, r, cx, 357, 12, C.tealLt);
            else if (i === 1) {
              const pts = Array.from({ length: 61 }, (_, j) => [cx - 130 + j * 260 / 60, 357 + 28 * Math.sin(j / 60 * Math.PI) * Math.cos(s.t)]);
              K.line(ctx, r, pts, C.tealLt, 7);
            } else sheet(ctx, r, x + 45, 304, 275, 108);
          });
          K.content(ctx, q, 'description', word, cx, 495, { align: 'center' });
        }, i, 3));
        K.note(ctx, s, 'Dimension examples; thickness is drawn for visibility.');
      } else {
        K.part(ctx, s, 'brane', 'region', q => {
          K.part(ctx, q, 'surface', 'region', r => sheet(ctx, r, 72, 376, 684, 170));
          K.part(ctx, q, 'grid', 'mark', r => {
            for (let i = 1; i < 5; i++) {
              const u = i / 5;
              K.line(ctx, r, [[72 + 171 * (1 - u), 376 + 170 * u], [756 - 171 * u, 376 + 170 * u]], C.teal, 2);
            }
          });
          K.label(ctx, q, 'label', 'D2-brane: two spatial dimensions', 56, 595);
        });
        K.part(ctx, s, 'open-string', 'region', q => {
          K.part(ctx, q, 'curve', 'edge', r => {
            const pts = Array.from({ length: 81 }, (_, i) => {
              const u = i / 80;
              return [260 + 330 * u, 445 - 185 * Math.sin(Math.PI * u) + 19 * Math.sin(2 * Math.PI * u) * Math.cos(s.t * 2)];
            });
            K.line(ctx, r, pts, C.amber, 7);
          });
          K.part(ctx, q, 'end-left', 'node', r => K.dot(ctx, r, 260, 445, 9, C.amberCore));
          K.part(ctx, q, 'end-right', 'node', r => K.dot(ctx, r, 590, 445, 9, C.amberCore));
          K.lines(ctx, q, 'label', ['Open string', 'Both ends on the brane'], 80, 179);
        });
        K.part(ctx, s, 'bulk', 'group', q => {
          K.part(ctx, q, 'closed-string', 'region', r => {
            const pts = Array.from({ length: 97 }, (_, i) => {
              const a = i / 96 * F.TAU, rad = 71 + 12 * Math.cos(a * 3) * Math.cos(s.t * 2);
              return [1007 + rad * Math.cos(a), 346 + rad * Math.sin(a)];
            });
            K.line(ctx, r, pts, C.blueLt, 6);
          });
          K.lines(ctx, q, 'label', ['Closed string', 'in the bulk'], 1007, 191, { align: 'center' });
          K.lines(ctx, q, 'meaning', ['Bulk: surrounding', 'higher-dimensional space'], 999, 494, { align: 'center' });
        });
        K.note(ctx, s, 'Schematic; our universe is not known to be a brane.');
      }
      K.status(ctx, s);
    });
  }
  H.register('stringsBranes', { draw });
})();
