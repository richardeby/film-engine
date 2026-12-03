/* [enginefilm-lab] font-loading probe: can a FontFace load a relative .woff2 over file:// in the render browser? */
(function () {
  let status = 'not started', err = '';
  const face = new FontFace('BP Probe', 'url(explain/blueprint/fonts/RedHatDisplay-Bold.woff2)', { weight: '700' });
  window.SCENE = {
    explain: true, fps: 24, duration: 1,
    prepare: () => face.load().then((f) => { document.fonts.add(f); status = 'loaded'; }, (e) => { status = 'failed'; err = String(e); }),
    draw(ctx, t) {
      ctx.fillStyle = '#e4f0f5'; ctx.fillRect(0, 0, 1280, 720);
      ctx.fillStyle = '#0f1a2b';
      ctx.font = '700 64px "BP Probe", serif'; const a = ctx.measureText('I know people.').width;
      ctx.fillText('I know people. Nov 25–29, 2026 ’', 60, 200);
      ctx.font = '700 64px "BP Probe", monospace'; const b = ctx.measureText('I know people.').width;
      ctx.font = '700 64px serif'; const c = ctx.measureText('I know people.').width;
      const dash = ['serif', 'monospace'].map((g) => { ctx.font = '700 64px "BP Probe", ' + g; return ctx.measureText('–’').width.toFixed(2); });
      ctx.font = '400 28px monospace';
      ctx.fillText('status ' + status + ' ' + err.slice(0, 60), 60, 320);
      ctx.fillText('widths probe/serif ' + a.toFixed(2) + '  probe/mono ' + b.toFixed(2) + '  serif ' + c.toFixed(2), 60, 370);
      ctx.fillText('en dash + apostrophe: ' + dash.join(' vs '), 60, 420);
      window.PROBE = { status, err, a, b, c, dash };
    },
  };
})();
