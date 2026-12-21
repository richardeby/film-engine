# Cipher facts, examples and simplifications

This record covers the visible labels, numbers, diagram conventions and motion in
`scenes/_assets-cipher.js` and every piece in `explain/pieces/cipher/`. It follows
the claim-and-basis convention of `FACTS.md`. All eight requested topic groups are
covered. **Simplified**, **analogy**, and **toy** identify intentional limits.

The task prohibits network access. The bibliography below identifies established
textbook/standard bases; documents were **not fetched or page-verified during
this task**. No quotations or unverified page numbers are supplied. Arithmetic
and the displayed default vectors were checked locally. The exact provenance of
the conventional English frequency table has not been freshly inspected; it is
not a new corpus measurement. Visual accuracy in a rendered frame remains
unverified because this task does not render.

## Basis key

- **[Classical]** Douglas R. Stinson and Maura B. Paterson, *Cryptography: Theory
  and Practice*, 4th ed. (2018), classical cryptography and cryptanalysis; Alfred
  J. Menezes, Paul C. van Oorschot and Scott A. Vanstone, *Handbook of Applied
  Cryptography* (1996), classical ciphers and block ciphers.
- **[Playfair]** William Stallings, *Cryptography and Network Security:
  Principles and Practice*, classical encryption techniques: Playfair digraph
  rules and the MONARCHY square. Edition-independent algorithmic basis.
- **[Frequency]** Robert Lewand, *Cryptological Mathematics* (MAA, 2000),
  conventional English letter-frequency table; [Classical] for frequency-based
  substitution attacks. Genre and corpus change the observed distribution.
- **[AES]** NIST FIPS 197, *Advanced Encryption Standard (AES)*, the AES
  specification and its AES-128 worked example (2001; editorial update 2023).
- **[Modes]** NIST SP 800-38A (2001), ECB and CBC definitions and IV requirements.
- **[Hash]** NIST FIPS 180-4, *Secure Hash Standard* (2015), SHA-256; [Classical]
  and *Handbook of Applied Cryptography*, hash functions, for preimage resistance
  and diffusion. The output length alone does not establish practical security.
- **[Public key]** *Handbook of Applied Cryptography*, public-key encryption and
  key establishment; Diffie and Hellman, “New Directions in Cryptography” (1976),
  for the exchange identity; [Classical] for modular arithmetic and RSA.
- **[RSA encoding]** RFC 8017, *PKCS #1: RSA Cryptography Specifications Version
  2.2* (2016), distinction between RSA primitives and complete encoded schemes.
- **[Signatures]** *Handbook of Applied Cryptography*, digital signatures; NIST
  FIPS 186-5, *Digital Signature Standard* (2023), sign/verify roles. This pack
  illustrates roles, not a particular approved signature implementation.
- **[Steganography]** Ingemar J. Cox, Matthew L. Miller, Jeffrey A. Bloom, Jessica
  Fridrich and Ton Kalker, *Digital Watermarking and Steganography*, 2nd ed.
  (2008), spatial-domain embedding and least-significant-bit methods. The
  specific bit changes here also follow directly from binary representation.

## Shared visual language

| On screen / motion | Claim and limits | Basis |
|---|---|---|
| Navy ground; teal/blue structures; amber moving signals; coral emphasis | Colours are diagram conventions. They do not represent ciphertext strength, actual electrical activity, or physical material, except explicit RGB swatches. | FLAT kit / deliberate convention |
| Rounded tiles, arrows, pulsing selection, staggered appearance | Positions show data relationships; timing and glow are explanatory emphasis, not algorithm runtime, power use, information speed or work factor. | **Simplified schematic** |
| Side-by-side source and result | These are reference representations of a computation, not duplicated plaintext created by the cipher. | Diagram convention |
| Local “Input needs attention” messages | Input/view validation, not a mathematical or security conclusion. | Local implementation |
| Data indices and selections | API indices are zero-based; visible “position” indices in transposition/Kasiski are one-based. AES coordinates are column-major internally. | Explicit indexing conventions |

## Classical ciphers

### Substitution — frame 0

| Label, number or shape | Claim | Basis / simplification |
|---|---|---|
| “Substitution”; “Caesar example: shift 3 places”; Plaintext / Ciphertext | A Caesar cipher is one monoalphabetic substitution; the same fixed mapping is used at every position. | [Classical] |
| `ATTACK → DWWDFN`; highlighted `T maps to W` | A=0,…,Z=25; C=(P+3) mod 26. A→D, T→W, C→F, K→N. Repeated T/A keep their replacements. | Direct calculation, locally asserted |
| Vertical arrows and “positions stay fixed” | Substitution changes symbols, not their ordering. This does not describe every cipher called a substitution at every level; this asset is monoalphabetic. | [Classical]; scope explicit |
| Optional “One fixed alphabet permutation” | A supplied 26-letter permutation defines a general monoalphabetic substitution. | [Classical] |
| Letter-only input | Uppercasing and deleting spaces/punctuation are a preparation convention. They are not claimed as reversible parts of the original message. | **Simplified alphabet** |

### Transposition — frame 1

| Label, number or shape | Claim | Basis / simplification |
|---|---|---|
| “The letters stay; their positions change” | A transposition permutes positions while preserving the multiset of symbols. | [Classical] |
| Input `S E C R E T`; output `C S E E T R` | Output reads input positions **3,1,5,2,6,4**, respectively. API order is `[2,0,4,1,5,3]`. | Computed and locally asserted |
| “Input 3 becomes output 1” and crossing arrow | The first selected output reads the third input letter, C. In general each displayed arrow follows the supplied permutation exactly. | Definition of the permutation |
| Moving copy; source and output stay visible | Motion tracks one letter's destination, not a security process in physical space. The source is a retained reference. | **Simplified animation** |

### Vigenere — frames 2–3

| Label, number or shape | Claim | Basis / simplification |
|---|---|---|
| “Tabula recta: key row + plaintext column” | Row r and column c contain alphabet symbol `(r+c) mod 26`. All 676 data cells are computed. | [Classical] |
| “A = 0 ... Z = 25; addition modulo 26” | The key letter contributes an additive shift, wrapping at 26. Decrypt subtracts the key shift. | [Classical] |
| Plain `ATTACKATDAWN`, repeated key `LEMONLEMONLE`, cipher `LXFOPVEFRNHR` | Correct standard worked example. First lookup L(11)+A(0)=L(11); second E(4)+T(19)=X(23). | Computed plus known vector assertion |
| Row/column bands, intersection, enlarged three tiles | The small table shows context; the large key/plain/cipher equation is the actual selected lookup. | **Scale simplification**: overview glyphs 15/17 px; explanatory labels >=36 px |
| Key repeats | This is repeating-key Vigenere, not a one-time pad, autokey, or modern stream cipher. | [Classical] |

### Playfair — frames 4–5

The default square is read by rows:

```text
M O N A R
C H Y B D
E F G I K
L P Q S T
U V W X Z
```

| Label, number or shape | Claim | Basis / simplification |
|---|---|---|
| “A 5 x 5 key square; I and J share one cell” | Merge J into I, remove duplicate keyword letters, append unused alphabet symbols. 25 cells result. | [Playfair]; I/J convention, alternatives exist |
| “Key: MONARCHY” | The square above follows this construction. | Locally asserted |
| “Rectangle rule”; “Same row, other column”; `HI → BF` | H=(row2,col2), I=(row3,col4); use row2,col4=B and row3,col2=F. These positions are one-based for this explanation. | [Playfair]; locally asserted |
| “Same row”; “Step right; wrap at edge”; `RM → MO` | R wraps from the rightmost column to M; M steps right to O. The arrow takes an outer wrap route. | [Playfair]; locally asserted |
| Supported “Same column”; “Step down; wrap at edge” | Column pairs step down with wrap. `UM → MC` exercises bottom-to-top wrap in the local check. | [Playfair] |
| “Input is a prepared pair”; “X is a common filler” | Normally repeated letters within a prospective pair are separated by a filler, and an unpaired final letter is padded. Choice/handling of X varies, including when X itself repeats. | [Playfair]; **simplified**: only already-prepared distinct pairs are drawn |

## Codebreaking

### Frequency analysis — frame 6

The reference values below are percentages. The full precision is preserved in
data; the highlighted callout rounds to one decimal. The shown E is **12.7%**,
T **9.1%**, A **8.2%**, as requested. Basis: [Frequency]. Rounding means the total
is approximately, not exactly, 100%. These are conventional reference rates, not
a promise about a particular paragraph or a universal property of English.

| Letter | % | Letter | % | Letter | % | Letter | % |
|---|---:|---|---:|---|---:|---|---:|
| A | 8.167 | H | 6.094 | O | 7.507 | V | 0.978 |
| B | 1.492 | I | 6.966 | P | 1.929 | W | 2.360 |
| C | 2.782 | J | 0.153 | Q | 0.095 | X | 0.150 |
| D | 4.253 | K | 0.772 | R | 5.987 | Y | 1.974 |
| E | 12.702 | L | 4.025 | S | 6.327 | Z | 0.074 |
| F | 2.228 | M | 2.406 | T | 9.056 | | |
| G | 2.015 | N | 6.749 | U | 2.758 | | |

| Label or motion | Claim | Basis / simplification |
|---|---|---|
| Percentage axis, zero baseline and bar heights | Heights are proportional to percentages, with one scale for all bars. Build-on motion is not an estimate changing over time. | Chart arithmetic |
| “Share of letters counted”; observed sample count | For custom text: `100 * count(letter) / total A–Z letters`. The reference view uses the conventional rates above. | Direct count / [Frequency] |
| “Counts suggest substitutions; they do not prove them” | Monoalphabetic substitution preserves the frequency profile with relabelled symbols. Sample variation and context prevent proof from a peak alone. | [Classical] |
| Custom categories / “Supplied percentage” | User-supplied values are displayed without asserting they describe English or normalizing their sum. | General reusable percentage chart |

### Kasiski — frame 7

The constructed plaintext is `ATTACKATDAWNATTACKATNOONXXXXXXATTACK`, encrypted
with `LEM`. Its actual ciphertext is
`LXFLGWLXPLAZLXFLGWLXZZSZIBJIBJLXFLGW`. It is deliberately repetitive to make
the geometry visible. The true constructed key length is 3; the examination
alone does **not** uniquely establish 3.

| Label or number | Claim | Basis / simplification |
|---|---|---|
| Group `LXF`; “Position 1”, “Position 13”, “Position 31” | Exact occurrences in the ciphertext, counting the first symbol as position 1. All are generated and found locally. | String search / local assertions |
| Gap 12, gap 18; “GCD of gaps = 6” | 13−1=12; 31−13=18; gcd(12,18)=6. | Integer arithmetic |
| “Test factors: 2, 3, 6” | Possible repeated-key periods suggested by common factors, excluding period 1 from this display. A true period can divide the gaps when repeated plaintext aligns with the repeated key. | [Classical] |
| “Candidates, not a proven key length”; chance-repeat warning | Ciphertext repeats can occur by chance, so Kasiski proposes periods to investigate with additional data/statistics, rather than proving the key or period. | [Classical] |
| Up to three cards; all gaps used | For longer inputs the cards are an excerpt; factor calculation uses every occurrence, including overlapping matches. | **Simplified display** |

## Modern symmetric encryption

### AES ordinary round — frames 8–9

The schematic's four matrices are the outputs of the named operations. Each
matrix has 4 rows × 4 columns of bytes. Two hex characters represent one byte.
Strings below are serialized **column-major**, as AES defines its state.

| Stage | Exact bytes |
|---|---|
| Input (after initial AddRoundKey, exposed in API) | `00102030405060708090a0b0c0d0e0f0` |
| SubBytes | `63cab7040953d051cd60e0e7ba70e18c` |
| ShiftRows | `6353e08c0960e104cd70b751bacad0e7` |
| MixColumns | `5f72641557f5bc92f7be3b291db9f91a` |
| Round key (API) | `d6aa74fdd2af72fadaa678f1d6ab76fe` |
| AddRoundKey | `89d810e8855ace682d1843d8cb128fe4` |

These are the first ordinary round of the FIPS AES-128 worked example with key
`000102030405060708090a0b0c0d0e0f` and plaintext
`00112233445566778899aabbccddeeff`. The pack starts after the initial XOR. All
four expected states are asserted independently in the checker. Basis: [AES].

| Label / emphasis | Claim | Basis / simplification |
|---|---|---|
| SubBytes / “Nonlinear substitution of every byte” | Each byte passes through the AES S-box. Implementation constructs multiplicative inversion in GF(2^8), then the standard affine transform. Zero maps to 0x63. | [AES] |
| ShiftRows / “Rows shift left by 0, 1, 2, 3 positions” | Correct encryption row offsets, with cyclic wrap. A highlighted row indicates the operation's scope. | [AES] |
| MixColumns / “Each column mixes in a finite field” | Multiply each column by the AES matrix with first row `[02,03,01,01]` over GF(2^8), modulo polynomial 0x11b. This is not ordinary integer multiplication. | [AES] |
| AddRoundKey / “XOR each byte with the round key” | Bytewise XOR with the corresponding round-key bytes. | [AES] |
| “Initial key XOR omitted here; final round omits MixColumns” | AES has an initial key addition and a final round lacking MixColumns. The four pictured steps are an ordinary round, not all of AES. | [AES]; **simplified scope** |
| Glows and step changes | Highlight selects scope; it does not interpolate invented byte values or claim real execution timing. | **Schematic animation** |

### ECB versus CBC — frame 10

**Toy block cipher**, explicitly labelled: `E(x)=(197*x+123) mod 256` on one-byte
blocks. Because 197 is odd, it is invertible modulo 256; the function permutes
all 256 inputs. It has no practical security. The purpose is to compute actual
ECB/CBC recurrences while keeping every visible value small. AES uses 128-bit
blocks; these eight-bit blocks are not AES. Basis for mode structure: [Modes].

| Row | Values |
|---|---|
| Plaintext | 65, 65, 66, 65, 66, 65 |
| ECB ciphertext | 128, 128, 69, 128, 69, 128 |
| CBC XOR inputs; IV=23 | 86, 232, 65, 193, 66, 4 |
| CBC ciphertext | 169, 3, 128, 0, 69, 143 |

| Label or diagram | Claim | Basis / simplification |
|---|---|---|
| “Equal blocks repeat in ECB”; identical eight-mark patterns | Under the same key, equal plaintext blocks yield equal ciphertext blocks with ECB, revealing equality/repetition patterns. This does not reveal every aspect of arbitrary content. | [Modes] |
| CBC links, IV 23, XOR caption | `C0=IV`; `Ci=E(Pi XOR C(i−1))`. For example, 65 XOR 23=86 and E(86)=169. | [Modes] / local arithmetic |
| Different sample CBC blocks | Chaining disrupts this ECB repetition in the selected example. It is not a claim that CBC ciphertext blocks can never repeat. | **Bounded example** |
| “CBC needs an unpredictable IV” | CBC's IV requirements differ from a mere fixed or sequential IV. The chosen toy IV is disclosed for calculation, not presented as adequate production randomness. | [Modes] |
| “Neither mode authenticates” | Plain ECB/CBC are confidentiality modes and do not by themselves provide message integrity/authentication. | [Modes] |
| Simplified byte blocks, no padding, no image | Fully aligned toy inputs only. No AES implementation, padding protocol or encrypted-image demonstration is implied. | **Simplified** |

## Hash functions — frames 11–12

UTF-8 inputs contain exactly three lowercase letters, with no quotes, spaces or
newline. The displayed hashes are:

```text
cat  77af778b51abd4a3c51c5ddd97204a9c3ae614ebccb75a606c3b6865aed6744e
bat  ca5bcec12f716f44d9745d349cc80422f0d14cbab09329caf533bef7c2d952eb
```

| Label / motion | Claim | Basis / simplification |
|---|---|---|
| SHA-256; “all 256 output bits shown in hex” | The digest is 256 bits = 32 bytes = 64 hex characters. All 64 are drawn, not a prefix. | [Hash] |
| `cat` versus `bat` | One changed letter; also one changed input bit here (0x63→0x62). The output changes substantially. | Actual UTF-8 data |
| “129 of 256 bits differ in this pair” | Hamming distance of the two complete digest bitstrings is 129. Checked by separate BigInt XOR/popcount and Node crypto digests. | Local independent calculation |
| Coral underlines | A marked hex character differs. Not all bits of a changed hex character necessarily differ. | Exact character comparison |
| “Not every bit changes” | Avalanche/diffusion means a small input change influences many output bits; it does not mean every output bit flips or the count is always exactly half. | [Hash] |
| One-way diagram, blocked reverse arrow | For SHA-256 no efficient general preimage method is known. This is computational difficulty, not a proof of absolute impossibility, and not a claim that hashes are encryption with a missing decryption key. | [Hash] |
| “Many possible inputs; a fixed-size output” | A finite output space has many-to-one mappings for a larger input space. Many-to-one alone is insufficient to prove preimage resistance. | Pigeonhole principle / [Hash] |
| “Short guesses can still be hashed and checked” | A digest of a low-entropy, guessable message can be matched by testing candidate messages. A one-way claim is not password-hardening advice. | [Hash] |
| Generic message/digest cards in frame 12 | No named distinct messages are falsely shown mapping to a particular identical digest. Reverse arrow is a conceptual rejected operation, not a timing comparison. | **Simplified diagram** |

## Diffie-Hellman — frames 13–14

| On screen | Claim | Basis / simplification |
|---|---|---|
| `p=23; g=5` | Prime modulus 23; base 5 is a generator modulo 23. These parameters are public. | [Public key] / small integer arithmetic |
| Private `a=6; b=15` | Private exponents belong to Alice and Bob respectively. Displayed here solely to teach the computation. | **Toy example**, not secret in this lesson |
| `A=5^6 mod 23=8`; `B=5^15 mod 23=19` | Correct exchanged public values. | Locally checked modular powers |
| `Alice: 19^6 mod 23=2`; `Bob: 8^15 mod 23=2`; “Shared value = 2” | Both compute `g^(ab) mod p`. The exponent law explains equality. | [Public key]; local equality checks over many exponents |
| Public paint, private paints, exchange arrows, “add own private” | Public material combines with each private contribution; each party receives the other's mixture and adds their own private contribution. Both final mixtures contain all three contributions. | **Analogy**, not the actual modular operation |
| Equal final swatches | Each has equal parts of public, Alice-private and Bob-private palette colours. Two-part public mixes receive one further part. Colour interpolation is chosen deterministically, not a simulation of pigment chemistry. | **Analogy / simplified weights** |
| “Toy numbers; unauthenticated DH allows active impersonation” | These numbers are trivially breakable. Even with appropriately large secure parameters, unauthenticated DH is vulnerable to active man-in-the-middle substitution. Mere passive observation is not what this warning describes. | [Public key] |
| No KDF/authentication/pigment-separation details | Real protocols require more than this identity. Real paint does not provide a dependable cryptographic one-way function. | **Simplified** |

## RSA — frames 15–16

| Label / equation | Claim and check | Basis |
|---|---|---|
| `p=61; q=53` | Distinct primes. | Trial division / [Public key] |
| `n=p x q=3233` | 61×53=3233. | Exact arithmetic |
| `phi=(p-1)(q-1)=3120` | 60×52=3120 for a product of distinct primes. | Euler totient formula |
| Public `e=17`; private `d=2753` | gcd(17,3120)=1; 17×2753=46801=15×3120+1. | RSA modular inverse |
| `e x d mod phi=1` | The modular inverse relation, not e×d=1 in ordinary integers. | Exact arithmetic |
| `65^17 mod 3233=2790` | Correct encryption of integer message 65. | Integer modular exponentiation, locally asserted |
| `2790^2753 mod 3233=65` | Correct decryption. | Integer modular exponentiation, locally asserted |
| “Public key: (n,e). Private exponent: d. Both use modulus n.” | Describes the basic RSA primitive. A real private-key representation often also retains p, q and CRT parameters. | [Public key], [RSA encoding]; **simplified representation** |
| “Textbook arithmetic only”; encoding/padding caution | Tiny raw RSA is not a secure message-encryption scheme. No claim that adding padding alone makes these tiny primes secure. | [RSA encoding]; **toy** |
| Power-operation tile and arrows | Exact modular exponentiation, not floating-point `Math.pow` or repeated plaintext-letter substitution. Timing is schematic. | Local BigInt computation / **simplified motion** |

## Digital signatures — frames 17–18

| On screen | Claim | Basis / simplification |
|---|---|---|
| Private key → Sign; public key → Verify | A signer uses its private signing key; verification uses the corresponding public verification key. | [Signatures] |
| Readable message plus separate signature | Signing need not hide the message and is not generally “encrypting with the private key.” | [Signatures] |
| Frame 17: `PAY 10` unchanged, original signature, “Verification passes” | Illustrates a correctly signed message checked with its authentic corresponding public key. | **Schematic assumption**, not an executed cryptographic check |
| Frame 18: received `PAY 90`, “altered”, signature unchanged, “Verification fails” | Illustrates an alteration for which the original signature no longer validates. No forged new signature is supplied. | [Signatures]; **conditional illustrative case** |
| “Signature unchanged” | Only the message is altered between the two example branches. | Defined scene state |
| “Schematic: valid key pair and authentic public key assumed” | A public key must be bound to the intended signer by some external trust mechanism. Verification does not independently establish that binding or the truth of the signed statement. | [Signatures]; **scope explicit** |
| No signature bytes/hash subdiagram/certificates | This piece does not implement RSA-PSS, ECDSA, EdDSA or any signature algorithm. Branches are chosen by the scripted message equality, not called actual verification results. | **Simplified implementation** |

## Steganography — frame 19

One printable ASCII byte is embedded in the red channel of eight enlarged RGB
pixels, most significant payload bit first. The byte for **A** is decimal 65,
binary **01000001**. Green remains 142; blue remains 184.

| Pixel | Payload bit | Original red | Original bits | Encoded red | Encoded bits |
|---:|---:|---:|---|---:|---|
| 1 | 0 | 100 | 01100100 | 100 | 01100100 |
| 2 | 1 | 102 | 01100110 | 103 | 01100111 |
| 3 | 0 | 104 | 01101000 | 104 | 01101000 |
| 4 | 0 | 106 | 01101010 | 106 | 01101010 |
| 5 | 0 | 108 | 01101100 | 108 | 01101100 |
| 6 | 0 | 110 | 01101110 | 110 | 01101110 |
| 7 | 0 | 112 | 01110000 | 112 | 01110000 |
| 8 | 1 | 114 | 01110010 | 115 | 01110011 |

| Label or shape | Claim | Basis / simplification |
|---|---|---|
| “Least significant bit”; emphasized rightmost digit | The rightmost bit has weight 1. Replace it using `(value & 254) | payloadBit`. | Binary positional notation / [Steganography] |
| “Each red byte changes by 0 or 1” | Absolute difference is <=1; for arbitrary odd inputs it can decrease by 1. Only the LSB changes. | Exact integer operation |
| Colour swatches | Exact `(red,142,184)` before/after values in RGB syntax. Other channel bits are not payload carriers in this example. | Local drawing data |
| Recovered byte 65 | Read the red-channel LSBs in pixel order: 01000001, giving A. The checker tests extraction across all printable ASCII characters. | Exact bit arithmetic |
| Small colour changes / enlarged pixels | Demonstrates low-impact embedding, not a guarantee of imperceptibility, undetectability or secrecy. Payload is not encrypted. | [Steganography]; **simplified** |
| Embedding progression | Rows acquire their LSBs in order as `embed` increases; displayed intermediate bytes are always valid before/after values. No fractional bits are invented. | **Simplified animation** |
| Storage assumption | Lossless RGB storage preserves the depicted byte values; lossy JPEG, resizing or colour transforms may destroy the bits. No file container or image codec is implemented. | [Steganography]; **scope limit** |

## Remaining uncertainty

The mathematical examples have local checks; bibliographic page-level provenance
has not been rechecked offline, and the conventional English frequency table is
not a measured local corpus. The signature result is explicitly a diagrammatic
assumption. Paint and animation timing are analogies/conventions. No rendered
frame, actual font metrics or watched playback has been inspected here. These
limits remain distinct from the successful code/math checks.


## What is a salt in password hashing?

### Bibliography for this page

All sources below were opened on 21 December 2026.

- [P-NI] NIST SP 800-63B-4, Digital Identity Guidelines: Authentication and Authenticator Management, July 2025; read 21 December 2026: //pages.nist.gov/800-63-4/sp800-63b.html
- [P-DT] NIST publication record for SP 800-63B-4, July 2025; read 21 December 2026: //csrc.nist.gov/pubs/sp/800/63/b/4/final
- [P-MT] Morris and Thompson, Communications of the ACM 22(11), November 1979, pages 594-597; read 21 December 2026: //rist.tech.cornell.edu/6431papers/MorrisThompson1979.pdf
- [P-R8] RFC 8018, January 2017, section 4.1; read 21 December 2026: //www.rfc-editor.org/rfc/rfc8018.txt
- [P-R9] RFC 9106, September 2021, section 3.1; read 21 December 2026: //www.rfc-editor.org/rfc/rfc9106.txt
- [P-RN] NIST SP 800-132, December 2010, section 5.1 and appendix A.2.1; read 21 December 2026: //nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-132.pdf
- [P-SH] NIST FIPS 180-4, Secure Hash Standard, August 2015; read 21 December 2026: //nvlpubs.nist.gov/nistpubs/FIPS/NIST.FIPS.180-4.pdf

| No. | On screen / claim | Basis / simplification |
| --- | --- | --- |
| P001 | Systems store a one-way password hash and check login by hashing the typed password and comparing. | P-NI and P-MT, pages 595 and 597; one-way definition in P-NI and P-SH. This describes password hashing, not reversible encryption. |
| P002 | Without salt, equal passwords produce equal stored hashes; a precomputed list can match several accounts in one lookup. | P-MT, pages 595 and 597, and P-NI's rule against equal stored hashes across accounts. Same input and function give the same output; login comparison depends on that property. |
| P003 | A salt is random, different for each password, mixed in before hashing, and stored openly beside the hash. | P-RN section 5.1 and P-R8 section 4.1 support random generation; P-R9 section 3.1 calls for per-password uniqueness. P-NI says non-secret, stored with the hash, and chosen to minimize collisions. Random generation does not mathematically guarantee uniqueness. |
| P004 | NIST SP 800-63B-4, final July 2025, requires salted password hashing and salts of at least 32 bits. | P-NI section 3.1.1.2 and P-DT for the publication month. This minimum is specific to that standard and context; it is not the minimum in every standard. |
| P005 | The original 1979 salt had 12 bits, allowing 4,096 stored versions of a password. | P-MT page 597. Historic password storage, not the SHA-256 function used for the drawing's example. |
| P006 | Salt does not make one weak password harder to guess from scratch. | P-MT page 597. The drawing's failed list lookup does not mean that individual guessing is impossible. |
| P007 | Salt prevents reusable precomputation and requires guessing separately for each account; slow password-hashing schemes add cost per guess. | P-MT page 597, P-R8 section 4.1, P-RN appendix A.2.1 and P-NI section 3.1.1.2. No algorithm settings or timing claims are given. |
| P008 | Both example users choose sunshine. Unsalted values start a941a4c4...; salted A uses 68f79736... and yields 19daefec...; salted B uses 8a1e278e... and yields b06b3460.... | Example values computed and cross-checked on 21 December 2026. Salted input is the fixed 16 salt bytes followed by the UTF-8 password; P-SH defines SHA-256. Eight hex digits and an ellipsis abbreviate the 64-digit outputs. These are illustrative data, not actual accounts. |
| P009 | One lookup of the example list matches two accounts without salt and zero with salt; the gap is two. | P008's example values and P002-P003's mechanism. The list has the unsalted sunshine hash. Counts refer only to these two example accounts; this is not a measured success rate or a test of per-account guessing. |
| P010 | The drawing uses plain SHA-256 example values; real systems use a slow, salted password-hashing scheme. | P008 specifies the example computation. P-NI describes a suitable scheme with a salt and cost factor, to make every guess more expensive. Plain SHA-256 here is an explanatory simplification. |

### General visual conventions for this page

| Convention | Meaning / limit |
| --- | --- |
| Two stacked bands share two users, the password, hash function, stored column and clock. | Salt off versus on is the only setting. The bottom note labels the values as examples. Values use 36-pixel monospace type; eight hex digits and ... indicate abbreviation. |
| Original password chips stay in place; a copied input travels along a thick hash arrow. | In the salted band the copy includes the user's own salt before hashing. At the arrow end the packet becomes its amber stored value. No stored hash is shown before its trip; no function reversal is implied. |
| Open salt chips sit below their corresponding passwords, before the arrows. | The salts remain distinct and visible. There are no hash rectangles, legends, status labels or boxed zero markers. Hash internals and login checks are omitted. |
| One list made in advance sends its example hash line down a free lane beside the stored column. | The equal unsalted values light coral; the salted values find no match. A traveling underline belongs to the lookup line. Individual guessing remains possible. |
| Horizontal bars use one shared vertical zero baseline and common 0-2 ticks. | The no-salt result ends at a large coral 2; the with-salt result stays at a large 0. Zero has no outlined box or bar. These are example account counts, not timing or success-rate measurements. |
| Sixteen seconds with a final hold from 13.4 seconds. | Each input trip and stored arrival lasts 1.2 seconds. Equal-value linking, list travel, lookup and two 1.4-second scale advances with a 0.7-second pause occur in separate beats. Only the comparison inputs run together. Shared annotations alone respond to labels:false. |
