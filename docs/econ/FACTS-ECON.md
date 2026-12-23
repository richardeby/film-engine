# FACTS: economics asset labels and claims

For Claude's review of `scenes/_assets-econ.js` and `explain/pieces/econ/`.
Recorded 26 November 2026. All numerical data are authored teaching examples,
not observations, country statistics, current policy or investment forecasts.

The task prohibits network access. The textbook bases below identify standard
introductory topics from established textbooks; no external text, edition,
page number or quotation was retrieved or verified during this task. They are
topic-level attribution, not a claim of fresh source verification. Equations
and examples were checked independently in the offline validation script.

Textbook topic keys used in the tables:

- **SD:** OpenStax, *Principles of Economics*, supply, demand and equilibrium;
  changes in demand/supply; price ceilings/floors and excess demand/supply.
- **EL:** OpenStax, *Principles of Economics*, price elasticity of demand;
  determinants of elasticity and point versus midpoint measures.
- **IN:** OpenStax, *Principles of Economics*, inflation, price indices,
  purchasing power, nominal and real values.
- **MP:** OpenStax, *Principles of Economics*, monetary policy, interest rates,
  aggregate demand, policy lags and limitations.
- **GDP:** OpenStax, *Principles of Economics*, measuring domestic output and
  income using expenditure; Mankiw, *Principles of Economics*, circular flow
  and measuring national income.
- **OC:** Mankiw, *Principles of Economics*, opportunity cost, trade-offs,
  interdependence and gains from trade.
- **FI:** OpenStax, *Principles of Finance*, time value of money, simple and
  compound interest. The balance identities below are arithmetic, not advice.
- **MS:** OpenStax, *Principles of Economics*, perfect competition, monopoly,
  monopolistic competition and oligopoly.
- **BC:** OpenStax, *Principles of Economics*, business cycles, real output,
  aggregate activity and recession. Recessions are broader than one series.

## General visual conventions

| On screen / behavior | Claim or interpretation | Basis / simplification |
|---|---|---|
| Dark navy ground, teal/blue structures, amber signals, coral emphasis | Visual categories, not real-world colours or moral judgments | **Convention.** All colours use `FLAT.C`. No colour means good/bad policy, country or market structure. |
| Titles, leader dots, underlines, bars, rounded panels, charts and symbols | Identify the quantities or concepts discussed | **Simplified.** Shapes stand for concepts, not real buildings, coins, inventories or measured populations. |
| `p` entrance, decorative overshoot and breathing edge marks | Introduce and distinguish elements | **Not data.** Entrance progress is not economic time, growth or a stochastic process. Data positions do not overshoot. |
| `t` rings and travelling pulses | Direct attention or show flow direction | **Not to scale.** Speed, frequency and number of pulses are not lags, transaction volumes or growth rates. |
| `u` economic progress | A timeline-controlled state documented for each asset | **Simplified.** Some states interpolate examples; monetary progress is graphic sequencing; compound interest advances completed crediting periods. |
| 18 review frames, one or two per asset | Asset states chosen for still inspection | These are not a narrated or timed teaching film, and frame intervals have no economic interpretation. |
| Validation placeholders: “Check the supplied teaching example”, “No quantitative diagram drawn”, and input-specific reasons | The requested model is outside the implemented contract | Software messages, not economic claims; see `ASSETS-ECON.md`. |

## Supply and demand — frames 0–1, plus reusable modes

| On screen | Claim | Basis / simplification |
|---|---|---|
| “Supply and demand”; “Price per unit; quantity per period”; axes “Price”, “Quantity” | Price on the vertical axis; quantity over a stated period on the horizontal | SD. **Simplified:** arbitrary price/quantity units and no specific good or period. Default axis ticks Q=0,60,120 and P=0,7,14 are graph coordinates, not observations. |
| D0, D1: downward blue curves | For this model, a higher own price implies a smaller quantity demanded; D1 is the shifted demand schedule | SD. **Simplified linear normal downward demand:** `P=12−0.1Q`, then `P=14−0.1Q`. No claim that all possible goods/situations have this shape. |
| S0: upward teal curve | For this model, more output is supplied at higher prices | SD. **Simplified linear supply:** `P=0.1Q`; no capacity kink or production timing. |
| “Equilibrium”, “Qd = Qs”, P=6, Q=60; equilibrium dot | Intersection of desired quantities supplied/demanded | SD. `12−0.1Q=0.1Q ⇒ Q=60, P=6`. A static market-clearing model, not a promise of immediate adjustment in actual markets. |
| “Curve shift”, “Other determinants”, “New equilibrium”, “Dashed: initial curves” | A non-own-price determinant changes the entire schedule; the initial curve remains visible | SD. At `u=1`, demand intercept increases by 2 with supply unchanged: `14−0.1Q=0.1Q ⇒ Q=70, P=7`. Demand increases at every fixed P. An alternative positive supply intercept shift moves inverse supply upward and is a **decrease** in supply. No particular determinant is asserted without an authored example. |
| Shift arrow from the old intersection to the new one | Comparison of two equilibria | **Simplified.** The interpolation is not an adjustment trajectory, speed estimate or cobweb model. |
| Movement mode: “Along demand”, “Own price changes”, “Same demand curve”, “Supply shown for context” | Change in quantity demanded due to own-price change, holding the demand schedule fixed | SD. Default P=6→8 gives Qd=60→40, all on `P=12−0.1Q`. These are not all equilibria with the unchanged supply curve. |
| “Shortage: 40”, “At price 4”, “Qd 80; Qs 40” | Quantity demanded exceeds quantity supplied by 40 at that price | SD. `Qd=(12−4)/0.1=80`; `Qs=4/0.1=40`. “Shortage” is excess demand, not scarcity in general. |
| “Surplus: 40”, “At price 8”, “Qd 40; Qs 80” | Quantity supplied exceeds quantity demanded by 40 at that price | SD. `Qd=40`, `Qs=80`. “Surplus” here means excess supply, not consumer/producer surplus. |
| Horizontal dashed prices, endpoint dots and thick gaps | Compare quantities at one **common price** | SD. Gaps are horizontal quantity differences; they are not welfare areas. No ceiling/floor law is implied. |
| “Simplified linear market; other determinants held fixed.” | The restrictions of the static diagram | SD; explicitly marked simplification. Quantities are truncated at zero if an authored price implies a negative linear quantity. |

## Elasticity — frame 2

| On screen | Claim | Basis / simplification |
|---|---|---|
| “Demand elasticity”, “Responsiveness to price”; matching P/Q axes | Elasticity measures proportional quantity response to price; comparing curve steepness requires attention to units/scales | EL. Both panels share identical axis ranges. **Simplified:** constant-elasticity functions, not estimated demand. |
| “Elastic: \|Ed\| = 2.0”, “Inelastic: \|Ed\| = 0.5”; configurable “Unit elastic” | Magnitude greater than 1 is elastic, less than 1 inelastic, equal to 1 unit elastic | EL. `Q=Q0(P/P0)^(-e)` implies `−(dQ/dP)(P/Q)=e`. Absolute magnitude shown, rather than the negative signed coefficient. |
| “One brand” versus “Table salt” | A brand with close substitutes can be relatively elastic; a small-budget necessity can be relatively inelastic | EL. **Illustrative examples only.** Not universal characteristics; brand attachment, market definition, substitutes and horizon change the result. e=2 and e=0.5 are NOT empirical estimates for these examples. |
| P 10→12, +20% in both panels; Q 100→69.4 (−30.6%) and 100→91.3 (−8.7%) | Different constant elasticities imply different finite responses to the same price change | Calculated: `100×1.2^(−2)=69.444444…`; `100×1.2^(−0.5)=91.287092…`. Percent change uses the initial value. Rounded display, unrounded calculation. |
| Two endpoint dots and arrow | Initial and current demand points | **Simplified.** The arrow is an endpoint comparison. It is not proof of observed behavior. The printed e values are point elasticities, not the ratio of these finite percentage changes or an arc/midpoint elasticity. |
| “Illustrative coefficients; substitutes and time horizon matter.” | Limits and determinants of the example | EL. No cross-price, income elasticity, revenue or policy recommendation is claimed. |

## Inflation — frames 3–4

| On screen | Claim | Basis / simplification |
|---|---|---|
| “A simplified CPI basket”, “Same quantities; compare the cost across two periods” | A fixed-quantity price index compares costs of the same bundle | IN. **Simplified Laspeyres-style illustration:** `100 × Σ(q0×pt)/Σ(q0×p0)`. Not an actual official CPI series. |
| Bread ×2, $2.00→$2.20; Milk ×1, $4.00→$4.40; Bus rides ×2, $1.00→$1.10 | Item quantities and unit prices in the example | **Invented data.** Basket icons/slats are decorative, not counts of units. No claims about actual bread, milk or fares. |
| Base cost $10.00; now $11.00; “Index = 110.0”; “Base period = 100”; “Period inflation: 10.0%” | Weighted basket cost rose by 10% over this unspecified period | `(2×2)+(1×4)+(2×1)=10`; `(2×2.2)+(1×4.4)+(2×1.1)=11`; `11/10×100=110`; `(110/100−1)×100=10%`. Period inflation, not necessarily annual inflation. |
| “Fixed basket illustration; official CPI methods are more detailed.” | A teaching index omits statistical procedures | IN. **Omitted:** population coverage, sampling, expenditure weights at scale, item replacement, quality adjustments and lower-level aggregation; basket updating/substitution effects. |
| “Inflation and purchasing power”; “Separate example: constant annual inflation of 3%” | A different assumed price-growth path, independent of the basket | IN. **Assumed constant inflation, not a forecast.** Over ten years, price factor `1.03^10=1.343916379…`, not 1.30. |
| “A fixed $100 buys $74.41 of base-year goods after 10.0 years”; “Price index: 134.39” | Fixed nominal money buys less after the price level rises | `100/1.03^10=74.409391…` base-year dollars of goods. This is 74.41% of its initial purchasing power, a decline of about 25.59%, not a 34.39% decline. The banknote amount remains $100. |
| “Starting amount: $1,000”; “Growth: 5% per year”; “Nominal: $1,628.89”; “Real: $1,212.05” | Nominal growth and price growth must be distinguished | IN/FI. `1000×1.05^10=1628.894626…`; divide by `1.03^10` to obtain `1212.050579…` in base-year dollars. This is a separate growing amount from the fixed $100 panel. |
| Nominal and real horizontal bars; “Base-year dollars” | Compare balances at the same date and common dollar base where appropriate | Bar lengths proportional to displayed values. Nominal uses date-of-measurement dollars, real uses base-year dollars. **Simplified:** one representative price index and constant rates. |
| “Real = nominal ÷ price index × 100. Constant rates assumed.” | Deflation formula when the base index is 100 | IN. Example's exact real annual growth is `1.05/1.03−1≈1.94175%`; merely subtracting 3% from 5% is an approximation, not used here. |

## Central banks and interest rates — frames 5–6

| On screen | Claim | Basis / simplification |
|---|---|---|
| “Central banks and interest rates”; “Expected effects, other things equal; outcomes vary” | Policy rates can affect wider financial conditions and aggregate demand | MP. Educational expected directions, no recommendation or current institution/rate claim. |
| Tightening: Policy rate ↑ → Borrowing costs ↑ → Total spending ↓ → Inflation pressure ↓ | Higher policy rates tend to raise borrowing costs, restrain interest-sensitive demand and reduce inflationary pressure | MP. **Simplified borrowing-cost/aggregate-demand channel.** Pass-through is incomplete and differs across lenders, maturities, borrowers and contracts. Other shocks can offset the direction of observed outcomes. |
| Easing reverses those arrows | Lower rates tend to ease borrowing costs and support spending/inflationary pressure | MP. Same qualifications. Not a guarantee; policy constraints and weak transmission can limit effects. |
| “Lags: months to years; timing varies”; arrow order | Real spending and inflation responses generally unfold with delays | MP. Broad qualitative teaching range, **not** a fixed numerical forecast or empirical calibration. Market rates can respond rapidly or in anticipation. The on-screen sequencing fractions are purely graphical. |
| “Transmission also depends on banks, expectations and shocks.” | Transmission is conditional and involves more than the policy-rate arrow | MP. **Omitted:** exchange rates, asset prices/wealth, credit constraints, expectations feedback, supply shocks and detailed institutional implementation. |
| Callout “Inflation pressure”, “A change in price growth” | Lower inflationary pressure is not necessarily falling prices | IN/MP. Disinflation can coexist with a rising price level; a downward arrow does not assert deflation. |
| “Simplified borrowing-cost channel; not a mechanical forecast.” | Explicit model limitation | MP. No estimated elasticities, effect sizes, actual calendar or automatic causal inference. |

## GDP accounting — frame 7

| On screen | Claim | Basis / simplification |
|---|---|---|
| “GDP = C + I + G + (X − M)”; “Final domestic production, measured by expenditure” | Expenditure measures the market value of final goods/services produced domestically within a period | GDP. **Simplified expenditure identity**; statistical discrepancies, valuation detail and nonmarket imputation are omitted. Final prevents double-counting intermediate output. |
| C, “Consumption”, 600 | Household consumption expenditure | GDP. Hypothetical units; new residential construction belongs in I rather than C in this convention. |
| I, “Private investment”, 200 | Gross private domestic investment: fixed investment, residential investment and inventory change | GDP. Financial asset purchases are not production investment. Negative inventory investment is possible. Public investment is in G here. |
| G, “Government purchases”, 250 | Government consumption and gross investment in goods/services | GDP. Transfers are not government purchases, though recipients may subsequently spend money in C. |
| X, “Exports”, 100; M, “Imports”, −150 | Add exported domestic production; remove foreign production embedded in expenditure | GDP. Imports are subtracted to isolate domestic production, **not** because they are inherently harmful or because every import rise mechanically reduces GDP independently of C/I/G. |
| “Subtract imports”, “Included within C, I or G” | The expenditure totals include purchases that may be imported | GDP, textbook accounting explanation. The decomposition here uses the simplified domestic-use convention; detailed national-account treatment of re-exports and other adjustments is omitted. |
| “GDP = 1,000”; “Illustrative units” | Sum of the example's five values | `600+200+250+100−150=1000`; net exports `100−150=−50`. Same period and compatible valuation for all components. No dollar scale or actual country is asserted. |
| “Gross investment includes depreciation; transfers are excluded.” | Gross investment includes replacement of depreciated capital; net investment deducts depreciation. Transfers do not directly enter G | GDP. The caption is shorthand: depreciation is not added twice as a separate expenditure. This is not a real-chain-index additive-component claim. |

## Circular flow — frame 8

| On screen | Claim | Basis / simplification |
|---|---|---|
| “The circular flow of income”; “Real resources and money travel in opposite directions”; Households, Firms | The two sectors exchange factors and output, with corresponding money payments | GDP. **Simplified two-sector closed economy**. Not a complete diagram of the five-component GDP identity. |
| “Labour & other inputs” arrow households→firms | Households supply production factors in the model | GDP. “Other inputs” means household-owned factors such as capital/land services, not all intermediate goods, which can be firm-to-firm. |
| “Wages, rent & profit” arrow firms→households | Factor income is paid to the owners of production factors | GDP. Examples, not an exhaustive income taxonomy; interest and other income detail are not separately labelled. Profit represents residual income to owners. |
| “Goods & services” arrow firms→households | Firms produce consumption output for households | GDP. **Simplified:** no accumulation or intermediate flows drawn. |
| “Consumption spending” arrow households→firms; “Money flows” | Households pay firms for consumption | GDP. Under the diagram's no-saving/no-investment restrictions, spending returns as income; it is not a full financial accounting simulation. |
| “Simplified: no government, saving, financial sector or foreign trade.” | Explicit scope | GDP. Also no taxes, transfers, retained earnings, borrowing, inventories or depreciation accounting. Signals are symbolic, with no amounts or independent conservation claim for animated dots. |

## Compound interest — frames 9–10

| On screen | Claim | Basis / simplification |
|---|---|---|
| “Compound interest”; “5% nominal annual rate; 1 compounding period(s) per year” | The example credits interest annually at a fixed annual 5% rate | FI. Generic arithmetic, no financial product, guarantee or forecast. |
| “Dollars”, “Years”; teal compound path and dashed blue simple path; flat principal reference | Compare balances over time from the same principal at the same stated nominal rate | FI. `A=P(1+r/m)^k`, where k is completed periods and elapsed years=k/m. Simple interest is `P(1+r×years)`. Axes start at zero; default top tick is $2,000. |
| “Principal: $1,000”; year 5 compound $1,276.28, simple $1,250.00 | Five years of compounding versus simple accumulation | `1000×1.05^5=1276.2815625`; `1000×(1+0.05×5)=1250`. Compound interest earned is $276.28, not the full balance. |
| Year 10 compound $1,628.89, simple $1,500.00 | Ten-year comparison | `1000×1.05^10=1628.894626…`; simple `1000×1.5=1500`; difference $128.89. No premature rounding in the calculation. |
| “Interest earns interest.” | Reinvested/credited interest participates in later compounding | FI. At zero rate there is no growth. Only nonnegative rates are supported in this simpler asset. |
| Optional monthly compounding | Same 5% nominal annual rate, 12 periods/year | `1000×(1+0.05/12)^120=1647.009497…`, rounds $1,647.01. Effective annual rate differs from the nominal rate; no claim that those are equal. |
| Straight joins between plotted balances | Visual guide through credited balances | **Simplified.** Not a continuous accrual contract. Timeline u advances completed periods; long series sample at most 501 credited-balance vertices. |
| “Fixed rate; no contributions, withdrawals, taxes, fees or inflation.” | The restrictions of the formula and comparison | FI. Values are nominal. Inflation-adjusted purchasing power is a separate asset. |

## Opportunity cost — frames 11–12

| On screen | Claim | Basis / simplification |
|---|---|---|
| “Opportunity cost”; “One resource; choose one project. Benefits are hypothetical.” | Mutually exclusive uses force a choice | OC. **Simplified:** one resource, comparable net-benefit units, no uncertainty or partial allocation. |
| Project A=100 units, B=80, C=30; proportional bars | Net values of three hypothetical alternatives | Authored example, not market prices or measured preferences. Costs have already been incorporated in net benefit, so comparing values is meaningful within this model. |
| “Chosen”, “Next best”, “Also forgone”; “Value of the next-best alternative” | Opportunity cost is the best alternative sacrificed by a choice | OC. Do not add all alternatives together when only one could have been chosen. |
| Choose A: opportunity cost 80; choose B: opportunity cost 100 | The next-best forgone use changes with the choice | `max(80,30)=80`; `max(100,30)=100`. This is distinct from net advantage: A's advantage over B is 20 units, not its opportunity cost. Choosing B is permitted even though A's stated value is larger; the diagram reports that cost, not an optimizing recommendation. |
| “Simplified: comparable net benefits; mutually exclusive uses.” | Explicit scope | OC. Does not measure actual subjective benefits or solve choices with joint use, sunk costs or risk. |

## Comparative advantage — frames 13–14

| On screen | Claim | Basis / simplification |
|---|---|---|
| “Comparative advantage”; “Two countries, two goods; output per worker-day”; A/B and Wheat/Cloth | Two technologies with different relative opportunity costs | OC. **Invented countries, divisible goods, fixed linear productivity and labour.** No actual country's performance is asserted. |
| Productivity A: 4 wheat or 2 cloth; B: 1 wheat or 3 cloth | A worker-day allocated entirely to one sector produces the listed amount | OC. These are **alternative outputs**, not simultaneous full outputs from one worker-day. A has absolute advantage in wheat, B in cloth; comparative advantage is established separately by relative costs. |
| “Cost of 1 Wheat”, A 0.50 cloth, B 3.00 cloth; “Cost = forgone output” | Opportunity cost of a wheat unit is cloth productivity divided by wheat productivity | A `2/4=0.5`; B `3/1=3`. Cloth costs are the reciprocals: A 2 wheat, B 1/3 wheat. |
| “A: lower cost of Wheat”; “B: lower cost of Cloth” | Each has a comparative advantage in one good | OC. Comparison uses **opportunity cost**, not simply units per day. Both countries could still gain in other examples where one has absolute advantage in both goods. |
| “Specialize, then exchange; compare consumption bundles”; “Full specialization assumed” | Reallocate production according to these opportunity costs | **Simplified full specialization**, not a general prediction. Each has 10 worker-days. Before trade each devotes 5 to each good: A=(20 wheat,10 cloth); B=(5 wheat,15 cloth). After specialization A produces (40,0), B (0,30). |
| “Before” / “After trade”, Wheat / Cloth; “Exchange: 12.0 Wheat for 12.0 Cloth” | A sends 12 wheat to B; B sends 12 cloth to A | Feasible exchange from specialized output: A=(40−12,0+12)=(28,12); B=(0+12,30−12)=(12,18). Teal arrow is wheat, blue is cloth; speed is symbolic. |
| “Both bundles improve”; “More of at least one good” | In this example neither loses any good and each gains | A gains (8 wheat,2 cloth); B gains (7 wheat,3 cloth), **strictly more of both** here. The reusable label uses the weaker correct test of no losses plus at least one gain per country. Assuming more of these goods is preferred, this is a sufficient bundle improvement. |
| Exchange ratio, implicitly 1 wheat : 1 cloth | Terms fall strictly between opportunity costs | `0.5 < 1 < 3` cloth per wheat. Terms inside that interval create scope for gains; a chosen trade volume still must be checked against the baseline bundles. The code checks bundles and does not label every feasible trade mutually beneficial. |
| After-trade totals | Goods are conserved in exchange; production changes enable the gains | After specialization/trade: wheat=28+12=40, cloth=12+18=30. Baseline totals=25 wheat,25 cloth. Aggregate gains=15 wheat and 5 cloth come from production reallocation, not from trading conjuring goods. At every u, exchange conserves each specialized total. |
| “Simplified: constant productivity, full employment, no trade costs.” | Strong teaching assumptions | OC. Also divisible resources/goods, no tariffs, shipping losses, adjustment costs, increasing marginal cost, internal distribution conflicts or price-formation process. Mutual country-bundle improvement does not prove every person gains. |
| Custom cases: “Compare the bundles”, “Gains depend on the trade” | An authored trade may fail the sufficient improvement test | Correct caution based on actual calculated bundles. It does not assert that every trade failing the componentwise test reduces utility; preferences could allow substitution. Equal relative costs are rejected by this strict-advantage demo. |

## Market structures — frame 15

| On screen | Claim | Basis / simplification |
|---|---|---|
| “Market structures”; “Textbook categories within a defined market” | Structure depends on relevant product/geographic market and the nature of competition | MS. **Ideal types**, not a diagnosis of real industries or an ideological ranking. |
| “Perfect competition”; “Many; identical product”; “Price takers; free entry” | Standard model with many small firms, homogeneous product, price taking and entry/exit | MS. “Free entry” means absence of significant entry barriers, not zero startup resource cost. Other ideal assumptions, including information, are not diagrammed. |
| “Monopolistic competition”; “Many; differentiated”; “Some price-setting power” | Many firms sell differentiated products and face downward demand for their variety | MS. Relative ease of entry is part of the standard model but not separately printed on the small card. Degree of power depends on substitutes and demand. |
| “Oligopoly”; “Few; strategic interaction”; “Substantial entry barriers” | A few important firms can affect one another's outcomes, often protected by substantial barriers | MS. Typical textbook characterization. Products may be similar or differentiated; a literal numerical seller-count threshold is not claimed. |
| “Monopoly”; “One; no close substitute”; “High entry barriers” | A single seller faces no close substitute in the defined market, with barriers sustaining that position | MS. Demand constrains price and quantity; the firm cannot choose both independently or guarantee profit. |
| Seven / seven / three / one seller glyphs; varied glyphs for differentiated products | Symbolic many / many / few / one and differentiation | **Not to scale; not literal counts, market shares or output.** Equal glyph sizes do not assert equal firm sizes. |
| “Simplified ideal types; market power also depends on demand.” | Structure alone is not a full outcome model | MS. No welfare ordering, concentration estimate, marginal-cost diagram, collusion claim or current company example. |

## Business cycle — frames 16–17

| On screen | Claim | Basis / simplification |
|---|---|---|
| “The business cycle”; “Schematic real activity over time; cycles are irregular”; axes “Real output (index)”, “Time (schematic)” | Economic activity fluctuates; expansions/contractions vary in size and duration | BC. **Invented index path**, no dates or regular periodicity. Not a sine-wave forecast and not deviation from potential output. |
| Rising path, “Expansion” | Activity rises from a trough toward a peak | BC. The initial rise is one expansion segment; the later rise after the trough is renewed expansion. No fixed duration is implied. |
| Local high, “Peak” | A turning point from expansion toward contraction | BC. Default local peak is index 116 at data index 2. A later expansion may exceed that level; “peak” does not mean an all-time maximum. |
| Falling path, shaded “Recession” | A schematic decline in broad economic activity | BC. Default selected segment 116→111→104 illustrates contraction. It is **not an empirical rule diagnosing recession from these GDP points alone**. |
| Local low, “Trough” | Turning point from contraction toward expansion | BC. Default trough index 104 at data index 4. The path then rises to 110 and 119. A trough can be above an older output level. |
| Moving amber marker | Where an authored timeline is on the schematic path | **Not to scale.** u sets location; interpolation is piecewise linear and adds no invented turning points. |
| “Recession means a broad activity decline, not just this curve.” | Real-world recession assessment uses broader evidence than a single stylized output series | BC. No universal two-quarter rule, numerical threshold, official dating claim or jurisdiction-specific legal/statistical standard is asserted. |

## What the checks establish

`scripts/check_econ.cjs` verifies the calculated quantities above, invalid-data
fallbacks, trade conservation, registration, protected-file hashes and drawing
API calls. It also checks minimum label size and estimates text boxes for the
showcase. It produces no image and cannot establish visible shape, line-routing,
real font fit, perceived motion or artistic acceptance. Those remain pending
Claude's render review. No empirical/source lookup or current-data verification
was attempted under the no-network rule.


## What are economies of scale?

### Bibliography for this page

The source notes record these four sources as opened on 23 December 2026. Textbook examples and calculated geometry are distinguished from measurements.

- [E-ECON] OpenStax, Principles of Economics 3e, section 7.5, Costs in the Long Run, Table 7.15, undated; read 23 December 2026: //openstax.org/books/principles-economics-3e/pages/7-5-costs-in-the-long-run
- [E-MCAFEE] R. Preston McAfee, Introduction to Economic Analysis, section 10.2, Economies of Scale and Scope, Saylor open edition, undated; read 23 December 2026: //saylordotorg.github.io/text_introduction-to-economic-analysis/s11-02-economies-of-scale-and-scope.html
- [E-FLOW] OpenStax, College Physics 2e, section 12.1, Flow Rate and Its Relation to Velocity, undated; read 23 December 2026: //openstax.org/books/college-physics-2e/pages/12-1-flow-rate-and-its-relation-to-velocity
- [E-PIPE] Cornell LII, 49 CFR 192.105, Design formula for steel pipe, current text recorded 23 December 2026; read 23 December 2026: //www.law.cornell.edu/cfr/text/49/192.105

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| E001 | Economies of scale means the cost of each unit falls as the total amount goes up. Pipes show one reason. | [E-ECON], [E-MCAFEE]. Per-unit cost, not lower total cost. Sharing a one-time cost is another cause, not the definition. |
| E002 | Two round pipes have equal length and the same thin wall; one is twice as wide inside. Twice the distance around takes twice the material. | [E-ECON], Table 7.15. Calculated circumference scales with width. The thin-wall approximation counts material by the inside circumference; for a thick wall the ratio is a little under two. The drawing is schematic. |
| E003 | Its opening is four times as big, so at the same flow speed the wide pipe carries four times as much. | [E-ECON], Table 7.15; [E-FLOW], flow equals cross-sectional area times speed. Calculated area ratio is the square of the diameter ratio. Equal speed is an explicit comparison condition. |
| E004 | Twice the material for four times the flow is half the material for each tank filled. The wide pipe still takes more material in total. | Calculated 2/4=1/2 from E002-E003. One and four equal tanks represent equal-time throughput, not measured flow. |
| E005 | A one-time cost can be shared by more units. A textbook $50,000 machine adds $1 per part for 50,000 parts, but 5 cents for a million. | [E-MCAFEE], invented stamping-machine example. Calculated 50,000/50,000=1 and 50,000/1,000,000=0.05. No observed price or typical machine cost is asserted. |
| E006 | At the same high pressure and in the same steel, a wider pipe needs a thicker wall, which reduces the material saving. | [E-PIPE], pressure formula contains wall thickness divided by outside diameter. The increased thickness at equal pressure and steel follows from the rule's formula. The drawing holds thickness fixed and is not a pipe design calculation. |
| E007 | Very large operations can get harder to run, so cost per unit can rise again: diseconomies of scale. | [E-ECON], [E-MCAFEE], coordination and management limits. No universal size threshold or prediction. |
| E008 | The drawing counts only pipe material, not digging, pumping or labor. | Scope of the schematic in E002-E004. Other costs are not estimated or claimed to scale in the same way. |
| E009 | Openings 80 and 160 pixels wide inside equal 6 pixel walls; walls laid flat 251.3 and 502.7 pixels, named material 1 and 2. | Calculated schematic geometry: pi times the inside width, a thin-wall approximation. The visible openings are exactly one to four in area. The drawn wall thickness and the pipe length are schematic and equal. |
| E010 | One and four equal 112 by 116 pixel tanks fill to the same level in the same time; the wide wall divides into four shares of 125.7 pixels, one under each tank. | Calculated from E003 and E009: 502.7/4=125.7. Five streams have one width and one pace. Tank size and stream shape are schematic. The four shares still add up to twice the narrow wall. |
| E011 | One share of the wide wall lies under the narrow wall on the same left edge: 125.7 against 251.3 pixels, labeled 1/2, material for one tank, wide pipe. | Calculated from E004. The coral outline is the 125.7 pixels one tank no longer needs. A question mark stays until the share has landed and the gap is drawn; no in-between number is shown. |

### General visual conventions for this page

| On screen / behavior | Meaning and limit |
|---|---|
| Both pipes, all five tanks, dashed guides for the walls and question marks exist in the calm opening. | One setting changes between the copies: pipe width, with values 1 and 2. Equal length, wall thickness and flow speed are stated. No third pipe, price or company. |
| Amber runs once around each ring as its wall is laid flat at 0.6-3 seconds. | Both sweeps finish together, so the wide wall grows twice as fast and ends twice as long. The flat wall becomes the floor its tanks stand on. |
| Water falls in equal streams at 3.2-6.6 seconds; one tank fills beside four. | One stream against four stands for four times the opening area. Every stream moves at the same pace and every tank rises at the same rate. |
| The wide wall separates into four shares at 6.8-8.6 seconds, each keeping its tank. | Small spaces open between the shares; no material is added or lost. |
| One share travels to the narrow side at 8.8-11 seconds and lands under the narrow wall. | A copy for measuring: the four shares stay under their tanks. The two strips share one left edge and one pixel scale. |
| The coral outline opens at 11-12.6 seconds; the result holds at 12.6-16 seconds. | Coral names only the half that one tank no longer needs. Final numbers are material 1, material 2 and 1/2. |
| FLAT Night lab palette, title 44 pixels, words at least 36, numbers 64; lasting paint has named parts, falling water is transient. | Title, stage and note obey labels:false; depicted names and numbers remain. The piece paints no background. Rings, tanks and streams are a schematic, not a simulation. |
