# FACTS: supply pack (Software supply chains)

One schematic npm supply-chain mechanism. Sources were opened on 2026-12-16. The example package names and versions are fictional; the self-spreading step belongs to Shai-Hulud, not axios. Counts retain their dates and research-firm qualifiers.

## Bibliographic basis

- [N11] npm, scripts, CLI v11: //docs.npmjs.com/cli/v11/using-npm/scripts (installation lifecycle and legitimate setup).
- [N12] npm CLI v12.0.0, released Jul 8, 2026: //github.com/npm/cli/releases/tag/v12.0.0 (dependency lifecycle scripts blocked by default unless allowed).
- [INSTALL] GitHub, Jul 8, 2026: //blog.github.com/changelog/2026-07-08-npm-install-time-security-and-gat-bypass2fa-deprecation (npm install-time controls).
- [AX] axios lead maintainer, Apr 2, 2026: //github.com/axios/axios/issues/10636 (account takeover, poisoned versions, added dependency, remote-access malware and timeline).
- [CISA-AX] CISA, Apr 20, 2026: //www.cisa.gov/news-events/alerts/2026/04/20/supply-chain-compromise-impacts-axios-node-package-manager (axios incident and malicious dependency).
- [DOWNLOADS] npm downloads API, read Dec 16, 2026: //api.npmjs.org/downloads/point/last-week/axios (157,946,678 downloads for Dec 9-15, 2026; approximately 158 million, not a count of affected users).
- [DD] Datadog Security Labs, Nov 25, 2025, updated Dec 4, 2025: //securitylabs.datadoghq.com/articles/shai-hulud-2.0-npm-worm/ (November 2025 wave, 796 packages with over 20 million weekly downloads, and up to 100 packages republished per stolen npm token; a research firm's count).
- [CISA-SH] CISA, Sep 23, 2025: //www.cisa.gov/news-events/alerts/2025/09/23/widespread-supply-chain-compromise-impacting-npm-ecosystem (install scripts, stolen GitHub tokens and cloud keys).
- [TRUST] npm, trusted publishers: //docs.npmjs.com/trusted-publishers (publishing without a stored npm token).
- [STAGED] GitHub, May 22, 2026: //blog.github.com/changelog/2026-05-22-staged-publishing-and-new-install-time-controls-for-npm/ (general availability; human maintainer approval with a 2FA challenge).
- [NODE] Node.js release index: //nodejs.org/dist/index.json (Node.js 24 and 26 LTS releases of Dec 7, 2026 bundle npm 11.21.3).
- [DEBUG] debug maintainer, Sep 8, 2025: //github.com/debug-js/debug/issues/1005 (phishing, poisoned versions absent from source repository and malicious package code beyond install scripts).
- [DISRUPT] GitHub, Jul 28, 2026: //blog.github.com/security/supply-chain-security/disrupting-supply-chain-attacks-on-npm-and-github-actions/ (legitimate install scripts; controls are not a complete solution).
- [SLSA] SLSA, Aug 13, 2024: //slsa.dev/blog/2024/08/dep-confusion-and-typosquatting (other routes through names and public registries).
- [SW] CISA, Dec 17, 2020: //www.cisa.gov/news-events/cybersecurity-advisories/aa20-352a (SolarWinds, compromised software lifecycle and signed malicious binary).

## General visual conventions

| On screen / behavior | Meaning and limit |
|---|---|
| Navy, teal and blue; amber mechanism; coral poisoned tags | Night lab palette. Colour distinguishes mechanism and changed versions; it is not a risk measurement. |
| One 16-second zoom with sequential inner flows | Teaching pace, not real installation or attack duration. Each token travels for 1.2 seconds; the camera enters from 3.8 to 4.4 seconds and returns from 7.2 to 7.8 seconds, holding still for the inner flows. The finished picture holds from 10.6 to 16 seconds. |
| Registry shelf and two project cards | Schematic. Only two example packages are shown: tiny-log and date-kit. Your project contains the named chain your app to ui-kit (you chose) to tiny-log (it pulls in). Their app contains one date-kit dependency, connected to the registry by a thin dim install line from the start. These counts are teaching choices, not typical counts. |
| Labels and framing | Design frame 1280 x 720; text at least 36 design pixels. labels:false hides title, stage and note; depicted file names and package versions stay. |
| Tokens in transit | Temporary mechanism ink, not interactive parts. A travelling coral token represents an installed update; a travelling npm-token pill represents a stolen credential. |

## What is a software supply chain attack?

Search title: Software supply chain attack: how one poisoned package spreads

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| Y001 | A software supply chain attack poisons software at its source; people installing that update receive the attacker's code. Apps depend on other people's packages and their dependency trees. | [AX], [CISA-AX], [CISA-SH], [N11]. The npm route is one kind of software supply chain attack. |
| Y002 | A hijacked maintainer account or stolen publish token can publish a routine-looking poisoned version. | [AX] account takeover through social engineering and malware on the maintainer's computer; [DEBUG] phishing; [DD] stolen tokens. |
| Y003 | On npm 11 and earlier, npm install runs dependency install scripts, including preinstall, install and postinstall, before anyone imports the package. | [N11], [INSTALL]. This default is the route animated here, not npm 12's default. |
| Y004 | An install script can steal secrets such as npm and GitHub tokens and cloud keys from a developer machine or build server. | [CISA-SH], [DD]. The computer and two key symbols are schematic. |
| Y005 | Shai-Hulud uses stolen npm tokens to publish poisoned versions of a victim's own packages; the loop repeats. | [DD]. This self-spreading behavior is Shai-Hulud's, not axios's. The final stage names Shai-Hulud, 2025. |
| Y006 | axios 1.14.1 and 0.30.4 were published on Mar 31, 2026 from the hijacked lead maintainer's account and were live about three hours. | [AX], Apr 2, 2026; [CISA-AX], Apr 20, 2026. The reported window is 00:21 to 03:15 UTC. |
| Y007 | The only added dependency in the poisoned axios versions had a postinstall script that installed remote-access malware. | [AX], [CISA-AX]. The dependency was plain-crypto-js 4.2.1; axios did not import it. The fictional drawing is not an axios file listing. |
| Y008 | axios had about 158 million downloads in the week Dec 9-15, 2026. | [DOWNLOADS], 157,946,678. Download count, not victims or unique users. |
| Y009 | For Shai-Hulud 2.0 in November 2025, research firm Datadog counted 796 packages with over 20 million weekly downloads. | [DD], a research firm's dated count for this wave only. Not a registry total, victim count or total across campaigns. |
| Y010 | Shai-Hulud 2.0 republished up to 100 packages per stolen npm token. | [DD]. Upper limit per token, not every token's actual yield. |
| Y011 | npm 12, released Jul 8, 2026, blocks dependencies' install scripts by default unless the project allows them. | [N12], [INSTALL]. Bottom note reads "npm 12 (Jul 2026) blocks dependency install scripts unless allowed" across two lines. |
| Y012 | Node.js 24 and 26 LTS still bundled npm 11 as of Dec 7, 2026. | [NODE], specifically npm 11.21.3. npm 12's default does not describe those bundled versions. |
| Y013 | Trusted publishing removes stored npm tokens. Staged publishing, generally available May 22, 2026, requires human approval with 2FA before a release. | [TRUST], [STAGED]. Both are available controls, not universal adoption or a guarantee against all malicious code. |
| Y014 | Most install scripts are legitimate setup. Poisoned versions in these incidents were absent from the source repositories. | [N11], [DISRUPT], [AX], [DEBUG]. Repository code and published package contents need not be identical. |
| Y015 | npm 12 does not stop malicious code inside a package's own files. | [N12], [DEBUG]. Blocking dependency lifecycle scripts closes this execution route, not every route. |
| Y016 | Other routes include typosquatting, dependency confusion and a compromised build system, as in SolarWinds, 2020. | [SLSA], [SW]. These are named limits of this one-route schematic. |
| Y017 | Example shelf: tiny-log 2.4.0 becomes coral 2.4.1 at 1.4 seconds; date-kit 1.2.0 becomes coral 1.2.1 on stolen-token arrival at 9.2 seconds. Your project contains your app, ui-kit and tiny-log; its tiny-log version becomes coral 2.4.1 on update arrival at 3.6 seconds. Their app has date-kit 1.2.0 from the start; it becomes coral 1.2.1 on update arrival at 10.6 seconds. | Fictional teaching names and version tags, labelled npm registry (examples) on screen; not incident artifacts. |
| Y018 | Inside the package: package.json contains "postinstall": "node setup.js"; the run pulse reaches setup.js from 4.4 to 5.6 seconds; an npm token leaves your computer for a separate attacker card from 5.8 to 7 seconds. Back outside, the stolen token travels from your tiny-log to registry date-kit from 8 to 9.2 seconds, publishing poisoned 1.2.1; from 9.4 to 10.6 seconds that update reaches Their app. | [N11], [CISA-AX], [DD]. Authored composite of the install-script route and Shai-Hulud republishing loop, not a literal reconstruction of one incident. Cloud keys remain shown as context for other exposed secrets; only the npm token moves. |
