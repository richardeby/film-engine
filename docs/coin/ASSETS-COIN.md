# Cryptocurrency explainer assets

Built in `coin-lab`, 26 November 2026. Eight reusable pieces, a shared helper,
and sixteen review stills. **Assets only: no narrated film, audio, browser run,
network access, installs, or files outside this folder.**

The existing `FLAT` palette, rounded geometry, eased labels, callout leaders,
arrows, soft signal glows, stagger and slight overshoot are used throughout.
Only `explain/_manifest.js` was changed among existing application files; nine
entries were appended after the six existing pieces. `flat.js`, `film.js`, the
six pieces, original review scene and `index.html` retain their baseline hashes.

## Files and review frames

| Piece / file under `explain/pieces/coin/` | Registration | Frames | State of implementation |
|---|---|---|---|
| `blockchain.js` | `EXPLAIN.blockchain` | 0–1 | Intact pointers, one edit, progressive descendant rehash |
| `proof-work.js` | `EXPLAIN.proofWork` | 2–3 | Verified toy hash trials and adjustable target |
| `proof-stake.js` | `EXPLAIN.proofStake` | 4–5 | Stake weighting, repeatable proposer selection, checking schematic |
| `wallet.js` | `EXPLAIN.wallet` | 6–7 | Derivation and signing/verification views |
| `transactions.js` | `EXPLAIN.transactions` | 8–9 | UTXO and account examples with checked arithmetic |
| `consensus.js` | `EXPLAIN.consensus` | 10–11 | Conflicting spends and an equal-work-per-block fork |
| `supply.js` | `EXPLAIN.coinSupply` | 12–13 | Subsidy and issuance plots; reusable data chart |
| `smart-contract.js` | `EXPLAIN.smartContract` | 14–15 | Invocation, condition, update/revert, gas fee |

Every registration also appears in `EXPLAIN.pieces`. The shared helper is
`explain/pieces/coin/_helpers.js` / `EXPLAIN.coinHelpers`; it is not a ninth asset.

- Review scene: `scenes/_assets-coin.js`, selected by `?scene=_assets-coin` in the
  existing loader. `explain:true`, `fps:24`, `duration:16/24`. Each frame is a
  held diagram or decisive animation moment, **not** a playable teaching film.
- Frame labels: `assets/coin/showcase.json`, checked against `SCENE.shots`.
- Facts and simplifications: `FACTS-COIN.md`.
- Local non-render checker: `scripts/check_coin.js`.
- Preservation hashes and storage estimate: `assets/coin/baseline.json`.
- Run receipts: `assets/coin/verification-run-*.json`; each run retains its own
  status and hashes. No rendered images or videos have been produced.

## Shared drawing contract

```js
const V = FLAT.view(640, 360, 1); // identity: these pieces use 1280x720 local units
EXPLAIN.blockchain.draw(ctx, V, {
  p: FLAT.seg(t, 0, 1.5), t, labels: true, highlight: 2
});
```

All pieces implement `draw(ctx,V,o={})`. A missing/invalid view defaults to
`{ox:0,oy:0,s:1}`. Unlike the brain's anatomical units, these diagram units are
pixels at scale 1. Use `FLAT.view(640,360,1)` for the full-size layout. Views
scale geometry and text together; keep scale 1 for 36 px labels on a 720p frame.
Each piece includes its heading, labels and caveat, but **no background**. A
scene should call `FLAT.ground` and optionally `FLAT.vignette` itself.

| Common option | Meaning |
|---|---|
| `p=1` | Build 0–1; items stagger, ease and slightly overshoot. At 0 the piece draws nothing. |
| `t=0` | Local seconds. Pure mathematical motion, no ticking clocks or prior-frame state. Drives glints, callout rings, travelling signals, and documented default event progress. |
| `alpha=1` | Overall opacity, 0–1; respects an existing parent canvas opacity. |
| `labels=true` | Default true preserves the original drawing. False keeps depicted content, symbols/values, every table/grid/checklist cell, names and card/node/tile bodies, axes/ticks and real colour keys; it hides titles/subtitles, notes, qualifications, detached commentary/readouts and detail/explanation callouts. Callout-style names stay as plain text; annotation-only boxes disappear. See [Labels](../../PARTS.md#labels). A labels list behaves as true. |
| `highlight` | An index or part name, documented below. Changes accents rather than the underlying arithmetic. |

`p` controls construction, not approval, mining completion or balance changes.
Semantic states are separate options. Geometry, labels and ledger numbers do
not count up into fictional intermediate balances. The supply chart's axes and
bars settle to true proportions at `p=1`; construction overshoot is decorative.
Canvas save/restore brackets each draw. The helpers use only APIs present in
the kit and standard Canvas2D. No new fonts, assets, libraries or crypto runtime
are required.

Callouts use 36 px text, titles 48 px, selected values 40–48 px. Short user
names have explicit character caps; long prose belongs outside the diagram.
Defaults have been checked with estimated text rectangles, not browser font
metrics. Custom names, large numbers and transformed views still need review.

## 1. Blockchain

```js
EXPLAIN.blockchain.draw(ctx, V, {
  p: 1, t, count: 4, editIndex: 1,
  rewrite: FLAT.seg(t, 2, 5), highlight: 1
});
```

- `count=4`: 2–4 blocks. `names`: optional display names, up to 11 characters.
- `editIndex=-1`: no edit; otherwise one block index. Its hash changes to a
  symbolic starred ID. Earlier blocks are untouched.
- `rewrite=0`: 0–1, repairs successive descendant pointers **and** recomputes
  those descendants' symbolic hashes. Discrete steps, not partial hashes.
- `highlight`: block index. `t` animates fine detail and callout breathing.
- `model(o)` returns `{hash,prev,changed,mismatch,dependent}` per block.
- `anchor('hash'|'prev',V,index,o)` uses `o.count` for the same centered layout.

Can show an intact slice, an immediate mismatch, and a cascade of required
rehashing. It correctly leaves a later link matching its still-unmodified
predecessor until that predecessor is rewritten. On-screen explanation:
“Fix each pointer -> rehash that block -> repeat.” Hash IDs `H0`, `H1`, etc.
are symbols, not truncated real hashes. The first block references an earlier
off-screen block; it is not the genesis block. No proof of work, signatures,
Merkle tree, successful attack or consensus acceptance is simulated.

## 2. Proof of work

```js
EXPLAIN.proofWork.draw(ctx,V,{p:1,t,target:16,trial:10,highlight:'target'});
```

- `target=64`: integer 1–256, accepted toy values satisfy `hash < target`.
- `trial`: integer 0–39; absent means `floor(max(t,0)*2)`. Search stops at the
  first successful fixture. Changing a target recomputes that first success.
- `highlight`: `nonce`, `hash`, or `target`.
- `search(o)` returns target, trial/nonce, hash, success, first successful
  index and fraction of accepted values. `hashes` is the frozen fixture array.

The fixture is the first SHA-256 byte of UTF-8 `coin-lab|N`, for integer nonce
N. All forty bytes are checked independently with Node's built-in crypto.
At target 64, nonce 1 gives 41 (2 tries); at target 16, nonce 10 gives 15
(11 tries). These are examples, not a promised trial count. A dot moves around
a 0–255 value strip as the nonce changes; the accepted region shrinks with the
target. It never depicts hashes getting progressively closer to success.

This is explicitly an 8-bit **toy**, not a Bitcoin miner. Bitcoin uses the full
double-SHA-256 block-header hash and accepts equality (`<= target`). The toy
uses strict `<` so exactly `target/256` possible values pass. No real header,
nonce rollover, extra nonce, Merkle root update, retarget or hash rate model.

## 3. Proof of stake

```js
EXPLAIN.proofStake.draw(ctx,V,{
  p:1,t,stakes:[1,2,3,4],pick:0.79,phase:'check',highlight:3
});
```

- `stakes=[1,2,3,4]`: exactly four positive finite weights, each at most 1e9.
  Invalid input uses defaults. Units are arbitrary stake shares, not ETH.
- `names=['A','B','C','D']`: up to three characters each.
- `pick`: a weighted selection sample 0–1. The endpoint 1 selects the last
  validator. Absent means a seeded sample per `floor(max(t,0)/4)` round.
- `seed=7`: integer 0–1,000,000. `phase='propose'|'check'`.
- `highlight`: validator index. `select(o)` returns weights, total, shares,
  index, and the sample. Percentages round to one decimal for custom weights.
- `anchor('validator',V,index)` or `anchor('block',V)`.

The strip has proportional stake widths; the selected validator is amber.
Default chances are 10/20/30/40 percent. `check` adds incoming paths from the
others to the proposed block. This is a generic conceptual selector, not
Ethereum's actual committee, proposer, attestations, fork-choice or finality
algorithm. Checking arrows do not prove agreement or finality. No real
deposits, minimum stake, validators, rewards or slashing events are modeled.

## 4. Keys and wallets

```js
EXPLAIN.wallet.draw(ctx,V,{p:1,t,mode:'sign',progress:1,highlight:'private'});
```

- `mode='derive'|'sign'`; `progress=clamp(t/3)` when absent.
- `names.private/public/address`: optional headings, 13 characters each.
  Names change labels only; they cannot change the cryptographic roles.
- `highlight`: `private`, `public`, `address` (the third panel in either mode).
- `anchor(name,V)` uses those three names.

Derive mode separates private-to-public derivation from chain-specific address
formatting. Sign mode shows local signing and verification with public key,
signature **and transaction**. The key stays in the wallet outline. There are
no actual secrets, generated keys or QR codes. Covers one self-custody signing
wallet path; seed phrases, HD derivation, multisig, script/contract addresses,
custodians and watch-only wallets are outside this simple diagram.

## 5. Transactions

```js
EXPLAIN.transactions.draw(ctx,V,{
  p:1,t,mode:'utxo',inputs:[7000,3000],payment:6000,fee:1000,settled:true
});
EXPLAIN.transactions.draw(ctx,V,{p:1,t,mode:'account',settled:true});
```

`mode='utxo'|'account'`, `settled` defaults to `t>=2`. Before/after is a discrete
ledger update. Arrows can flow while pending; settled values are held exactly.

- UTXO options are integer **satoshis**: one or two positive `inputs`, positive
  `payment`, nonnegative `fee`; total must be safe and <=99,999,999 sat. Change
  is derived. Zero change removes that output. Inputs cover payment plus fee.
  Invalid examples display an error instead of a false balance.
- Account options are integer **gwei**: `senderGwei=10000000000`,
  `receiverGwei=2000000000`, `amountGwei=3000000000`, `feeGwei=1000000`, `nonce=7`.
  ETH is shown on screen. The example transfers 3 ETH from 10 ETH to a receiver
  initially holding 2 ETH: resulting balances 6.999 and 5 ETH, fee 0.001 ETH,
  sender nonce 7 -> 8. Safe nonnegative integer arithmetic and funds are checked;
  sender/receiver display balances are bounded to 999 ETH, though long custom
  decimal strings still need a visual layout check.
- `utxo(o)` / `account(o)` return `{valid:false}` or the checked breakdown.
- `highlight`: `input`, `output`, `transaction`, `sender`, `receiver`.
- `anchor('input'|'output'|'transaction',V)` refers to the default UTXO layout.

The fee arrow is dashed and ends at a caption, **not** another UTXO card. The
account diagram explicitly has no change output. Simplified native-value
transfers, not token accounting, scripts, witness data, coin selection, dust
policy or a transaction signer. Account fee burn/tip distribution is omitted;
the fee does not vanish from a conservation calculation without explanation.

## 6. Double spending and consensus

```js
EXPLAIN.consensus.draw(ctx,V,{p:1,t,mode:'fork',resolved:1,highlight:'tip'});
```

- `mode='conflict'|'fork'`. Conflict mode supports `payees=['Bob','Carol']`
  (10 characters each). One UTXO feeds two competing transactions.
- `resolved=clamp(t/3)` builds two more A-branch blocks in fork mode. At 0,
  branches are tied; at 1, A has more work and B is stale. Highlight `A`, `B`,
  or `tip`. `anchor('stale'|'tip'|'input',V)`.

Bitcoin's rule is **most accumulated work among valid chains**, not most
blocks in every situation and not most peers voting. Equal work per block is
an explicit simplification in this example, making length a useful picture.
The two spends can be individually valid in their separate histories; no
valid history contains both. The stale B transaction conflicts with included
A, so it does not return as a valid unconfirmed spend of that same output.

This is a fixed teaching topology, not a general network or fork simulator.
It omits propagation, mining races, tie handling by individual nodes, reorg
probabilities and common nonconflicting transaction recovery. “Orphaned” is
shown as a common informal name; B's parent is known, so **stale** is the
precise term here. Nothing in this piece asserts deterministic finality.

## 7. Bitcoin supply and reusable chart

```js
EXPLAIN.coinSupply.draw(ctx,V,{p:1,t,mode:'subsidy',highlight:4});
EXPLAIN.coinSupply.draw(ctx,V,{p:1,t,mode:'cumulative',highlight:8});
EXPLAIN.coinSupply.chart(ctx,V,{
  p:1,t,title:'Example data',xLabel:'Time',yLabel:'Count',
  data:[{x:0,y:0},{x:2,y:5},{x:7,y:3}],step:false,
  footnote:'Illustrative data supplied by this scene.'
});
```

- `mode='subsidy'|'cumulative'`; `highlight`: data point index. Default subsidy
  highlight is the fifth era.
- `subsidy(height)` returns integer satoshis, with truncation at each halving.
  `issued(blockCount)` sums maximum subsidies for blocks 0 through count-1.
  Invalid negative/noninteger counts return zero. Exports `INTERVAL=210000`,
  `SAT=100000000`. `anchor('cap'|'subsidy',V)`.
- Subsidy graph: 50, 25, 12.5, 6.25, 3.125 BTC, at heights 0, 210k, 420k,
  630k, 840k. Horizontal widths are equal numbers of blocks, not calendar time.
  The final step ends at 1,050,000; future smaller subsidies are not graphed.
- Cumulative graph: counts 0–1,680,000, one point per halving boundary. The
  line is piecewise linear because issuance is constant within each era.
  Dashed reference is 21 million; satoshi rounding puts the theoretical sum
  just below it. No year-of-arrival forecast or “current circulating supply.”
- `chart`: 2–12 ascending finite x values, finite nonnegative y values. Optional
  point `label` names x ticks (12 characters). `step` controls stepped versus
  line rendering; `xMax` can extend the final step; `maxY` can extend the upper
  axis. With step data, supply a terminal `xMax` greater than the last x to
  give the final interval width. Y starts at zero. More than five points uses
  first/middle/last x ticks. Custom dense steps or long numbers require review.
  Large magnitudes use k/m or scientific notation; very small nonzero values
  use scientific notation instead of rounding to zero. These compact labels
  are rounded display values; geometry uses the original numbers. An all-zero
  data set uses a 0–1 vertical axis. Overflowing x ranges are rejected visibly.

No fees in the subsidy chart; no lost coins, unclaimed subsidies, genesis
spendability or burns in the scheduled maximum. Reusing `chart` does not make
arbitrary data fact-checked. No axes are log-scaled or visually boosted.

## 8. Smart contracts

```js
EXPLAIN.smartContract.draw(ctx,V,{
  p:1,t,authorized:false,progress:1,gasUsed:30000,gasPriceGwei:20,
  highlight:'gas'
});
```

- `authorized=true`: a hypothetical authorization condition; false reverts.
- `progress=clamp(t/3)`: call, condition check, outcome. It is execution
  illustration, not actual gas consumption as a function of time.
- `gasUsed=50000`: integer clamped to 21,000–1,000,000; includes transaction
  overhead. `gasPriceGwei=20`: effective price per gas, clamped to 1–999 gwei.
  `fee(o)` returns the normalized operands, total gwei, and ETH.
- `highlight` / `anchor(name,V)`: `call`, `code`, `state`, `gas`.

Success example: 50,000 x 20 gwei = 0.001 ETH. Revert example: 30,000 x 20 gwei
= 0.0006 ETH. These hypothetical gas prices are units for arithmetic, not
market quotes or suggested transaction settings. “App state” stays unchanged
after the illustrated revert; the **sender nonce and fee accounting still
change**. It does not claim the entire chain state is unchanged.

No Solidity/EVM execution, actual gas estimate, deployment, oracle or automatic
external trigger. Code executes when a transaction invokes it, directly or
through another contract call. The contract decides what to do with a failed
condition; revert is this example's chosen behavior. Fee burning/tip and gas
refund details are omitted.

## Verification and handoff

Run `node scripts/check_coin.js` from this folder. It uses built-in Node APIs
only, a strict Canvas2D **command recorder**, and actual unmodified `FLAT` and
renderer code. It does not make images. It checks script loading and
registration, all sixteen scenes, 480 build/time combinations, label switches,
alpha/transform restoration, shuffled/fresh execution traces, estimated label
rectangles, SHA fixtures, hash dependencies, stake selection, conservation,
halving boundaries, integer-satoshi limit, fee arithmetic and preservation hashes.
It also records hashes of the files it tested. New receipts never replace old
ones; check the latest receipt against the current source hashes.

**Visual acceptance is pending.** Browser font metrics, actual glyph shapes,
leader/shape collisions, readability at intended viewing size, smoothness and
pixel determinism have not been observed. There is no known render-time
exception in the exercised API/state matrix; unsupported caller types and
missing manifest files are outside that guarantee. Load the kit, renderer,
helper and pieces in manifest order.

Claude's review should inspect all sixteen labelled stills, then build-in and
state transitions in a temporary review timeline: blockchain `rewrite`, lower
PoW targets, PoS next rounds, wallet `progress`, pending/settled transactions,
fork `resolved`, chart `p`, and both contract outcomes. This checklist is a
handoff for the requested renderer, not a claim that it has happened.

Storage was checked before writes: 309,062,492,160 bytes free on C:, peak
additional task estimate 16 MiB, reserve 53,687,091,200 bytes. This consists of
small source/docs/JSON receipts and memory-only checks; no copies, browser
caches, dependency installs or staging trees. The referenced Workflow helper
is outside the authorized folder, so the check used native volume APIs here.


<!-- parts-d -->
## Parts

All 8 APIs in this pack are covered by the group D retrofit. Blocks use block-1 and following ordinal names. Validator names are validator-A through validator-D; their shares and node artwork move together. Wallet and transaction cards own their rows. coinSupply.chart accepts the same parts controls as draw.

Inspect the current piece and mode with `EXPLAIN.parts.list(name, V, options)` or `EXPLAIN.parts.capture(ctx => EXPLAIN[name].draw(ctx, V, options))`. Reports include screen-pixel boxes, closed selection outlines, kinds and parent IDs. Repeated text rows get deterministic suffixes; caller data IDs should be unique. Quantitative outlines remain selection envelopes, not geographic/data measurements.

For example: `EXPLAIN.blockchain.draw(ctx, V, {p:1, parts:{'block-2':{dx:90, dy:-25, scale:1.1, alpha:0.7, highlight:1}}})`. Use `only`, `except`, or `hide` for isolation. A child's `dx/dy` remain screen pixels under a scaled parent. A local `p` resolves inside its scope and can build a child while the piece is at zero.

Review: [parts frame list](../../assets/coin/parts.json) and [review scene](../../scenes/_parts-coin.js), three pieces × outlined/exploded/pulled-out = nine stills. Selections: `blockchain:block-2`, `proofStake:validator-A`, `wallet:private`.

Offline receipts: [command parity](../../review/parts-trace-d-verified.json), [part/control checks](../../review/parts-check-d-final.json), [focused semantics](../../review/parts-semantics-d-final.json), [review-scene execution](../../review/parts-review-d-final.json), and [group survey](../../review/parts-survey-d.json). All default showcase commands remain unchanged. The original-lab comparison uses a retained local receipt because the supplied legacy script requires sibling folders. Browser rendering, pixel comparison, font/label readability, and artistic acceptance remain pending with Claude.
