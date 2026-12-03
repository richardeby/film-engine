/* Catalog: the colour presets. Five shepherd coats (one sitting) in front, five horses behind (one
   saddled), three retrievers off to the right. Shot 1 looks at the dogs, shot 2 the horses, shot 3 the retrievers. */
(function () {
  'use strict';
  const dogs = ['shepherd', 'sable', 'black', 'cream', 'red'].map((c, i) => ({ animal: 'dog', name: 'dog-' + c, coat: c, x: -2.6 + i * 1.3, z: 8.2, th: 0.35, seed: i * 3.1, perf: [{ type: i === 3 ? 'sit' : 'hold', pant: i % 2 ? 0.6 : 0, wag: 0.2 }] }));
  const horses = ['bay', 'chestnut', 'grey', 'black', 'palomino'].map((c, i) => ({ animal: 'horse', name: 'horse-' + c, coat: c, x: -7 + i * 3.5, z: 12.5, th: 0.25, seed: i * 2.3, look: { saddled: i === 0 }, perf: [{ type: 'hold' }] }));
  const rets = ['yellow', 'chocolate', 'black'].map((c, i) => ({ animal: 'dog', breed: 'retriever', name: 'ret-' + c, coat: c, x: 10.2 + i * 1.3, z: 8.2, th: 0.35, seed: 7 + i, perf: [{ type: i === 1 ? 'sit' : 'hold', pant: 0.5, wag: 0.3 }] }));
  window.SCENE = FILM.make({
    duration: 3.0,
    set: { name: 'shore-dawn', z0: 16.5, palU: 0.62, posts: false, boats: false, tufts: false },
    cast: dogs.concat(horses, rets),
    shots: [
      { start: 0, end: 1.0, at: 1.0, cam: { x: 0, y: 0.9, z: 2.0, yaw: 0, F: 1150, py: 380 } },
      { start: 1.0, end: 2.0, at: 1.0, cam: { x: 0, y: 1.5, z: 0.5, yaw: 0, F: 1000, py: 330 } },
      { start: 2.0, end: 3.0, at: 1.0, cam: { x: 11.5, y: 0.9, z: 3.2, yaw: 0, F: 1150, py: 380 } },
    ],
  });
})();
