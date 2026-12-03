# FACTS: robotics assets

For Claude's review. Applies to the nine pieces in `explain/pieces/robot/` and all 18 frames of `scenes/_assets-robot.js`. This is an asset library, not a narrated film. The tables cover the displayed vocabulary, equations, numeric values and implied mechanisms. Titles that name a topic are included with that topic. Decorative bolts, pixels and grooves are not counts of real hardware parts.

**Source method:** no network was used, as required by the brief. The textbooks below are the conceptual basis from established subject knowledge; their full texts were not supplied or opened in this folder. Page-specific quotations and page verification are therefore not claimed. Mathematical identities and implementation behavior are checked locally in `scripts/check_robot.js`; this is separate from textbook attribution and pending visual review.

## Textbook basis

| ID | Textbook and relevant subject |
|---|---|
| R1 | Lynch & Park, *Modern Robotics: Mechanics, Planning, and Control* (2017): configuration/DOF, forward/inverse kinematics, motion planning and robot control. |
| R2 | Spong, Hutchinson & Vidyasagar, *Robot Modeling and Control* (2006): planar manipulators, kinematics, Jacobians/singularities and joint control. |
| R3 | Siegwart, Nourbakhsh & Scaramuzza, *Introduction to Autonomous Mobile Robots*, 2nd ed. (2011): locomotion, sensors, localization, mapping and planning. |
| R4 | Thrun, Burgard & Fox, *Probabilistic Robotics* (2005): motion/measurement uncertainty, localization and simultaneous localization and mapping. |
| R5 | Åström & Murray, *Feedback Systems: An Introduction for Scientists and Engineers* (2008): feedback, transient response and PID. Åström & Hägglund, *Advanced PID Control* (2006): practical PID forms and derivative on measurement. |
| R6 | Russell & Norvig, *Artificial Intelligence: A Modern Approach*, 4th ed.: informed search, A*, admissible/consistent heuristics and graph search. |
| R7 | Bolton, *Mechatronics*: sensors/transducers, motors, servo systems and hydraulic actuation. Edition/page not asserted. |

## Global conventions and simplifications

- **Colours are conventions.** All colours are `FLAT.C` tokens: navy background, teal/blue structure, amber signals and coral emphasis. They do not claim real material colours, sensor spectra, current magnitude or statistical confidence.
- **Schematic, not to scale.** Sensor, actuator and robot silhouettes are conceptual, not engineering drawings. Apparent beams, signals and motor speeds are greatly enlarged/slowed. Decorative counts and sizes are not specifications.
- Build easing, stagger, slight overshoot, callout breathing and drifting background motes are presentation effects. They are not plant overshoot, sensor noise or movement of physical components. PID overshoot is separately calculated from the model.
- Callout leaders identify a functional block/region unless they explicitly name a joint, target or other exact point. Labels can be disabled for reuse.
- World coordinates for arm calculations have x to the right and y up. Canvas y is reversed exactly when mapping to the drawing. Angles are positive counterclockwise in the world; link 2's angle is relative to link 1. Angles on screen are in degrees where a degree sign appears; APIs take radians.
- This pack has no real robot limits, operating prescriptions, sensor specifications, product comparisons or claims of hardware performance.

## 0–1: sense–think–act loop

| On screen / motion | Claim and basis | Simplification |
|---|---|---|
| **Sense / Measurements**; camera-like block | Sensors provide measurements of robot state and/or its environment. R3, R7. | One generic icon represents many modalities. Measurement is not necessarily a direct state estimate. |
| **Think / Estimate + decide**; chip and branching signal | Robots may estimate state and choose actions from measurements, models and objectives. R1, R3, R4. | Not a claim that a robot thinks consciously, requires AI, or has a single CPU. |
| **Act / Motor commands**; jointed mechanism | Commands drive actuators that influence robot motion. R1, R7. | Motor commands are an example; not all actuators are electric motors. |
| **Robot + world**; return loop | An action changes the robot/environment; subsequent sensing closes a feedback loop. R3, R5. | Functional grouping, not a mandatory serial schedule. Processes can run asynchronously and at different rates. |
| Amber moving arrows | Direction of information/influence through the functional loop. | Symbolic packets and timing, not latency or physical energy transport. |
| Review notes **“Feedback is continuous; this diagram groups the functions”**, **“Actions change the robot and world; sensors measure again”** | Feedback recurs during operation. R3, R5. | “Continuous” means ongoing here, not necessarily continuous-time electronics; digital sensing/control is sampled. |

## 2–3: sensors

| Labels / drawn mechanism | Claim and basis | Simplification / qualification |
|---|---|---|
| **Camera — Image intensity / and colour**; lens + pixel array | An ordinary image camera measures spatially sampled light intensity; colour cameras obtain spectral-channel information. R3, R7. | Colour camera example. Not all cameras measure colour; no direct depth measurement is claimed. Grid is a symbolic output array, not a literal sensor layout or resolution. |
| **Lidar — Range to surfaces / along each beam**; outgoing amber and returning coral rays | Lidar measures range using reflected light along known directions, commonly by time of flight. R3. | Range returns and beam directions are ideal, with no material response, missing returns, occlusion or multiple echoes. Rays and timing are not to scale. |
| **IMU — Specific force / + angular rate**; translation arrows + rotation arc | A basic accelerometer/gyro IMU senses specific force and angular velocity. Specific force is non-gravitational force per mass (in an ideal model, `f = a − g`, expressed in sensor axes). R3, R7. | A stationary supported accelerometer generally reads a gravity-related specific force, not zero. Orientation requires estimation/integration and assumptions; position is not directly measured. Magnetometers are not included. Diagram projects 3D quantities onto a flat icon. |
| **Wheel encoder — Shaft rotation / via counts**; slotted disc + pulse trace | Incremental encoder transitions encode shaft rotation. Calibrated counts/revolution produce angle; temporal differences estimate speed. R3, R7. | Single symbolic track. No claimed resolution or direction decoding. Encoder counts alone do not establish vehicle displacement: wheel radius, geometry and slip matter. Pulse spacing/speed is illustrative. |
| **Force sensor — Applied force / at the sensor**; load-cell block and downward arrow | A force transducer converts a load into a measurement, often via strain. R7. | Single-axis compression example, no calibration, units, spring law or complete bridge circuit. It does not directly measure arbitrary remote contact forces. Zigzag is a symbolic sensing element. |
| **Touch sensor — Contact at / a sensing pad**; one active pad | Tactile sensing can detect contact location at discrete sensing elements. R3, R7. | This example is binary contact, not pressure distribution, texture, temperature or a guarantee of every sensor's behavior. The changing pad is an illustrative contact sequence. |
| Notes **“IMU orientation requires estimation”**, **“Counts need calibration; wheel slip breaks distance estimates”** | Distinguishes direct measurement from inferred state. R3, R4. | No estimator or odometry calculation is included. |

## 4–5: actuators

| Labels / motion | Claim and basis | Simplification / qualification |
|---|---|---|
| **DC motor — Current produces torque / Rotation shown schematically** | Electromagnetic torque in a DC motor is related to armature current; unloaded or driven motion can be continuous rotation. R7, R2. | Magnets/coils represented by blocks and rotor bar; brushes, commutation, back EMF, load and inertia omitted. Torque is not identical to speed; no quantitative current/speed claim. |
| **Position servo — Angle command + feedback / Motor, sensor and controller** | A position servomechanism compares a desired position with measured position and uses feedback actuation. R5, R7. | A servo is a controlled system, not a separate fundamental motor technology. Gearbox, detailed error/controller and sensor internals omitted. Output sweep and signal path are illustrative, not a computed response. |
| **Stepper motor — Sequenced phase currents / Ideal full steps; no load** | Sequential winding excitation creates successive equilibrium rotor angles. R7. | Four cardinal states are a greatly simplified two-phase full-step illustration, not an assertion of 90° steps for practical motors. Real motors have more teeth/steps; microstepping exists; steps can be missed under load. Opposing winding polarities and detailed magnetic fields omitted. |
| **Hydraulic cylinder — Pressure drives a piston / Fluid in; fluid out** | Pressure forces on piston faces produce net linear force; controlled fluid flow accompanies cylinder motion. R7. | Double-acting extension example: supply into the cap side, displaced fluid out of rod side. Piston areas differ; arrows don't assert equal flow rates. `F = p₁A₁ − p₂A₂` before friction/load is the relevant principle, though no force number is shown. Valves, pump, compressibility, leakage and force balance omitted. |
| Notes **“a servo is a controlled assembly”**, **“stepper steps may be lost under load”** | Avoids classifying servos as an exclusive motor type and equating commanded steps with guaranteed motion. R7. | Ideal drawings do not simulate failure. |

The hydraulic time animation extends and holds; it does not show an unmodeled return stroke. Supplying `phase` manually selects an extension pose, not a fluid-dynamics solution.

## 6–7: DOF and workspace

| On screen | Claim and basis | Simplification |
|---|---|---|
| **Shoulder angle — One independent coordinate**, **Elbow angle — One more coordinate**, **2 joints = 2 DOF** | Two independent revolute joints of an open planar 2R chain need two joint coordinates. R1, R2. | Applies to this unconstrained example; joint count is not a universal DOF formula, especially with closed chains, constraints or multi-DOF joints. |
| Rounded links, joint hubs, separate angle arcs | First angle is from world x; second from link 1. R1, R2. | Flat view, zero-thickness link geometry for reachability. Drawn widths are decorative. |
| **Reachable positions — Full rotation; no obstacles**; annulus | Endpoint radius satisfies `|L₁−L₂| ≤ r ≤ L₁+L₂` when both joints rotate without limits. R1, R2. | Position workspace, not orientation workspace, collision-free configuration space or dynamic reachability. The arm cannot independently specify planar x, y and tool orientation with only two DOF. |
| Review ring for `L₁=1.4`, `L₂=0.9` | Inner radius 0.5, outer radius 2.3 in consistent arbitrary units; rendered outer radius 205 px. | These numbers are example geometry, not hardware measurements. Equal lengths give a disk (zero-radius hole). |

## 8–9: kinematics

| On screen | Mathematical basis / what is true | Limit |
|---|---|---|
| **Forward kinematics / Angles → position**, **L₁, L₂, θ₁, θ₂**, axes **x, y, 0**, **Endpoint (x,y)** | `elbow=(L₁cosθ₁,L₁sinθ₁)`. `x=L₁cosθ₁+L₂cos(θ₁+θ₂)`, `y=L₁sinθ₁+L₂sin(θ₁+θ₂)`. Vector addition, R1/R2 planar-arm kinematics. | Rigid links, ideal joints; no deformation or motor dynamics. |
| Review forward pose | `L₁=2`, `L₂=1.4`, θ₁=30°, θ₂=60°. Endpoint `(√3,2.4)`; link 2 points vertically up. | Arbitrary consistent length units. Equations use exact radians internally. |
| **Inverse kinematics / Target position / Two angle solutions**; teal/blue branches | `c₂=(x²+y²−L₁²−L₂²)/(2L₁L₂)`. `θ₂=±acos(c₂)`. `θ₁=atan2(y,x)−atan2(L₂sinθ₂,L₁+L₂cosθ₂)`. R1/R2 and law of cosines. | Two distinct branches only for ordinary reachable interior targets, ignoring joint limits/collisions. Joint angles also repeat modulo full turns. |
| Review target `(1.8,1.4)`, numeric θ values | Both branches are calculated, rounded to one decimal degree for display and checked by forward reconstruction. | Display rounding does not alter drawn geometry. Values are not hand-authored labels. |
| **Target is unreachable**, **One distinct branch**, **Infinitely many angles** (alternate reusable states) | Outside annulus: no solution. At outer/unequal inner boundary: one distinct physical branch. Equal links at origin: θ₂=π modulo 2π and any θ₁. R1/R2. | Numerical reach tolerance is `(L₁+L₂)*1e-10`; cosine is clamped for roundoff. Near singularities, classification has finite tolerance. Infinite-case drawing shows one representative, not the entire family. |

Local proof includes known axis-aligned poses, unreachable and singular cases, and both inverse branches for 400 nonsingular configurations with varied link lengths. These prove the bounded implementation, not a general 3D inverse-kinematics solver.

## 10–11: PID

| Labels / trace behavior | Claim / basis | Simplification |
|---|---|---|
| **Model: y″ + 2y′ = u**, **unit step**, **Target=1**, **Time(s)**, y-axis **0,1** | Unit-mass linear plant with viscous damping 2, no spring, initial y=y′=0. Step reference 1 at t=0. R5/R2 mass-damper control. | Chosen teaching model; axes are normalized output/command units. Not a measured motor or robot. |
| **e = target − output** | Standard negative-feedback tracking error. R5. | Exact measurement, no noise or delay. |
| **P: Present error**, **Kp × e** | Proportional term responds to current error. R5. | Nonnegative gain, ideal controller. |
| **I: Accumulated error**, **Ki × ∫e dt** | Integral state accumulates error from t=0 and can correct persistent error when the closed loop is stable and suitable. R5. | No blanket promise of zero error for any plant/gain; no saturation, windup or anti-windup included. |
| **D: Output rate**, **−Kd × dy/dt** | Derivative applied to measurement rather than reference avoids the setpoint derivative kick. For a constant reference after the step, `de/dt=−dy/dt`. R5. | Ideal velocity measurement, no derivative filter. D is not computed by differentiating the discontinuous reference. At t=0 the derivative term is zero. |
| **u = P + I + D**; signed bars | Parallel PID contribution sum. R5. Negative D during positive velocity opposes motion. | Bars auto-scale together at the selected instant; not fixed calibrated gauges. |
| **Gentle P**, **Strong P**, **PID example**, **Gains / Kp / Ki / Kd**, **Peak % / settling (2%)** | Gain-dependent transient behavior is calculated by RK4. Numerical metrics below. | Names describe these examples, not universal tuning advice. The PID example has less overshoot than strong P but a longer 2% settling time; it is not labeled optimal. |

Computed at dt=1/240 s over 10 s:

| Preset | Kp / Ki / Kd | Overshoot | 2% settling time |
|---|---|---|---|
| Gentle P | 1 / 0 / 0 | 0.0% | 5.84 s |
| Strong P | 9 / 0 / 0 | 32.9% | 3.70 s |
| PID example | 9 / 3 / 4 | 15.8% | 7.41 s |

Overshoot is `max(0,(max(y)−1)*100%)` for the review's unit step. Settling is the first sampled time after the last sample outside `[0.98,1.02]`; the teal band marks that interval. It only describes the observation horizon. If the final sample is outside, the UI shows `>10 s`. There is no claim about behavior after the simulated horizon. The chart range 0–1.6 contains all three selected responses. Custom simulator outputs are not automatically plotted by this view.

Independent analytic verification: for Kp=1 and Ki=Kd=0, `y=1−e^(−t)(1+t)`; for Kp=9, `y=1−e^(−t)[cos(√8 t)+sin(√8 t)/√8]`. Numeric traces match these within the recorded tolerance. The PID trace also agrees with a halved integration timestep at selected times. Terms in frame 11 come from the same PID run at 0.7 s, with values rounded to three decimals for display; displayed rounded summands may differ from the displayed sum in their last digit.

## 12–13: A* path planning

| On screen / behavior | Claim and basis | Simplification |
|---|---|---|
| **Open: frontier** (teal), **Closed: expanded** (blue), **Obstacle**, **Path**, **Start**, **Goal** | Open contains discovered, unexpanded cells; closed contains expanded cells. R6. | After selecting the goal it is also marked closed as a processed terminal state; its neighbours need not be expanded. |
| **f=g+h**, **h: Manhattan distance**, **Current: g+h=f** | g is current best known start cost; h=|dx|+|dy| is the estimated remaining cost. Unit-cost, four-neighbour grid makes h admissible and consistent. R6. | No diagonal moves, weights, orientation or turn cost. Closed nodes need not reopen under this consistent heuristic. |
| Moving expansion highlight and counts | Deterministic A*: lowest f, then h, then discovery order; snapshots after each expansion. | Presentation rate is three expansions/second, not algorithm execution time. |
| **Shortest path: 19 steps** | The 11×7 review grid requires 19 orthogonal unit moves. A* path cost matches an independent BFS, and every segment is adjacent/free. | Path is optimal for this grid model, not necessarily a physically feasible trajectory. Grid coordinates are cell centres. |
| **Expanded: … cells**, **Start in the frontier**, **No path on this grid**, **Invalid grid or endpoints** | Labels derive from snapshots, start state, search exhaustion or validation. | Unknown environment is not modeled; no-path means this supplied static grid. |
| Point-robot and clearance note | A geometric path requires robot clearance and motion constraints before physical execution. R1, R3. | No obstacle inflation, collision volume, dynamics, steering, smoothing or moving obstacles. Path is drawn with straight orthogonal segments, not rounded through blocked cells. |

The shortest-path property is checked against BFS on every one of the 128 obstacle patterns of a 3×3 grid with free corner endpoints, plus the review grid and start=goal/no-path/invalid-input cases. The snapshots are actual algorithm output, not a decorative growing wave.

## 14–15: SLAM

| On screen | Claim / basis | Simplification |
|---|---|---|
| **Pose estimate — Position + heading**, robot arrow | In a planar model, pose includes position and orientation, not position alone. R3/R4. | Heading is drawn along the most recent illustrative path segment; no heading estimator is implemented. |
| **Map estimate — Landmark positions**, teal squares | Landmark SLAM jointly estimates robot state and map features from motion and observations. R4. | Point-landmark model; not an occupancy/dense/semantic map. Points are examples, not measured coordinates. |
| **Observe → update**, amber rays, growing map | Observations constrain relative robot/feature locations; estimates accumulate as the robot moves. R4. | Observation range is an arbitrary drawing radius. No ray physics, occlusion, measurement noise or feature extraction. Associations are known. |
| **Loop match — Revisit a known place**, coral dashed connection | Reobserving known features can constrain accumulated drift and revise both trajectory and map estimates. R4. | The example revisits the start region, not necessarily the exact start position. A valid association is assumed; false loop closures are not explored. |
| **Joint pose + map estimation • illustrative uncertainty**, ellipses shrinking after correction | Real SLAM includes uncertainty and can reduce some of it with informative observations/constraints. R4. | Ellipses have no covariance or confidence level. Correction removes a known synthetic linear drift by interpolation, not by Bayesian inference/graph optimization. Complete drift removal is an illustration, not guaranteed real SLAM accuracy. |
| Review **“not a running SLAM solver”**, **“associations are assumed known”** | Explicitly limits the lesson to a schematic. | No statistical estimator, real sensor data, robust association, loop verification or practical mapping performance is claimed. |

The `estimate()` helper builds one deterministic illustration from path and landmark arrays. A map point first appears when an observation becomes available; it inherits a simple drift offset from that observer. `correction` updates both point and pose offsets. The straight path connections and abrupt observation steps are a teaching storyboard, not dynamically simulated travel.

## 16–17: robot types

| On screen | Claim and basis | Simplification |
|---|---|---|
| **Robot arm — Manipulates objects / Linked joints + tool** | Serial manipulators position tools/end effectors for manipulation. R1/R2. | Two-link flat example; not all manipulators are serial or two-jointed. |
| **Wheeled robot — Rolls on wheels / Mobile base** | Wheels support rolling locomotion. R3. | Side-like silhouette; hidden wheels/supports omitted. No displacement, odometry or wheel-slip dynamics are simulated. |
| **Legged robot — Moves with legs / Foot contacts** | Legged locomotion uses articulated legs and contact with support surfaces. R3. | Quadruped example held in stance, no walking or validated force/balance sequence. |
| **Multirotor drone — Rotors generate thrust / Aerial robot** | Powered rotors generate thrust for multirotor flight. R3/R7 general actuation/locomotion principles. | Quadrotor sketch with paired opposing rotor rotation; upward arrow is a thrust direction, not computed force or proof of stable hover. Rotor pitch, lift distribution and flight control omitted. |
| **Humanoid robot — Humanlike layout / A legged robot, too** | Humanoid describes a humanlike body organization, often bipedal. R1/R3 robot morphology. | Simplified example, no human cognition or biomechanics implied. Small arm motion is decorative; no balance model. |
| Notes **“Examples, not an exhaustive or exclusive taxonomy”**, **“no flight or gait dynamics simulated”** | These categories overlap; e.g. a humanoid is legged and has manipulators. | They are a visual vocabulary, not a formal mutually exclusive classification. |

## Remaining review gates

All default/supported draw paths exercised by the local checker completed without exceptions; source API names were executed against the actual kit. Canvas calls and repeatability are checked as commands. **Real font shaping, glyph coverage, actual leader placement, composition, physical recognizability and motion readability remain UNVERIFIED until Claude renders/reviews.** Offline textbook attribution is a conceptual basis, not a page-by-page source audit. Neither a hash nor a numeric test is artistic acceptance.
