# FACTS: cryptocurrency asset pack

For Claude's review. Sources are the pieces in `explain/pieces/coin/` and the
sixteen-frame `scenes/_assets-coin.js`, indexed by `assets/coin/showcase.json`.
This is an asset library, not a film script or investment commentary.

Prepared offline on 26 November 2026. **No network research was performed**, as
the brief prohibits it. The following are established textbook/primary-source
bases identified from prior knowledge, not pages retrieved or independently
checked in this session. No page numbers or verbatim quotations are claimed.
Arithmetic and hash-fixture claims were independently checked locally. Current
protocol revisions, live gas prices, present supply and future dates are not
asserted. Browser appearance remains **UNVERIFIED**.

## Reference basis

| ID | Basis and relevant subject |
|---|---|
| B1 | Arvind Narayanan, Joseph Bonneau, Edward Felten, Andrew Miller and Steven Goldfeder, *Bitcoin and Cryptocurrency Technologies* (Princeton University Press, 2016): cryptographic hash pointers; signatures; decentralization; Bitcoin transactions, mining and wallets. |
| B2 | Andreas M. Antonopoulos, *Mastering Bitcoin*, 2nd ed. (O'Reilly, 2017): keys/addresses/wallets, UTXOs, transactions and change, the blockchain, mining and consensus. |
| B3 | Satoshi Nakamoto, *Bitcoin: A Peer-to-Peer Electronic Cash System* (2008), especially sections 2–5 and 11: transactions, timestamp chain, proof of work, network rule, probabilistic reversal risk. “Longest” is understood in its proof-of-work context. |
| B4 | Bitcoin Core's mainnet consensus subsidy-halving interval and `GetBlockSubsidy` integer-satoshi rule: 50 BTC initial subsidy, 210,000-block interval, integer right shifts. Used as the basis of the local arithmetic, not a fetched/current code audit. |
| B5 | Andreas M. Antonopoulos and Gavin Wood, *Mastering Ethereum* (O'Reilly, 2018): accounts, transaction nonces, contract invocation, deterministic EVM execution and gas. Its historical PoW material is not used to describe present Ethereum consensus. |
| B6 | Vitalik Buterin and Virgil Griffith, *Casper the Friendly Finality Gadget* (2017): bonded validators, economic accountability and finality. Ethereum consensus specifications' proposer-selection concept supplies an example of effective-stake weighting. The pack uses only a generic schematic, not that complete protocol or a claim about current validator parameters. |
| B7 | EIP-1559 (2021), fee market change for Ethereum: effective gas payment, base fee burning, priority fee. EIP-140 (2017), `REVERT`: abort execution and roll back its state changes without necessarily consuming all remaining gas. These qualify the older Ethereum textbook. |
| B8 | SHA-256 as standardized in FIPS PUB 180-4 (2015); Node's built-in SHA-256 is used only to verify the pack's fixed toy fixtures. No claim that the teaching comparison is Bitcoin's real PoW test. |
| B9 | Historical Bitcoin mainnet block height 840,000, mined in April 2024: fourth halving and 3.125 BTC subsidy. Month/height are historical, not a statement of today's block height. |

The mathematical claims below follow from these models. The identified sources
do not certify the artwork, arbitrary examples or custom scene data.

## Conventions applying to every frame

- **Simplified / not to scale:** rounded cards are records/components, circles
  are schematic validators, lines are dependencies or information paths. No
  physical coin moves through these diagrams. Colors are explanatory choices:
  teal/blue structures, amber activity/selection, coral an edit, threshold or
  conflict, navy background. A glow is emphasis, not a measured quantity of
  electricity, computational work, stake, money or risk.
- Titles such as “A blockchain: linked by hashes,” “Proof of work,” “Proof of
  stake,” “Keys and wallets,” “Bitcoin,” “Ethereum” and “Smart contracts” name
  the scoped models below; they do not imply all cryptocurrencies are alike.
- `p` builds in graphics. Overshoot, stagger, leader-line growth, breathing,
  decorative dots, animated information sparks and the time scale carry no
  quantitative claim. Compare exact amounts and chart proportions at `p=1`.
- A selected/highlighted part means attention in this example. It is not a
  security judgment or protocol acceptance unless explicitly labelled.
- Symbolic names A/B/C/D, Bob/Carol, `H0` etc. and the sample balances are
  invented examples. They are not real keys, addresses, users, transactions,
  validator records, current metrics or recommendations.
- All informative labels are at least 36 local pixels at scale 1. `labels:false`
  also removes caveats; a reuse must supply the missing explanatory context.

## 1. Blockchain — frames 0–1

| On screen / state | Claim and basis | Simplification or limit |
|---|---|---|
| “A blockchain: linked by hashes”; cards “Block 1” through “Block 4”; `prev H0`, `prev H1`, etc.; backward arrows from later blocks | A block stores a reference to the preceding block's hash. B1–B3. | A slice, not a genesis diagram. H0 is off-screen prior history. The arrow is a hash dependency, not time running backward. |
| “Previous block hash”; “Content commitment”; `hash H1` etc. | A cryptographic hash commits to the encoded data, and serves as a pointer with tamper evidence. B1–B3. | IDs are symbolic; transaction Merkle commitments and exact header fields are omitted. The little internal bars are data marks, not encoded transaction values. |
| “Changing content changes its hash, with overwhelming probability” | Collision resistance makes undetected arbitrary content alteration computationally infeasible in the intended model, not mathematically impossible. B1, B8. | No collision proof or actual hashing here. Does not claim literal uniqueness of all finite hashes. |
| “One edit changes the history”; second block changes `H2` -> `H2*`; coral next pointer/cross | Changing that block's committed content changes its hash, leaving the successor's stored reference to old H2 inconsistent. B1–B3. | Only the immediate successor's comparison fails initially. The next unchanged block can still match its unchanged predecessor's hash. No false simultaneous red crosses on all later links. |
| “Next pointer mismatches; later blocks depend on it”; “Fix each pointer -> rehash that block -> repeat” | Updating a successor's predecessor field changes that successor's hash; the dependency propagates through all descendants. B1–B3. | At `rewrite>0`, this process is stepped through as symbolic repairs. The last block alone has no later link to break. |
| “Pointers repaired; every affected hash has changed” | After repair, references match their recomputed predecessors. | A hash-only demonstration, not restored PoW or acceptance. |
| “Rewriting history also needs the consensus rules to be met”; “* marks changed data, not accepted work” | Hash pointers alone do not prevent someone constructing an alternate internally consistent history. PoW or another consensus mechanism supplies additional selection/security rules. B1–B3. | Re-mining, attack power, validity checks and eventual adoption are not simulated. |

## 2. Proof of work — frames 2–3

| On screen / state | Claim and basis | Simplification or limit |
|---|---|---|
| “Proof of work: try, hash, compare”; “Nonce”, “Toy hash”, “Target” | Miners vary permitted header data and test hash outputs against a target. A nonce is one variable used in the search. B1–B3. | This fixture hashes a short text string once, not a Bitcoin header twice. No claim that nonce alone is the entire search space. |
| “8-bit toy: first byte of SHA-256(\"coin-lab\|nonce\")” | For integer N, the displayed number is byte 0 of SHA-256 of UTF-8 text `coin-lab\|N`. B8 plus local crypto checks. | This is an actual truncated fixture, but the truncation and input are invented for teaching. It is not a Bitcoin candidate hash or conventional display-endian Bitcoin hash. |
| “0” to “255”; filled acceptance strip; “64 of 256 values pass” or “16 of 256 values pass” | Under the toy strict inequality, values 0..target-1 pass. 64/256=1/4; 16/256=1/16. | The strip is a value domain, not a clock, search progress bar or prediction. A uniform ideal-hash model relates these fractions to per-trial chance; the small fixed fixture is not a statistical experiment. |
| Nonce 1, toy hash 41, target `<64`; “41 < 64: found after 2 tries” | N=0 gives 114 (fails); N=1 gives 41 (passes). Independently recomputed locally. | Counts include nonce zero. A particular observed example, not an expected 2-try success at this difficulty. |
| Nonce 10, toy hash 15, target `<16`; “15 < 16: found after 11 tries” | N=0..10 yields 114,41,113,81,178,194,16,254,173,227,15. The 16 at nonce 6 fails the strict toy rule; 15 passes. Locally recomputed. | Fixture search stops at the first passing nonce. No recurring magical mining wins. |
| “Lower target = harder”; “No partial progress between tries”; failed status `hash >= target: try another nonce` | Fewer acceptable outputs means more expected trials for the same hash rate under the idealized uniform model. Failed trials do not make the next hash closer to a solution. B1–B3. | Numeric difficulty is commonly proportional to a reference target divided by current target. Hash rate and network retarget rules are omitted. Actual wall time is variable. |
| “Bitcoin uses a 256-bit hash <= target; other validity rules apply” | Bitcoin compares the full double-SHA-256 header result with an inclusive threshold and also checks transaction/block rules. B2, B4. | Inclusive equality is explicit: the toy's `<` is not silently presented as the real rule. No guarantee that every passing hash belongs to an otherwise valid block. |

The forty-byte fixture, including later cases used by the reusable target
control, is verified byte-for-byte in `scripts/check_coin.js`. No claim is
made about trial counts outside this bounded fixture.

## 3. Proof of stake — frames 4–5

| On screen / state | Claim and basis | Simplification or limit |
|---|---|---|
| “Validators hold stake; selection is weighted here”; “Stake weights”; A/B/C/D | Some PoS protocols use bonded/effective stake to weight block-proposal selection and other consensus roles. B6. | Generic model with four validators, not an inventory of a real network. Real protocols vary; proposer selection and attestation/finality are different mechanisms. |
| 10%, 20%, 30%, 40%; proportional strip | Chosen weights 1,2,3,4 sum to 10, giving these shares in this toy weighted selection. | Arbitrary units; no minimum deposit or current Ethereum effective-balance limit claimed. Custom proportions are rounded to one decimal; their displayed sum can differ slightly from 100%. |
| “Chosen this round”; B highlighted for sample 0.24, D for 0.79 | Weighted cumulative intervals are [0,.1), [.1,.3), [.3,.6), [.6,1]. The stated samples fall in B and D. Local model check. | Seeded repeatability is for animation; it does not model a secure randomness beacon, elections, or the actual distribution of one short seed sequence. |
| “Proposed block”; “More stake gives more selection weight, not a guaranteed turn” | Under this stake-weighted model, selection weight is proportional, while any individual draw is uncertain. | Not a promise that every PoS protocol uses this precise lottery. |
| “Check proposal”; incoming checking arrows; “Other validators check; a proposal is not finality” | Proposal is followed by validation/attestation and the protocol's separate chain-selection/finality rules. B6. | The arrows do not count votes, establish a quorum, or prove agreement. No >2/3 claim is made about the four circles. |
| “Generic PoS schematic; selection and penalties vary by protocol” | Stake can support economic accountability; exact penalties, including slashing for particular offenses, are protocol-specific. B6. | No depiction of every rejected block being slashed; ordinary nonselection is not a penalty. |

## 4. Keys and wallets — frames 6–7

| On screen / state | Claim and basis | Simplification or limit |
|---|---|---|
| “Keys and wallets: keys, not coins”; “Self-custody signing wallet; one key path shown”; wallet outline around a key | A self-custody signing wallet manages secret material used to authorize spending; ledger records determine spendable value. B1, B2, B5. | The outline is software/key management, not a container of on-chain physical coins. Custodial and watch-only wallets need a different diagram. |
| “Private key”, “Kept secret”; “Derive public key”; “Public key”, “Can be shared” | A public key is derived from private key material; feasible public-key derivation does not make inversion practical. Digital signatures can be verified using public information. B1, B2, B5. | No scalar, curve, seed, entropy, signing algorithm or actual secret is displayed. “Can be shared” refers to its cryptographic role, not a privacy recommendation. |
| “Chain-specific format”; “Address”, “Destination”; encoded tag | Addresses identify destinations/locking conditions under chain-specific rules. Common single-key Bitcoin addresses and Ethereum externally owned account addresses derive from public-key data using different rules. B2, B5. | The diagram shows one key-derived path. Not all addresses encode a public key: scripts, contracts and newer types differ. The tag is not a QR code or usable address. |
| “Wallets manage keys. The ledger records spendable value”; “not all address types encode a public key” | Value is accounted on the ledger, not literally stored inside a wallet file. B1, B2, B5. | Keys grant authority under spending rules; possession of an arbitrary key is not itself a balance. |
| “Signing: authorize without sharing a secret”; “Sign locally”; “Transaction”; “Signature”; “Verify”; “Public key + signature + transaction” | A valid signature can authorize a message/transaction under the relevant key, and verification depends on the signed data plus public key and signature. B1, B2, B5. | Exact transaction digest construction, signature scopes and other spending conditions omitted. Signing alone does not validate funds or prevent double-spending. |
| “The private key stays in the wallet; the signature can leave”; “no private key is sent to the network” | Signing can be done locally and the signature transmitted without revealing the secret. B1, B2. | One illustrative self-custody flow, not a claim about every hardware/custodial/wallet architecture. A sparkle is signature/information flow, not the secret key moving. |

## 5. Transactions — frames 8–9

| On screen / state | Claim and basis | Simplification or limit |
|---|---|---|
| “Bitcoin: consume outputs, create outputs”; “Inputs: spent in full”; input cards “7,000 sat”, “3,000 sat”, “Unspent” / “Spent” | Inputs reference existing unspent transaction outputs, which are consumed as whole outputs rather than partly debited. B1, B2. 1 BTC = 100,000,000 satoshis. | No transaction IDs, vout indices, scripts, witnesses, ordering or actual fees claimed. Spent is the illustrated accepted transition. |
| “Transaction”, “10,000 sat in”; “Recipient”, “6,000 sat”; “Change”, “3,000 sat”; “New UTXOs” / “Proposed outputs” | Outputs create new spendable conditions. Change returns unallocated input value to the sender under a new output. B1, B2. | Simple transfer example; real transactions can have many inputs/outputs, and no change output is required when inputs exactly cover payment+fee. Before inclusion the drawn outputs are explicitly proposed. |
| “Fee: 1,000 sat”; dashed arrow to fee caption; “10,000 in = 9,000 out + 1,000 fee (sat)” | Transaction fee = sum of inputs minus sum of outputs. Here 7,000+3,000 = 6,000+3,000+1,000. B2 plus local integer conservation check. | The caption is not a third output. The miner can collect fees through the block's coinbase transaction; that transaction is not drawn. No implied appropriate fee rate. |
| “Ethereum: update account balances”; “Accounts keep state”; “No change output” | Native ETH account transfers debit/credit balances rather than consume UTXOs and create a change UTXO. Sender account nonce orders its transactions. B5. | Simple externally owned sender to receiver example, not ERC-20 balances, contract-internal accounting or all Ethereum transactions. |
| Sender: “Before: 10 ETH”, “6.999 ETH”, “After inclusion”; Receiver: “Before: 2 ETH”, “5 ETH”, “After inclusion”; “3 ETH”, “Transfer” | Sender pays 3 + 0.001 ETH; receiver gains 3 ETH. 10−3−.001=6.999, 2+3=5. Exact integer gwei checked locally. | Before/after shown together, not two available balances. Atomic transition; no fractional on-chain intermediate state tween. |
| “Fee: 0.001 ETH”; “Sender nonce: 7 -> 8”; “The sender pays the transfer amount plus the gas fee” | This included successful transaction increments sender nonce and charges the gas fee in addition to transferred ETH. B5, B7. | Values are hypothetical. A receiver's nonce is not shown incrementing. The sender is assumed to have sufficient funds. |
| “Simple ETH transfer; fee split into burn and tip is omitted” | Under EIP-1559, the base fee is burned and priority fee goes to the block fee recipient; the sample's combined fee is removed from these two drawn account balances. B7. | 10+2 = 6.999+5+.001. The omitted fee distribution is not an unexplained claim that value simply moves to the receiver. |
| Invalid-data labels: “Transaction example needs valid amounts”; “Use nonnegative integers; inputs must cover payment + fee” | Rendering a negative or inconsistent transfer would be false. | API validation, not a protocol error message. Full Bitcoin/Ethereum consensus validation is not implemented. |

## 6. Double spend and forks — frames 10–11

| On screen / state | Claim and basis | Simplification or limit |
|---|---|---|
| “One output. Two conflicting spends.”; “Same UTXO”, “One spend”; “Transaction A / Pay Bob”, “Transaction B / Pay Carol” | Two transactions can reference the same previously unspent output. Both can be signed, yet they conflict. B1–B3. | A double-spend attempt, not the same funds actually being validly spent twice in one history. |
| “Validate”, “A or B”, “Never both”; “One valid history”; “Signatures alone do not prevent double-spending” | A node checking one candidate history rejects a spend of an already spent output. Signatures demonstrate authorization, not uniqueness of spending across competing histories. B1–B3. | Nodes can temporarily know different histories. The one validation panel is conceptual; there is no central validator/server or a peer-count vote. |
| “Schematic: consensus orders transactions; nodes reject conflicts” | Transaction ordering plus validation resolves which spend can remain in the selected history. B1–B3. | No mempool first-seen policy, relay rule or payment-finality promise is implied. |
| “Consensus: compare valid branches”; “Parent”; branches A and B; A+1 and A+2 | Competing valid histories can have a common known parent. Additional valid PoW extends one branch. B2, B3. | The extension arrows depict chronology/parentage, not the backward hash-pointer direction used in piece 1. All shown blocks have equal work in this example. |
| “Most accumulated work”; “Selected valid chain” | Bitcoin's chain-selection comparison is accumulated proof of work among valid branches. B2–B4. | The cumulative work is a quantity derived from block targets; a node does not know or tally the miner's actual failed hash attempts. No ability to bypass validity by doing more work. |
| “Equal work: unresolved tie” at resolved=0; “Branch A gains work” while extending | Equal-work branches do not give a globally unique result from the work comparison alone; a later extension can break the tie. B2, B3. | Individual node tie behavior and propagation are omitted. Partial graphic construction is not partial real mining work. |
| “Stale block”; “Often called \"orphaned\"”; “B conflicts with A; B is excluded from this history” | A valid block can lose the branch-selection competition. B's conflicting spend is absent from the selected A history. B2. | Technically an orphan commonly means a block whose parent is unknown; B's parent is known, so stale is the precise term. Nonconflicting transactions in stale blocks may be mined later, but this particular conflicting B cannot be included after A spends that UTXO. |
| “Equal work per block here: longer means more accumulated work”; “validity comes first, and confirmations are not finality” | For equal work per block, the branch with more blocks also has more work. Additional confirmations reduce reversal risk under model assumptions, rather than producing unconditional mathematical finality. B2, B3 section 11. | “Longest valid chain wins” is not used as a universal rule for PoW across changing targets or for PoS. No attack probability or recommended confirmation count. |

## 7. Supply schedule — frames 12–13

| On screen / state | Claim and basis | Simplification or limit |
|---|---|---|
| “Bitcoin: the subsidy halves”; “A halving every 210,000 blocks; fees are separate”; “BTC per block” | Mainnet subsidy begins at 50 BTC and halves per 210,000-block interval, using integer satoshis. B2, B4. | **Subsidy**, not total block reward including fees. Halvings are triggered by height, not a fixed date. |
| Five steps 50,25,12.5,6.25,3.125; “Block height” ticks 0,210k,420k,630k,840k; y ticks 0,25,50 | The subsidy for eras 0–4 is exactly these values. B4 and local boundary tests. | Heights written in k mean thousands. Zero-based linear vertical scale; final step height is 1/16 of the first. Equal horizontal widths represent 210,000 blocks, not equal calendar durations. No extra width/height to exaggerate a small subsidy. |
| “3.125 BTC from block 840,000 (April 2024); later halvings follow” | Height 840,000 begins the fourth-halving subsidy era; it occurred in April 2024. B4, B9. | Not a fetched current block-height claim or assertion that 3.125 lasts forever. The fifth drawn interval ends before block 1,050,000, where the next era starts. |
| “Bitcoin: issuance approaches a limit”; “Maximum scheduled issuance, including the genesis subsidy”; “BTC issued”; “Block count” | Sum of maximum subsidies approaches a finite limit. `issued(N)` covers N blocks indexed 0..N−1. B4 plus integer sum. | Scheduled allowance, not observed circulation or spendable coins. The genesis subsidy is counted mathematically but its output is not spendable. |
| Cumulative points at block counts 0,210k,420k,...,1,680k | Exact maximum totals at those boundaries: 0; 10,500,000; 15,750,000; 18,375,000; 19,687,500; 20,343,750; 20,671,875; 20,835,937.5; 20,917,968.75 BTC. B4 plus local arithmetic. | Interpolation is linear **inside each era**, matching a constant per-block subsidy. No curve fitting, daily-rate or real-time supply model. |
| Dashed “Near 21 million”; y ticks 0,10.5m,21m | Ideal infinitely divisible geometric series is 50×210,000×(1+1/2+...) = 21,000,000 BTC. Actual integer-satoshi subsidy sum is 20,999,999.9769 BTC. B4 plus exact local integer sum. | The drawn dashed line is the rounded 21 million reference; the 0.0231 BTC difference is below visible scale. Integer rounding does not exceed the cap. |
| “Scheduled cap, not spendable supply; lost/unclaimed coins differ” | Lost keys, unclaimed subsidies, genesis treatment and other unspendability make spendable/actual measures differ from the scheduled maximum. B2, B4. | No claim to know lost-key totals. Transaction fees recycle existing value; they are not added to subsidy issuance. |

`subsidy(32*210000)` is 1 satoshi; `subsidy(33*210000)` is zero. The tested
integer total is 2,099,999,997,690,000 satoshis. No far-future calendar end date
is needed or asserted. `coinSupply.chart` uses caller data; its generic labels,
custom quantities and units must acquire their own facts record on reuse.
“Chart needs 2-12 ordered, finite data points” and “Chart x range is too large”
are input-validation notices, not statements about Bitcoin. They prevent an
invalid or numerically overflowing chart from being drawn.
Custom charts use rounded k/m/scientific labels at large/small magnitudes while
plotting the original values. A zero-only series uses a labelled 0–1 y axis;
that upper bound is an axis choice, not an invented data value.

## 8. Smart contracts — frames 14–15

| On screen / state | Claim and basis | Simplification or limit |
|---|---|---|
| “Smart contracts: invoke, check, update”; “Transaction”, “Calls code”; “Execution is invoked”; “Stored code” | A transaction can invoke stored contract code, directly or through a call chain. Nodes execute the specified rules with the transaction and prior state. B5. | Does not depict code waking itself when an external condition changes. Deployment, calldata and intermediate contract calls are omitted. |
| “Example condition”; “Authorized?”; “Check condition”; “Yes: update” / “No: revert” | A contract can check authorization and branch to an update or a revert. B5, B7. | Illustrative policy. No real code, access-control audit or universal “every failed condition reverts” claim. |
| “App state”, “Updated” after successful completion | Successful illustrated execution commits the intended application-state change. B5. | Abstract state slots, not value balances or real storage. Amber internal bars are decoration, not a count of gas or opcodes. |
| “A reverted call still uses gas”; “App state”, “Unchanged”; output cross | Reverting rolls back the illustrated application's changes. An included reverted transaction still pays gas used and consumes the sender nonce. B5, B7. | **Not** “the entire chain state is unchanged”: gas and nonce accounting still change. Before completion the app state is also shown unchanged because the outcome is pending. |
| “Gas meters execution work”; “50,000 gas x 20 gwei = 0.001 ETH” | Gas is a work/resource accounting unit. Transaction fee is gas charged multiplied by effective price per gas: 50,000×20 = 1,000,000 gwei = .001 ETH. B5, B7 plus local arithmetic. | 1 ETH = 1,000,000,000 gwei. Hypothetical included-call total gas, not 21,000 simple-transfer gas, not a gas limit and not a live price. Detailed gas refunds omitted. |
| Revert example “30,000 gas x 20 gwei = 0.0006 ETH” | 30,000×20 = 600,000 gwei = .0006 ETH, also locally checked. | `REVERT` need not consume the entire transaction gas limit. Out-of-gas and invalid pre-inclusion transactions are different cases not drawn. |
| “A transaction invokes code; nodes execute the same rules”; “An included reverted call pays for gas used; its changes roll back” | Deterministic execution and included-failure charging under the model. B5, B7. | Not all nodes necessarily re-execute at every presentation step; the arrows are explanatory, not measured network traffic. |
| “Schematic; hypothetical gas and effective gas price, not a quote” | The multiplication is educational units and accounting. | Base-fee burning, tips, block inclusion, gas refund details, variable execution paths and estimation uncertainty are omitted. No recommendation for a fee, asset or purchase. |

## Verification scope

`scripts/check_coin.js` provides local arithmetic/fixture checks and a strict
Canvas call recorder. Its receipts list each test group and the exact source
hashes tested. Estimated text bounds and no JavaScript exceptions are useful
screening evidence, **not** visual, playback or pixel-determinism approval.
The sixteen actual images and animated transitions still need Claude's review.
