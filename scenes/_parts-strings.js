/* Three representative assets x outlined/exploded/pulled-out = nine stills.
   Extractions are diagram editing demonstrations, not physical motion. Notices
   are redrawn full-size after every transformed composition. No film/audio. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, P = EX.parts, K = EX.stringsKit;
  const cases = [
    { name: 'stringsStandardModel', pick: 'leptons/electron', options: { mode: 'particles' } },
    { name: 'stringsModes', pick: 'mode-b', options: { kind: 'closed', phase: 0.4 }, theory: true },
    { name: 'stringsBranes', pick: 'open-string', options: { mode: 'strings' }, theory: true }
  ];
  const modes = ['outlined', 'exploded', 'pulled-out'];
  const frames = cases.flatMap((item, i) => modes.map((mode, j) => ({ frame: i * 3 + j, label: item.name + ' — ' + mode })));
  function invoke(ctx, item, extra = {}) {
    EX[item.name].draw(ctx, { ox: 0, oy: 0, s: 1 }, { p: 1, t: 1.75, labels: true, ...item.options, ...extra });
  }
  window.SCENE = {
    explain: true, fps: 24, duration: 9 / 24, partsCases: cases,
    info: () => ({ kind: 'parts review stills', visualReview: 'pending', frames }),
    draw(ctx, t, frame) {
      const f = F.clamp(Math.floor(Number.isFinite(frame) ? frame : 0), 0, 8), item = cases[Math.floor(f / 3)], mode = f % 3;
      F.ground(ctx, 1280, 720, 1.75, { motes: { n: 16, seed: 42 }, pool: 0.25 });
      // No heading/footer in diagram manipulation. The scene owns review context.
      const exclude = ['title', 'note', 'spin-note', 'idea', 'status'];
      const all = P.capture(c => invoke(c, item)), roots = all.filter(r => r.parent === null && !exclude.includes(r.id));
      if (mode === 0) {
        invoke(ctx, item, { except: exclude });
        P.debug(ctx, all.filter(r => !exclude.includes(r.id) && !exclude.some(id => r.id.startsWith(id + '/'))));
      } else if (mode === 1) {
        const parts = {};
        for (const r of roots) {
          const dx = r.anchor[0] - 640, dy = r.anchor[1] - 365, len = Math.hypot(dx, dy) || 1;
          parts[r.id] = { scale: 0.82, dx: dx / len * 24, dy: dy / len * 24 };
        }
        // A nested particle proves containment as well as whole-group movement.
        if (item.name === 'stringsStandardModel') parts['leptons/electron'] = { dx: 4, dy: -24, rotate: -0.05 };
        invoke(ctx, item, { except: exclude, parts });
      } else {
        const selected = all.find(r => r.id === item.pick);
        if (!selected || selected.box.w <= 0 || selected.box.h <= 0) throw Error('strings missing pull-out: ' + item.pick);
        const rest = {};
        for (const r of roots) rest[r.id] = { scale: 0.47, origin: [0, 0], dx: 30, dy: 156, alpha: 0.38 };
        invoke(ctx, item, { except: [...exclude, item.pick], parts: rest });
        const b = selected.box, scale = Math.min(1.3, 520 / b.w, 380 / b.h);
        invoke(ctx, item, { only: [item.pick], parts: {
          [item.pick]: { scale, dx: 950 - (b.x + b.w / 2), dy: 360 - (b.y + b.h / 2), highlight: 1 }
        } });
        F.text(ctx, item.pick, 950, 600, { size: 36, align: 'center', color: F.C.amberCore });
      }
      F.text(ctx, frames[f].label, 42, 51, { size: 36, color: F.C.amberCore });
      if (item.theory) K.status(ctx, { p: 1, labels: true, hot: 0 }, 'String theory is unconfirmed by experiment.');
      else F.text(ctx, 'Parts demonstration; tile positions carry no physical meaning.', 56, 690, { size: 36, color: F.C.textDim });
    }
  };
})();
