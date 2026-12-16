# Software supply chains

One reusable Zoom diagram, registered as `EXPLAIN.supplyChainAttack`, answers: What is a software supply chain attack?

## Files

- `explain/pieces/supply/chain-attack.js`: directly uses `EXPLAIN.pageKit` and the shared motion components.
- `scenes/_assets-supply.js` and `assets/supply/showcase.json`: finished p=1, opening p=0, and inner-mechanism p=0.5 pictures, in that order.
- `FACTS-SUPPLY.md`: bibliography, conventions and claim IDs Y001-Y018.

## Calling convention

```js
EXPLAIN.supplyChainAttack.draw(ctx, {ox:0,oy:0,s:1}, {p:1,t:0,alpha:1,labels:true,highlight:'tiny-log'});
```

The shared page kit supplies the 16-second phase/p clock, view, scoped parts and annotations. `phase` overrides `p`; `t` is accepted without driving the mechanism. `labels:false` hides title, stage and bottom note. Depicted names, versions and files remain. No background or external assets are painted by the piece. All colours come from FLAT.C.

## Mechanism

The opening registry, plain top-down dependency tree and separate someone else's app card are complete and calm; tiny-log is amber. At 2 seconds a registry version changes in place. From 3.5 to 5.5 seconds its update travels to your indirect tiny-log dependency, whose version changes on arrival. The shared direct page zoom enters from 5.5 to 7.35 seconds. Inside, a pulse runs from the postinstall command to setup.js from 7.5 to 8.9 seconds. From 9.1 to 10.8 seconds a credential pill leaves your computer for the attacker card. The camera returns from 10.95 to 12.2 seconds. From 12.4 to 13.8 seconds the stolen token travels from your tiny-log to registry date-kit; its tag changes to coral 1.2.1 on arrival. From 14 to 15.4 seconds a single coral update travels to the date-kit slot in someone else's app, changing that slot's version in place to coral 1.2.1. The final picture holds until 16 seconds. The last stage names Shai-Hulud, 2025 on a second 36 px line.

The four registry names are tiny-log, date-kit, color-fmt and http-lite. Names and version tags occupy separate lines in narrower registry cards. Your app connects to one horizontal bus with three short drops to chosen packages; each has one independent drop to its own indirect dependency. All dependency boxes are at least 56 px tall and wider than their height; row labels sit to their left, clear of connectors. Only tiny-log is named in your tree. Someone else's app and its date-kit 1.2.0 slot are present from the opening picture below the tree. Inside, your computer occupies a wide card and the credential enters a separate dark attacker card. The two-line bottom note names dependency install scripts. Names, layout counts and transit times are schematic. npm 11's default install-script behavior is the route depicted; the note states npm 12's changed default. Self-republication is labelled Shai-Hulud, 2025; axios is a separate prose example.

## Parts

Outer: `registry-heading`, `registry-1` through `registry-4`, each with child `version`; `project-heading`, `tree-links`, `app`, `chosen-label`, `chosen-1` through `chosen-3`, `pulled-label`, `tiny-log`, `dependency-3`, `dependency-5`, `other-app`, `other-dependency`, `install-route`, `publish-route`.

Inside the zoom: `package-files`, `package-json`, `setup`, `script-route`, `computer`, `npm-token`, `cloud-keys`, `attacker`. The shared zoom transports the selected package without creating a second level of depth.

Annotations: `title`, `stage`, `note`. Travelling tokens and arrival glows are transient unowned ink, never advertised as parts. Every retained drawing command has a named owner. Highlight and native part transforms use the shared parts system.

## Limits

Schematic composite of an install-script route and a worm's token-republication loop. The drawing does not show every secret leaving, real execution time, or every software supply chain route. npm 12 blocks dependency scripts by default unless allowed; it does not make package code inherently safe. Geometry and command checks do not establish watched playback or artistic acceptance.
