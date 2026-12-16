# FACTS: pqc pack (Post-quantum encryption)

One schematic comparison of classic and hybrid key exchange. Dated statements retain their dates; hypothetical capability is distinct from demonstrated hardware.

## Bibliographic basis

- [CF-1201] Cloudflare, "Post-quantum cryptography is still safe", 1 December 2026.
- [NIST-0813] NIST, first three finalized post-quantum encryption standards, 13 August 2024.
- [FIPS203] NIST, FIPS 203, Module-Lattice-Based Key-Encapsulation Mechanism Standard; Table 3.
- [G-KYBER] Google Online Security Blog, "A new path for Kyber on the web", 13 September 2024.
- [W-HNDL] Wikipedia, "Harvest now, decrypt later".
- [SHOR] Peter Shor, algorithm introduced in 1994; factoring and discrete logarithms on a quantum computer.
- [GIDNEY] Craig Gidney, May 2025 estimate for factoring RSA-2048 with noisy qubits.
- [W-PQC] Wikipedia, post-quantum cryptography; comparative key sizes.

## General visual conventions

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| Q001 | Same example traffic in both rows: ciphertext 7X#9 Q@2!K, and readable MEET AT 9. | Invented teaching symbols, not an actual encryption output. "Example" is stated on screen. The underlying message is the same; real ciphertexts and handshake transcripts differ. |
| Q002 | Padlocks, two recordings and one quantum computer. | Schematic icons. The padlocks stand for the key exchange that protects the traffic key. The attack recovers that key; it does not run Shor against the symmetric traffic cipher. |
| Q003 | One clock: the recording is made, years pass while a machine is built, the attack, the outcome. | Teaching order, not a timing prediction or a complete network protocol. All persistent parts exist at the start. Moving signals are transient. |
| Q004 | The classic recording becomes readable; the hybrid recording stays sealed. | Conditional, all-or-nothing illustration of one message after a successful hypothetical attack on X25519, not a measured success rate, gradual decryption, or a guarantee against every attack. Amber marks the resulting difference; teal marks the extra ML-KEM lock. |

## Post-quantum cryptography

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| Q005 | Classic key exchange lets browser and server agree on a secret over an open line. | [SHOR], [G-KYBER]. RSA rests on factoring and elliptic-curve exchange on discrete logarithms, hard for ordinary computers at appropriate key sizes. RSA and X25519 are distinct public-key methods; the picture uses X25519. |
| Q006 | A large error-corrected quantum computer running Shor could defeat RSA and elliptic-curve exchange; none capable exists yet. | [SHOR], [CF-1201]. Today's machines have of the order of thousands of qubits. Cloudflare on 1 December 2026 says a 10x to 100x scaling is necessary to break classical cryptography. This is Cloudflare's broad scale assessment, not a hardware-independent threshold. |
| Q007 | Under a million noisy qubits and under a week for RSA-2048. | [GIDNEY], May 2025 resource estimate under its assumptions, not an achieved result. It concerns RSA-2048, not a measured X25519 attack. |
| Q008 | Harvest now, decrypt later. | [W-HNDL]. An eavesdropper acquires and stores unreadable encrypted data, hoping future capability makes it readable. The recorders illustrate the strategy, not a claim about a named actor. |
| Q009 | ML-KEM is standardized in FIPS 203, published 13 August 2024. | [NIST-0813], [FIPS203]. Module-Lattice-Based Key-Encapsulation Mechanism, formerly CRYSTALS-Kyber; NIST's first three finalized PQC standards were FIPS 203, 204 and 205. Only ML-KEM key establishment is drawn. |
| Q010 | Lattice equations with small random errors: learning with errors. | [FIPS203]. Plain-language simplification of Module Learning With Errors. No known quantum method solves the underlying problem quickly at the intended parameters. Believed hard, not proven. |
| Q011 | Hybrid X25519 + ML-KEM: both secrets contribute, so the attacker must break both. | [G-KYBER]. Chrome 131 switches to X25519MLKEM768. The two locks symbolize the combined secrets, not two sequential payload encryptions. The X25519 part opens in both rows; ML-KEM still protects the hybrid recording in this scenario. |
| Q012 | ML-KEM-768 key: 1,184 bytes vs 32 for X25519. | [FIPS203] Table 3, [W-PQC]. The first is the encapsulation key, the second the X25519 public key. These are component key sizes, not complete handshake sizes. ML-KEM-768 ciphertext is separately 1,088 bytes. |
| Q013 | 73% of human traffic to Cloudflare was post-quantum encrypted on 1 December 2026. | [CF-1201]. Cloudflare's human-traffic population on that date; not all web traffic or signature adoption. |
| Q014 | The quantum computer and final opening are hypothetical. | [CF-1201], [SHOR], Q002-Q004. A successful future Shor attack opens classic key protection; it leaves ML-KEM sealed in this illustrative comparison. This does not prove ML-KEM unbreakable. |
| Q015 | The target is public-key exchange, not all encryption. | [SHOR]. The displayed attack is factoring/discrete logarithms, not a general attack on symmetric encryption. No assertion of current AES compromise is made. |

## Bibliography: source links

The named sources above correspond to these source URLs.

| Key | URL |
| --- | --- |
| CF-1201 | https://blog.cloudflare.com/pq-is-still-safe/ |
| NIST-0813 | https://www.nist.gov/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards |
| FIPS203 | https://nvlpubs.nist.gov/nistpubs/fips/nist.fips.203.pdf |
| G-KYBER | https://security.googleblog.com/2024/09/a-new-path-for-kyber-on-web.html |
| W-HNDL | https://en.wikipedia.org/wiki/Harvest_now,_decrypt_later |
| SHOR | https://arxiv.org/abs/quant-ph/9508027 |
| GIDNEY | https://arxiv.org/abs/2505.15917 |
| W-PQC | https://en.wikipedia.org/wiki/Post-quantum_cryptography |
