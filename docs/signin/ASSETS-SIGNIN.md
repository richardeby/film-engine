# Passwordless sign-in: reusable explainer assets

One Flow drawing, registered as `EXPLAIN.signinPasskey`, using `EXPLAIN.pageKit` directly. No pack helper, external artwork, random state or background is required. The shared kit supplies text, named parts, the 16-second clock and view; shared motion supplies movers, arrivals and the local ring's state transition.

## Files and loading

- Piece: `explain/pieces/signin/passkey.js`.
- Showcase scene: `scenes/_assets-signin.js`.
- Frame list: `assets/signin/showcase.json`; frame 0 is p=1, frame 1 is p=0, frame 2 is p=0.5.
- Claim ledger: `FACTS-SIGNIN.md`, K001-K019 and bibliographic basis.
- The manifest loads this pack after the shared kit.

## Calling convention

```js
EXPLAIN.signinPasskey.draw(ctx,{ox:0,oy:0,s:1},{p:1,t:0,alpha:1,labels:true,highlight:'private-key'});
```

`p` defaults to 1 and drives a seekable sixteen-second clock; `phase` overrides that clock. `t` is accepted but does not drive playback. `alpha` controls overall opacity. `labels:false` hides the title, stage and two-line schematic note. Depicted device names, key names, address and result text remain. Named parts support highlights and independent transforms through the shared parts API.

## Mechanism and parts

The complete calm picture exists at p=0. A fresh challenge travels from the real site through the browser to the phone (1.6-3.6 s). The local unlock ring fills (3.9-5.5 s). A signature travels back (5.8-7.8 s). The real site checks it with its public key (8-9.4 s). A second challenge travels from the lookalike to the browser and stops (9.8-11.8 s). At 12 s the browser shows the address mismatch and the lookalike result becomes coral. The final result holds from 13.6 to 16 s. Labels on the shared mover are measured 36 px pills, with a soft trail; their routes leave space for the whole label. Tokens and arrival glows are transient and unowned.

Parts: `title`, `stage`, `routes`, `phone`, `phone-name`, `private-key`, `private-key-name`, `unlock`, `unlock-name`, `browser`, `browser-name`, `address-name`, `address-request`, `address-match`, `real-site`, `real-name`, `public-key`, `public-key-name`, `signed-in`, `signed-in-name`, `lookalike-site`, `lookalike-name`, `lookalike-kind`, `nothing-to-use`, `nothing-name`, `note`, `sync-note`.

All paint belongs to these named parts except shared transient ink. Design frame 1280 x 720; FLAT.C Night lab palette only; title 44 px and all other text at least 36 px. The title and current stage use the shared upper-left coordinates. Long stages and the bottom note use two lines to keep their words readable. The diagram is a schematic with example addresses; synced passkeys are encrypted copies, while this ceremony never sends the private key to the site.
