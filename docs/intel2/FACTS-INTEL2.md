# FACTS: intelligence-history assets

Claim and simplification ledger for Claude's review, 26 November 2026. This follows the existing
`FACTS.md` model: what appears, what it asserts, its historical/textbook basis, and deliberate
simplifications. Scope: the eight default assets and all 15 frames in `scenes/_assets-intel2.js`.
Custom caller-supplied text or data needs its own fact review.

## Evidence status and bibliography

**Source verification limit:** the brief prohibits network access; the supplied folder contains the
explainer conventions, but no intelligence-history source texts. The works below are bibliographic
bases from established historical/technical knowledge, **not documents retrieved or read during this
task**. Page numbers, editions beyond those stated, URLs, and exact source wording are not asserted.
The quoted-looking “AF” captions are short paraphrase labels, not authenticated transcript excerpts.
Historical claims should receive source-page review before a teaching film is released. None of the
offline software checks establishes historical or artistic acceptance.

| Ref | Basis for editorial checking |
|---|---|
| H1 | John Lewis Gaddis, *The Cold War: A New History* (2005): postwar conflict, crises and Soviet collapse. Christopher Andrew, *The Secret World: A History of Intelligence* (2018): broad intelligence-history context. |
| V1 | Robert Louis Benson, *The VENONA Story*, NSA (1996): project origins, duplicated Soviet pad material, early cryptanalytic breaks, and partial exploitation. |
| V2 | John Earl Haynes and Harvey Klehr, *Venona: Decoding Soviet Espionage in America* (1999): Soviet espionage messages and the history/limits of their recovery. |
| C1 | Christopher Andrew, *The Defence of the Realm: The Authorized History of MI5* (2009): Cambridge spies and the Burgess/Maclean and Philby histories. |
| C2 | Ben Macintyre, *A Spy Among Friends* (2014): Philby, Burgess and Maclean; Philby's 1963 flight. |
| M1 | Frederick D. Parker, *A Priceless Advantage: U.S. Navy Communications Intelligence and the Battles of Coral Sea, Midway, and the Aleutians*, NSA (1993): partial JN-25 exploitation and Midway intelligence. |
| M2 | Elliot Carlson, *Joe Rochefort's War* (2011): Station HYPO, identification of AF and the water-shortage ruse. |
| R1 | Gregory W. Pedlow and Donald E. Welzenbach, *The CIA and the U-2 Program, 1954–1974* (1992 study, subsequently declassified): aircraft/camera development, reconnaissance, 1960 incident. |
| R2 | Mary S. McAuliffe, ed., *CIA Documents on the Cuban Missile Crisis, 1962* (1992): U-2 photography and its interpretation during the crisis. |
| R3 | Kevin C. Ruffner, ed., *CORONA: America's First Satellite Program*, CIA (1995); Dwayne A. Day, John M. Logsdon and Brian Latell, eds., *Eye in the Sky: The Story of the CORONA Spy Satellites* (1998): program dates, film-return capsules and recovery. |
| A1 | FBI public case histories titled “Aldrich Ames” and “Robert Hanssen”: agency employment, first espionage years, arrests and guilty pleas. Public court/DOJ records are the appropriate cross-check for the precise plea dates. These pages/records were not accessed in this offline task. |
| S1 | David Kahn, *The Codebreakers* (1967; revised edition 1996): cryptanalysis, one-time-pad principles, traffic analysis and historical communications intelligence. R. J. Aldrich, *GCHQ* (2010): communications-intelligence context. |
| S2 | Filippo Neri, *Introduction to Electronic Defense Systems*, 2nd ed. (2001): introductory direction-finding/bearing concepts and measurement limitations. The exact source section has not been checked here. |
| K1 | Eric M. Hutchins, Michael J. Cloppert and Rohan M. Amin, *Intelligence-Driven Computer Network Defense Informed by Analysis of Adversary Campaigns and Intrusion Kill Chains* (2011), Lockheed Martin: seven-stage intrusion kill chain and defensive analysis. |

## Conventions across the pack

| On screen | Claim / basis / limit |
|---|---|
| Navy ground; teal/blue structures; amber flow; coral emphasis | **Convention, not a historical/material colour claim.** Uses `FLAT.C`. Signals/analysis pulses are conceptual, not literal visible radiation or known delivery routes. |
| Elements appear in a stagger, gently overshoot, then breathe/pulse | **Animation convention.** `p` is explanation build progress. `t` supplies illustrative secondary motion. Neither is elapsed historical time or a physical speed. |
| Callout leader dots and underlines | Identify the illustrated part or marker. No claim of measurement precision. |
| Rounded icons, paper bars, small hatches, symbolic people, film frames and terrain | **Simplified.** No reproductions of archival material or real people; no exact engineering geometry, geographic imagery or recovered message characters. |
| 1280×720, 24 fps, 15 review frames | Technical review-page parameters, not historical numbers. The fixed local time 2.4 s is arbitrary and not displayed. |
| Date-proportional axes | Event x positions follow the displayed year/date. Coarse year-only events use the start-of-year coordinate as a convention; they do not assert a 1 January occurrence. For dated events, fractions are the zero-based calendar day divided by that year's length. Nearby circle markers move vertically with stems to the unchanged x/date position. |
| Minor ticks, graph coordinates, animation rates, packet spacing, opacity, sizes | **Illustrative values, not evidence.** Unlabelled minor ticks on timelines fall on whole-year intervals. Graph/diagram positions are authored for readability. |

## 1. Cold War intelligence timeline — frame 0

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Cold War intelligence”; “Selected events · 1945–1991” | Selected public events in the requested postwar-to-Soviet-collapse window | H1. **Simplified:** a framing interval, not a claim that historians universally date the Cold War's beginning to 1945. This is not an exhaustive timeline. |
| “1945” / “WWII ends” | World War II ended in 1945 | H1; standard modern-history chronology. No exact day is claimed; Europe and the Pacific ended at different dates. |
| “1946 · Venona” / “First breaks” | Initial cryptanalytic breaks occurred in 1946 | V1, V2. Gardner's early work is part of this chronology. “Breaks” does not mean the entire system or corpus was read in 1946. |
| “Venona began in 1943; its first breaks came in 1946.” | The U.S. project began before the plotted range; early progress followed in 1946 | V1, V2. **Simplified:** “Venona” is used retrospectively as the familiar project name; its code names changed over its history. Collaboration and progress spanned years. |
| “1960 · U-2” / “Shot down over USSR” | A U-2 piloted by Francis Gary Powers was shot down over the Soviet Union on 1 May 1960 | R1. Marker uses `1960 + 121/366` (1 May in the leap year). Pilot, weapon and route details are not depicted. |
| “1962 · Cuba” / “Photo evidence” | U-2 photography supplied evidence of Soviet missile installations in Cuba during the crisis | R2. Marker uses `1962 + 286/365` for 14 October photography. Interpretation on 15 October and Kennedy's briefing on 16 October are distinct; the marker does **not** claim all happened on the photography date. Photography was one source among others. |
| “1991” / “USSR dissolves” | The Soviet Union dissolved in December 1991 | H1. Marker uses 26 December (`1991 + 359/365`); Gorbachev's resignation on 25 December is a different event. |
| Axis covers complete years 1945 through 1991 | Full requested interval is available | Internal right boundary is 1 January 1992, not a plotted 1992 event. No signal animates from event to event: proximity is chronology, not causal proof. |

## 2. The Cambridge Five — frames 1–2

| On screen | Claim | Basis and simplification |
|---|---|---|
| “The Cambridge Five” | A familiar grouping of five British Soviet spies | C1. **Simplified:** retrospective grouping, not a five-person organization chart or a claim they all worked together at one time. |
| “Five British men who spied for Soviet intelligence” | All five were British and served Soviet intelligence | C1. The drawing gives no precise recruitment dates or agency-service histories. |
| “Guy” / “Burgess”; “Donald” / “Maclean”; “Kim” / “Philby”; “Anthony” / “Blunt”; “John” / “Cairncross” | Names of the commonly identified Cambridge Five | C1, C2. “Kim” is Philby's familiar name. Busts are generic icons, not likenesses or evidence about appearance. |
| Five spokes to “Soviet intelligence” | Shared service/allegiance to Soviet intelligence | C1. **Simplified:** the hub combines institutions across time. There are no agent-to-agent edges, named handlers, operational channels or moving message packets. It does not show every connection. |
| Burgess and Maclean: “1951” | Both defected to the USSR in 1951 | C1, C2. Year-only captions; no itinerary or exact date is asserted. |
| Philby: “1963” | Philby defected to the USSR in 1963 | C1, C2. No assertion that this happened at the same place or in the same circumstances as the 1951 defections. |
| “Date badges = defections to the USSR” | Defines the date semantics | C1, C2. No badge on Blunt/Cairncross does not imply innocence, lack of Soviet service, or an otherwise complete biography. |
| “Affiliation links; not a complete contact or handler map.” | Explicit restriction on graph interpretation | Authored simplification notice. Frame 1 highlights the 1951 pair; frame 2 highlights Philby. Other dates remain visible as context. |

## 3. Venona — frames 3–4

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Venona · why pad reuse mattered” | Reused pad material enabled attacks on some Soviet encrypted communications | V1, V2. Not a defeat of a correctly used one-time pad. Production/duplication failures created reused material; exact circumstances and procedures are not modelled. |
| “Soviet messages · schematic symbols, not real ciphertext” | The historical corpus was Soviet traffic; displayed shapes are invented | V1, V2 for the history; authored disclosure for the symbols. There are no real or reconstructed message groups here. |
| “Ciphertexts” over two sheets | More than one encrypted message was involved in the reuse relationship | V1, V2; one-time-pad principle in S1. **Simplified:** two generic documents stand for a much larger, varied corpus. No dates, lengths or corpus counts are implied. |
| “Reused pad”; identical coloured patterns beside the two sheets | Some of the same key material was used more than once | V1, V2. **Simplified:** patterns show an abstract equality, not the content of a historical key, its length, or proof analysts possessed the actual pad. Soviet codebook/encipherment layers are omitted. |
| Two arrows converge on one “Partial reading” panel | Relationships exposed by reuse contributed to cryptanalytic recovery | V1, V2. **Simplified:** arrows compress years of analysis, linguistic knowledge, codebook reconstruction and external corroboration. Each ciphertext does not independently decrypt just by passing through a pictured pad. |
| Coloured recovered fragments mixed with darker gaps | Some material could be read; significant gaps remained | V1, V2. **Not to scale/statistical:** 18 illustrative blocks and their colour pattern are invented. `reveal` is animation progress, not a measured percentage, number of solved words or fraction of Venona's corpus. Even maximum reveal leaves gaps. |
| “Reuse exposed relationships; many messages stayed unread.” | Reuse was useful but did not yield universal readability | V1, V2. The piece does not claim recovery was immediate, complete or solely due to pad reuse. |
| Control view: “Fresh pads”; different patterns; “No reuse link” | Distinct pad material removes the depicted reuse relationship | S1 and standard one-time-pad theory. “No reuse link” is narrower than a claim that every possible system using fresh keys is secure. |
| “Secure one-time pads: random, secret and never reused.” | Core conditions for proper one-time-pad use | S1. Full statement: a uniformly random key at least as long as the message, kept secret and used once, supplies perfect secrecy in the ideal model. **Simplified caption:** message-length requirement, distribution/authentication and implementation issues are not pictured. The unique-mode panel remains unrecovered even if `reveal` is set to 1. |
| Warm pulses on analysis connectors | Illustrative flow of the explanation | No historical transmission direction, timing, interception method, practical attack or decryption algorithm is represented. |

## 4. Midway, 1942 — frames 5–6

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Midway · 1942”; “Before the June battle: partial decrypts + a confirming ruse” | Communications intelligence helped before the June 1942 battle; the water story reinforced target identification | M1, M2. **Simplified:** not the only evidence, not a full account of strategic decisions, and not a claim the ruse occurred during the battle itself. |
| “Evidence sequence” | The clockwise cards describe a logical/historical evidence sequence | Editorial framing, not geography, elapsed-time spacing or a tactical plan. |
| “Partial JN-25” / “recovery”; “U.S. Navy analysts” | Analysts recovered usable parts of Japanese naval communications protected by JN-25 | M1, M2. JN-25 was an enciphered code system, not a simple alphabet substitution. **Simplified:** codebook recovery, additives, other units and code-version changes are omitted. No universal/full break is asserted. |
| “Midway sends” / “water-shortage story”; “An unencrypted report” | Midway broadcast an unencrypted claim of a water shortage as a ruse | M1, M2. **Paraphrase:** the exact message text, routing and technical details are not reproduced. |
| “Japanese report:” / ““AF” short of water”; “Intercepted message” | A subsequent Japanese message associated AF with the water-shortage report | M1, M2. “AF” is the relevant Japanese designator. Caption is a brief historical paraphrase, not a quotation from an archival intercept. The arrows do not assert a direct Japanese reply to Midway. |
| “AF = Midway”; “Identification reinforced” | This supported the identification of AF as Midway | M1, M2. Deliberately says “reinforced”: analysts already had evidence, so the ruse is not represented as the sole discovery or sole reason for victory. |
| “Schematic sequence; JN-25 was only partly read.” | Limits the diagram and the meaning of “breaking JN-25” | M1, M2. `step` controls explanation progress, not days or decode rates. All four cards remain visible in both review frames. |

## 5. Reconnaissance — frames 7–8

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Reconnaissance · U-2”; “Photographic reconnaissance aircraft · schematic plan view” | The U-2 carried cameras for photographic reconnaissance | R1. **Simplified:** a generic early photographic role, not all equipment carried by every U-2 variant. |
| “Long wings” pointing to a narrow, long-span silhouette | Long, high-aspect-ratio wings are a distinctive U-2 feature | R1. **Not to scale:** drawn span, sweep, fuselage, tail and canopy are symbolic; no engineering dimensions or exact variant are asserted. |
| “Camera beneath” / “the fuselage” | An underside camera installation observes terrain below | R1. **Simplified:** a plan-view dot marks a camera below the fuselage; it is an explanatory cutaway convention, not a visible top-surface lens. Internal camera arrays and optical paths are not modelled. |
| Amber triangle/rectangle over small ground shapes | The camera photographs a ground footprint | R1. **Not to scale:** a plan view of the aircraft and symbolic terrain are combined into a teaching diagram. The triangle is not a real beam or a calibrated field of view. Buildings, roads and exposure timing are invented. |
| “Photographic film”; three small illustrated film frames | Imagery in the depicted historical photographic role was recorded on film | R1. **Simplified:** film perforations/frame shapes are generic symbols, not a claim about the dimensions or exact format of U-2 camera stock. Arrow means recording, not a digital or radio downlink. |
| “Symbolic terrain and proportions; not to scale.” | Explicit scale/imagery limitation | Author disclosure. No geographic location, altitude, speed or resolution claim. |
| “Reconnaissance · CORONA”; “1960–1972 · schematic film-return sequence” | CORONA's successful imagery-return era began in 1960 and the program ended in 1972 | R3. **Simplified:** development and failed launches began earlier; this label does not assert the project itself was first conceived or launched in 1960. |
| “Camera satellite” and a cylindrical camera/film vehicle | CORONA used orbital photographic reconnaissance vehicles | R3. **Simplified:** a generic camera vehicle, symbolic lens/film reel and antennas; not a particular KH model or exact Agena configuration. No solar-array claim. |
| “Film capsule”; capsule moving away from the camera vehicle | Exposed film was physically returned in a reentry vehicle/capsule | R3. **Simplified:** separation, deorbit, attitude, heat shield and atmosphere are compressed into an arrow; no orbital trajectory or force/velocity data. The amber circle is a film symbol, not a glowing physical component. |
| “Parachute” over a second drawing of the capsule | The return capsule descended beneath a parachute | R3. **Sequence convention:** the middle and right capsules represent the same type of object at successive stages, not two simultaneous capsules from a specified mission. Number of return vehicles varied by CORONA version. |
| “Mid-air recovery”; aircraft and line near the suspended capsule | Recovery aircraft could catch the parachute/capsule system in flight | R3. **Simplified:** canopy, shroud lines and pickup line stand for the recovery operation; detailed interception/snatch equipment and aircraft model are omitted. This is not flight instruction. |
| “Film returned to Earth; no digital image downlink.” | CORONA imagery was returned on physical film rather than electronically transmitting digital photographs | R3. This does **not** mean the satellite had no telemetry or radio communications. Water recovery was also possible; the illustrated method is not asserted to be universal or always successful. |

## 6. Public espionage cases — frames 9–10

| On screen | Claim | Basis and simplification |
|---|---|---|
| “Aldrich Ames · CIA officer” | Ames worked for the CIA | A1. No particular rank, job title or period of employment is asserted. |
| “Robert Hanssen · FBI agent” | Hanssen was an FBI special agent | A1. No claim that he worked for the CIA. |
| “Espionage for Soviet, then Russian intelligence” | Both supplied information to Soviet and, after the Soviet collapse, Russian intelligence | A1. **Simplified:** combines changing intelligence organizations and periods of activity. It does not imply a single uninterrupted relationship. |
| Ames “1985” / “Begins spying” | Ames began providing information to Soviet intelligence in 1985 | A1. Year precision only; the plot uses the year coordinate, not a claimed 1 January date. |
| Ames “21 Feb 1994” / “Arrested” | Arrest on 21 February 1994 | A1. Axis value `1994 + 51/365`. This is an arrest date, not his plea or sentencing date. |
| Ames “28 Apr 1994” / “Pleads guilty” | Guilty plea on 28 April 1994 | A1; public court records are the precise-date cross-check. Axis value `1994 + 117/365`. No separate sentencing-date claim is made. |
| Hanssen “1979” / “Begins spying” | First espionage for Soviet intelligence began in 1979 | A1. Not 1985; that later year belongs to a resumed period. No exact day/month is claimed here. |
| Hanssen “18 Feb 2001” / “Arrested” | Arrest on 18 February 2001 | A1. Axis value `2001 + 48/365`. |
| Hanssen “6 Jul 2001” / “Pleads guilty” | Guilty plea on 6 July 2001 | A1; public court records are the precise-date cross-check. Axis value `2001 + 186/365`. Not the later sentencing date. |
| “Selected milestones · gaps include periods without spying” | The timelines are incomplete and the axis is not continuous activity | A1. **Simplified:** no detailed activity intervals are encoded. This caveat particularly matters for Hanssen's interrupted espionage history; it is not a claim about exact pauses for each person. |
| “Spy cases; not controlled double-agent operations.” | These familiar cases concern insiders spying for an adversary, rather than the controlled-double-agent mechanism | A1, intelligence-history distinction in H1/C1. Popular use of “double agent” is broader, but this pack does not teach that the home agency knowingly controlled their service to the adversary. No operational tradecraft is shown. |

## 7. SIGINT basics — frames 11–12

| On screen | Claim | Basis and simplification |
|---|---|---|
| “SIGINT · direction finding” | Direction finding is a signals-intelligence technique | S1, S2. SIGINT means signals intelligence; the drawing is the introductory radio-bearing case, not all SIGINT disciplines. |
| “Intersecting bearings estimate a transmitter’s location” | Multiple directional observations can constrain source location | S2 and elementary bearing-intersection geometry. **Simplified:** ideal two-dimensional bearings to one stationary source; no range measurement is required by this diagram. |
| “Receiver A”, “Receiver B”, “Receiver C” and radio icons | Three illustrative receiving positions | Synthetic labels/coordinates; not real sites, equipment, frequencies or channels. Receiver count is an example, not a rule that exactly three are always required. |
| Dashed bearing lines meet at “Estimated source” / “Bearings intersect” | The pictured directions are geometrically consistent with the source | Geometry is checked offline: the three line/source cross products are zero within numerical tolerance. **Simplified:** the diagram uses known source coordinates to construct ideal lines; it does not solve real observations. The lines are bearings, not three physical rays intersecting in the air. |
| Faint ellipse around source | Real measurements have uncertainty | S2. **Not a computed result:** arbitrary illustrative extent, not a confidence contour, error probability or achievable accuracy. Exact ideal intersections and the ellipse serve different teaching roles. |
| “Ideal bearings; real measurements have uncertainty.” | Separates the ideal diagram from real DF | S2. Real angular errors, propagation, multipath, poor geometry, movement and front/back ambiguity are not modelled. Pulsing rings are symbolic radio emission, not a wavelength/speed scale. |
| “SIGINT · traffic analysis” | Communication patterns can be examined without reading message text | S1. **Simplified:** one graph view of communication metadata, not a complete analytic method. |
| “Who communicates with whom, when and how much” | Endpoints, timing and volume are metadata dimensions | S1. The still graph draws endpoints/relative volume; moving packets provide an illustrative timing dimension, not real timestamps or a measured timeline. |
| “A”, “B”, “C”, “D”, “E”; “Communication links” | Five synthetic endpoints with directed communications | **Synthetic data:** A→B, A→C, B→D, C→D, D→E. These are not actual users, stations, governments or organizations. No inference of guilt or intention. |
| “Connected node” points to D in the default graph | D has the greatest incident-edge count in the default graph | Three incident edges for D versus two each for A/B/C and one for E. The helper recomputes this for custom graphs. This is connectivity, not a claim D is a controller or has the most messages. |
| “Line width = message count” | Thicker arrows represent greater relative volume | **Synthetic convention:** edge counts are 2, 6, 3, 4, 8 in the order above. These numbers are not printed or measured; width is `2 + 0.65 × count`. Packet frequency also increases with count, without a real time-window claim. |
| “Synthetic metadata; message content is not shown.” | No real intercepts or recovered content are being displayed | Author disclosure. Arrow directions indicate the synthetic senders/receivers only. |

## 8. Defensive cyber kill chain — frames 13–14

| On screen | Claim | Basis and simplification |
|---|---|---|
| “The cyber kill chain”; “Lockheed Martin’s seven-stage defensive model” | Attribution and intended defensive framing | K1. It is an analytic model, not a claim that every intrusion follows one fixed sequence. |
| 1 “Reconnaissance” | First canonical stage | K1. High-level meaning: gathering information about a prospective target. No targets or collection procedures are supplied. |
| 2 “Weaponization” | Second canonical stage | K1. High-level meaning: preparing a malicious capability for use. No construction guidance is supplied. |
| 3 “Delivery” | Third canonical stage | K1. High-level meaning: conveying that capability toward the target. No delivery instructions are supplied. |
| 4 “Exploitation” | Fourth canonical stage | K1. High-level meaning: triggering a weakness or execution condition. No vulnerability or exploit details are supplied. |
| 5 “Installation” | Fifth canonical stage | K1. High-level meaning: establishing a malicious presence. No persistence steps are supplied. |
| 6 “Command” / “and Control” | Sixth canonical stage, “Command and Control” | K1. The two-line layout does not change the stage name. No control-channel instructions are supplied. |
| 7 “Actions on” / “Objectives” | Seventh canonical stage, “Actions on Objectives” | K1. No action instructions or specific harmful objective is supplied. |
| Numbers 1–7 and a snake of arrows | The model's canonical order | K1. First row left-to-right; then downward; bottom row right-to-left. **Simplified:** equal card sizes and arbitrary connector lengths do not encode time, probability, effort or importance. |
| “Find defensive opportunities” | The stages help structure defensive analysis | K1. Not a recommendation for any particular security product or operational action. |
| “Interrupt here”; shield between Delivery and Exploitation | Illustrative intervention before a later stage | K1's defensive framing. **Simplified:** a possible interruption in the model, not a claim of guaranteed prevention. No downstream packet is drawn; later stages remain as muted context rather than vanishing from the model. |
| “Defensive model; real attacks can skip or repeat stages.” | Real behavior need not follow a simple one-pass seven-card progression | Model limitation/inference, not a quotation from K1. Some attack forms do not fit this intrusion model neatly, and separate intrusion attempts/campaign iterations complicate the sequence. |

## Remaining review gates

1. Source-page review of the historical claims and precise dates against the bibliography. The
   no-network task constraint has not been silently treated as source verification.
2. Claude's rendered inspection of every showcase frame, including actual fonts, leaders, date
   markers, aircraft/capsule silhouettes and all on-screen simplification labels.
3. If these assets are used in an animated teaching sequence: view the actual motion at intended
   size and review its narration/labels together. A passing Node command recorder is not watched
   playback or a browser rendering proof.

No narrative script, voiceover, music or finished film was created. No asset is labelled as visually
accepted, and this record does not claim any of those review gates has passed.
