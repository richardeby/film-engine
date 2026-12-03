# Facts and simplifications: stock-market assets

Scope: every teaching label, number, visual encoding and motion in the 22 default markets showcase plates, plus the equations used for supported custom values. The JSON label inventory, [LABELS-MARKETS.json](../../assets/markets/LABELS-MARKETS.json), records every drawn string by frame. The asset calls and part IDs are in [ASSETS-MARKETS.md](ASSETS-MARKETS.md).

All examples are **hypothetical and educational**, not financial advice, recommendations, live data, backtests or predictions. A/B/C/D denote invented companies, not real tickers. No external source was fetched: the brief prohibits network use. The reference titles below are **offline bibliographic basis pointers**, not documents freshly consulted or page-level citations. Current laws, exchange specifications and brokerage practices are unverified and are not asserted by these assets. No verbatim quotations from those sources are used.

## Basis

| ID | Basis and use |
|---|---|
| B1 | Brealey, Myers and Allen, *Principles of Corporate Finance*: equity ownership, equity issuance, financial leverage and payout uncertainty. |
| B2 | Larry Harris, *Trading and Exchanges: Market Microstructure for Practitioners*: bids/asks, order books, spread, market/limit/stop mechanics, liquidity and price uncertainty. |
| B3 | John C. Hull, *Options, Futures, and Other Derivatives*: expiry payoffs, option premiums, covered positions and local Greek sensitivities. |
| B4 | Bodie, Kane and Marcus, *Investments*: portfolio returns, diversification, firm-specific versus common risk, financial-market price movements. |
| B5 | Retained local `docs/econ2/FACTS-ECON2.md`, `explain/pieces/econ2/market.js` and `docs/econ2/ASSETS-ECON2.md`: prior equal-share ownership and secondary-market explanations, price-index model and its limitations. Retained local `explain/pieces/econ/business-cycle.js`: real-output phase model, distinct from a stock-price chart. |
| M1 | Direct arithmetic and explicit conditional assumptions given below. Models and independent expected calculations are tested in `scripts/markets_check.cjs`. This proves the calculation under the assumptions, not the empirical assumptions themselves. |

## Shared labels, shapes and motion

| Visible feature / label family | Meaning and deliberate simplification |
|---|---|
| Titles “What is a share?”, “An exchange & its order book”, order/IPO/Greek/risk titles | Names of teaching concepts. Definitions and limits are recorded in the corresponding sections below. No claim of completeness. |
| `$`, “dollars”, “Price”, “Premium”, “Profit / loss”, “Equity”, “Debt” | Hypothetical dollar amounts. Formatting uses at most two decimal places, stripping trailing zeros; `$49.9` means `$49.90`. Percentage values use at most one decimal, except ownership arithmetic remains exact underneath. Negative money is printed as `-$n`; signed changes use `+$n` or `-$n`. |
| “Example”, “Hypothetical”, “Toy”, “Illustrative”, “Schematic”, “Local estimate”, “Approximate”, `~` | Essential scope markers. Numbers do not represent actual securities, prices, return estimates or measured sensitivities. The approximation marker for Greeks is intentional; their equations are first-order estimates, not exact repricing. |
| Navy ground, teal/blue structures, amber values, coral highlight | Unchanged kit conventions. Color is not a market signal, rating or investment recommendation. Negative return text is coral for distinction, while user highlight may also use coral. All signs remain explicit in text. |
| Rounded panels, arrows between conceptual cards, table rows | Semantic containers and direction/sequence; their area and spacing are not financial quantities. Only explicitly proportional tiles/bars and chart coordinates encode quantity. |
| Build progress, pulses, drifting motes, clock hand | Presentation effects, not price paths, money velocity, probability, exchange speed or elapsed trading days. `p` changes visibility/line reveal without changing the numbers. `t` changes decoration only. |
| Chart axes and curves | Linear axes and straight segments. No smoothed turning points. Option payoff kinks are exact. Cycles have zero price-index baseline; payoff graphs include negative and positive profit around an explicit zero line. |
| Label suppression | A composition option, not permission to omit financial context in the final teaching scene. `labels:false` hides units and caveats as well as headings and numbers. |
| “Example data needs correction” and its reason | Validation message about supported illustrative inputs, not a financial-market claim. The bounded models intentionally reject unsupported inputs. |
| Parts-review titles, IDs, bounding boxes, exploded or pulled-out shapes | Editor diagnostics. Moving a curve separately from its axes does not define a valid new quantitative diagram. Tiny `parts.debug` text is an unchanged diagnostic overlay, not a teaching label. |

## Frame 0: shares

**B1, B5, M1.** A share is a unit of equity ownership. The piece assumes one class of equal shares.

| On screen | Claim / calculation / simplification |
|---|---|
| “One equal unit of ownership in this example company” | Within the single equal-share class, each share has the same proportional ownership interest. Multiple classes, different voting rights, treasury shares, dilution and fractional holdings are not modeled. |
| “Company: 20 shares total”; twenty equal tiles; “Each tile = 1 equal share” | The count is quantitative: exactly 20 issued-equivalent units in this example. Four amber units correspond to the holding; colors do not represent different share classes. |
| “Your holding”, “4 of 20 shares” | Four of those twenty units are held by the example investor. |
| “Ownership fraction”, “4 / 20 = 20%” | Held shares / total equal shares = .2. General model `held/totalShares`. |
| “Rights vary by class.” | A single fraction cannot specify all rights across different classes. No claim that every common share has the same rights across issuers or jurisdictions. |
| “You own shares, not a specific room or machine.” | Equity ownership is an interest in the company, not direct title to selected company assets. Tile geometry must not be read as a physical division of buildings. |
| “Hypothetical equal shares; dividends are not guaranteed.” | Equity does not promise a dividend or positive return. |

The existing `econ2.market` share view shows payment from buyer to existing seller on a secondary-market trade. This new piece focuses on what changes hands; it does not imply that ordinary exchange purchases pay new capital to the issuer.

## Frame 1: exchange and book

**B2, M1.** An exchange is represented by an order-matching function, not by a complete clearing, custody or settlement model.

| On screen | Claim / calculation / simplification |
|---|---|
| “Hypothetical visible orders at one venue” | A snapshot of displayed aggregate quantities, not the entire market or guaranteed available liquidity after this moment. Hidden orders and other venues are absent. |
| “Bids: offers to buy”, “Price”, “Shares” | Bid rows in descending price order: 49.90 for 80 shares; 49.80 for 120; 49.70 for 200. Size means shares at that level, not cumulative depth. |
| “Asks: offers to sell”, “Price”, “Shares” | Ask rows in ascending price order: 50.10 for 60 shares; 50.20 for 140; 50.30 for 220. Again noncumulative depth. |
| “Match”; inward arrows | The venue can match compatible buy/sell instructions. The displayed book is uncrossed, so those resting quotes alone do not produce an executed trade. The pulse is attention, not a fill. |
| “Spread = $50.1 - $49.9 = $0.2” | Lowest displayed ask minus highest displayed bid = .20 dollars per share. Not a fee, assured profit, or the cost of every possible order. |
| “Best bid = highest bid. Best ask = lowest ask.” | Best refers to the quoted buying/selling prices on the two sides of this one book. |
| “Snapshot; hidden orders and other venues omitted.” | No inference of guaranteed fills, market-wide best price, price-time priority, execution fees or settlement. |

Row height is constant: 220 shares is printed, not encoded by a bigger rectangle. Sorting copies preserves the caller's supplied array. The implementation rejects locked/crossed books rather than depicting invalid spread mechanics in this simplified asset.

## Frames 2–3: order types

**B2, M1.** All three cards are separate hypothetical **buy** examples, with enough immediately available sell quantity for the stipulated fill. They are not simultaneous competing orders in a simulated market.

| On screen | Meaning / assumptions |
|---|---|
| “Market buy”, “Seek available sell prices now.”, “No price cap.” | A market buy seeks execution at available sell prices without a specified maximum price. It can execute at multiple prices or encounter unavailable liquidity; the single displayed fill is stipulated for teaching. |
| Waiting “Toy fill: $50.10”; gap “Toy fill: $53” | Available ask/fill in the respective independent snapshot. The fill is a scenario, not a promise about all market orders. |
| “Limit buy”, “Pay $50 or less.” | A buy limit constrains execution price to 50 or better (lower). This is not a guaranteed execution. |
| “Best ask: $50.10” or “Best ask: $53”; “No fill here.” | In each snapshot no displayed ask meets the buy's 50 maximum. Hidden liquidity, routing and later changes are outside the example. |
| “Stop buy”, “Trigger at $52; then market buy.” | Specifically a stop-market order. Once the example trigger is reached, it is a market order, not a limit at 52. A buy stop is not being described as a protective sell stop. |
| “Last trade: $51.”, “Not triggered.” | Under this example's last-trade trigger convention, the price has not reached the 52 buy-stop level. |
| “Gap to $53.”, “Triggered.”, “Toy fill: $53.” | The triggering observed price jumps past 52. The activated market order buys at the stipulated available 53 ask, demonstrating that stop and fill prices differ. The gap is a discrete state, not a smooth path that falsely prints a trade at 52. |
| “Market price is uncertain; limit orders may never fill.” | Execution price versus execution uncertainty; a limit price can be satisfied without the whole order necessarily filling in more complex queues. |
| “Stop triggers vary; $52 is not a guaranteed fill price.” | Trigger definitions and order handling differ by venue/broker/security. No current platform rule is asserted. Stop-limit is a different order type and is not modeled. |

## Frames 4–5: IPO

**B1, M1.** Typical underwritten public offering, **simplified**. Not every listing uses this process. Direct listings, auctions, registration documents, regulators, syndicate arrangements, bookbuilding detail, stabilization, allocation policies and jurisdiction-specific restrictions are omitted.

| On screen | Claim / simplification |
|---|---|
| “From private shares to a public listing”, “Typical underwritten IPO; a simplified sequence” | An initial public offering and beginning of public trading are related but distinct steps. The asset covers a conventional illustration, not every route to public trading. |
| “1 Underwriters”, “Banks prepare and sell issue.” | Underwriting banks assist preparation and distribution. This does not assign them every company/legal task or guarantee price, proceeds or investor profit. |
| “2 Roadshow”, “Pitch company to investors.” | Management/underwriters present the business to prospective investors. No claim that every investor participates. |
| “3 Pricing”, “Offer at $20.”, “Assign shares.” | The offer's price/allocation step. Twenty dollars is invented. Neither $20 nor allocation implies investment value or merit. |
| “4 Listing day”, “Trading begins.”, “Opens at $23.” | Public trading can begin at a price different from the offer price. $23 is a hypothetical first trade, not an inevitable IPO gain or a promise an IPO purchaser can sell there. |
| “5 Lock-up”, “Resale limits; terms vary.” | Some existing holders may agree to contractual restrictions on resale. This is not a rule affecting every public share or a universal duration. Label 5 is the post-listing teaching focus, not the contract-signing date. |
| “Lock-ups may span listing; agreements are made beforehand.” | Prevents the sequence from implying the agreement is created only after trading starts. No 90/180-day default is claimed. |
| “New shares: issuer gets cash.”, “Fees reduce proceeds.” | In the primary portion of the offering, the company receives new-share sale proceeds net of applicable costs. |
| “Selling holders receive proceeds from their own shares.” | Secondary shares in an offering generate proceeds for their existing owners, not new cash for the company. |

The arrows are ordered teaching connections, not a timeline scaled in days. `stage` only highlights a card; it does not certify that any real issuer completed that phase.

## Frames 6–11: option profit at expiry

**B3, M1.** These are **profit/loss diagrams**, with the entry premium included. They are not option-value curves before expiry. Dollars are **per share**. `S` is the underlying share price at expiry; `K` is strike; `c` or `p` is the premium paid/received per share; `S0` is the share acquisition cost for the covered call. Share prices are nonnegative. All examples omit fees, taxes, financing, dividends and early exercise/assignment effects.

| Position | Formula | Default bounds / break-even |
|---|---|---|
| Long call | `max(S-K,0)-c` | K50, c5: maximum loss 5; break-even 55; no finite upside maximum. |
| Long put | `max(K-S,0)-p` | K50, p5: maximum loss 5; maximum profit 45 at S=0; break-even 45. |
| Covered call | `S-S0+c-max(S-K,0)` | Buy share at 50, sell K50 call for 5: maximum combined profit 5; maximum loss 45; break-even 45. |

For clarity, the put's maximum is `K-p=45` at **expiry share price zero**. For covered call, the general maximum profit is `K-S0+c` and loss at zero share price is `S0-c`. The covered-call model restricts `c < S0 <= K+c` to retain a simple nonnegative attainable maximum and a break-even at or below the strike. It does not model configurations that lose money everywhere.

| Frame | Expiry S | Intrinsic option payoff | Strategy P/L per share | 100-share position P/L |
|---|---:|---:|---:|---:|
| 6 long call | 60 | max(60−50,0)=10 | 10−5=+5 | +500 |
| 7 long call | 40 | 0 | 0−5=−5 | −500 |
| 8 long put | 40 | max(50−40,0)=10 | 10−5=+5 | +500 |
| 9 long put | 60 | 0 | 0−5=−5 | −500 |
| 10 covered call | 60 | Short-call obligation 10 | Stock +10, premium +5, call −10: +5 | +500 |
| 11 covered call | 20 | Short-call obligation 0 | Stock −30, premium +5: −25 | −2500 |

| On screen / shape | Meaning / limitation |
|---|---|
| “Long call/put: profit at expiry”, “Covered call: profit at expiry” | P/L of the named complete position at expiry. A covered call is stock plus a short call; it is not simply a naked short call or a long-call premium payoff. |
| “Hypothetical dollars per share; premium included” | Prevents mixing per-share premium with per-contract outcomes. Entry premium is counted exactly once. |
| “Profit / loss ($)”, zero line, signed y ticks | Vertical coordinate is profit (above zero) or loss (below zero). Negative values are not clipped away. A sparse tick set avoids label collisions; it does not remove the negative portion of the curve. |
| “Share price at expiry”, x ticks, “K” | Horizontal coordinate is nonnegative expiry share price; K marks the strike and payoff kink, **not** the break-even. |
| Teal line and exact corners | Algebraic piecewise-linear profit. The call rises above strike; put falls until strike then stays at minus premium; covered call rises until strike then caps. Chart bounds are a display window, not a claimed maximum underlying price or maximum long-call gain. |
| Blue break-even dot | Position where strategy P/L is zero. Different from the strike except degenerate parameter cases. Value is also printed in the table. |
| Pulsing amber example dot | Exact worked `(S,P/L)` from the table. Pulse is attention; it does not alter price or profit. |
| “Strike K”, “Premium”, “Expiry price”, “Option payoff” | The long-option table distinguishes intrinsic terminal payoff before entry premium from net P/L. Default premium cost for a 100-share example contract is 5×100=500. |
| Covered-call “Stock cost”, “Expiry price” | Entry acquisition cost versus expiry market price. The displayed P/L includes both stock and short call. |
| “Profit / loss”, “Break-even” | Numerical algebra above, formatted to at most two decimals. |
| “Buy 1 option; example contract covers 100 shares.” | One explicitly chosen contract multiplier, not a claim that every option has that multiplier/deliverable. The graph stays per share. |
| “Own 100 shares + sell 1 call covering 100 shares.” | Defines a fully covered share-count match in this example. It does not eliminate stock downside. |
| “At expiry; early assignment, fees and dividends omitted.” | Real American-style short calls can be assigned before expiry. The diagram is a terminal-value comparison only, with that earlier path omitted. |

## Frames 12–13: delta

**B3, M1.** Delta is sensitivity of option value to a small underlying price change, with other relevant pricing inputs fixed. It is a local derivative, not a constant return multiplier for every move.

| On screen | Calculation / qualification |
|---|---|
| “Delta: sensitivity to the share price”, “A local estimate, with other pricing inputs held fixed” | Local approximation `dV ≈ delta × dS`. Time, volatility and other inputs are held fixed in the comparison. |
| “Share move”, “+$1”, “Small change” | Hypothetical underlying price move. It is not a market forecast. |
| “Given delta”, “0.6” or “-0.4”, “Change multiplier” | User-supplied sensitivity. The piece does not price an option or infer strike/maturity/volatility from the number. A negative delta illustrates a put-like sign. |
| “Option move”, “~ +$0.6” or “~ -$0.4”, “Approximate” | `.6×1=.6`; `−.4×1=−.4` dollars per share. |
| “Option: $5 + (+$0.6) ~ $5.6” / “$5 + (-$0.4) ~ $4.6” | Apply that local estimate to the hypothetical starting premium. Not an exact repricing or a guaranteed tradable quote. |
| “Delta can change; this local estimate is not a forecast.” | Gamma and changing market inputs can change delta. Approximation error can grow over larger changes. |
| “Hypothetical; fees omitted. No recommendations.” | No real security, trading signal, probability estimate or advice. |

## Frames 14–15: theta

**B3, M1.** Uses the common elapsed-time convention: theta is option-price change per elapsed day, all else fixed. This is different from taking a derivative with respect to remaining time with the opposite sign convention.

| On screen | Calculation / qualification |
|---|---|
| “Theta: sensitivity to passing time”, “Local dollars per elapsed day; other inputs held fixed” | Stipulated local sensitivity under that explicit sign/unit convention. |
| “1 day” or “2 days”, “Elapsed time” | The scenario interval supplied by `days`; the clock drawing is symbolic and does not count trading sessions. Calendar/trading-day conversion is not modeled. |
| “Before”, “$5”, “Given theta: -$0.05 / day” | Hypothetical starting option price and negative theta. No pricing model is implied. |
| “Local estimate”, “$4.95” / “$4.9”, “Estimated change: -$0.05” / “-$0.1” | `5 + (-.05)*1 = 4.95`; `5 + (-.05)*2 = 4.90`. This freezes theta for the short estimate; it does not extrapolate to expiry. |
| “Example of negative theta; its size and sign can vary.” | Negative theta is common for many long options, not a universal theorem for every option and market condition. |
| “No fixed daily decay rule. Hypothetical; no advice.” | Actual option prices also respond to underlying moves, implied volatility and other factors. The clock must not imply guaranteed daily losses in market value. |

## Frames 16–17: leverage

**B1, B4, M1.** One-period marked asset value with fixed debt and no costs or interim liquidation. Same starting equity in both columns. The debt is a financial liability; it is never silently extinguished when equity reaches zero.

| Label / number | Calculation |
|---|---|
| “Leverage magnifies gains and losses”, “Same starting equity; asset-price change -20%” / “-60%” | Linear exposure model: initial assets A=E+D; asset return r gives profit A×r; return on initial equity `(A/E)×r`. Symmetric for positive/negative r under these assumptions. |
| “Financed position: equity $1,000 + debt $1,000”; teal/blue bar | A=2000, E=D=1000. Proportional widths 50%/50% of the initial financed position. Bar is not the later equity/debt ratio after losses. |
| “Cash only”, initial assets 1000, debt 0 | The comparison uses the same 1000 of investor equity without borrowing. |
| “2x exposure” | Initial asset exposure divided by initial equity: 2000/1000=2. It is not a return promise. |
| “Assets”, “Debt still owed”, “Equity left” | Ending assets = A×(1+r). Ending equity = ending assets − debt. Debt stays 1000 in financed case, zero in cash-only case. |
| Frame 16 cash-only: assets/equity 800, P/L −200 (−20%) | 1000×.8=800; 800−1000=−200. |
| Frame 16 leveraged: assets 1600, debt 1000, equity 600, P/L −400 (−40%) | 2000×.8=1600; 1600−1000=600; 600−1000=−400. |
| Frame 17 cash-only: assets/equity 400, P/L −600 (−60%) | 1000×.4=400. |
| Frame 17 leveraged: assets 800, debt 1000, equity −200, P/L −1200 (−120%) | 2000×.4=800; 800−1000=−200; −200−1000=−1200. Negative equity represents a deficit, not withdrawable cash or forgiven debt. |
| “Loss can exceed initial equity; debt remains owed.” | Demonstrated by the −120% scenario. Real rights/recourse depend on account and contract, outside this model. |
| “Toy model: interest, fees and forced liquidation omitted.” | Real margin calls and liquidation may occur earlier and outcomes differ. This is not a statement of current margin rules or a strategy to maintain such a position. |

## Frames 18–19: diversification

**B4, M1.** Four invented company exposures over one hypothetical period. Weights are fractions of the starting invested value; no leverage, cash contribution, rebalancing, costs or intra-period trading. The exact return identity is `portfolio return = Σ(start weight × constituent return)`.

| Label / encoding | Meaning / calculation |
|---|---|
| “Diversification: spread company exposure”, “Hypothetical one-period returns; weights set at the start” | Distribution of initial capital across securities. The claim is about exposure, not a guarantee of positive returns. |
| “Holding”, “Company A/B/C/D”, “Weight”, “Return” | Table of fictional names, starting value weights and the stipulated one-period total position returns. They are not stock counts or real tickers. |
| Four 25% values; four equal bar segments | Weights .25 each; widths are proportional to those weights. A custom zero weight makes that segment zero width but the row remains available. |
| “Mixed outcomes”: A−40%, B0%, C+10%, D+10% | One deliberately chosen scenario with partial offsetting outcomes. It is not a probability distribution, historical sample or expected-return forecast. |
| “Portfolio return -5%”, “Weighted average” | `.25*(-.4+0+.1+.1) = -.05`. Lower loss than holding only A in this selected scenario. |
| “Only A: -40%” | Counterfactual concentration in A for the same period. This comparison does not establish that diversification always outperforms every individual holding. |
| “Shared decline”: all four−20%; “Portfolio return -20%”; “Only A: -20%” | `.25*(-.2-.2-.2-.2) = -.2`. More names cannot cancel an identical shared loss. |
| “Spreading holdings can reduce company-specific exposure.” | Diversification can reduce concentration and firm-specific risk when exposures differ. These two toy scenarios illustrate the distinction; they do not estimate variance reduction. |
| “Shared market risk remains. No guarantee against losses.” | Common risks can affect multiple holdings together. No recommended number of stocks or allocation is asserted. |

The companion `econ2.market` index has different capitalization weights. Its example 105 index level is not imported as a diversified-portfolio return here. A price index and a fund tracking it are different objects; neither alone establishes suitability or safety.

## Frames 20–21: bull/bear phases

**B4, B5, M1.** A schematic invented **price** index, not actual market history, output, employment, a total-return series or a deterministic cycle.

| On screen / encoding | Meaning / calculation / limit |
|---|---|
| “Bull & bear: an illustrative price path”, “Invented price index; start = 100, no dates or forecast” | Seven values [100,120,150,135,105,120,144] chosen to illustrate rise/fall/possible recovery. No empirical frequency, duration or amplitude claim. |
| “Price index”, ticks 0/100/150 | Linear y scale from zero to 160. The index baseline of 100 is a normalization, not a price in dollars. |
| “Time (schematic)” | Equal horizontal slots only for layout. They are not months/years, a duration prediction or a periodic economic law. |
| “Bull: rising”, “Bear: falling”, “Possible recovery” | Broad descriptive labels. Some market conventions use 20% thresholds, but this asset does not implement a threshold classifier or assert a universal formal definition. |
| “Peak 150”, “105: down 30%” | Drawdown uses the peak denominator: `(105−150)/150 = −.30`. |
| Marker at 105 (frame 20); at 144 (frame 21) | Explicit `u=4/6` and `u=1` positions. Intermediate markers interpolate only along the drawn straight segments. No random price generation. |
| Recovery ending below previous peak | `(144−105)/105 ≈ +37.1%`, while `(144−150)/150 = −4%`. A rise after a fall does not automatically restore the prior peak. These percentages are recorded here; only the peak/trough percentage is printed. |
| “Market phases are irregular; recovery is not guaranteed.” | The pictured recovery is one possible path, not a promise that a specific market or security will recover. |
| “Prices differ from real output. Labels are illustrative.” | Distinguishes these prices from the existing `econ.businessCycle` real-output illustration. A stock decline alone is not a recession definition. |

## Verification boundary

The factual equations and the default numeric cases are checked in Node with independent arithmetic expectations. Every actual default label is retained in `LABELS-MARKETS.json` and grouped above with its basis. Numerical validation, native-part behavior, source preservation, mock drawing execution, estimated layout, actual rendering and artistic acceptance remain separate. The first five have local evidence; rendering and artistic acceptance remain pending with Claude. No live financial or legal claim has been externally verified during this task.
