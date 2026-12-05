/* FIGURE attention demo, 56 beats from hook 1. No text or facial features.
   index.html?scene=musicvideo-aim  |  Numeric scene data: AIM_DEMO.frame(relativeBeat).
   Requires perform.js and aim.js. Choreography uses only the relative beat. */
(function () {
  'use strict';
  const START = 363 / 24, BEATS = 56;
  // High-left, low-middle, high-right: distinct pointing silhouettes at phone size.
  // Dot centres sit a radius clear of the board's front face (z = -0.3625).
  const boards = [[0.1, 1.25, -0.3], [0.75, 0.38, -0.3], [1.4, 1.25, -0.3]];
  function place(F, pose, x, z, yaw) {
    const p = F.complete(pose), V = F.U.v, at = q => V.add(V.rotY(q, yaw), [x, 0, z]);
    const r = at([p.root.x, p.root.y, p.root.z]);
    p.root = { ...p.root, x: r[0], y: r[1], z: r[2], yaw: (p.root.yaw || 0) + yaw };
    for (const k of ['legL', 'legR', 'armL', 'armR']) {
      p[k] = { ...p[k] };
      if (p[k].ik && (p[k].from || (k[0] === 'a' ? 'chest' : 'floor')) === 'floor') p[k].ik = at(p[k].ik);
      if (k[0] === 'l' && Number.isFinite(p[k].yaw)) p[k].yaw += yaw;
    }
    p.props = null; // The scene owns its board and single ball.
    return p;
  }
  const style = (shirt, skin, hairStyle) => ({ shirt, pants: '#243454', skin, hair: '#251d32', hairStyle, shoes: '#fff1d7', rim: '#ffc688', shade: '#162748', size: 1 });
  const looks = [style('#27b6ad', '#c98a6a', 'bun'), style('#ec7c83', '#8a5a44', 'crop'), style('#7c74d8', '#e0a680', 'short')];
  function base(F, move, beat, x, z, yaw, opts) {
    return place(F, F.pose(move, beat / F.moves[move].beats, opts), x, z, yaw);
  }
  const trackCache = new WeakMap();
  function conversation(F) {
    if (trackCache.has(F)) return trackCache.get(F);
    let speaker, listener;
    const head = track => beat => F.headTarget(track.raw(beat)).map(v => v * track.size);
    speaker = F.track([
      { move: 'talkhands', beats: 16, look: 'partner', aimEase: 1, aimWeight: 0.9 }
    ], { start: { at: [-0.6, 0], face: 0.25 }, targets: { partner: beat => head(listener)(beat) } });
    listener = F.track([
      { move: 'idle', beats: 8, look: 'partner', aimEase: 0.5, aimWeight: 0.85 },
      { move: 'nodyes', beats: 8, look: 'partner', aimEase: 0.5, aimWeight: 0.85 }
    ], { start: { at: [0.6, 0], face: Math.PI - 0.25 }, targets: { partner: head(speaker) } });
    const tracks = { speaker, listener };
    trackCache.set(F, tracks);
    return tracks;
  }
  // Six-beat passes: transfer 0..1, windup 1..2, flight 2..4, absorb 4..5, hold 5..6.
  // Preserve the moves' arms and step; the scene owns the single ball prop.
  function passPose(F, throwing, k, x, yaw) {
    const U = F.U, move = (name, u) => F.pose(name, u);
    let p;
    if (throwing) {
      p = k < 1
        ? F.performMix(move('catchball', 0.34), move('throwball', 0), U.smooth(k))
        : move('throwball', U.clamp((k - 1) / 4));
    } else {
      p = k < 2
        ? F.performMix(move('throwball', 0), move('catchball', 0), U.smooth(k / 2))
        : move('catchball', k < 4 ? (k - 2) / 8 : 0.25 + 0.09 * U.smooth(k - 4));
    }
    return place(F, p, x, 0.35, yaw);
  }
  const catchCentre = (F, pose) => {
    const R = F.solve(pose);
    return F.U.v.lerp(R.armL.hand, R.armR.hand, 0.5);
  };
  function carriedBall(F, pose, k) {
    const R = F.solve(pose), V = F.U.v;
    // Cradle to one-hand grip: keep the ball against the right hand as the left lets go.
    return V.addk(R.armR.hand, V.norm(V.sub(R.armL.hand, R.armR.hand)),
      0.047 * (1 - F.U.smooth(k)));
  }
  const spectators = [
    [-1.72, -0.85], [-0.12, -0.98], [1.48, -0.88],
    [-0.96, -1.72], [0.69, -1.85], [2.19, -1.65]
  ];
  window.AIM_DEMO = {
    beats: BEATS, start: START,
    tracks: () => conversation(window.FIGURE),
    view: section => section === 'teacher'
      ? { x: 510, y: 640, h: 430, angle: 0.75, tilt: 0.19, follow: false }
      : ({ x: section === 'ball' ? 585 : 600, y: 595, h: section === 'ball' ? 235 : 350,
      angle: section === 'teacher' ? 0.75 : 0, tilt: 0.19, follow: false }),
    frame(beat) {
      const F = window.FIGURE, U = F.U, V = U.v, b = U.clamp(beat, 0, BEATS);
      if (b < 16) {
        const target = b < 4 ? boards[0] : b < 5 ? V.lerp(boards[0], boards[1], U.smooth(b - 4))
          : b < 8 ? boards[1] : b < 9 ? V.lerp(boards[1], boards[2], U.smooth(b - 8)) : boards[2];
        const teacher = base(F, 'idle', b, -0.25, 0.3, -1.05);
        const pose = F.aim(() => teacher, { look: target, point: { side: 'R', target }, from: 0, to: 16, ease: 1 })(0, { beat: b });
        const props = [
          // One backdrop, painted supports -> board -> surface dots, then the teacher.
          { type: 'bar', a: [0.04, 0, -0.4], b: [0.04, 0.8, -0.4], r: 0.018, col: '#9db3b8' },
          { type: 'bar', a: [1.46, 0, -0.4], b: [1.46, 0.8, -0.4], r: 0.018, col: '#9db3b8' },
          { type: 'box', at: [0.75, 0.8, -0.39], size: [1.7, 1.16, 0.055], col: '#245966', top: '#4b9299' },
          ...boards.map((at, i) => ({ type: 'ball', at, r: 0.05, col: ['#ffd16a', '#f792ad', '#91d9e8'][i] }))
        ];
        return { section: 'teacher', actors: [{ pose, style: looks[0] }], props, target };
      }
      if (b < 32) {
        const t = b - 16, { speaker, listener } = conversation(F);
        return { section: 'conversation', actors: [
          { pose: speaker.pose(t), style: looks[1] },
          { pose: listener.pose(t), style: looks[2] }
        ], props: [] };
      }
      const t = Math.min(b - 32, 24), leg = Math.min(3, Math.floor(t / 6)), k = t - leg * 6;
      const forward = leg % 2 === 0, sx = forward ? -1.3 : 1.3, rx = -sx;
      const sy = forward ? 0 : Math.PI, ry = forward ? Math.PI : 0;
      const thrower = passPose(F, true, k, sx, sy), receiver = passPose(F, false, k, rx, ry);
      const from = F.solve(passPose(F, true, 2, sx, sy)).armR.hand;
      const to = catchCentre(F, passPose(F, false, 4, rx, ry));
      let ball;
      if (k <= 2) ball = carriedBall(F, thrower, k);
      else if (k >= 4) ball = catchCentre(F, receiver);
      else {
        const u = (k - 2) / 2;
        ball = V.lerp(from, to, u);
        ball[1] += 2.8 * u * (1 - u);
      }
      // Head-only attention preserves the authored throw/catch hand contacts.
      let a = forward ? thrower : receiver, c = forward ? receiver : thrower;
      a = F.lookAt(a, ball, { body: 0 }); c = F.lookAt(c, ball, { body: 0 });
      const actors = [{ pose: a, style: looks[0] }, { pose: c, style: looks[1] }];
      for (let i = 0; i < 6; i++) {
        const [x, z] = spectators[i];
        const p = base(F, i % 2 ? 'bounce' : 'idle', t + i * 0.25, x, z, Math.PI / 2);
        actors.push({ pose: F.lookAt(p, ball), style: { ...looks[i % 3], shirt: ['#56bfae', '#e49d56', '#9d86d4', '#e47d9b', '#6aa6d8', '#a5b85b'][i] } });
      }
      return { section: 'ball', actors, props: [{ type: 'ball', at: ball, r: 0.047, col: '#ffd16a', hi: '#fff5c2' }], target: ball,
        pass: { leg, k, forward, release: 32 + leg * 6 + 2, catch: 32 + leg * 6 + 4 } };
    }
  };
  if (typeof document === 'undefined') return;
  window.AP_DEFER_SCENE = true;
  const load = src => new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = src; s.onload = ok;
    s.onerror = () => no(new Error('musicvideo-aim: could not load ' + src)); document.body.appendChild(s);
  });
  let beat0 = 0;
  const sc = window.SCENE = {
    explain: true, fps: 24, duration: 1,
    async prepare() {
      await load('scenes/musicvideo/song.js'); await window.AP.load();
      await load('scenes/musicvideo/figure.js'); await load('scenes/musicvideo/pair.js');
      await load('scenes/musicvideo/crowd.js'); await load('scenes/musicvideo/perform.js');
      await load('scenes/musicvideo/aim.js');
      await window.FIGURE.load();
      conversation(window.FIGURE);
      const T = window.AP.T;
      while (beat0 + 1 < T.beats.length && T.beats[beat0 + 1] <= START + 0.02) beat0++;
      sc.duration = (T.beats[beat0 + BEATS] || START + BEATS * T.beat_period) - START;
    },
    draw(ctx, t, frame) {
      const F = window.FIGURE, AP = window.AP, ft = START + t;
      const b = AP.context(ft, AP.shotAt(ft), frame), data = window.AIM_DEMO.frame(F.beatPos(b) - beat0);
      const view = window.AIM_DEMO.view(data.section), h = view.h;
      const cam = F.stageCam(view), S = F.style(looks[0]);
      ctx.fillStyle = '#152541'; ctx.fillRect(0, 0, 1280, 720);
      ctx.fillStyle = '#203858'; ctx.fillRect(0, 520, 1280, 200);
      // Floor marks make the unchanged stance readable; no labels or facial features.
      for (let x = -3; x <= 3; x += 0.5) {
        const a = cam([x, 0, -2.5]), z = cam([x, 0, 1]);
        ctx.strokeStyle = '#304765'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(z[0], z[1]); ctx.stroke();
      }
      const items = data.actors.map(a => ({ depth: cam([a.pose.root.x, 0.6, a.pose.root.z])[2], draw: () => F.draw(ctx, a.pose, a.style, view) }));
      const backdrop = [];
      for (const prop of data.props) {
        const at = prop.at || prop.a, project = p => cam(p);
        project.view = F.view(view); project.dir = d => { const a = cam([0, 0, 0]), b = cam(d); return b.slice(0, 3).map((v, i) => v - a[i]); };
        const X = { p: project, px: h, S, ro: [0, 0] };
        const item = { depth: cam(at)[2], draw: () => F.PROPS[prop.type].draw(ctx, prop, X, 'fill') };
        if (data.section === 'teacher') backdrop.push(item); else items.push(item);
      }
      // A wide board cannot depth-sort its attached dots against its centre: in the
      // three-quarter view that painted the yellow dot first, then covered it.
      // Keep this ordered backdrop together; other sections retain their depth sort.
      backdrop.forEach(item => item.draw());
      items.sort((a, b) => b.depth - a.depth).forEach(item => item.draw());
    },
    info() { return { source: 'scenes/musicvideo-aim.js', total: sc.duration, test: { from: START }, beats: BEATS,
      segments: [{ beats: [0, 16], scene: 'teacher' }, { beats: [16, 32], scene: 'conversation' }, { beats: [32, 56], scene: 'ball' }] }; }
  };
})();
