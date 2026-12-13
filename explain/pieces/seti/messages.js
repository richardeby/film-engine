/* EXPLAIN.messages.draw(ctx,V,{p,t,alpha,labels,highlight,mode})
   mode 'arecibo' (default) or 'carried'. Highlights grid, record, plaque.
   Arecibo: exact grid DIMENSIONS ONLY, no invented historical bits.
   Carried: symbolic record/plaque icons, explicitly not facsimiles.
   grid(ctx,x,y,columns,rows,cell,p) is a generic layout helper (no payload).
   No unsupported historical bit array or copied illustration is embedded. */
(function () {
  'use strict';
  
  const F = window.FLAT, EX = window.EXPLAIN,K=EX.kit,Q=EX.parts, C = F.C, H = EX.seti;
  const {progress:pr,build:bd}=Q;
  const O=H.optionsData;
  function grid(ctx, x, y, columns, rows, cell, p = 1) { return K.scope(ctx,{...O.region,id:"message-grid"},() => {
    columns = F.clamp(Math.floor(K.number(columns,{fallback:23})), 1, 100);
    rows = F.clamp(Math.floor(K.number(rows,{fallback:73})), 1, 100);
    cell = F.clamp(K.number(cell,{fallback:6}), 1, 20);
    const n = Math.floor(rows * F.ease.out(K.number(p,O.n0)));
    for (let r = 0; r < n; r++) for (let c = 0; c < columns; c++) { K.scope(ctx,{...O.region,id:"detail-" + c},() => {
      ctx.fillStyle = F.rgba(C.tealLt, 0.22); ctx.fillRect(x + c * cell, y + r * cell, cell - 1, cell - 1);
    }); }
  }); }
  function draw(ctx, V, input = {}) {
    const o = K.state({...input,p:pr(input.p || bd(input.p))},{labels:'boolean'}); return K.view(ctx,{view:V,alpha:o.alpha,skip:pr(o.p || bd(o.p))<=0||o.alpha<=0},()=>{
    if (o.mode === 'carried') {
      K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'Messages carried into space', 'Physical artifacts aboard spacecraft')));
      K.scope(ctx,{...O.region,id:"record"},() => (H.item(ctx, o, 0, 2, 340, 320, () => {
        K.marker(ctx,{x:0,y:0,rx:116,fill:F.rgba(C.amber,1),isolate:false,part:O.circle});
        for (let r = 35; r <= 108; r += 8) K.marker(ctx,{x:0,y:0,rx:r,fill:null,isolate:false,stroke:F.rgba(C.ink,0.22),width:2,part:{...O.region,id:"ring-" + r}});
        K.marker(ctx,{x:0,y:0,rx:27,fill:F.rgba(C.amberCore,1),isolate:false,part:O.circle}); K.marker(ctx,{x:0,y:0,rx:7,fill:F.rgba(C.ink,1),isolate:false,part:O.circle});
        if (H.hot(o,'record')) K.marker(ctx,{x:0,y:0,rx:126,fill:null,isolate:false,stroke:F.rgba(C.coral,1),part:O.ring});
      })));
      K.scope(ctx,{...O.region,id:"plaque"},() => (H.item(ctx, o, 1, 2, 935, 320, () => {
        K.box(ctx,{x:-160,y:-104,w:320,h:208,fill:F.rgba(C.amber,1),radius:22,isolate:false,part:O.box});
        // Generic etched human figures only: not a reconstruction of the artwork.
        [-60, 50].forEach((x, i) => { return K.scope(ctx,{...O.region,id:"human-" + i},() => {
          K.marker(ctx,{x,y:-48,rx:14,fill:F.rgba(C.ink,0.75),isolate:false,part:O.circle});
          K.path(ctx,{...O.path29,points:[[x, -26], [x, 33], [x - 20, 76]]});
          K.path(ctx,{...O.path29,points:[[x, 33], [x + 20, 76]]});
          K.path(ctx,{...O.path29,points:[[x - 26, i ? 9 : -47], [x, -8], [x + 27, 12]]});
        }); });
        if (H.hot(o,'plaque')) K.path(ctx,{points:[[-160, 114], [160, 114]],stroke:F.rgba(C.coral,1),width:4,part:O.line});
      })));
      K.scope(ctx,{...O.ref,id:'record'},() => (H.callout(ctx, o, 'record', 340, 350, 100, 485, 'Voyager Golden Record', '1977 • sounds and images')));
      K.scope(ctx,{...O.ref,id:'plaque'},() => (H.callout(ctx, o, 'plaque', 935, 350, 760, 485, 'Pioneer plaques', 'Pioneer 10 and 11')));
      K.scope(ctx,{...O.label,id:"Launched 1972 and 1973"},() => (H.label(ctx, o, 'Launched 1972 and 1973', 935, 604, { align: 'center' })));
      K.scope(ctx,{...O.label,id:"Symbolic icons, not facsimiles • carried, not broadcast"},() => (H.note(ctx, o, 'Symbolic icons, not facsimiles • carried, not broadcast')));
    } else {
      K.scope(ctx,O.heading,() => (H.heading(ctx, o, 'The Arecibo message', '1974 • a radio transmission')));
      K.scope(ctx,{...O.region,id:"message"},() => (H.item(ctx, o, 0, 2, 170, 174, q => grid(ctx, 0, 0, 23, 73, 6, q))));
      K.scope(ctx,{...O.ref,id:'grid'},() => (H.callout(ctx, o, 'grid', 306, 330, 480, 220, '1,679 bits', '23 × 73 = 1,679')));
      K.scope(ctx,{...O.label,id:"23 columns"},() => (H.content(ctx, o, '23 columns', 240, 654, { align: 'center' })));
      K.scope(ctx,{...O.label,id:"73 rows"},() => (H.content(ctx, o, '73 rows', 350, 422)));
      K.scope(ctx,{...O.label,id:"A grid can turn bits into a picture"},() => (H.label(ctx, o, 'A grid can turn bits into a picture', 520, 420)));
      K.scope(ctx,{...O.label,id:"Layout only"},() => (H.label(ctx, o, 'Layout only', 520, 510, { color: C.amber })));
      K.scope(ctx,{...O.label,id:"Original bit pattern not reproduced"},() => (H.label(ctx, o, 'Original bit pattern not reproduced', 520, 565)));
      K.scope(ctx,{...O.label,id:"Grid positions only; these are not transmitted zeroes."},() => (H.note(ctx, o, 'Grid positions only; these are not transmitted zeroes.')));
    }
    });
  }
  K.register('messages',{ draw, grid });
})();
