/* [closeup-lab] Proof 1: a conversation on the neon street in the rain (5.6 s, four shots).
   Two people stand under the signs on the far sidewalk. Mara (jacket) tells Ivo (hoodie, hood
   up) that they are waiting at the docks tonight, and points off down the street; Ivo's face
   goes from fear to resolve and he answers "Then we go."
     shot 1  0.0-1.5  medium two-shot from the road; she starts to speak, he is afraid
     shot 2  1.5-2.9  close-up on her (she speaks and points down the street)
     shot 3  2.9-4.6  reverse close-up on him: fear turns to resolve, and he answers
     shot 4  4.6-5.6  close-up on her again: she takes it in (a small nod)
   The face (engine/face.js) and the hands (engine/hands.js) switch on by size: in the two-shot
   the faces are already painted (head about 50 px high), the close-ups get the full detail. */
(function () {
  'use strict';
  const M = MOVES;
  const Z = 10.35;
  const headA = [-0.3, 1.6, Z - 0.42], headB = [0.3, 1.62, Z - 0.42];   // eyelines cheated a little toward the close-up cameras
  const mara = { name: 'mara', costume: 'street', reflect: true, body: { height: 1.68 }, x: -0.42, z: Z, th: -0.32,
    look: { garment: 'jacket', top: '#4a3a3a', shirt: '#8c8476', legs: '#26262e', skin: '#c08a60', hair: '#1a1210', hairStyle: 'tail',
      face: { age: 0.2, shape: { jaw: 0.92, chin: 0.95, lips: 1.1 },
        expr: [[0, { resolve: 0.6, fear: 0.25 }], [2.6, { resolve: 0.8, anger: 0.2 }], [4.7, { resolve: 0.5, grief: 0.3 }], [5.3, { resolve: 0.7, smile: 0.15 }]],
        say: [{ t: 0.3, text: 'They are waiting at the docks. Tonight.', rate: 14 }], blink: [1.15, 3.55, 5.0] } },
    perf: M.seq(
      M.idle({ dur: 1.25, over: { lookW: 1, lookAt: headB } }),
      M.point({ at: [7.5, 1.4, 9.0], dur: 0.9 }),
      M.idle({ dur: 1.1, over: { lookW: 1, lookAt: headB } }),
      M.idle({ dur: 2.0, over: { lookW: 1, lookAt: headB, nod: (t) => 0.06 * SE.smooth(4.9, 5.2, t) * (1 - SE.smooth(5.25, 5.55, t)) } })) };
  const ivo = { name: 'ivo', costume: 'street', reflect: true, body: { height: 1.78 }, x: 0.44, z: Z, th: Math.PI + 0.32,
    look: { garment: 'hoodie', top: '#3a4656', hood: '#3a4656', legs: '#26262c', feet: '#cfcac0', skin: '#6a4028', hair: '#120c0a',
      face: { age: 0.25, beard: 'stubble', shape: { jaw: 1.1, nose: 1.08, brow: 1.2 },
        expr: [[0, 'fear'], [3.1, 'fear'], [3.75, { resolve: 0.85, fear: 0.15 }], [4.4, 'resolve']],
        say: [{ t: 4.05, text: 'Then we go.', rate: 11 }], blink: [0.7, 2.4, 3.45] } },
    perf: M.seq(
      M.idle({ dur: 3.3, over: { lookW: 1, lookAt: headA, tilt: (t) => -0.04 * SE.smooth(0.2, 0.8, t), nod: (t) => 0.05 } }),
      M.idle({ dur: 3.0, over: { lookW: 1, lookAt: headA, nod: (t) => 0.05 - 0.09 * SE.smooth(3.4, 3.9, t), pitch: (t) => 0.03 - 0.03 * SE.smooth(3.4, 3.9, t) } })) };
  window.SCENE = FILM.make({
    duration: 5.6,
    set: { name: 'neon-street' },
    cast: [mara, ivo],
    effects: [FX.make('rain', { intensity: 0.75, density: 0.8, start: -5, dur: 100, ramp: 0.05, wind: 1.1, grade: false, seed: 7 })],
    shots: [
      { closeups: true, start: 0, end: 1.5, at: 0, cam: { from: { x: -0.04, y: 1.46, z: Z - 1.95, yaw: 0.0, F: 1250, py: 300 }, to: { x: 0.0, y: 1.46, z: Z - 1.85, yaw: 0.0, F: 1250, py: 300 }, ease: 'io' } },
      { closeups: true, start: 1.5, end: 2.9, at: 1.5, cam: { x: 0.28, y: 1.52, z: Z - 1.0, yaw: -0.46, F: 1250, py: 330 } },
      { closeups: true, start: 2.9, end: 4.6, at: 2.9, cam: { from: { x: -0.26, y: 1.6, z: Z - 1.02, yaw: 0.5, F: 1450, py: 320 }, to: { x: -0.24, y: 1.6, z: Z - 0.94, yaw: 0.5, F: 1500, py: 320 }, ease: 'io' } },
      { closeups: true, start: 4.6, end: 5.6, at: 4.6, cam: { x: 0.28, y: 1.58, z: Z - 1.0, yaw: -0.5, F: 1500, py: 320 } },
    ],
  });
})();
