# infer: Running AI models

One reusable 16-second comparison, registered as `EXPLAIN.inferPromptCache`. The piece uses `EXPLAIN.pageKit` directly and the shared `EXPLAIN.motion.comparison` and `mover`. No pack helper, external asset, randomness, retained state or background paint is needed.

## Calling convention

`EXPLAIN.inferPromptCache.draw(ctx, {ox:0,oy:0,s:1}, {p:1,t:0,labels:true,highlight:'second/saved-1'})`

`p` defaults to 1; `phase` overrides it. The clock is 16 times that progress. `t` is accepted but does not advance the mechanism. `alpha` controls overall opacity. `labels:false` hides title, stage and both bottom notes. Depicted settings, cost values, state legend and bracketed group labels stay. Text stays at 36 px; long annotations use complete shorter wording when font metrics require it. Part selection and highlight maps use the shared parts API.

## Files and showcase

The infer piece is prompt-cache.js. The infer asset scene and its three-frame showcase show p=1, p=0 and p=0.5 in that order. FACTS-INFER contains bibliography keys, claims I001-I014 and visual simplifications. The manifest entry loads the piece after the shared page kit.

## Mechanism

Both rows depict the same nine-block prefix and one new message, differing only in whether the cache holds that start. The shared comparison clock samples hundredths of its ten-second running interval. Empty-cache progress takes one second per token; saved-prefix progress takes 0.3 teaching seconds per reused token, then one second for its new message. Saved slots fill in place as a neutral scan passes. Meters accrue the corresponding example input cost. Once the second row reaches 1.9, only the first row continues toward 10. The meters occupy a right-hand column, with a coral interval on the first bar marking the growing difference. The comparison caption sits below the second meter. Initial hold is 0-2 seconds; final hold is 12-16 seconds.

The positions and times are teaching choices, not hardware or latency measurements. Ten blocks represent thousands of tokens. Each slot represents numeric keys and values at every layer. Example units omit write fees and output charges; the first row is base input computation, not a complete first-request bill. A match and lower prices are conditional on vendor, model, routing and cache lifetime.

## Named parts

- `title`, `stage`, `group-instructions`, `group-tools`, `group-history`, `group-message`, and matching `bracket-` marks.
- `first` and `second`, each with `name`, `setting`, `token-1` through `token-10`, `saved-1` through `saved-10`, `cost-meter`, `cost-value`.
- `cost-label`, `cost-gap`, `gap-label`, `gap-caption`, `legend-computed`, `legend-reused`, matching `-swatch` marks, `note`, `note~2` (the two bottom annotation lines).

Group labels and their spanning brackets have separate parts. The unnumbered tenth chip has an amber outline and warmer fill in both rows. One-line request labels identify the cache setting; the second setting is teal. The state legend sits below both rows, followed by two bottom notes. Scan markers are transient shared movers and are not advertised as parts. Every retained part has a visible start state and positive geometry from p=0; saved-slot recoloring and meter growth are state changes rather than entrances.
