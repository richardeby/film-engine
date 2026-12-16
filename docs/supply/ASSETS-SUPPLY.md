# Software supply chains

One reusable Zoom diagram, registered as `EXPLAIN.supplyChainAttack`, answers: What is a software supply chain attack?

## Files

- `explain/pieces/supply/chain-attack.js`: directly uses `EXPLAIN.pageKit` and the shared motion components.
- `scenes/_assets-supply.js` and `assets/supply/showcase.json`: finished p=1, opening p=0, and mid-story p=0.5 pictures, in that order.
- `FACTS-SUPPLY.md`: bibliography, conventions and claim IDs Y001-Y018.

## Calling convention

```js
EXPLAIN.supplyChainAttack.draw(ctx, {ox:0,oy:0,s:1}, {p:1,t:0,alpha:1,labels:true,highlight:'tiny-log'});
```

The shared page kit supplies the 16-second phase/p clock, view, scoped parts and annotations. `phase` overrides `p`; `t` is accepted without driving the mechanism. `labels:false` hides title, stage and bottom note. Depicted names, versions and files remain. No background or external assets are painted by the piece. All colours come from FLAT.C.

## Mechanism

The complete opening picture contains two large registry packages and two matching project cards. Your project is the named chain your app to ui-kit (you chose) to tiny-log (it pulls in). Their app contains date-kit 1.2.0, with its thin dim registry install line present from the start. Nothing moves until 1.4 seconds. The tiny-log registry tag changes to coral 2.4.1 at 1.4 seconds; from 2.4 to 3.6 seconds one update travels into your tiny-log, whose version changes on arrival. The direct page zoom enters from 3.8 to 4.4 seconds. Inside, a pulse runs from the postinstall command to setup.js from 4.4 to 5.6 seconds. From 5.8 to 7 seconds the npm-token pill leaves your computer for the attacker card. The camera returns from 7.2 to 7.8 seconds. From 8 to 9.2 seconds the stolen token travels to registry date-kit, whose tag changes to coral 1.2.1 on arrival. From 9.4 to 10.6 seconds one update reaches Their app, changing its dependency to coral 1.2.1. The finished picture holds from 10.6 to 16 seconds. Stage labels stay on one 36 px line, including Shai-Hulud, 2025 during republishing.

All outside boxes are named and take part in the chain. Registry names and version tags occupy separate lines in larger, well-spaced boxes. Both projects use the same navy card and blue border. The short dependency labels sit clear of the vertical connectors. Inside, the file, computer, credentials and attacker arrangement is retained. The two-line bottom note names dependency install scripts. Layout counts and transit times are schematic. npm 11's default install-script behavior is the route depicted; the note states npm 12's changed default. Self-republication is labelled Shai-Hulud, 2025; axios is a separate prose example. The showcase keeps p=1, p=0 and p=0.5; at p=0.5 the camera is back outside as the stolen-token publishing step begins.

## Parts

Outer: `registry-heading`, `registry-1` and `registry-2`, each with child `version`; `project-heading`, `tree-links`, `app`, `chosen-label`, `chosen-1` (ui-kit), `pulled-label`, `tiny-log`, `other-app`, `other-dependency`, `install-route`, `publish-route`, `their-install-route`.

Inside the zoom: `package-files`, `package-json`, `setup`, `script-route`, `computer`, `npm-token`, `cloud-keys`, `attacker`. The shared zoom transports the selected package without creating a second level of depth.

Annotations: `title`, `stage`, `note`. Travelling tokens and arrival glows are transient unowned ink, never advertised as parts. Every retained drawing command has a named owner. Highlight and native part transforms use the shared parts system.

## Limits

Schematic composite of an install-script route and a worm's token-republication loop. The drawing does not show every secret leaving, real execution time, or every software supply chain route. npm 12 blocks dependency scripts by default unless allowed; it does not make package code inherently safe. Geometry and command checks do not establish watched playback or artistic acceptance.
