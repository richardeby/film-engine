# FACTS: signin pack (Passwordless sign-in)

One schematic sign-in ceremony, with the real site's challenge and the browser's address check. All factual claims below derive from the supplied research sheet dated 2026-12-16, whose sources were opened that day. Playback is a teaching sequence, not elapsed network time.

## Bibliographic basis

- [W3C] W3C, Web Authentication: An API for accessing Public Key Credentials, Level 3; Recommendation, August 25, 2026. //www.w3.org/TR/webauthn-3/
- [APPLE] Apple Support, About the security of passkeys, September 16, 2024. //support.apple.com/en-us/102195
- [FIDO] FIDO Alliance, Passkeys: mechanism, local biometrics, synced and device-bound credentials. //fidoalliance.org/passkeys/
- [DEV] passkeys.dev, What are passkeys?, updated September 21, 2026. //passkeys.dev/docs/intro/what-are-passkeys/
- [INDEX] FIDO Alliance, Passkey Index, October 2026; compiled September 21, published October 15, 2026. //fidoalliance.org/wp-content/uploads/2026/10/Passkey-Index-October-2026.pdf
- [COUNT] FIDO Alliance, 7 Billion Passkeys and Counting, October 15, 2026; an alliance estimate, not a count. //fidoalliance.org/7-billion-passkeys-and-counting-the-next-chapter-of-passwordless-authentication/
- [AMAZON] Amazon, passwordless sign-in with passkeys, updated October 20, 2026; a company-reported adoption figure. //www.aboutamazon.com/news/retail/amazon-passwordless-sign-in-passkey

## General visual conventions

| On screen / behavior | Meaning and limit |
|---|---|
| Navy, teal and blue; amber mechanism; coral stop | Shared FLAT.C Night lab palette; colors identify the current mechanism or failed address check, not measurements. |
| Flow | Shared mechanism mover and arrival; one travelling message at a time, with a separate local-unlock interval. Labels require a measured pill at 36 px rather than tiny lettering inside a dot. |
| Frame and words | 1280 x 720 design frame; title 44 px, other text at least 36 px. Labels off hides title, stage and schematic note; depicted words remain. |
| Complete opening | All devices, keys, routes, address panel and inactive result slots exist at the start. Replies and result slots change state in response to their causes. |
| Example sites and challenge | bank.example and bank-examp1e.com are schematic example addresses, not identified services. A token represents a message, not the key itself or a real challenge value. |
| Time | Sixteen seconds is a teaching pace; network and local verification delays are not measured. |

## What is a passkey?

| No. | On screen / claim | Basis / simplification |
|---|---|---|
| K001 | Creating a passkey makes a key pair on a device or in a password manager; the site keeps only the public key of that pair. | [W3C] sections 1.2.1.1, 4 and 5.2.1.1; [APPLE]. Credential IDs and flags are omitted, so "only" concerns key material, not all account data. |
| K002 | At sign-in the real site sends a fresh random challenge through the browser to the authenticator. | [W3C] section 13.4.3; the single challenge token is schematic. |
| K003 | Face, fingerprint or screen-lock PIN enables the local unlock; the biometric and PIN stay on the device and are never sent to the site. | [W3C] sections 4, 14.1 and 14.3; [FIDO]. The returned verification flag is omitted. The face icon and filling ring stand for local user verification, not facial-data transfer. |
| K004 | The private key signs the challenge; a signature returns through the browser, while the site never sees the private key. | [W3C] section 7.2; [APPLE]. The reply also includes authenticator data and client data binding the challenge and origin; "signature" is a teaching label for that signed reply. |
| K005 | The real site checks the signature with the stored public key, then its result slot lights "signed in". | [W3C] section 7.2. The real check also validates the fresh challenge, expected origin, RP ID hash and required user-verification bit. These are compressed into one check slot. |
| K006 | A passkey is tied to the site's domain. A lookalike address cannot use the real site's passkey: the browser stops that request at the address check. | [W3C] sections 1, 4 (RP ID) and 13.4.9. The browser matches the origin to the permitted relying-party domain; the diagram reduces this to an address match. |
| K007 | bank-examp1e.com is not bank.example; the lookalike gets "nothing to use". | [W3C] domain binding in K006. Both names are schematic examples; no signature from the real site's passkey is made for this lookalike. This does not claim that all phishing or recovery attacks disappear. |
| K008 | A stolen copy of the site's public-key database has no private secret with which to sign in. | [APPLE] public key is not secret; [FIDO] elimination of sensitive signing secrets on the server. This refers to passkey material, not every possible item in an account database. |
| K009 | Web Authentication Level 3 became a W3C Recommendation on August 25, 2026. | [W3C] status section. |
| K010 | FIDO's Passkey Index, published October 15, 2026, covers 15 large services. An average 36% of successful sign-ins used a passkey, versus 26% in the smaller panel the year before; FIDO calls the comparison directional. | [INDEX] pages 2 and 5. The 36% metric averages 12 of the 15 participants; the earlier panel had nine participants. Includes re-authentication; excludes account recovery. The changed panel does not establish a controlled year-on-year comparison. |
| K011 | FIDO estimates 7 billion passkeys in use worldwide. | [COUNT], October 15, 2026. An alliance estimate, not a census or number of distinct people. |
| K012 | Amazon says more than 500 million customers have enabled passkeys. | [AMAZON], updated October 20, 2026. Company-reported customers who enabled the feature, not active passkey sign-ins. |
| K013 | Synced passkeys are backed up as encrypted copies through a password manager or cloud account. | [W3C] multi-device credentials and backup eligibility; [FIDO], [APPLE] and [DEV]. The diagram keeps the key inside the phone because it depicts sign-in, not synchronization. Encrypted copying does not give the website the private key. |
| K014 | A device-bound passkey lives on one device or security key. Losing that sole credential can mean using account recovery. | [W3C] sections 6.1.3 and 13.4.6; [FIDO]. Loss does not necessarily lock out an account with another credential or a recovery route. |
| K015 | Phishing-resistant does not mean unhackable; account recovery and lost devices are separate concerns. | [W3C] sections 13.4.1, 13.4.6; [INDEX] discussion of weaker fallback routes. Scope is the domain-bound credential, not every route into an account. |
| K016 | Public-key encryption explains key pairs. | The existing companion page covers key pairs; this page's mechanism is signatures for sign-in, not encrypted-message transmission. [W3C] section 7.2; [APPLE] describes checking with the public key. |
| K017 | Schematic; example sites and challenge. Synced passkeys are encrypted copies of the key, not a key handed to the site. | K001-K007 and K013. The routes compress protocol details; no actual biometric, PIN, private key, domain service or challenge value is depicted. |
| K018 | The challenge goes out, a local unlock permits signing, only the signed reply comes back, and the public key checks it. | K002-K005. The private-key icon never moves. In this sign-in ceremony the key is not transmitted to the site; encrypted synchronization is a separate operation. |
| K019 | The address mismatch stops the lookalike request before it reaches the phone; no return signature is drawn for it. | K006-K007. The same browser panel processes both paths; the lower site has no copy of the real site's public key in this schematic. |
