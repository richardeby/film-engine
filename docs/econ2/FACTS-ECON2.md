# FACTS: Money and decisions assets

Scope: every teaching label, number, shape encoding and motion in the fifteen default showcase plates. Custom data is the caller's responsibility; the equations below still define the pieces. These are neutral examples, not financial, investment, tax or strategic advice. No external sources were fetched: the brief prohibits network access. Bibliographic pointers identify the textbook basis; editions, pages and current legal/product details have **not** been verified in this task. No quotation from these sources is claimed.

## Reference basis

- **B1:** Elizabeth Warren and Amelia Warren Tyagi, *All Your Worth: The Ultimate Lifetime Money Plan* (2005): the popular 50/30/20 budgeting framework. This is an example heuristic, not a mathematical optimum or universal requirement.
- **B2:** Brealey, Myers and Allen, *Principles of Corporate Finance*: time value of money, compound growth, annuities, shares and valuation. Standard cash-flow arithmetic supplies the example calculations; no claimed historical or expected returns.
- **B3:** Mishkin, *The Economics of Money, Banking, and Financial Markets*: financial markets, bank balance sheets, deposit creation and the monetary base. Mankiw, *Principles of Economics*: the textbook reserve/deposit multiplier, saving and progressive taxation.
- **B4:** Martin J. Osborne, *An Introduction to Game Theory*: normal-form games, best responses, Nash equilibrium and the classic two-player cooperation dilemma.
- **B5:** Hopp and Spearman, *Factory Physics*: bottleneck capacity, flow conservation and queue buildup. The illustrated model is deliberately simpler than a production simulation.
- **B6:** McLeay, Radia and Thomas, “Money creation in the modern economy,” Bank of England *Quarterly Bulletin*, 2014 Q1: bank loans create deposits; reserve multiplication is not a mechanical description of modern lending; asset-purchase counterparties matter. This is an offline reference pointer, not a freshly consulted webpage or a current-policy claim.

## Shared visual language

| Visible feature or label | Meaning and limits |
|---|---|
| Navy ground, teal/blue structures, amber flows, coral emphasis | Kit conventions, not economic classifications or real colors. Teal versus blue distinguishes series or components; coral identifies the selected comparison or constraint. |
| Rounded panels and icons | Symbolic organization. Panel area, bank/building size, windows, and icon counts encode no quantity. Bank icons are not a legal model of any institution. |
| Budget segments, ownership wedge, tax slices / incremental-tax segments | These ARE quantitative: width/angle is proportional to the stated fraction; no overshoot of the data. |
| Charts, “Balance,” “Months,” “Age,” dollar ticks, `k` | Both chart axes are linear with a zero balance baseline; `k` = 1,000. Lines join end-of-period snapshots, not a claimed continuous intraperiod path. |
| Entrances, moving amber sparks, drifting ground motes, pulsing callout rings | Presentation/attention effects, not measured money velocity, processing speed, investment volatility or statistical observations. Numeric scenario time is an explicit input, separate from `t`. |
| Currency and rounding | `$` marks illustrative currency units. Compound balances are computed unrounded and displayed to cents; savings totals to whole dollars. Credit payoff uses monthly cent rounding. Tax example values are exact whole dollars. Rounded displayed percentages do not replace unrounded calculations. |
| Labels off | A composition state only. It also hides the explanatory caveats, so the host scene must provide them. |

## Frame 0 — Budget

| On screen | Claim / basis / simplification |
|---|---|
| “A monthly budget,” “Take-home income $3,000” | Monthly net income is the allocation base, not gross pay. B1; the income is invented. |
| “50 / 30 / 20 is one example rule, not a requirement” | A popular example heuristic. No claim that it fits all incomes or circumstances. B1. |
| “Needs,” 50%, $1,500; “Wants,” 30%, $900; “Savings / debt,” 20%, $600 | `amount_i = income * fraction_i`; 1,500 + 900 + 600 = 3,000. The single segmented bar sums to 100%. No category spending is inferred from the user. |
| “20% bucket: saving and extra debt payments” | The popular third bucket includes saving and extra debt repayment. Required minimum debt payments belong among necessary obligations; examples are not a complete household taxonomy. |
| “Amounts show allocation, not a forecast or recommendation” | No predicted saving balance or personalized advice is represented. |

Custom names/fractions replace the rule claim with “An illustrative allocation of monthly take-home income” and “Categories and shares are editable; the bar totals 100%.” Inputs must sum to 1; they are not silently renormalized.

## Frames 1–2 — Credit interest and repayment

**B2/B3; simplified monthly model.** A nominal APR of 24% is converted to `r = .24/12 = .02`, or 2% per month. This assumes twelve equal monthly interest periods. Many real credit cards calculate interest daily; no statement-cycle, day-count, grace-period, variable-rate, fee or new-purchase behavior is asserted here.

| On screen | Exact calculation / claim |
|---|---|
| “24% APR / 12 = 2% per month” | Monthly-model periodic rate. APR itself is not the effective annual compounded growth rate. |
| “Start $1,000.00,” “After 1 month $1,020.00,” “After 2 months $1,040.40” | No payments: `B_n = 1000 * 1.02^n`. |
| “Month 1 interest: $20.00,” “Month 2 interest: $20.40” | First charge = 1,000 × .02; second = 1,020 × .02. The extra $0.40 is interest on prior interest. |
| “Unpaid interest joins the balance; the next charge includes it” | Monthly capitalization assumption. This is a mathematical compounding illustration, not a statement of every card's contract. |
| “After 12 months: $1,268.24; 1-year growth 26.82%” | 1,000 × 1.02^12 = 1,268.2417945625455; `(1.02^12 - 1)*100 = 26.82417945625455%`. No payments. |
| “Small payments can extend repayment” | Comparison is conditional on the stated same debt and rate. It is not a universal payoff estimate or recommended payment. |
| “Minimum: 3% or $25” and “Minimum = larger of floor or % of balance after interest” | An explicitly invented issuer rule: `I_n = round_cents(B_(n-1) * .02)`; `D_n = B_(n-1) + I_n`; `P_n = min(D_n, max(25, round_cents(.03 * D_n)))`. No rounding down to whole dollars. |
| “73 months; $866.77 interest” | Under that minimum rule, first interest $20, first payment $30.60, first closing balance $989.40. Final payment $12.64 in month 73. Total paid $1,866.77. |
| “Fixed: $100 / month,” “12 months; $127.04 interest” | Same interest rule, `P_n = min(D_n,100)`. Eleven $100 payments followed by $27.04 in month 12; total paid $1,127.04. |
| Falling balance lines | Each vertex is the remaining balance **after** that month's payment. Month 0 is $1,000. Both lines share the same axes. The minimum curve ends at month 73; fixed ends at month 12. Connecting segments are a simplification. |
| “Final payment capped at amount due. No new charges or fees” | Prevents overpayment; all quoted totals exclude additional charges. |

`payoff()` works in integer cents and rounds each interest/payment calculation; `compound()` deliberately uses unrounded mathematical compounding. They are different stated models. A payment that does not reduce principal returns “Payment does not reduce debt.” A schedule still open after 1,200 months says so. Those are bounded-model diagnostics, not a claim to have simulated an infinite future. The default payoff totals were separately reproduced with Python `Decimal` and half-up cent rounding.

## Frames 3–4 — Saving over decades

**B2, ordinary-annuity arithmetic.** Rate 5% per year and $3,000 contributed at each saving year-end are invented constant assumptions. No claim about future market or deposit returns. No inflation, taxes, fees, losses, initial capital or changes in contributions.

At each yearly step, `B_(a+1) = B_a * 1.05 + contribution_a`. Contribution is $3,000 when `start <= a < stop`, otherwise zero. The chart starts at age 25 with balance zero. “25–35” therefore denotes ten saving years and deposits at ages 26 through 35, not eleven birthday deposits.

| Frame / labels | Deposits, resulting balances and lesson |
|---|---|
| 3: “Earlier: 25–65”; “Paid in $120,000”; “40 yearly deposits” | `3000 * (1.05^40 - 1)/.05 = 362,399.322727...`, displayed $362,399. |
| 3: “Later: 35–65”; “Paid in $90,000”; “30 yearly deposits” | `3000 * (1.05^30 - 1)/.05 = 199,316.542509...`, displayed $199,317. |
| 3: “Different contributions” | The first comparison combines more deposits with more compounding time. It does **not** isolate time alone. |
| 4: “Earlier: 25–35”; “Paid in $30,000”; “10 yearly deposits” | Ten deposits, then 30 years of growth without further contributions: `3000 * (1.05^10 - 1)/.05 * 1.05^30 = 163,082.780218...`, displayed $163,083. |
| 4: “Later: 55–65”; “Paid in $30,000”; “10 yearly deposits” | `3000 * (1.05^10 - 1)/.05 = 37,733.677607...`, displayed $37,734. |
| 4: “Equal contributions” | Same nominal contribution total and same rate; earlier deposits have longer to compound. There is no adjustment for inflation or the economic cost of contributing at different dates. |
| “Constant-rate model; no inflation, tax or fees. Not a forecast” | Explicit boundary of both scenarios. Lines join annual observations; they do not show interest accrual and deposit jumps within a year. |

## Frames 5–6 — Shares, exchange, index

**B2/B3.** Equal-class shares and a simplified secondary market; no live securities.

| On screen | Claim / calculation / limitation |
|---|---|
| “A share is an ownership claim in a company,” “10 of 100 shares,” “10% ownership” | 10/100 = .10. Wedge angle is .10 × 360° = 36°. Assumes identical ownership rights per share; classes, options, dilution, voting differences and creditor priority are outside scope. |
| “Secondary-market trade,” “An existing share changes owner,” “Buyer,” “Exchange,” “Seller” | An existing investor sells a share to another investor, with an exchange matching orders. This is not a new issue sold by the company. |
| Opposite arrows “Share” and “Cash”; “Cash goes to the seller here” | The buyer receives the security and the seller receives the payment. Brokers, clearing, custody, settlement delays and fees are omitted. The exchange box represents order matching, not ownership of the buyer's cash. Repeating sparks are illustrative. |
| “An index summarizes a basket,” “Toy market-cap-weighted price index; base level 100” | A summary measure of constituent price performance. An index is not itself a stock, a fund or a claim of a diversified investment outcome. |
| Stock A: 100 shares, base $10, now $12; B: 100, $20, $18; C: 100, $30, $33 | Invented data; no historical prices. Base capitalizations 1,000/2,000/3,000, current 1,200/1,800/3,300. All shares included, without a free-float adjustment. |
| “Total market value $6,300 / divisor 60 = 105” | Base capitalization 6,000; divisor `6000/100 = 60`; current index `6300/60 = 105`. Base cap weights 1/6, 1/3, 1/2 applied to returns +20%, −10%, +10% give +5%. It is not an equal-weight average of the three returns. |
| “Divisor = base market value / base index,” “Market value = sum of price × shares. Fixed shares and divisor” | Correct for this unchanged toy basket. Real index methods adjust divisors/constituents for corporate actions. Such adjustments are not modeled. |
| “Fictional prices; dividends omitted. An index is a measure” | This is a price index, not a total-return index. |

## Frames 7–8 — Cooperation dilemma

**B4.** One-shot simultaneous two-player game. Players A and B choose without observing the other's choice; no enforceable agreement is modeled. Colors encode players; neither strategy is moralized.

| A row / B column | Cooperate | Defect |
|---|---|---|
| Cooperate | (3, 3) | (0, 5) |
| Defect | (5, 0) | (1, 1) |

| Visible claim | Reason |
|---|---|
| “Pair = (A payoff, B payoff); higher is better” | Entries are preference/utility scores. They are not costs, probabilities, money or empirically observed behavior. The temptation/reward/punishment/sucker ordering is 5 > 3 > 1 > 0. |
| “Underlined payoff = best response to the other player” | Holding B at cooperate: A prefers 5 over 3; holding B at defect: A prefers 1 over 0. Symmetrically B prefers 5 over 3 or 1 over 0. Underlines mark those four numbers, not entire cells indiscriminately. |
| Frame 7: “Pure Nash equilibrium,” both defect highlighted | At (1,1), either unilateral switch gives the switching player 0 instead of 1. Both defect is the unique Nash equilibrium in this strict-dominance example. |
| “At Nash: neither player can gain by changing alone” | The definition is about unilateral deviations with the other strategy held fixed, not the best joint outcome. |
| Frame 8: “Selected outcome,” (3,3) highlighted; “Both prefer (3,3) to (1,1), but either can gain by defecting” | Mutual cooperation is Pareto better than mutual defection; either player could obtain 5 by deviating alone from cooperation, so (3,3) is not Nash. |

For a custom game, `analyze()` tests both unilateral comparisons at every cell. Ties count as best responses, allowing multiple pure Nash equilibria. “No pure Nash” does not mean no mixed Nash equilibrium. “Selected outcome” alone never certifies an equilibrium. Underlines can be disabled; the replacement note states the one-shot simultaneous assumptions.

## Frames 9–10 — Supply chains and bottlenecks

**B5, conservation of flow.** Five serial stages, common units per hour, deterministic continuous flow, initially empty queues, zero travel/processing delay, no losses and unlimited intermediate storage. This is an idealized capacity/queue diagram, not a physically timed animation.

| Visible label or behavior | Claim / calculation |
|---|---|
| “Raw inputs,” “Mill,” “Factory,” “Warehouse,” “Shelf” | A generic material-to-retail sequence. A particular product can have many branches, stages and transformations; none are claimed here. Shelf capacity represents retail handling/output, not a literal machine producing shelf units. |
| “A supply chain is only as fast as its constraint” | In this serial no-loss model, steady flow cannot exceed the smallest stage capacity; it is also limited by release/input. Capacity is not necessarily realized output. |
| Frame 9 capacities 12, 10, 4, 8, 9 / h; input 9 / h | Stage outputs are 9, 9, 4, 4, 4. Minimum capacity is 4; the factory is the bottleneck. |
| “Output: 4 units / hour”; “Chain capacity: 4 / hour” | `throughput = min(release, ...capacities) = 4`. |
| “Queue before Factory: +5 / h; 10 after 2 h” | Factory receives 9 but can process 4: accumulation 9−4 = 5 per hour. Empty initial queue gives 5×2 = 10. It is a queue immediately upstream, not factory output. |
| Frame 10 capacities 12, 10, 10, 8, 9 / h | Raising factory capacity to 10 moves the minimum to warehouse capacity 8. The mill and factory having equal 10 does not make them bottlenecks when 8 is lower. |
| “Output: 8 units / hour”; “Queue before Warehouse: +1 / h; 2 after 2 h” | Stage outputs 9, 9, 9, 8, 8. Warehouse receives 9 and outputs 8; 1×2 = 2 in queue. This is a separate scenario starting empty, not a claim that the old factory queue instantly disappears. |
| Boxes, arrows, factory smoke | Direction and secondary motion only. Box count/speed and smoke are symbolic, not inventory counts, pollutant emissions or measured transit times. |

In general each stage receives the previous stage's output; output is `min(input,capacity)`, queue growth is `input-output`. Over the shown interval, released quantity equals delivered quantity plus the sum of queues. Custom tied constraints are marked; only the first growing queue is named on screen, all are returned by the model. With release below every capacity no queue grows.

## Frames 11–12 — Progressive tax

**B3 and elementary piecewise arithmetic. Fictional brackets; no actual tax law.** Income means taxable income after any upstream deductions, not earnings before adjustments. No tax credits, other taxes, filing categories or benefits interactions.

| Band | Rate | Slice occupied at $55,000 | Tax |
|---|---:|---:|---:|
| First $10,000 (shown “0–10k”) | 10% | $10,000 | $1,000 |
| Next $30,000 (“10–40k”) | 20% | $30,000 | $6,000 |
| Above $40,000 (“40k+”) | 30% | $15,000 | $4,500 |

| Visible claim | Calculation / limit |
|---|---|
| “Progressive tax: slices, not a single rate,” “Only the slice in each bracket gets that bracket's rate” | For lower/upper bounds L/U, `slice = max(0,min(income,U)-L)`; total tax is the sum of slice × rate. The whole income is never multiplied by the highest rate. |
| Segmented bar | Widths 10,000/55,000, 30,000/55,000, 15,000/55,000. It shows taxable income assigned to brackets, not the share of tax collected. The rows below are a table, not proportionally sized areas. |
| “Total tax $11,500” | 1,000 + 6,000 + 4,500. |
| “Effective: 20.91%,” “Effective rate = total tax / taxable income” | 11,500/55,000 = .2090909..., rounded to two percentage decimals. This denominator excludes non-taxable income by construction. |
| “Marginal: 30% (next dollar)” | A small additional dollar above $55,000 falls in the 30% bracket. At an exact boundary the next-dollar rate is the higher bracket's rate; effective rate remains continuous. |
| “Add $1,000 of taxable income,” “Extra tax $300,” “Extra income after tax $700” | Tax at $56,000 is $11,800; increase = 300; 1,000−300 = 700. The bar is 30% tax and 70% retained extra income. |
| “Crossing a threshold does not re-tax earlier slices” | Progressive brackets apply only to their slices; no cliff is modeled. Actual benefit phase-outs can behave differently and are omitted. The implementation also sums correctly across multiple bands when an increment crosses a threshold. |

At zero taxable income the effective ratio is undefined and displayed “n/a.” The next-dollar rate remains defined. Empty $0 income/increment bars are not drawn. Custom brackets must have nondecreasing rates; decreasing rates are rejected to retain the **progressive** interpretation.

## Frames 13–14 — Money creation and central-bank accounting

**B3/B6. Two distinct models.** Commercial-bank deposits and central-bank reserves are different liabilities, not interchangeable objects. Real bank loan origination ordinarily creates a loan asset and a matching deposit liability simultaneously; reserves are needed for settlement and liquidity, not lent out to households as reserve accounts. Creditworthiness, capital, profitability, funding/liquidity conditions, regulation and monetary policy constrain real lending. The textbook chain below is a conditional teaching construction, not a literal causal sequence that universally governs modern lending.

| Frame 13 on screen | Meaning / arithmetic / simplification |
|---|---|
| “Textbook deposit expansion”; “Toy 10% reserve model; not a modern lending rule” | A hypothetical reserve ratio, **not** a current statutory reserve requirement. |
| Bank A: deposit $1,000, reserve $100, loan $900 | Balance-sheet asset split: 1,000 × .10 = 100 retained reserve; remainder 900 loan. The original deposit brings $1,000 of reserves into this stylized banking chain, e.g. cash deposited from outside it. No claim that this initial cash conversion creates $1,000 of new broad money. |
| Bank B: deposit $900, reserve $90, loan $810 | The preceding loan is spent and its full amount redeposited, carrying reserve settlement to the receiving bank. 900 × .10 = 90; remainder 810. |
| Bank C: deposit $810, reserve $81, loan $729 | Same recursion; 810 × .10 = 81. Three rounds are displayed, later recipients are omitted. In the shown subset, assets reserve+loan equal deposits at each bank. |
| “Each loan is spent and redeposited” | The chain assumes willing borrowers, lending of all excess reserves, full redeposit within the system, no cash leakage and no other constraints. It does not claim banks wait for prior deposits before originating every loan. |
| “Model limit: $10,000 deposits”; “Includes initial $1,000” | Infinite geometric sum `D + D(1-r) + ... = D/r = 10000`, with r=.10. **Total**, not $10,000 of new deposits on top of the original. Additional deposits and total eventual loans are $9,000 in this idealization. |
| “Three rounds shown, later rounds omitted” | Displayed deposits sum to $2,710; the $10,000 is an infinite-series limit, not the total displayed or an amount already created at round three. |
| “All loans redeposited; no extra reserves held; no cash leakage” | Essential assumptions behind the 1/r limit. Change them and the result changes. No investment recommendation or estimate of a real bank's lending capacity. |

| Frame 14 on screen | Meaning / arithmetic / simplification |
|---|---|
| “Example: central bank buys $100 of bonds from a commercial bank” | The seller is explicitly a bank that owns at least $100 of eligible bonds. This is not a purchase directly from a government issuer or a household. Assumes unchanged prices, no transaction costs or valuation gains. |
| “Assets,” “Bonds +$100,” “Before: $200,” “Bonds $300,” “Total $300” | Central-bank assets before: $200 in bonds; after purchasing $100 more: $300. All other asset categories are omitted. |
| “Liabilities + equity,” “Reserves +$100,” “Bank reserves $250,” “Currency $50,” “Equity $0,” “Total $300” | Before liabilities are $150 reserves + $50 currency with zero equity. Reserve accounts are central-bank liabilities and commercial-bank assets. Crediting $100 of reserves raises them to $250. Currency and equity stay fixed. |
| Equals sign between the two sides | Assets = liabilities + equity, both before ($200) and after ($300). The balance sheet is a dollar table; area is not quantitative. |
| “Selling bank: bonds −$100; reserves +$100” | An asset swap of equal value on the seller's books; no direct change in the seller's total assets or equity under these assumptions. |
| “No household deposit is created in this purchase from a bank” | The direct transaction increases central-bank reserve liabilities; there is no nonbank seller whose deposit must be credited here. A purchase from a nonbank through its bank has additional deposit-account entries and is outside this scene. No claim about indirect later effects. |

## Verification boundary

The record in `assets/econ2/VALIDATION.md` separates numerical checks, mock-context execution, text-metric/layout estimates and the still-pending rendered/visual review. Protected-source hashes prove preservation only. No output here establishes watched animation, browser rendering, artistic acceptance or live economic/legal accuracy.
