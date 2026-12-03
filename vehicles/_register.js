/* The vehicles as library props. Each VEH.<name>(opts) module returns a prop object (see kit.js,
   VK.prop); this registers it with LIB so a scene can also place one by name:
     props: [{ prop: 'jeep', x: -17, z: 9.2, legs: [{ path: [[-9, 9.5], [4.5, 8.5]], speed: 9, stop: true }] }]
   When a scene needs the vehicle's handle (v.motion(t) for a camera, v.attach(seat, fi) for a rider or a
   muzzle), it calls VEH.jeep({...}) itself and puts the result in props: [v] (see SETS.md).
   VEH.list is what scripts/catalog.py shows: the staging scene and frames for each vehicle. */
(function () {
  'use strict';
  const LIST = [
    ['jeep', 'Jeep', 'Open 4x4: steering, braking dive, bounce, billowing dust trail, exhaust. Seats: driver, passenger, rearLeft, rearRight, hood, tow.', { scene: 'v1-jeep', frames: [62, 100] }],
    ['heli', 'Helicopter', 'Rotor disc, flare, bank, skid squash, downwash dust ring and grass bent by prop.windAt. Seats: pilot, copilot, cabin1-4, doorLeft, doorRight.', { scene: 'v2-heli', frames: [60, 125] }],
    ['sedan', 'Sedan', 'Night car: headlamp pools, brake lamps, wet-road glints; mirrors in wet sand (reflectNear). Seats: driver, passenger, rearLeft, rearRight, roof, trunk.', { scene: 'v3-sedan', frames: [50, 110] }],
    ['motorbike', 'Motorbike', 'Spoked wheels, leans into turns, rider = the engine figure with IK to pegs and grips, foot down at the stop. Seats: rider, pillion, pegL/R, gripL/R.', { scene: 'v4-motorbike', frames: [45, 110] }],
    ['shuttle', 'Shuttle', 'Lander: thruster plumes and main engine, light pool on the ground, legs unfold, dust ring. Points: pilot, copilot, hatch, ramp.', { scene: 'v5-shuttle', frames: [10, 45] }],
    ['rover', 'Lunar rover', 'Wire wheels, four-wheel steering, floaty springs, ballistic rooster tails, two suited crew. Below the bar (see VEHICLES.md).', { scene: 'v6-rover', frames: [50, 80] }],
    ['motorboat', 'Motorboat', 'Rides the swell, planes, leans; propwash, Kelvin wake, bow wave, spray (mid layer, mirrored). Round 1 only.', { scene: 'v7-boats', frames: [50] }],
    ['sailship', 'Brig', 'Square-rigged ship: cloth sails that belly and glow when backlit, pennant, bow wave and wake. Round 1 only.', { scene: 'v7-boats', frames: [100] }],
  ];
  VEH.list = [];
  for (const [name, label, about, catalog] of LIST) {
    if (typeof VEH[name] !== 'function') continue;
    VEH.list.push({ name, label, about, catalog });
    LIB.registerProp(name, { label, about, vehicle: true, make: (o) => VEH[name](o), catalogScene: catalog });
  }
})();
