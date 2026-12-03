# Facts and simplifications: game design

Scope: every production label, numerical example and explanatory shape/motion
in the ten pieces and 18 showcase states. Review overlays name modules, frame
states and part IDs; they are diagnostics, not new subject-matter claims.

This pack was prepared **offline**, as required by the brief. The bibliography
below identifies established conceptual sources from prior knowledge. Source
texts were not fetched or freshly verified during this task; no exact quotations,
page citations, contemporary legal claims or empirical effect sizes are asserted.
Original toy data and arithmetic are fully specified below and checked locally.
Claude should verify the conceptual attributions alongside visual review before
publishing an educational film. This is distinct from numerical/runtime checks.

## Bases

| ID | Basis and relevance |
|---|---|
| F1 | Tracy Fullerton, *Game Design Workshop*, 4th edition (2018): player-centered design, game systems, iteration, challenge and playtesting. Basis for design principles, not the invented sample levels, costs or times. |
| F2 | Robin Hunicke, Marc LeBlanc and Robert Zubek, “MDA: A Formal Approach to Game Design and Game Research” (2004): mechanics, dynamics, aesthetics; opposite designer/player perspectives. |
| F3 | Katie Salen and Eric Zimmerman, *Rules of Play: Game Design Fundamentals* (2004): games as systems and positive/negative feedback. Donella H. Meadows, *Thinking in Systems* (2008): reinforcing/balancing feedback and delays. |
| F4 | Mihaly Csikszentmihalyi, *Flow: The Psychology of Optimal Experience* (1990): challenge, skill and experience. This pack uses the familiar simplified three-region channel diagram, not a validated diagnostic instrument or the later multi-channel model. |
| F5 | R. Bartle, “Hearts, Clubs, Diamonds, Spades: Players Who Suit MUDs” (1996): four player types and acting/interacting, world/players axes. Historical MUD context is essential. |
| F6 | Michael Sellers, *Advanced Game Design: A Systems Approach* (2018), and F1: systems, economies and contextual balancing. No empirical values are borrowed. |
| F7 | C. B. Ferster and B. F. Skinner, *Schedules of Reinforcement* (1957): fixed/variable ratio and interval schedules. Applying schedule vocabulary to designed game rewards is an analogy; a reward is not automatically a demonstrated behavioral reinforcer. |
| F8 | Player-respecting editorial guidance authored for this pack: disclose relevant odds, preserve stopping choices, avoid spending/play pressure. Normative recommendations, not a clinical finding, causal claim or jurisdiction-specific legal requirement. |
| F9 | Original teaching examples and explicit arithmetic in this record. Shapes, coordinates and numbers were authored for explanation; no player dataset or game telemetry is represented. |

## Shared visual language

All colours come from the existing `FLAT.C` kit. Teal/blue identify structure,
amber reading cues, coral highlight; colour does not encode quality or morality.
Rounded cards are diagram containers, not actual game screens. Arrowheads show
the specified relation or reading direction. Animated dots are reading aids,
not currency counts, propagation speeds, simultaneous events or sampled players.
Marker-ring breathing only attracts attention. Build progress fades/reveals
final geometry; it never changes an accounting total or reward outcome.

All labels can be hidden for composition; that option does not remove the need
for a teacher to state the limitations. Positions and equal card widths are
layout choices unless an axis is explicitly specified. No stochastic mechanism,
performance measurement or psychometric score is implied by motion.

## 1. Core loop

| On screen | Claim / basis / qualification |
|---|---|
| “The core loop”; “One jump challenge, repeated with new information” | A repeatable moment-to-moment gameplay interaction can be represented as a loop. F1, F9. **Simplified:** this is a jump-practice drill, not the sole definition of a core loop. |
| “Act / Jump a gap” | Player attempts the drill. F9, original example. |
| “Feedback / Land or fall” | Outcomes inform the player what happened. F1, F9. Only two possible outcomes are shown; partial success, collision details and feedback modalities are omitted. |
| “Learn / Adjust timing” | The player may use the result to adjust a later attempt. F1, F9. **Not guaranteed learning.** |
| “Retry / Try again”; “Repeat”; clockwise arrows | The drill repeats. Retries can follow either result; this is not a mandatory failure/retry rule for all games. F9. |
| “Simplified example: repeat, observe and adapt.” | Explicitly identifies the chosen pedagogical reduction. No upgrade/economy/metagame loop is claimed. |

## 2. MDA

| On screen | Claim / basis / qualification |
|---|---|
| “MDA: rules, play and experience”; “Mechanics, dynamics and aesthetics” | The three components of F2, with plain-language glosses. |
| “Mechanics / Rules / Jump + gravity” | Mechanics include rules and implemented components/algorithms. Jump and gravity are an invented mechanical example, not the paper's worked example. F2, F9. |
| “Dynamics / Patterns in play / Time a leap” | Dynamics concern runtime behavior during interaction; timing jumps is one illustrative pattern arising with the mechanics. F2, F9. **Simplified:** many other rules and player choices affect behavior. |
| “Aesthetics / Experience / Tension / mastery” | Aesthetics refers to desired emotional responses/experience, not just visual art. F2. Tension/mastery are authored illustrative experiences, **not a claim that both are entries in the paper's named eight-type list**, and are not guaranteed by jumping. |
| “Designer lens: rules toward the player experience”; rightward arrows | Designer perspective M → D → A in F2. A conceptual dependence, not a deterministic pipeline. |
| “Player lens: experience toward underlying rules”; leftward arrows | Opposite player perspective in F2. It does not mean players consciously reconstruct rules in that exact sequence. |
| “MDA is an analysis and design framework.”; footer “Aesthetics = felt experience; example, not a guarantee.” | Framework status and scope limitation; F2. |

## 3. Positive and negative feedback

| On screen | Claim / basis / qualification |
|---|---|
| “Positive feedback: reinforcing”; “Example: an advantage that feeds further gains” | Reinforcing feedback amplifies a directional change. F3. **Simplified:** resource-to-earning example is invented and conditional on the links holding. |
| “Resources / Spendable coins” → “Upgrades / Earning power” → “Earning rate / Coins per minute” | More resources enable more upgrades; upgrades increase earnings; earnings replenish resources. Three `+` links give positive loop polarity. F3, F9. Availability, prices, spending and saturation are omitted. No rate value is asserted. |
| “More income replenishes resources.”; “Reinforcing can amplify gains or losses.” | Same signed loop can reinforce a downward deviation too; no unbounded growth forecast. F3. |
| “Negative feedback: balancing”; “Example: help that grows with the gap behind” | Catch-up assistance is an example of opposing deviation. F3, F9. No claim about a named commercial game. |
| “Gap behind / Distance to leader” → “Catch-up boost / Extra speed” → “Recovery rate / Close the gap” | A larger gap increases assistance (`+`); more boost increases the rate of recovery (`+`); faster recovery reduces the gap (`−`). One negative link gives negative loop polarity. F3, F9. |
| “Recovery reduces the gap behind.”; “Balancing can oppose change; stability is not assured.” | Delays, excessive gain and other dynamics can still produce oscillation or instability. The diagram is causal, not simulated. F3. |
| “Signs describe direction, not good or bad.” | `+`: same-direction effect; `−`: opposite-direction effect, all else equal. Signs describe links, not value judgments. F3. |

## 4. Difficulty and flow

| On screen | Claim / basis / qualification |
|---|---|
| “A difficulty curve”; “One possible rhythm: challenge, relief, challenge” | Difficulty need not increase monotonically; changing challenge and relief is a design option. F1, F9. **Illustrative, not an optimal curve.** |
| “Challenge”, “Low”, “Progress →”, “Relief” | Qualitative challenge versus progression; dips indicate less challenge in this example. Normalized samples are `(0,.12),(.17,.35),(.30,.25),(.48,.62),(.62,.43),(.80,.85),(1,.65)`. F9. Straight interpolation introduces no extra extrema. No calibrated unit or universal player experience is implied. |
| “The flow channel”; “Challenge and skill considered together”; “Skill →” | Conceptual relation between challenge and perceived skill; F4. Skill increases rightward, challenge upward. |
| “Anxiety” above the diagonal; “Boredom” below; “Flow channel” on the band | Classic simplified channel labels: challenge high relative to skill can be associated with anxiety; low relative challenge with boredom. F4. **Not diagnoses or exhaustive states.** |
| Teal diagonal band; diagonal reading marker | Illustration of relative matching, with authored width of .16 normalized units. This is **not a measured tolerance**. The low-low end is schematic; matching low skill/challenge alone does not establish flow. No guarantee of flow even at the center. |
| “Conceptual model; experience varies by player and task.” | Necessary qualification for both modes. Flow also involves conditions such as goals and feedback, which this two-axis asset omits. F4. |

## 5. Player motivations

| On screen | Claim / basis / qualification |
|---|---|
| “Player motivations: Bartle's model”; “One MUD model; interests can overlap and change.” | Historical player-interest model developed around MUDs, one model among others. F5. Not universal mutually exclusive personality categories. |
| “WORLD” left; “PLAYERS” right; “ACTING” above; “INTERACTING” below | Axes of the original F5 model. These are conceptual poles, not numeric scores. |
| “Achievers / Achieve goals” in acting/world | Summarizes achievement-oriented interest; F5. |
| “Killers / Impose on others” in acting/players | Historical label retained; imposing on others includes more than literal in-game killing. F5. It is not an accusation about the user or all competitive play. |
| “Explorers / Discover systems” in interacting/world | World and system exploration; F5. |
| “Socializers / Build relationships” in interacting/players | Social interaction with other players; F5. |
| Equal cards and amber marker | Equal area is layout, not prevalence. Marker is teaching emphasis, not a quiz result or recommended identity. F9. |

## 6. Level design

| On screen | Claim / basis / qualification |
|---|---|
| “Level design: pacing, gates, landmarks”; “Intensity”; “Rest / Test / Rest” | Level pacing can alternate demand and recovery. F1, F9. Curve heights and horizontal intervals are **schematic**, not measured effort or duration. “Rest” means lower demand, not necessarily inactivity. |
| “State: find the key before passing the gate”; “Key”; “Key gate” | Invented dependency: this gate requires its key. F9. The marker stops before the closed gate. This does not claim all progression gates are keys. |
| “State: key gate unlocked”; “Open gate”; solid route after gate | Explicit alternate state permits traversal. Caller sets `unlocked`; the illustration does not implement inventory or key collection. Dashed route indicates currently unavailable progression, not a secret path. F9. |
| Tower and “Landmark”; “A visible landmark helps orientation.” | Distinctive visible features can support orientation. F1/F9 as a level-design principle; not a guarantee of navigation or an empirical effect-size claim. The symbolic tower is placed beside the route. |
| Flag and “Goal” | Conventional destination symbol in the example. No victory condition or scale is specified. F9. |
| “Schematic route; pacing heights are illustrative.” | Explicit limits. Key/tower/gate geometry is symbolic, not a playable topology or consistent perspective. |

## 7. Reward schedules and ethics

| On screen | Claim / basis / qualification |
|---|---|
| “Reward schedules”; “Ratio example: reward after a number of actions” | Ratio schedules are response-count based. F7. Actions stand in for qualifying responses; calling an outcome a reward does not establish reinforcement for a particular person. |
| “Fixed / Every 3 actions” | Twelve action dots at counts 1–12. Reward rings at 3,6,9,12. F7 definition plus F9 example. |
| “Variable / Counts: 2, 4, 3, 3” | Rewards at cumulative counts 2,6,9,12. Mean count is 3 **only for this four-reward example**. This predetermined illustrative sample does not claim an underlying probability distribution. F7, F9. |
| “Interval example: first action after a wait” | Reward becomes available after elapsed time and is delivered by the first qualifying action at or after availability. Waiting alone does not pay automatically. F7. Intervals here reset after reward. |
| “Fixed / Wait: 3 units” | Actions at times 1,2,4,5,7,8,10,12; availability ticks at 3,7,10; rewards at 4,7,10. After time 10, next availability would be 13, outside view. F9. |
| “Variable / Waits: 2, 4, 3…” | Same action times; waits 2,4,3 then 4 yield availability at 2,6,10,14 and rewards at 2,7,10. Only availability through time 12 is shown. F9. No distribution or constant expected wait is asserted. |
| “Dot: action / Ring: reward / Example sequences”; interval legend “Tick: available”; “Action number →” or “Time units →”; ticks 0,3,6,9,12 | Exact visual encoding. Time units are abstract, not seconds or recommended reward timing. Distinct columns mean equal units in the chosen axis. F9. |
| “Ethics: disclose odds; respect the choice to stop.”; “Avoid pressure to spend or keep playing.” | F8 normative guidance. No money or random odds are modeled. If a real system uses chance, clear disclosure is recommended. This asset makes no universal retention, dopamine, addiction or legal claim. |

## 8. Balance matrix

| On screen | Claim / basis / qualification |
|---|---|
| “Balancing: a cost-benefit matrix”; “Compare trade-offs; no single score proves balance” | Compare dimensions and costs in context, then playtest. F1, F6. This is not a financial matrix or automated balance solver. |
| Columns “Move”, “Cost / stamina”, “Damage / hit points”, “Block / hit points” | Action costs versus two kinds of benefit; stamina and hit points are distinct units and are **never summed**. F9. Block means points prevented in this invented rule set. |
| Quick: 2,4,0; Heavy: 5,12,0; Guard: 3,0,10 | Original integer costs, damage and prevention. Frame 13 changes only Heavy stamina cost to 7. F9. Cells show exact values, no hidden normalization or score. |
| “Heavy hits harder; guard trades damage for protection.” | 12 damage > 4 damage; guard deals 0 but can block 10. F9. No guarantee which action is best. Names do not assert unstated attack speeds. |
| “Toy values; timing, range and context still matter.” | Timing, range, state, opponents and playtesting are omitted and can change relative value. F1/F6. No claim that equal benefit/cost ratios would suffice. |

## 9. Game economy

| On screen | Claim / basis / qualification |
|---|---|
| “Game economies: faucets and sinks”; “Creation adds currency; destruction removes it” | Currency sources/faucets create units; sinks remove them from the defined economy. F6. A payment to another player is not by itself a sink. |
| “Faucet / Quest reward / Creates 8 coins” | Invented quest mints eight units. F9. |
| “Currency in play / 28 coins” then “23 coins” | Aggregate supply, not an individual wallet. Starting 20; adding 8 yields 28; destroying 5 yields 23. F9. |
| “Sink / NPC fee / Removes 5 coins” | In this toy rule set, the NPC fee destroys currency. F9. NPC payments in other games need not destroy it if subsequently recirculated. |
| “20 + 8 − 0 = 28 coins” (step 1), “20 + 8 − 5 = 23 coins” (step 2) | Exact flow accounting for the current discrete step. Step 0, available for reuse, is `20 + 0 − 0 = 20`. Displayed totals are model output, not a build animation count. |
| “Player A” → “Player B”; “Player trade: total supply unchanged” | Pure transfer within this economy conserves total currency; no fee or destruction on that transfer is included. F6, F9. No amount is encoded in the moving dot. |
| “Closed example: one currency, no other flows.” | No conversion, price level, player population, redistribution model or inference that net creation automatically causes inflation. |

## 10. Onboarding

| On screen | Claim / basis / qualification |
|---|---|
| “Onboarding: the first five minutes”; “Make the next action understandable and worth trying” | A bounded example for introducing a game. F1 plus authored guidance. Five minutes is a design brief, not a universal attention span or proven optimal length. |
| “Goal / See a purpose”; “Try / Act in safety”; “Feedback / See what happened”; “Practice / Repeat unaided”; “Choice / Make a decision” | One proposed progression from goal to supported action to independent agency. F1, F9. Safety means a low-stakes learning opportunity, not a guarantee that every game must eliminate challenge or failure. |
| Timeline ticks 0–5, “minutes”, five equal blocks | Original example allocation: each block occupies one minute. Showcase markers at 1.5 and 4.5 minutes select Try and Choice. Equal durations are **illustrative**, not measured or required. |
| “Invite action, give feedback, then allow agency.” | F1/F9 design guidance for this plan, not an exhaustive tutorial formula. Accessibility, prior experience, adjustable pace and optional help need game-specific treatment. |
| “Example plan; timing depends on game and player.” | Explicit qualification; no promise of mastery, completion, retention or accessibility compliance in five minutes. |

## Error and review labels

“Costs need three integers from 0 to 12.”, “Use valid coin counts and step 0, 1 or
2.”, “Minute must be a number from 0 to 5.” and “No quantitative diagram drawn.”
describe the actual validated API limits. Invalid inputs do not create numbers.
Outlined/exploded/pulled-out captions describe editing operations only. Highlight,
part translation and isolation are teaching tools, not changes to the underlying
semantic relationships or quantitative examples.
