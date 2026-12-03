/* Bare review C: same frame list as assets/robot/showcase.json. All piece calls force labels:false. */
/* Robotics review page: 18 independent stills, not a film. Frame IDs in assets/robot/showcase.json.
   All pieces fully built; selected times/algorithm states are held explicitly for review. */
(function () {
  'use strict';
  const F = window.FLAT, EX = window.EXPLAIN, H = EX.robotKit;
  const path = EX.robotPath.example();
  const pages = [
    ['Sense → think → act', 'robotLoop', { t: 1.6, highlight: 'sense', phase: 0.2 }, 'Feedback is continuous; this diagram groups the functions.'],
    ['Closing the loop', 'robotLoop', { t: 4.2, highlight: 'world', phase: 0.7 }, 'Actions change the robot and world; sensors measure again.'],
    ['Sensors • seeing and feeling motion', 'robotSensors', { kinds: ['camera', 'lidar', 'imu'], t: 2, phase: 0.42 }, 'Schematic icons • IMU orientation requires estimation.'],
    ['Sensors • rotation and contact', 'robotSensors', { kinds: ['encoder', 'force', 'touch'], t: 3, phase: 0.3 }, 'Counts need calibration; wheel slip breaks distance estimates.'],
    ['Actuators • rotation and feedback', 'robotActuators', { kinds: ['dc', 'servo'], t: 2, phase: 0.3 }, 'Simplified mechanisms • a servo is a controlled assembly.'],
    ['Actuators • steps and pressure', 'robotActuators', { kinds: ['stepper', 'hydraulic'], t: 3, phase: 0.65 }, 'Simplified • stepper steps may be lost under load.'],
    ['Degrees of freedom • two joint angles', 'robotDof', { workspace: false, q1: 0.45, q2: 1.1, highlight: 'elbow', t: 2 }, 'Two independent revolute joints in one plane.'],
    ['Workspace • where the endpoint can go', 'robotDof', { workspace: true, q1: 0.45, q2: 1.1, highlight: 'workspace', t: 2 }, 'Ideal position workspace • no joint limits or collisions.'],
    ['Forward kinematics • angles to position', 'robotKinematics', { mode: 'forward', q1: Math.PI / 6, q2: Math.PI / 3, t: 1 }, 'World y points up; positive angles turn counterclockwise.'],
    ['Inverse kinematics • position to angles', 'robotKinematics', { mode: 'inverse', target: [1.8, 1.4], highlight: 'second', t: 2 }, 'Two solutions at this target • boundaries are singular.'],
    ['PID • gain choices change the response', 'robotPid', { mode: 'responses', time: 1.1, highlight: 'fast', t: 2 }, 'Model: y″ + 2y′ = u • unit step • ideal linear plant.'],
    ['PID • present, accumulated and changing', 'robotPid', { mode: 'terms', time: 0.7, highlight: 'D', t: 2 }, 'Derivative on measurement: D = −Kd y′; no setpoint kick.'],
    ['A* • exploring the frontier', 'robotPath', { model: path, step: 12, highlight: 'open', t: 1 }, 'Four neighbours • unit cost • Manhattan heuristic.'],
    ['A* • shortest path on this grid', 'robotPath', { model: path, step: path.states.length - 1, highlight: 'path', t: 3 }, 'Point robot • clearance and physical steering are omitted.'],
    ['SLAM • estimate a pose and a map', 'robotSlam', { progress: 0.5, correction: 0, highlight: 'pose', t: 2 }, 'Schematic estimation process • not a running SLAM solver.'],
    ['SLAM • revisit and revise estimates', 'robotSlam', { progress: 1, correction: 1, highlight: 'loop', t: 3 }, 'Illustrative loop correction • associations are assumed known.'],
    ['Robot forms • on the ground', 'robotTypes', { kinds: ['arm', 'wheeled', 'legged'], t: 2, phase: 0.35 }, 'Examples, not an exhaustive or exclusive taxonomy.'],
    ['Robot forms • air and humanlike bodies', 'robotTypes', { kinds: ['drone', 'humanoid'], t: 3, phase: 0.6 }, 'Schematic forms • no flight or gait dynamics simulated.'],
  ];
  window.SCENE = {
    explain: true, fps: 24, duration: pages.length / 24,
    draw(ctx, t, frame) {
      const index = Math.max(0, Math.min(pages.length - 1, Math.floor(H.num(frame, 0)))), page = pages[index];
      F.ground(ctx, 1280, 720, page[2].t, { motes: { n: 38, seed: 83 } });
      undefined /* Scene annotation omitted in bare review. */;
      undefined /* Scene annotation omitted in bare review. */;
      EX[page[1]].draw(ctx, { ox: 0, oy: 0, s: 1 }, Object.assign({}, Object.assign({ p: 1, labels:false }, page[2]), {labels:false}));
    },
  };
})();
