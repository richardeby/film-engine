/* [closeup-lab] Faces test: four different people in a close row on the beach at dawn (backlit),
   each running through the expressions, one per second:
   0.5 neutral, 1.5 fear, 2.5 anger, 3.5 grief, 4.5 resolve, 5.5 smile, 6.5 surprise.
   ?scene=cu-faces&set=neon puts them on the neon street (one in a hood). Frame f = 24 * t. */
(function () {
  'use strict';
  const q = new URLSearchParams(location.search);
  const neon = q.get('set') === 'neon';
  const order = ['neutral', 'fear', 'anger', 'grief', 'resolve', 'smile', 'surprise'];
  const keys = [];
  order.forEach((e, i) => { keys.push([i + 0.15, e]); keys.push([i + 0.85, e]); });
  const face = (o) => Object.assign({ expr: keys, blink: false, gaze: 'camera' }, o);
  const people = [
    { name: 'p1', x: -0.75, look: { skin: '#e6b898', hair: '#5a3a22', hairStyle: 'short', top: '#4a5a6a', face: face({ age: 0.1, shape: { jaw: 1.05 } }) } },
    { name: 'p2', x: -0.25, look: { skin: '#43240f', hair: '#120c0a', hairStyle: 'crop', top: '#7a4a2a', face: face({ age: 0.55, beard: 'short', shape: { jaw: 1.1, nose: 1.1 } }) } },
    { name: 'p3', x: 0.25, look: { skin: '#c08a60', hair: '#1a1210', hairStyle: 'long', top: '#6a2a30', face: face({ age: -0.2, shape: { jaw: 0.9, chin: 0.9, eyes: 1.08, lips: 1.15 } }) } },
    { name: 'p4', x: 0.75, look: { skin: '#a87048', hair: '#2a2420', hairStyle: 'short', top: '#3a4a3a', face: face({ age: 0.95, shape: { long: 1.06, nose: 1.15, noseLen: 1.1 } }) } },
  ];
  const cast = people.map((p, i) => ({ name: p.name, costume: neon ? 'street' : undefined, body: { height: 1.74 }, x: p.x, z: 1.65, th: -Math.PI / 2 + (i - 1.5) * 0.08,
    look: Object.assign({ legs: '#3a3038', sleeves: 'long' }, neon ? { garment: i === 1 ? 'hoodie' : 'jacket', hood: i === 1 ? '#3a4656' : undefined } : {}, p.look) }));
  window.SCENE = FILM.make({
    duration: 7.2,
    set: neon ? { name: 'neon-street' } : { name: 'shore-dawn', z0: 14.5, palU: 0.62, posts: false, tuftZ0: 4, tuftZ1: 12 },
    cast,
    shots: [{ closeups: true, start: 0, end: 7.2, at: 0, cam: { x: 0, y: 1.62, z: 0, yaw: 0, F: 1100, py: 330 } }],
  });
})();
