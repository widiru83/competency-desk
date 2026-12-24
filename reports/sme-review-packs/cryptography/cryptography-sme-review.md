# SME Offline Review Sheet — CRYPTOGRAPHY (v1.3.0)

- **Generated**: `2026-12-24T06:45:22.330Z`
- **Package Version**: `v1.3.0`
- **Package SHA-256**: `4a932947ef0414a5087b3b6bef7167d93c1a6c083ef7b87b64e039673a6b41bb`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## CRYPTOGRAPHY-0001 — symmetric_aead | L3 (Analyze / analytical)

- **EN Stem**: During a code audit of a session-token service, you discover it encrypts every user token with the same AES-256-GCM key and a hardcoded all-zero 96-bit IV. What two catastrophic failures occur when two tokens share the same key and IV?
- **ID Stem**: Saat mengaudit kode layanan token sesi, Anda menemukan setiap token dienkripsi dengan kunci AES-256-GCM yang sama dan IV 96-bit bernilai nol tetap. Dua kegagalan fatal apa yang terjadi ketika dua token memakai kunci dan IV yang sama?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: AES-GCM Nonce Uniqueness Requirements | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The service crashes with a padding oracle error on the second encryption call. | **ID:** Layanan langsung mogok dengan galat padding oracle pada panggilan enkripsi kedua.
  - _Rationale EN_: AES-GCM is a stream-like AEAD mode without PKCS#7 padding or padding oracles.
  - _Rationale ID_: AES-GCM tidak menggunakan padding PKCS#7 sehingga tidak memicu galat padding oracle.
- [KEY] `opt_1`: **EN:** XORing ciphertexts reveals plaintext differences and exposes the GHASH key H. | **ID:** XOR dua cipherteks membocorkan selisih plainteks dan kunci autentikasi H.
  - _Rationale EN_: Correct: AES-GCM is CTR + GHASH; nonce reuse cancels the keystream and allows polynomial recovery of H for tag forgery.
  - _Rationale ID_: Benar: AES-GCM memakai CTR + GHASH; pengulangan nonce meniadakan keystream dan membocorkan kunci autentikasi H.
- [   ] `opt_2`: **EN:** AES-256 silently downgrades to 56-bit DES and pads blocks with trailing spaces. | **ID:** AES-256 diam-diam turun ke DES 56-bit dan mengisi blok dengan spasi akhir.
  - _Rationale EN_: AES-GCM never downgrades to DES; the failure is keystream reuse and GHASH forgery.
  - _Rationale ID_: AES-GCM tidak pernah turun ke DES; kerusakannya adalah pengulangan keystream dan pemalsuan tag.
- [   ] `opt_3`: **EN:** Only the first 16 bytes of each token leak while the 128-bit GCM tag stays unforgeable. | **ID:** Hanya 16 byte pertama tiap token yang bocor sementara tag GCM 128-bit tetap kebal.
  - _Rationale EN_: Every byte of the ciphertext XORs out the keystream, and the GHASH key H is compromised.
  - _Rationale ID_: Seluruh panjang cipherteks membocorkan selisih plainteks dan kunci GHASH H juga ikut bocor.

- **Explanation (EN)**: AES-GCM combines CTR mode encryption with GHASH authentication. Reusing a nonce under one key repeats the exact CTR keystream (exposing P1 XOR P2) and lets an attacker solve for the GHASH key H to forge tags on arbitrary ciphertexts.
- **Explanation (ID)**: AES-GCM menggabungkan enkripsi mode CTR dan autentikasi GHASH. Mengulang nonce pada kunci yang sama mengulang keystream CTR (membuka P1 XOR P2) dan memungkinkan penyerang menghitung kunci GHASH H untuk memalsukan tag.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0002 — symmetric_aead | L1 (Understand / conceptual)

- **EN Stem**: A legacy database column encrypts 16-byte fixed-format customer tier flags using AES-256-ECB. Even without knowing the key, why can an attacker with read access to the ciphertext column still infer which customers share the exact same tier?
- **ID Stem**: Sebuah kolom basis data lawas mengenkripsi penanda tingkat pelanggan 16-byte memakai AES-256-ECB. Meski tanpa mengetahui kuncinya, mengapa penyerang yang membaca kolom cipherteks tetap bisa menyimpulkan pelanggan mana yang memiliki tingkat sama?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: AES Block Cipher Modes of Operation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AES-256-ECB uses a 32-bit key that can be brute-forced in two seconds. | **ID:** AES-256-ECB memakai kunci 32-bit yang bisa ditembus brute-force dalam dua detik.
  - _Rationale EN_: AES-256 uses a full 256-bit key; the weakness is ECB mode determinism, not key length.
  - _Rationale ID_: AES-256 tetap memakai kunci 256-bit; kelemahannya adalah determinisme mode ECB.
- [   ] `opt_1`: **EN:** ECB mode broadcasts the S-box permutation table in cleartext headers. | **ID:** Mode ECB menyiarkan tabel permutasi S-box pada header teks biasa.
  - _Rationale EN_: AES S-boxes are public constants, not secret headers.
  - _Rationale ID_: S-box AES adalah konstanta publik, bukan header rahasia.
- [KEY] `opt_2`: **EN:** ECB maps identical plaintext blocks to identical ciphertext blocks without an IV. | **ID:** ECB memetakan blok plainteks identik menjadi blok cipherteks identik tanpa IV.
  - _Rationale EN_: Correct: Deterministic block-by-block encryption preserves equality patterns across records.
  - _Rationale ID_: Benar: Enkripsi deterministik per blok mempertahankan pola kesamaan antar-rekaman.
- [   ] `opt_3`: **EN:** ECB appends the unencrypted plaintext tier name inside the final 4-byte checksum. | **ID:** ECB menyematkan nama tingkat plainteks di dalam checksum 4-byte terakhir.
  - _Rationale EN_: ECB does not append plaintext checksums; it leaks equality via deterministic block mapping.
  - _Rationale ID_: ECB tidak menyematkan checksum plainteks; kebocorannya berasal dari pemetaan blok deterministik.

- **Explanation (EN)**: Electronic Codebook (ECB) mode encrypts each 128-bit block independently with no IV or nonce, so identical plaintexts always produce identical ciphertexts—allowing frequency and equality analysis. Authenticated randomized modes like AES-GCM prevent this.
- **Explanation (ID)**: Mode Electronic Codebook (ECB) mengenkripsi tiap blok 128-bit secara terpisah tanpa IV, sehingga plainteks identik selalu menghasilkan cipherteks identik. Mode terautentikasi ber-nonce seperti AES-GCM mencegah kebocoran pola ini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0003 — symmetric_aead | L3 (Analyze / situational_judgment)

- **EN Stem**: An API decrypts session cookies with unauthenticated AES-128-CBC and returns HTTP 400 when PKCS#7 padding fails versus HTTP 403 when JSON parsing fails. How does this error distinction compromise confidentiality, and what is the robust fix?
- **ID Stem**: Sebuah API mendekripsi kuki sesi memakai AES-128-CBC tanpa autentikasi dan mengembalikan HTTP 400 saat padding PKCS#7 gagal versus HTTP 403 saat parsing JSON gagal. Bagaimana perbedaan galat ini merusak kerahasiaan dan apa perbaikan yang kokoh?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: AEAD Requirement & Padding Oracle Elimination | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It leaks the AES key via timing; double the CBC padding length to 32 bytes. | **ID:** Hal itu membocorkan kunci AES lewat waktu; gandakan panjang padding CBC menjadi 32 byte.
  - _Rationale EN_: PKCS#7 padding operates on 16-byte AES blocks and doubling it does not add authentication.
  - _Rationale ID_: Padding PKCS#7 bekerja pada blok 16-byte dan menggandakannya tidak memberi autentikasi.
- [   ] `opt_1`: **EN:** It only affects CTR mode; keep AES-CBC and switch from PKCS#7 to zero-padding. | **ID:** Masalah ini hanya terjadi di CTR; pertahankan AES-CBC dan ganti PKCS#7 ke zero-padding.
  - _Rationale EN_: Padding oracles specifically affect unauthenticated CBC; zero-padding without MAC still allows ciphertext malleability.
  - _Rationale ID_: Padding oracle justru terjadi pada CBC tanpa autentikasi; zero-padding tanpa MAC tetap rentan manipulasi.
- [   ] `opt_2`: **EN:** It enables replay; compress the cookie with gzip before encrypting with CBC. | **ID:** Hal itu memicu replay; kompres kuki dengan gzip sebelum dienkripsi dengan CBC.
  - _Rationale EN_: Compressing before encrypting introduces CRIME/BREACH length-oracle leaks and does not fix padding oracles.
  - _Rationale ID_: Mengompresi sebelum enkripsi justru membuka kebocoran panjang dan tidak menutup padding oracle.
- [KEY] `opt_3`: **EN:** It creates a padding oracle for byte-by-byte decryption; pick AES-256-GCM. | **ID:** Hal itu membuka padding oracle untuk dekripsi per byte; migrasi ke AES-256-GCM.
  - _Rationale EN_: Correct: Replacing unauthenticated CBC with AEAD (AES-GCM or ChaCha20-Poly1305) verifies integrity before any plaintext processing.
  - _Rationale ID_: Benar: Mengganti CBC tanpa autentikasi dengan AEAD (AES-GCM atau ChaCha20-Poly1305) memverifikasi integritas lebih dulu.

- **Explanation (EN)**: When unauthenticated CBC exposes whether PKCS#7 padding is valid (via status codes or timing), an attacker can systematically probe and decrypt entire ciphertexts. Using AEAD (AES-GCM / ChaCha20-Poly1305) or Encrypt-then-MAC verifies the tag first and rejects tampered ciphertexts uniformly.
- **Explanation (ID)**: Saat CBC tanpa autentikasi membocorkan validitas padding PKCS#7, penyerang dapat mendekripsi cipherteks byte demi byte. Menggunakan AEAD (AES-GCM / ChaCha20-Poly1305) atau Encrypt-then-MAC memverifikasi tag terlebih dahulu dan menolak manipulasi secara seragam.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0004 — symmetric_aead | L2 (Apply / situational_judgment)

- **EN Stem**: An IoT fleet runs on budget ARM microcontrollers that lack hardware AES acceleration instructions, and software AES table lookups risk cache-timing side channels. Which IETF-standardized AEAD cipher should the firmware team choose?
- **ID Stem**: Armada IoT berjalan di mikrokontroler ARM hemat biaya tanpa instruksi akselerasi AES perangkat keras, dan tabel pencarian AES perangkat lunak berisiko serangan waktu cache. Cipher AEAD standar IETF mana yang sebaiknya dipilih tim firmware?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: TLS 1.3 Cipher Suites (ChaCha20-Poly1305) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** ChaCha20-Poly1305, because ARX operations run fast and constant-time in software. | **ID:** ChaCha20-Poly1305, karena operasi ARX berjalan cepat dan waktu-konstan di perangkat lunak.
  - _Rationale EN_: Correct: ChaCha20-Poly1305 avoids secret-dependent table lookups, delivering constant-time speed on CPUs without AES-NI.
  - _Rationale ID_: Benar: ChaCha20-Poly1305 menghindari tabel pencarian bergantung-rahasia sehingga cepat dan aman dari serangan waktu di CPU tanpa AES-NI.
- [   ] `opt_1`: **EN:** AES-256-CBC with HMAC-MD5, because MD5 accelerates microcontroller buses. | **ID:** AES-256-CBC dengan HMAC-MD5, karena MD5 mempercepat bus mikrokontroler.
  - _Rationale EN_: AES still lacks hardware acceleration here, and MD5 is cryptographically broken.
  - _Rationale ID_: AES tetap lambat tanpa akselerasi perangkat keras di sini, dan MD5 sudah usang.
- [   ] `opt_2`: **EN:** RC4-128, because stream ciphers eliminate the need for any authentication tag. | **ID:** RC4-128, karena cipher aliran menghapus kebutuhan tag autentikasi apa pun.
  - _Rationale EN_: RC4 is broken and prohibited in TLS/IETF standards, and lacks integrity protection.
  - _Rationale ID_: RC4 sudah rusak serta dilarang standar IETF dan tidak memiliki perlindungan integritas.
- [   ] `opt_3`: **EN:** 3DES-ECB, because 64-bit blocks fit native microcontroller register widths. | **ID:** 3DES-ECB, karena blok 64-bit sesuai dengan lebar register mikrokontroler.
  - _Rationale EN_: 3DES is deprecated (Sweet32 64-bit block limit) and ECB leaks patterns.
  - _Rationale ID_: 3DES sudah usang (batas blok 64-bit Sweet32) dan ECB membocorkan pola.

- **Explanation (EN)**: TLS 1.3 (RFC 8446) standardizes both AES-GCM and ChaCha20-Poly1305. On devices without AES hardware instructions, ChaCha20-Poly1305 uses simple Add-Rotate-XOR operations that are naturally constant-time and roughly 3× faster than constant-time software AES.
- **Explanation (ID)**: TLS 1.3 (RFC 8446) menstandarkan AES-GCM dan ChaCha20-Poly1305. Pada perangkat tanpa instruksi perangkat keras AES, ChaCha20-Poly1305 memakai operasi Add-Rotate-XOR yang secara alami waktu-konstan dan jauh lebih cepat daripada AES perangkat lunak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0005 — symmetric_aead | L2 (Apply / conceptual)

- **EN Stem**: A multi-tenant SaaS encrypts customer records with AES-256-GCM using a shared service key, but stores `tenant_id` and `record_id` in unencrypted database columns outside the GCM call. How can a malicious tenant exploit this, and what AEAD feature stops it?
- **ID Stem**: Sebuah SaaS multi-penyewa mengenkripsi rekaman pelanggan dengan AES-256-GCM memakai kunci layanan bersama, tetapi menyimpan `tenant_id` dan `record_id` di kolom basis data terpisah di luar panggilan GCM. Bagaimana penyewa jahat mengeksploitasi ini dan fitur AEAD apa yang mencegahnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Authenticated Encryption with Associated Data (AEAD) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch to AES-ECB so each tenant receives a deterministic ciphertext block. | **ID:** Beralih ke AES-ECB agar tiap penyewa mendapat blok cipherteks deterministik.
  - _Rationale EN_: AES-ECB has no authentication tag and leaks plaintext block patterns.
  - _Rationale ID_: AES-ECB tidak memiliki tag autentikasi dan membocorkan pola blok plainteks.
- [KEY] `opt_1`: **EN:** Ciphertexts can be swapped across tenants; bind tenant and record ID in AAD. | **ID:** Cipherteks dapat ditukar lintas penyewa; ikat metadata penyewa di dalam AAD.
  - _Rationale EN_: Correct: Binding context metadata into Additional Authenticated Data (AAD) causes tag verification to fail if moved.
  - _Rationale ID_: Benar: Mengikat metadata konteks ke dalam Additional Authenticated Data (AAD) membuat tag gagal jika rekaman dipindahkan.
- [   ] `opt_2`: **EN:** The AES key leaks in plaintext; compress the tenant ID inside the 96-bit nonce. | **ID:** Kunci AES bocor dalam teks biasa; padatkan ID penyewa di dalam nonce 96-bit.
  - _Rationale EN_: Putting tenant_id in the nonce without AAD or unique per-tenant context does not authenticate record_id or prevent truncation.
  - _Rationale ID_: Menaruh tenant_id hanya di nonce tidak mengautentikasi record_id secara penuh seperti AAD.
- [   ] `opt_3`: **EN:** GCM fails to pad short records; append `tenant_id` after the 16-byte auth tag. | **ID:** GCM gagal mengisi rekaman pendek; tempelkan `tenant_id` setelah tag autentikasi 16-byte.
  - _Rationale EN_: Appending unauthenticated data after the tag leaves it unprotected against tampering.
  - _Rationale ID_: Menempelkan data tanpa autentikasi setelah tag membuatnya tetap rentan dimodifikasi.

- **Explanation (EN)**: AEAD ciphers accept Additional Authenticated Data (AAD)—context such as `tenant_id`, `record_id`, or protocol headers—that remains readable for routing/indexing while being cryptographically bound into the authentication tag.
- **Explanation (ID)**: Cipher AEAD menerima Additional Authenticated Data (AAD)—seperti `tenant_id`, `record_id`, atau header protokol—yang tetap terbaca untuk pengindeksan namun terikat secara kriptografis ke dalam tag autentikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0006 — symmetric_aead | L2 (Apply / quantitative)

- **EN Stem**: A logging pipeline encrypts messages using AES-256-GCM with uniformly random 96-bit IVs under a single key. To keep the IV collision probability at or below 2^-32 per NIST guidance, what is the maximum number of encryptions allowed before rotating the key?
- **ID Stem**: Sebuah jalur pencatatan mengenkripsi pesan memakai AES-256-GCM dengan IV acak seragam 96-bit di bawah satu kunci. Untuk menjaga peluang tabrakan IV pada atau di bawah 2^-32 sesuai panduan NIST, berapa jumlah maksimum enkripsi sebelum kunci harus diputar?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: AES-GCM Random IV Invocation Limits | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 2^48 encryptions | **ID:** 2^48 enkripsi
  - _Rationale EN_: At 2^48 random 96-bit IVs, collision probability approaches ~39% (1 - e^-0.5), far above 2^-32.
  - _Rationale ID_: Pada 2^48 IV acak 96-bit, peluang tabrakan mendekati ~39%, jauh melampaui batas 2^-32.
- [   ] `opt_1`: **EN:** 2^16 encryptions (65,536) | **ID:** 2^16 enkripsi (65.536)
  - _Rationale EN_: 2^16 is overly conservative by 65,536× for 96-bit random nonces.
  - _Rationale ID_: 2^16 terlalu konservatif hingga 65.536 kali lipat untuk nonce acak 96-bit.
- [KEY] `opt_2`: **EN:** 2^32 encryptions (~4.29 billion) | **ID:** 2^32 enkripsi (~4,29 miliar)
  - _Rationale EN_: Correct: (2^32)^2 / 2^97 = 2^64 / 2^97 = 2^-33 <= 2^-32.
  - _Rationale ID_: Benar: (2^32)^2 / 2^97 = 2^-33 <= 2^-32.
- [   ] `opt_3`: **EN:** 2^96 encryptions | **ID:** 2^96 enkripsi
  - _Rationale EN_: 2^96 is the entire IV space, which guarantees collisions far earlier via the birthday bound.
  - _Rationale ID_: 2^96 adalah total ruang IV, yang pasti bertabrakan jauh lebih awal akibat batas ulang tahun.

- **Explanation (EN)**: Because of the birthday paradox, random 96-bit nonces collide with ~50% probability near 2^48 messages. To keep collision odds <= 2^-32, NIST caps random-IV AES-GCM encryptions under a single key at 2^32 (~4.29 billion). Deterministic counters or XChaCha20 (192-bit nonce) raise this ceiling.
- **Explanation (ID)**: Akibat paradoks ulang tahun, nonce acak 96-bit bertabrakan dengan peluang ~50% di sekitar 2^48 pesan. Untuk menjaga peluang <= 2^-32, NIST membatasi enkripsi AES-GCM ber-IV acak per kunci pada 2^32 (~4,29 miliar).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0007 — symmetric_aead | L2 (Evaluate / conceptual)

- **EN Stem**: When modern AEAD is unavailable in a legacy protocol and engineers must pair AES-CBC with HMAC-SHA256, why is Encrypt-then-MAC (EtM) strictly preferred over MAC-then-Encrypt (MtE)?
- **ID Stem**: Ketika AEAD modern belum tersedia di protokol lawas dan insinyur harus memasangkan AES-CBC dengan HMAC-SHA256, mengapa Encrypt-then-MAC (EtM) jauh lebih diutamakan daripada MAC-then-Encrypt (MtE)?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: Authenticated Encryption Composition Principles | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** MtE encrypts the MAC tag using RSA-1024, slowing down every packet. | **ID:** MtE mengenkripsi tag MAC memakai RSA-1024 sehingga memperlambat tiap paket.
  - _Rationale EN_: MtE encrypts the MAC with the same symmetric cipher, not RSA-1024.
  - _Rationale ID_: MtE mengenkripsi MAC dengan cipher simetris yang sama, bukan RSA-1024.
- [   ] `opt_1`: **EN:** EtM allows the sender and receiver to reuse the exact same key for AES and HMAC safely. | **ID:** EtM memungkinkan pengirim dan penerima memakai kunci yang sama persis untuk AES dan HMAC.
  - _Rationale EN_: AES and HMAC must ALWAYS use distinct, domain-separated keys regardless of EtM vs MtE.
  - _Rationale ID_: AES dan HMAC tetap wajib memakai kunci terpisah baik pada EtM maupun MtE.
- [   ] `opt_2`: **EN:** MtE drops the initialization vector from the encrypted payload. | **ID:** MtE membuang vektor inisialisasi dari muatan terenkripsi.
  - _Rationale EN_: Both schemes transmit the IV; the vulnerability in MtE is decrypting unauthenticated ciphertext.
  - _Rationale ID_: Kedua skema mengirim IV; kelemahan MtE adalah mendekripsi cipherteks sebelum integritasnya teruji.
- [KEY] `opt_3`: **EN:** EtM checks the MAC first, rejecting forged bytes before decrypting. | **ID:** EtM memeriksa MAC dulu, menolak manipulasi sebelum dekripsi.
  - _Rationale EN_: Correct: Verifying HMAC(IV || ciphertext) before decrypting prevents chosen-ciphertext and padding oracle attacks.
  - _Rationale ID_: Benar: Memverifikasi HMAC(IV || cipherteks) sebelum dekripsi mencegah serangan padding oracle dan manipulasi cipherteks.

- **Explanation (EN)**: In Encrypt-then-MAC, the receiver validates the HMAC over the IV and ciphertext in constant time before running AES-CBC decryption, eliminating padding oracle and malleability attacks. In MAC-then-Encrypt, decryption runs before authentication.
- **Explanation (ID)**: Pada Encrypt-then-MAC, penerima memvalidasi HMAC atas IV dan cipherteks sebelum mendekripsi AES-CBC, menutup celah padding oracle. Pada MAC-then-Encrypt, dekripsi dijalankan sebelum autentikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0008 — symmetric_aead | L1 (Understand / conceptual)

- **EN Stem**: A banking payment switch still runs 3DES-CBC over persistent TLS connections that transfer tens of gigabytes under a single session key. Why did NIST and IETF deprecate 64-bit block ciphers like 3DES for high-volume tunnels?
- **ID Stem**: Sebuah sakelar pembayaran perbankan masih menjalankan 3DES-CBC pada koneksi TLS persisten yang mengirim puluhan gigabita di bawah satu kunci sesi. Mengapa NIST dan IETF memensiunkan cipher blok 64-bit seperti 3DES untuk terowongan bervolume tinggi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: 64-Bit Block Cipher Disallowance (3DES) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 64-bit blocks collide near 2^32 blocks (~32 GB), leaking text. | **ID:** Blok 64-bit bertabrakan di ~32 GB, membocorkan teks asli.
  - _Rationale EN_: Correct: The Sweet32 attack exploits 64-bit CBC block collisions around 32 GB to recover secret cookies/tokens.
  - _Rationale ID_: Benar: Serangan Sweet32 memanfaatkan tabrakan blok 64-bit di sekitar 32 GB untuk memulihkan rahasia.
- [   ] `opt_1`: **EN:** 3DES uses a 32-bit key that modern GPUs break in under ten minutes. | **ID:** 3DES memakai kunci 32-bit yang dapat ditembus GPU modern dalam sepuluh menit.
  - _Rationale EN_: 3-key 3DES has 112-bit effective key security; the Sweet32 flaw is its 64-bit block size.
  - _Rationale ID_: 3DES tiga-kunci memiliki kekuatan kunci 112-bit; cacat Sweet32 berasal dari ukuran blok 64-bit.
- [   ] `opt_2`: **EN:** 3DES cannot encrypt UTF-8 strings containing non-ASCII characters. | **ID:** 3DES tidak dapat mengenkripsi string UTF-8 yang memuat karakter non-ASCII.
  - _Rationale EN_: Block ciphers operate on raw binary bytes and are encoding-agnostic.
  - _Rationale ID_: Cipher blok memproses byte biner mentah tanpa peduli pengkodean karakter.
- [   ] `opt_3`: **EN:** TLS 1.3 requires 512-bit block sizes for every symmetric cipher. | **ID:** TLS 1.3 mewajibkan ukuran blok 512-bit untuk setiap cipher simetris.
  - _Rationale EN_: TLS 1.3 uses 128-bit block AES-GCM/CCM and ChaCha20-Poly1305, not 512-bit blocks.
  - _Rationale ID_: TLS 1.3 memakai AES blok 128-bit dan ChaCha20-Poly1305, bukan blok 512-bit.

- **Explanation (EN)**: With a 64-bit block size, the birthday bound occurs around 2^(64/2) = 2^32 blocks (~32 GB). When two CBC ciphertext blocks collide, their plaintext XOR is revealed (Sweet32). Modern 128-bit block ciphers like AES push this bound to 2^64 blocks.
- **Explanation (ID)**: Dengan ukuran blok 64-bit, batas ulang tahun terjadi sekitar 2^32 blok (~32 GB). Saat dua blok cipherteks CBC bertabrakan, XOR plainteksnya terbuka (Sweet32). Cipher blok 128-bit seperti AES menggeser batas ini ke 2^64 blok.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0009 — symmetric_aead | L2 (Evaluate / conceptual)

- **EN Stem**: A defense agency encrypting archives that must remain confidential for 25 years mandates AES-256 instead of AES-128. How does Grover’s quantum search algorithm justify this preference?
- **ID Stem**: Sebuah lembaga pertahanan yang mengenkripsi arsip berumur kerahasiaan 25 tahun mewajibkan AES-256 alih-alih AES-128. Bagaimana algoritma pencarian kuantum Grover membenarkan pilihan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 Part 1 — Symmetric Security Strengths | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AES-128 uses only 6 rounds, whereas AES-256 uses 64 rounds. | **ID:** AES-128 hanya memakai 6 putaran, sedangkan AES-256 memakai 64 putaran.
  - _Rationale EN_: AES-128 uses 10 rounds and AES-256 uses 14 rounds.
  - _Rationale ID_: AES-128 memakai 10 putaran dan AES-256 memakai 14 putaran.
- [KEY] `opt_1`: **EN:** Grover halves key strength quadratically, leaving 128-bit margin. | **ID:** Algoritma Grover memotong kekuatan kunci secara kuadratik menjadi 128 bit.
  - _Rationale EN_: Correct: Square-root speedup reduces 2^256 work to ~2^128, whereas AES-128 drops toward ~2^64.
  - _Rationale ID_: Benar: Percepatan akar kuadrat menurunkan kerja 2^256 ke ~2^128, sedangkan AES-128 turun ke ~2^64.
- [   ] `opt_2`: **EN:** Shor’s algorithm breaks AES-128 in polynomial time while leaving AES-256 untouched. | **ID:** Algoritma Shor memecahkan AES-128 dalam waktu polinomial tanpa menyentuh AES-256.
  - _Rationale EN_: Shor’s algorithm breaks RSA/ECC/DH (asymmetric math), not symmetric AES.
  - _Rationale ID_: Algoritma Shor menyerang RSA/ECC/DH (kriptografi asimetris), bukan AES simetris.
- [   ] `opt_3`: **EN:** AES-256 increases the block size from 128 bits to 256 bits to block quantum tunneling. | **ID:** AES-256 memperbesar ukuran blok dari 128 bit menjadi 256 bit.
  - _Rationale EN_: All AES variants (128, 192, 256) keep a fixed 128-bit block size per FIPS 197.
  - _Rationale ID_: Semua varian AES (128, 192, 256) tetap memiliki ukuran blok 128-bit sesuai FIPS 197.

- **Explanation (EN)**: Grover’s quantum search provides at most a quadratic speedup against unstructured key spaces, reducing k-bit symmetric security to roughly k/2 bits. Thus AES-256 retains ~128-bit post-quantum security per NIST SP 800-57.
- **Explanation (ID)**: Algoritma kuantum Grover memberi percepatan maksimal kuadratik pada pencarian kunci, menurunkan keamanan simetris k-bit menjadi sekitar k/2 bit. Dengan demikian AES-256 tetap memiliki keamanan pasca-kuantum ~128 bit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0010 — symmetric_aead | L2 (Apply / situational_judgment)

- **EN Stem**: Four stateless worker nodes encrypt high-throughput video chunks (> 10 billion messages/day) using AES-256-GCM. Random 96-bit nonces risk hitting the 2^32 collision cap within hours. How can they construct 96-bit nonces deterministically across nodes without collision?
- **ID Stem**: Empat node pekerja mengenkripsi potongan video berkecepatan tinggi (> 10 miliar pesan/hari) memakai AES-256-GCM. Nonce acak 96-bit berisiko menabrak batas 2^32 dalam hitungan jam. Bagaimana mereka membangun nonce 96-bit secara deterministik lintas node tanpa tabrakan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: AES-GCM Deterministic IV Construction | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Reuse nonce 0x01 for all odd chunks and nonce 0x02 for all even chunks. | **ID:** Pakai ulang nonce 0x01 untuk semua potongan ganjil dan 0x02 untuk potongan genap.
  - _Rationale EN_: Repeating 0x01 and 0x02 across billions of chunks destroys AES-GCM confidentiality and authenticity.
  - _Rationale ID_: Mengulang 0x01 dan 0x02 pada miliaran potongan langsung menghancurkan keamanan AES-GCM.
- [   ] `opt_1`: **EN:** Truncate the 128-bit GCM authentication tag to 32 bits to double the nonce space. | **ID:** Potong tag autentikasi GCM 128-bit menjadi 32 bit untuk menggandakan ruang nonce.
  - _Rationale EN_: Truncating the GCM tag weakens forgery resistance without enlarging the 96-bit nonce.
  - _Rationale ID_: Memotong tag GCM melemahkan ketahanan pemalsuan tanpa memperbesar ruang nonce 96-bit.
- [KEY] `opt_2`: **EN:** Give each worker node a unique 32-bit prefix plus a 64-bit monotonic counter. | **ID:** Beri tiap node pekerja prefiks unik 32-bit ditambah pencacah monoton 64-bit.
  - _Rationale EN_: Correct: A unique 32-bit node ID + 64-bit monotonic counter (or frequent HKDF key rotation) guarantees zero nonce overlap.
  - _Rationale ID_: Benar: ID node 32-bit unik + pencacah monoton 64-bit (atau rotasi kunci HKDF berkala) menjamin tidak ada tumpang tindih nonce.
- [   ] `opt_3`: **EN:** Use the current Unix timestamp in seconds as the 96-bit nonce across all four nodes. | **ID:** Gunakan stempel waktu Unix dalam detik sebagai nonce 96-bit di keempat node.
  - _Rationale EN_: At 10 billion messages/day, thousands of chunks share the exact same Unix second, causing massive nonce reuse.
  - _Rationale ID_: Pada 10 miliar pesan/hari, ribuan potongan akan berbagi detik Unix yang sama dan mengulang nonce.

- **Explanation (EN)**: Deterministic nonce construction pairs a unique fixed sender/invocation field (e.g., 32-bit worker/boot ID) with a 64-bit monotonic counter, allowing 2^64 messages per worker without collision, or rotates keys frequently via HKDF.
- **Explanation (ID)**: Konstruksi nonce deterministik memasangkan ID pengirim/boot unik (mis. 32-bit) dengan pencacah monoton 64-bit sehingga tiap pekerja dapat mengirim hingga 2^64 pesan tanpa tabrakan, atau memutar kunci secara berkala melalui HKDF.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0011 — symmetric_aead | L2 (Analyze / conceptual)

- **EN Stem**: An end-to-end encrypted messaging app lets recipients forward decrypted abuse reports to moderators along with the message key for verification. Why can standard AES-GCM or ChaCha20-Poly1305 fail to prove the sender actually wrote the claimed plaintext?
- **ID Stem**: Sebuah aplikasi pesan terenkripsi ujung-ke-ujung mengizinkan penerima meneruskan laporan penyalahgunaan beserta kunci pesan ke moderator untuk verifikasi. Mengapa AES-GCM atau ChaCha20-Poly1305 standar dapat gagal membuktikan pengirim benar-benar menulis plainteks tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: AEAD Security Bounds & Key Commitment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AES-GCM automatically strips the 128-bit authentication tag before network transmission. | **ID:** AES-GCM otomatis membuang tag autentikasi 128-bit sebelum transmisi jaringan.
  - _Rationale EN_: AES-GCM always transmits and verifies the authentication tag; the subtlety is multi-key tag collisions.
  - _Rationale ID_: AES-GCM selalu mengirim tag autentikasi; celahnya adalah tabrakan tag lintas dua kunci.
- [   ] `opt_1`: **EN:** ChaCha20-Poly1305 keys are publicly derivable from the 96-bit nonce alone. | **ID:** Kunci ChaCha20-Poly1305 dapat diturunkan secara publik dari nonce 96-bit saja.
  - _Rationale EN_: Keys cannot be derived from public nonces.
  - _Rationale ID_: Kunci tidak dapat diturunkan dari nonce publik.
- [   ] `opt_2`: **EN:** Symmetric ciphers cannot encrypt messages longer than 1,024 bytes. | **ID:** Cipher simetris tidak dapat mengenkripsi pesan yang lebih panjang dari 1.024 byte.
  - _Rationale EN_: AEAD ciphers encrypt gigabytes per message; message length is not the issue.
  - _Rationale ID_: Cipher AEAD dapat mengenkripsi hingga gigabita per pesan; panjang pesan bukan masalahnya.
- [KEY] `opt_3`: **EN:** Standard AEAD is not key-committing; one ciphertext can validate under two keys. | **ID:** AEAD standar tidak mengikat kunci; satu cipherteks bisa valid di bawah dua kunci.
  - _Rationale EN_: Correct: In "invisible salamanders" attacks, a malicious sender crafts a ciphertext that passes GCM/Poly1305 under two different keys.
  - _Rationale ID_: Benar: Pada serangan invisible salamanders, pengirim jahat merancang satu cipherteks yang lolos tag di bawah dua kunci berbeda.

- **Explanation (EN)**: Standard AES-GCM and ChaCha20-Poly1305 guarantee integrity under a single known key, but are not key-committing ("invisible salamanders"). Adding a key-commitment hash (e.g., HMAC/HKDF commitment over the key and nonce) binds the ciphertext to one unique key.
- **Explanation (ID)**: AES-GCM dan ChaCha20-Poly1305 standar menjamin integritas di bawah satu kunci, tetapi tidak bersifat key-committing. Menambahkan komitmen hash atas kunci dan nonce mengikat cipherteks pada satu kunci tunggal.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0012 — symmetric_aead | L2 (Apply / situational_judgment)

- **EN Stem**: A backend developer implements webhook signature verification by computing `expected = hmac_sha256(secret, body)` and checking `if received_sig == expected:` using standard string equality. Why does security review flag this check, and what replaces it?
- **ID Stem**: Seorang pengembang backend menerapkan verifikasi tanda tangan webhook dengan menghitung `expected = hmac_sha256(secret, body)` lalu memeriksa `if received_sig == expected:` memakai kesetaraan string standar. Mengapa tinjauan keamanan menandai kode ini dan apa penggantinya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Implementation Security & Timing Side Channels | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Early-exit equality leaks prefix bytes via timing; use constant-time compare. | **ID:** Pembanding biasa membocorkan prefiks lewat waktu; pakai pembanding konstan.
  - _Rationale EN_: Correct: Constant-time comparison (e.g., `hmac.compare_digest` / `crypto.timingSafeEqual`) always inspects every byte.
  - _Rationale ID_: Benar: Pembanding waktu-konstan selalu memeriksa seluruh byte sehingga mencegah serangan waktu per byte.
- [   ] `opt_1`: **EN:** Standard string equality converts hexadecimal tags into Base64 automatically. | **ID:** Kesetaraan string standar otomatis mengubah tag heksadesimal menjadi Base64.
  - _Rationale EN_: String equality does not alter encoding; it short-circuits on the first differing byte.
  - _Rationale ID_: Pembanding string tidak mengubah pengkodean; masalahnya adalah penghentian dini pada byte pertama yang berbeda.
- [   ] `opt_2`: **EN:** HMAC-SHA256 tags must be sorted alphabetically before running string equality. | **ID:** Tag HMAC-SHA256 harus diurutkan secara alfabetis sebelum dibandingkan.
  - _Rationale EN_: Sorting tag characters destroys the tag’s cryptographic structure.
  - _Rationale ID_: Mengurutkan karakter tag merusak struktur kriptografis tag.
- [   ] `opt_3`: **EN:** Replace HMAC-SHA256 with plain SHA-256 without a secret key to avoid timing leaks. | **ID:** Ganti HMAC-SHA256 dengan SHA-256 biasa tanpa kunci rahasia untuk menghindari bocor waktu.
  - _Rationale EN_: Unkeyed SHA-256 provides zero webhook authentication.
  - _Rationale ID_: SHA-256 tanpa kunci tidak memberikan autentikasi webhook sama sekali.

- **Explanation (EN)**: Standard `==` operators short-circuit at the first differing byte. Over low-jitter networks, attackers can measure response-time differences to guess a valid HMAC byte by byte. Always use constant-time comparison primitives.
- **Explanation (ID)**: Operator `==` standar langsung berhenti pada byte pertama yang berbeda. Penyerang dapat mengukur selisih waktu respons untuk menebak tag HMAC byte demi byte. Selalu gunakan fungsi pembanding waktu-konstan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0013 — symmetric_aead | L2 (Apply / quantitative)

- **EN Stem**: An executive asks how much larger the brute-force keyspace of AES-256 is compared to AES-128, assuming uniformly random keys. What is the exact ratio?
- **ID Stem**: Seorang eksekutif menanyakan seberapa jauh lebih besar ruang kunci brute-force AES-256 dibanding AES-128 dengan asumsi kunci acak seragam. Berapa rasio tepatnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: FIPS 197 — AES Key Lengths | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 2^256 times larger | **ID:** 2^256 kali lebih besar
  - _Rationale EN_: 2^256 is the total AES-256 keyspace, not the ratio relative to 2^128.
  - _Rationale ID_: 2^256 adalah total ruang kunci AES-256, bukan rasio terhadap 2^128.
- [KEY] `opt_1`: **EN:** 2^128 times larger | **ID:** 2^128 kali lebih besar
  - _Rationale EN_: Correct: 2^256 / 2^128 = 2^128 (roughly 3.4 × 10^38 times larger).
  - _Rationale ID_: Benar: 2^256 / 2^128 = 2^128 (sekitar 3,4 × 10^38 kali lebih besar).
- [   ] `opt_2`: **EN:** 2 times larger | **ID:** 2 kali lebih besar
  - _Rationale EN_: 256 / 128 = 2 compares bit counts linearly, ignoring exponential keyspace scaling.
  - _Rationale ID_: 256 / 128 = 2 membandingkan jumlah bit secara linear, mengabaikan skala eksponensial.
- [   ] `opt_3`: **EN:** 128 times larger | **ID:** 128 kali lebih besar
  - _Rationale EN_: 128 is the difference in bits, not 2^128.
  - _Rationale ID_: 128 adalah selisih jumlah bit, bukan 2^128.

- **Explanation (EN)**: Because symmetric keyspace grows exponentially as 2^k, adding 128 bits multiplies the search space by 2^128 (approximately 3.4 × 10^38), not by 2.
- **Explanation (ID)**: Karena ruang kunci simetris tumbuh secara eksponensial sebesar 2^k, penambahan 128 bit mengalikan ruang pencarian sebesar 2^128 (sekitar 3,4 × 10^38), bukan 2 kali lipat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0014 — asymmetric_pki | L1 (Understand / conceptual)

- **EN Stem**: An adversary passively records encrypted TLS traffic to a bank’s API for two years, then finally compromises the bank’s long-term X.509 RSA private key. Why can the adversary decrypt the two-year-old recordings if the sessions used static RSA key transport, but NOT if they used TLS 1.3 with X25519?
- **ID Stem**: Seorang penyerang merekam lalu lintas TLS terenkripsi ke API bank secara pasif selama dua tahun, lalu berhasil mencuri kunci privat RSA X.509 jangka panjang bank tersebut. Mengapa penyerang bisa mendekripsi rekaman dua tahun lalu jika sesi memakai transpor kunci RSA statis, namun TIDAK bisa jika memakai TLS 1.3 dengan X25519?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: TLS 1.3 — Removal of Static RSA & Forward Secrecy | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** X25519 encrypts traffic using the client’s browser history instead of session keys. | **ID:** X25519 mengenkripsi lalu lintas memakai riwayat peramban klien alih-alih kunci sesi.
  - _Rationale EN_: X25519 performs elliptic-curve Diffie-Hellman key agreement, unrelated to browser history.
  - _Rationale ID_: X25519 melakukan kesepakatan kunci Diffie-Hellman kurva eliptik, bukan memakai riwayat peramban.
- [   ] `opt_1`: **EN:** Static RSA key transport omits symmetric encryption and sends JSON in Base64. | **ID:** Transpor kunci RSA statis meniadakan enkripsi simetris dan mengirim JSON dalam Base64.
  - _Rationale EN_: Static RSA still negotiates symmetric encryption, but encrypts the premaster secret with the long-term RSA key.
  - _Rationale ID_: RSA statis tetap memakai enkripsi simetris, hanya saja premaster secret dienkripsi dengan kunci RSA jangka panjang.
- [KEY] `opt_2`: **EN:** X25519 generates ephemeral per-session keys that are erased, giving forward secrecy. | **ID:** X25519 membuat kunci sementara per sesi yang lalu dihapus, memberi kerahasiaan maju.
  - _Rationale EN_: Correct: Ephemeral Diffie-Hellman (ECDHE/X25519) derives unique session secrets; the long-term cert key only signs the handshake.
  - _Rationale ID_: Benar: Diffie-Hellman sementara (ECDHE/X25519) menurunkan rahasia sesi unik; kunci sertifikat hanya menandatangani jabat tangan.
- [   ] `opt_3`: **EN:** TLS 1.3 automatically rotates the bank’s X.509 root CA every 30 seconds. | **ID:** TLS 1.3 otomatis memutar CA akar X.509 milik bank setiap 30 detik.
  - _Rationale EN_: Root CAs remain valid for years; forward secrecy comes from ephemeral ECDHE keypairs.
  - _Rationale ID_: CA akar berlaku bertahun-tahun; kerahasiaan maju berasal dari pasangan kunci ECDHE sementara.

- **Explanation (EN)**: TLS 1.3 (RFC 8446) removed static RSA key transport entirely. Every TLS 1.3 handshake uses ephemeral Diffie-Hellman (such as X25519 or P-256 ECDHE), where the long-term private key only authenticates the server and ephemeral secrets are wiped after the session.
- **Explanation (ID)**: TLS 1.3 (RFC 8446) menghapus transpor kunci RSA statis sepenuhnya. Setiap jabat tangan TLS 1.3 memakai Diffie-Hellman sementara (seperti X25519 atau ECDHE P-256) sehingga pencurian kunci sertifikat di masa depan tidak dapat mendekripsi sesi lampau.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0015 — asymmetric_pki | L3 (Analyze / situational_judgment)

- **EN Stem**: To shave off one network round trip, an engineer enables TLS 1.3 0-RTT early data globally on a banking API, including `POST /v1/wire-transfer`. Why does RFC 8446 warn against sending state-changing requests inside 0-RTT early data?
- **ID Stem**: Demi memangkas satu putaran jaringan, seorang insinyur mengaktifkan data awal 0-RTT TLS 1.3 secara global pada API perbankan, termasuk `POST /v1/wire-transfer`. Mengapa RFC 8446 melarang pengiriman permintaan pengubah status di dalam data awal 0-RTT?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: TLS 1.3 Section 8 — 0-RTT and Anti-Replay | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 0-RTT data is transmitted in unencrypted plaintext before the TLS record layer starts. | **ID:** Data 0-RTT dikirim dalam teks biasa tanpa enkripsi sebelum lapisan rekaman TLS dimulai.
  - _Rationale EN_: 0-RTT data IS encrypted under a PSK resumption key, but it is replayable.
  - _Rationale ID_: Data 0-RTT tetap dienkripsi dengan kunci PSK, namun rentan diputar ulang (replay).
- [   ] `opt_1`: **EN:** 0-RTT disables X.509 certificate validation on all subsequent 1-RTT connections. | **ID:** 0-RTT menonaktifkan validasi sertifikat X.509 pada semua koneksi 1-RTT berikutnya.
  - _Rationale EN_: 0-RTT uses a previously established PSK and does not disable X.509 validation globally.
  - _Rationale ID_: 0-RTT memakai PSK dari sesi sebelumnya dan tidak menonaktifkan validasi X.509 secara global.
- [   ] `opt_2`: **EN:** 0-RTT forces the server to downgrade to TLS 1.0 CBC cipher suites. | **ID:** 0-RTT memaksa server turun versi ke cipher suite CBC TLS 1.0.
  - _Rationale EN_: 0-RTT is a TLS 1.3 feature and never downgrades to TLS 1.0.
  - _Rationale ID_: 0-RTT adalah fitur khusus TLS 1.3 dan tidak menurunkan versi ke TLS 1.0.
- [KEY] `opt_3`: **EN:** 0-RTT early data is replayable by network attackers; restrict it to idempotent reads. | **ID:** Data awal 0-RTT dapat diputar ulang penyerang; batasi hanya untuk baca idempoten.
  - _Rationale EN_: Correct: Without server-chosen fresh randomness in the first flight, an attacker can replay 0-RTT packets multiple times.
  - _Rationale ID_: Benar: Tanpa keacakan segar dari server pada penerbangan pertama, paket 0-RTT dapat diputar ulang berkali-kali.

- **Explanation (EN)**: In TLS 1.3 0-RTT, the client sends encrypted application data in its very first flight using a cached Pre-Shared Key before receiving fresh server randomness. Network adversaries can capture and replay that 0-RTT flight, so servers must reject 0-RTT on non-idempotent POST/transfer endpoints.
- **Explanation (ID)**: Pada 0-RTT TLS 1.3, klien langsung mengirim data terenkripsi pada pesan pertama memakai Pre-Shared Key sebelum menerima keacakan baru dari server. Penyerang jaringan dapat menyalin dan memutar ulang pesan 0-RTT tersebut, sehingga 0-RTT harus dibatasi pada operasi idempoten.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0016 — asymmetric_pki | L2 (Evaluate / conceptual)

- **EN Stem**: When designing a new RSA-based code-signing service, FIPS 186-5 and modern TLS 1.3 profiles mandate RSA-PSS instead of legacy PKCS#1 v1.5 signatures. Why is RSA-PSS preferred?
- **ID Stem**: Saat merancang layanan penandatanganan kode berbasis RSA baru, profil FIPS 186-5 dan TLS 1.3 modern mewajibkan RSA-PSS alih-alih tanda tangan PKCS#1 v1.5 lawas. Mengapa RSA-PSS lebih diutamakan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: FIPS 186-5 — RSA-PSS Signature Standard | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** RSA-PSS uses probabilistic salt padding with provable reduction to RSA hardness. | **ID:** RSA-PSS memakai padding garam probabilistik dengan reduksi bukti ke ketangguhan RSA.
  - _Rationale EN_: Correct: RSA-PSS avoids deterministic padding structure weaknesses and has a tight formal security proof.
  - _Rationale ID_: Benar: RSA-PSS menghindari kelemahan struktur padding deterministik dan memiliki pembuktian keamanan formal yang kuat.
- [   ] `opt_1`: **EN:** RSA-PSS shrinks 2048-bit RSA signatures down to 64-byte Ed25519 signatures. | **ID:** RSA-PSS mengecilkan tanda tangan RSA 2048-bit menjadi tanda tangan Ed25519 64-byte.
  - _Rationale EN_: RSA-PSS signatures remain the size of the RSA modulus (256 bytes for 2048-bit RSA).
  - _Rationale ID_: Ukuran tanda tangan RSA-PSS tetap sebesar modulus RSA (256 byte untuk RSA 2048-bit).
- [   ] `opt_2`: **EN:** RSA-PSS resists quantum Shor’s algorithm attacks for keys of 2048 bits or larger. | **ID:** RSA-PSS kebal terhadap serangan kuantum algoritma Shor untuk kunci 2048 bit ke atas.
  - _Rationale EN_: All classical RSA schemes are vulnerable to Shor’s algorithm on sufficiently large quantum computers.
  - _Rationale ID_: Semua skema RSA klasik tetap rentan terhadap algoritma Shor pada komputer kuantum skala besar.
- [   ] `opt_3`: **EN:** PKCS#1 v1.5 signatures cannot be verified using X.509 certificates. | **ID:** Tanda tangan PKCS#1 v1.5 tidak dapat diverifikasi memakai sertifikat X.509.
  - _Rationale EN_: X.509 certificates historically supported PKCS#1 v1.5 widely; PSS is preferred for cryptographic rigor.
  - _Rationale ID_: Sertifikat X.509 lama mendukung PKCS#1 v1.5; PSS dipilih karena keunggulan ketahanan kriptografis.

- **Explanation (EN)**: RSA-PSS introduces a random per-signature salt and structured MGF1 masking, providing a tight security proof reducing forgery to inverting RSA, whereas PKCS#1 v1.5 has suffered brittle parser/low-exponent attacks.
- **Explanation (ID)**: RSA-PSS menyertakan garam acak per tanda tangan dan masking MGF1 yang memberi bukti keamanan ketat terhadap pemalsuan, sedangkan PKCS#1 v1.5 kerap terkena cacat parser dan eksponen rendah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0017 — asymmetric_pki | L1 (Remember / quantitative)

- **EN Stem**: A compliance standard mandates at least 128 bits of classical security strength across all asymmetric certificates. According to NIST SP 800-57, which minimum RSA and ECC key-size pair meets the 128-bit tier?
- **ID Stem**: Sebuah standar kepatuhan mewajibkan kekuatan keamanan klasik minimal 128 bit pada seluruh sertifikat asimetris. Menurut NIST SP 800-57, pasangan ukuran kunci minimum RSA dan ECC mana yang memenuhi tingkat 128 bit?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 Part 1 — Comparable Security Strengths | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** RSA 4096-bit and ECC 160-bit | **ID:** RSA 4096-bit dan ECC 160-bit
  - _Rationale EN_: ECC 160-bit provides only 80-bit security, far below 128 bits.
  - _Rationale ID_: ECC 160-bit hanya memberikan keamanan 80 bit, jauh di bawah 128 bit.
- [KEY] `opt_1`: **EN:** RSA 3072-bit and ECC 256-bit | **ID:** RSA 3072-bit dan ECC 256-bit
  - _Rationale EN_: Correct: NIST SP 800-57 classifies RSA-3072 and 256-bit ECC (e.g., P-256) at 128-bit security.
  - _Rationale ID_: Benar: NIST SP 800-57 mengklasifikasikan RSA-3072 dan ECC 256-bit pada tingkat keamanan 128-bit.
- [   ] `opt_2`: **EN:** RSA 2048-bit and ECC 256-bit | **ID:** RSA 2048-bit dan ECC 256-bit
  - _Rationale EN_: RSA 2048-bit provides 112 bits of security per NIST SP 800-57, falling short of 128 bits.
  - _Rationale ID_: RSA 2048-bit hanya memberikan keamanan 112 bit menurut NIST SP 800-57, di bawah 128 bit.
- [   ] `opt_3`: **EN:** RSA 1024-bit and ECC 128-bit | **ID:** RSA 1024-bit dan ECC 128-bit
  - _Rationale EN_: RSA 1024-bit (80-bit strength) is disallowed, and ECC requires ~2× the security bits (256 bits).
  - _Rationale ID_: RSA 1024-bit sudah dilarang dan ECC membutuhkan ~2× bit keamanan (256 bit).

- **Explanation (EN)**: NIST SP 800-57 maps 112-bit security to RSA-2048, and 128-bit security to RSA-3072 or 256-bit ECC (such as P-256). This illustrates why ECC achieves 128-bit strength with dramatically smaller keys and faster handshakes.
- **Explanation (ID)**: NIST SP 800-57 memetakan keamanan 112-bit ke RSA-2048, dan 128-bit ke RSA-3072 atau ECC 256-bit (seperti P-256), menunjukkan efisiensi ukuran kunci ECC.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0018 — asymmetric_pki | L2 (Apply / situational_judgment)

- **EN Stem**: A mobile banking app uses a custom TLS verification callback that checks the X.509 certificate’s signature chain up to a trusted Root CA and verifies it is not expired, but forgets to check the Subject Alternative Name (SAN) against the target hostname. How can an active MitM attacker exploit this?
- **ID Stem**: Sebuah aplikasi perbankan seluler memakai callback verifikasi TLS kustom yang memeriksa rantai tanda tangan sertifikat X.509 hingga Root CA tepercaya dan masa berlaku, namun lupa memeriksa Subject Alternative Name (SAN) terhadap nama host tujuan. Bagaimana penyerang MitM aktif mengeksploitasinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: TLS Server Identity & X.509 SAN Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Extend the expired bank certificate’s `notAfter` date locally in the TLS handshake. | **ID:** Memperpanjang tanggal `notAfter` sertifikat bank yang kedaluwarsa secara lokal saat jabat tangan.
  - _Rationale EN_: The callback already checks expiry and CA signature, so altering `notAfter` fails signature verification.
  - _Rationale ID_: Callback sudah memeriksa masa berlaku dan tanda tangan CA sehingga mengubah `notAfter` akan ditolak.
- [   ] `opt_1`: **EN:** Extract the Root CA private key from the SAN DNS entries. | **ID:** Mengekstrak kunci privat Root CA dari entri DNS SAN.
  - _Rationale EN_: SAN entries contain public hostnames/IPs, never private keys.
  - _Rationale ID_: Entri SAN hanya berisi nama host/IP publik, bukan kunci privat.
- [KEY] `opt_2`: **EN:** Present any valid CA-signed cert (e.g., evil.com) to intercept. | **ID:** Sajikan sertifikat sah milik domain lain (mis. evil.com) untuk menyadap lalu lintas HTTPS.
  - _Rationale EN_: Correct: Without hostname/SAN matching, any legitimate certificate issued by any trusted CA for any domain passes verification.
  - _Rationale ID_: Benar: Tanpa pencocokan nama host/SAN, sertifikat sah untuk domain mana pun dari CA tepercaya akan lolos verifikasi.
- [   ] `opt_3`: **EN:** Forge a Root CA signature by stripping the SAN extension from the bank’s certificate. | **ID:** Memalsukan tanda tangan Root CA dengan menghapus ekstensi SAN dari sertifikat bank.
  - _Rationale EN_: Modifying a signed certificate invalidates the CA signature; the attacker simply presents their own valid cert.
  - _Rationale ID_: Mengubah isi sertifikat merusak tanda tangan CA; penyerang cukup menyajikan sertifikat miliknya sendiri yang sah.

- **Explanation (EN)**: Full X.509 TLS validation requires three pillars: cryptographic chain-of-trust to a trusted Root CA, validity period/revocation checks, and matching the requested hostname against the certificate’s Subject Alternative Name (SAN).
- **Explanation (ID)**: Validasi TLS X.509 lengkap mewajibkan tiga hal: rantai kepercayaan kriptografis ke Root CA tepercaya, masa berlaku/pencabutan, serta pencocokan nama host tujuan dengan Subject Alternative Name (SAN).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0019 — asymmetric_pki | L1 (Understand / conceptual)

- **EN Stem**: When TLS clients directly query a Certificate Authority’s OCSP responder on every connection, they suffer latency spikes and reveal which websites users visit to the CA. How does OCSP stapling solve both issues?
- **ID Stem**: Ketika klien TLS langsung menanyakan responder OCSP milik Certificate Authority di setiap koneksi, mereka mengalami lonjakan latensi dan membocorkan situs yang dikunjungi pengguna ke CA. Bagaimana OCSP stapling mengatasi kedua masalah tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: TLS 1.3 CertificateStatus (OCSP Stapling) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The browser disables all certificate revocation checks whenever TLS 1.3 is negotiated. | **ID:** Peramban menonaktifkan seluruh pemeriksaan pencabutan sertifikat setiap kali TLS 1.3 dipakai.
  - _Rationale EN_: TLS 1.3 supports OCSP stapling via the status_request extension rather than disabling revocation.
  - _Rationale ID_: TLS 1.3 tetap mendukung pencabutan melalui ekstensi status_request untuk OCSP stapling.
- [   ] `opt_1`: **EN:** The web server signs its own revocation clearance using its leaf private key. | **ID:** Server web menandatangani sendiri keterangan non-pencabutan memakai kunci privat daunnya.
  - _Rationale EN_: A compromised leaf key could self-sign clearance; the stapled OCSP response must be signed by the CA.
  - _Rationale ID_: Kunci daun yang tercuri tidak boleh mengesahkan dirinya sendiri; respons OCSP wajib bertanda tangan CA.
- [   ] `opt_2`: **EN:** OCSP stapling embeds every revoked certificate worldwide inside DNS AAAA records. | **ID:** OCSP stapling menyematkan seluruh sertifikat tercabut di dunia ke dalam catatan DNS AAAA.
  - _Rationale EN_: OCSP stapling uses TLS handshake extensions, not DNS AAAA records.
  - _Rationale ID_: OCSP stapling bekerja melalui ekstensi jabat tangan TLS, bukan catatan DNS AAAA.
- [KEY] `opt_3`: **EN:** The server staples a cached CA-signed OCSP response in TLS. | **ID:** Server menyisipkan respons OCSP bertanda tangan CA di TLS.
  - _Rationale EN_: Correct: Because the CA signs the OCSP response, the client verifies freshness offline without contacting the CA.
  - _Rationale ID_: Benar: Karena respons OCSP ditandatangani CA, klien memverifikasi status tanpa menghubungi CA secara langsung.

- **Explanation (EN)**: With OCSP stapling, the TLS server periodically retrieves a short-lived, CA-signed OCSP status response and "staples" it to the TLS Certificate message. Clients verify the CA signature locally with zero extra network round-trips or CA tracking.
- **Explanation (ID)**: Dengan OCSP stapling, server TLS mengambil respons OCSP berbatas waktu yang ditandatangani CA secara berkala lalu menyisipkannya ke pesan Certificate TLS. Klien memverifikasi tanda tangan CA secara lokal tanpa menghubungi CA.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0020 — asymmetric_pki | L1 (Understand / conceptual)

- **EN Stem**: A developer attempts to encrypt a 50 MB SQL backup directly with an RSA-3072 public key and hits a payload-size exception. How does standard hybrid encryption solve this?
- **ID Stem**: Seorang pengembang mencoba mengenkripsi cadangan SQL 50 MB langsung dengan kunci publik RSA-3072 lalu menemui galat batas ukuran muatan. Bagaimana enkripsi hibrida standar mengatasi hal ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Hybrid Key Establishment & Data Encapsulation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Encrypt data with a random DEK, then wrap the DEK with RSA. | **ID:** Enkripsi berkas besar memakai DEK acak, lalu bungkus kunci DEK tersebut dengan RSA.
  - _Rationale EN_: Correct: Hybrid encryption (KEM + DEM) pairs fast symmetric AEAD for bulk data with asymmetric wrapping for the 32-byte key.
  - _Rationale ID_: Benar: Enkripsi hibrida memadukan AEAD simetris cepat untuk data besar dan pembungkusan asimetris untuk kunci 32-byte.
- [   ] `opt_1`: **EN:** Split the 50 MB file into 200-byte chunks and encrypt each chunk with RSA-ECB. | **ID:** Pecah berkas 50 MB menjadi potongan 200-byte lalu enkripsi tiap potongan dengan RSA-ECB.
  - _Rationale EN_: Chunked raw RSA is catastrophically slow, bloats ciphertext size, and lacks chunk-reordering integrity.
  - _Rationale ID_: Memecah ke RSA per blok sangat lambat, membengkakkan ukuran, dan tidak menjaga integritas urutan.
- [   ] `opt_2`: **EN:** Increase the RSA modulus to 400 million bits to fit the entire 50 MB file. | **ID:** Perbesar modulus RSA menjadi 400 juta bit agar menampung seluruh berkas 50 MB.
  - _Rationale EN_: Generating or computing a 400-million-bit RSA modulus is completely impractical.
  - _Rationale ID_: Membuat atau menghitung modulus RSA 400 juta bit sama sekali tidak praktis.
- [   ] `opt_3`: **EN:** Hash the 50 MB file with SHA-256 and encrypt only the 32-byte digest with RSA. | **ID:** Lakukan hash berkas 50 MB dengan SHA-256 lalu enkripsi hanya ringkasan 32-byte dengan RSA.
  - _Rationale EN_: A SHA-256 hash is one-way and cannot be decrypted back into the 50 MB SQL backup.
  - _Rationale ID_: Hash SHA-256 bersifat satu arah sehingga tidak dapat didekripsi kembali menjadi cadangan SQL.

- **Explanation (EN)**: Asymmetric algorithms like RSA or ML-KEM operate on small fixed blocks/keys and are computationally expensive. Hybrid encryption generates a fresh symmetric data encryption key (DEK) to encrypt the 50 MB payload with AES-GCM, and encapsulates/wraps only the DEK asymmetrically.
- **Explanation (ID)**: Algoritma asimetris seperti RSA atau ML-KEM hanya memproses blok kecil. Enkripsi hibrida membuat kunci simetris (DEK) acak untuk mengenkripsi data 50 MB dengan AES-GCM, lalu hanya membungkus DEK tersebut secara asimetris.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0021 — asymmetric_pki | L4 (Evaluate / situational_judgment)

- **EN Stem**: A genomic research network transmits patient DNA datasets that must stay confidential for 30 years. Security leadership warns about "Harvest Now, Decrypt Later" (HNDL) adversaries recording TLS traffic today. Which upgrade directly defends confidentiality against future quantum computers while keeping classical security?
- **ID Stem**: Sebuah jaringan riset genomik mengirim dataset DNA pasien yang harus tetap rahasia selama 30 tahun. Pimpinan keamanan memperingatkan ancaman "Harvest Now, Decrypt Later" (HNDL) yang merekam lalu lintas TLS hari ini. Pembaruan mana yang langsung melindungi kerahasiaan dari komputer kuantum masa depan sekaligus menjaga keamanan klasik?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Post-Quantum Migration & Hybrid Key Establishment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Wait 15 years to upgrade signatures first, because HNDL only targets digital signatures. | **ID:** Tunggu 15 tahun untuk memperbarui tanda tangan dulu karena HNDL hanya menyasar tanda tangan.
  - _Rationale EN_: HNDL specifically targets confidentiality (key exchange) today; signatures only need authenticity at verification time.
  - _Rationale ID_: HNDL menyasar kerahasiaan (pertukaran kunci) sejak sekarang; tanda tangan hanya perlu aman saat verifikasi.
- [KEY] `opt_1`: **EN:** Deploy hybrid key exchange pairing X25519 with NIST ML-KEM. | **ID:** Terapkan pertukaran kunci hibrida yang memadukan X25519 dengan ML-KEM standar NIST.
  - _Rationale EN_: Correct: Hybrid X25519 + ML-KEM (FIPS 203) ensures traffic remains secure unless BOTH classical ECDH and lattice KEM are broken.
  - _Rationale ID_: Benar: Hibrida X25519 + ML-KEM menjaga kerahasiaan lalu lintas kecuali KEDUA skema klasik dan pasca-kuantum berhasil ditembus.
- [   ] `opt_2`: **EN:** Upgrade X.509 server signatures from Ed25519 to RSA-4096 while keeping ECDHE. | **ID:** Tingkatkan tanda tangan server X.509 dari Ed25519 ke RSA-4096 sambil mempertahankan ECDHE.
  - _Rationale EN_: RSA-4096 is also broken by Shor’s algorithm, and server signatures do not protect recorded ECDHE traffic.
  - _Rationale ID_: RSA-4096 juga rentan terhadap algoritma Shor, dan tanda tangan server tidak melindungi rekaman lalu lintas ECDHE.
- [   ] `opt_3`: **EN:** Switch from AES-256-GCM to ChaCha20-Poly1305 without changing key exchange. | **ID:** Beralih dari AES-256-GCM ke ChaCha20-Poly1305 tanpa mengubah pertukaran kunci.
  - _Rationale EN_: Both symmetric ciphers are already quantum-resilient; the HNDL vulnerability is the classical ECDHE key exchange.
  - _Rationale ID_: Kedua cipher simetris sudah tahan kuantum; celah HNDL berada pada pertukaran kunci ECDHE klasik.

- **Explanation (EN)**: Unlike digital signatures (which only need to be unforgeable at verification time), recorded encrypted traffic can be decrypted years later once Shor’s algorithm runs on a fault-tolerant quantum computer. Hybrid X25519 + ML-KEM key encapsulation defeats HNDL today.
- **Explanation (ID)**: Berbeda dengan tanda tangan digital, lalu lintas terenkripsi yang direkam hari ini dapat didekripsi di masa depan saat komputer kuantum menjalankan algoritma Shor. Pertukaran kunci hibrida X25519 + ML-KEM langsung menutup ancaman HNDL.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0022 — asymmetric_pki | L2 (Apply / situational_judgment)

- **EN Stem**: An internal settlement service uses standard one-way TLS, so any compromised pod inside the corporate VPC can connect to it. When upgrading to mutual TLS (mTLS) for zero-trust service-to-service authentication, what additional cryptographic proof does the client provide during the handshake?
- **ID Stem**: Sebuah layanan penyelesaian internal memakai TLS satu arah standar sehingga pod mana pun yang diretas di dalam VPC dapat terhubung. Saat meningkatkan ke mutual TLS (mTLS) untuk autentikasi antar-layanan zero-trust, bukti kriptografis tambahan apa yang diberikan klien saat jabat tangan?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: TLS 1.3 Client Authentication (CertificateVerify) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Its private key encrypted with the server’s public RSA certificate. | **ID:** Kunci privatnya yang dienkripsi memakai sertifikat publik RSA milik server.
  - _Rationale EN_: A client never transmits its private key over the network, even encrypted.
  - _Rationale ID_: Klien tidak pernah mengirimkan kunci privatnya melalui jaringan meskipun terenkripsi.
- [   ] `opt_1`: **EN:** An unverified IPv4 source header signed by the VPC NAT gateway. | **ID:** Header sumber IPv4 tanpa verifikasi yang ditandatangani gateway NAT VPC.
  - _Rationale EN_: mTLS authenticates cryptographic workload identity, not IP headers.
  - _Rationale ID_: mTLS mengautentikasi identitas kriptografis beban kerja, bukan header IP.
- [KEY] `opt_2`: **EN:** Present its client X.509 cert plus a CertificateVerify handshake signature. | **ID:** Sertifikat X.509 klien dan tanda tangan CertificateVerify atas jabat tangan.
  - _Rationale EN_: Correct: The client proves identity with its CA-signed cert and proves private-key possession via CertificateVerify.
  - _Rationale ID_: Benar: Klien membuktikan identitas dengan sertifikat bertanda tangan CA serta kepemilikan kunci privat lewat CertificateVerify.
- [   ] `opt_3`: **EN:** A static Base64-encoded API password inside the TLS ClientHello SNI field. | **ID:** Kata sandi API Base64 statis di dalam kolom SNI ClientHello TLS.
  - _Rationale EN_: SNI is plaintext routing metadata and never carries client authentication secrets.
  - _Rationale ID_: SNI adalah metadata perutean teks biasa dan tidak membawa rahasia autentikasi klien.

- **Explanation (EN)**: In mTLS, the server sends a CertificateRequest during the TLS handshake. The client responds with its X.509 certificate chain and a CertificateVerify message signed with its client private key over the handshake transcript.
- **Explanation (ID)**: Pada mTLS, server mengirim CertificateRequest saat jabat tangan TLS. Klien membalas dengan rantai sertifikat X.509 miliknya serta pesan CertificateVerify yang ditandatangani memakai kunci privat klien atas transkrip jabat tangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0023 — asymmetric_pki | L3 (Analyze / analytical)

- **EN Stem**: A custom API implements static ECDH on NIST P-256 without verifying that incoming peer `(x, y)` coordinates satisfy the P-256 curve equation. How can an attacker exploit this omission to recover the server’s static private key?
- **ID Stem**: Sebuah API kustom menerapkan ECDH statis pada NIST P-256 tanpa memverifikasi apakah koordinat `(x, y)` rekan yang masuk memenuhi persamaan kurva P-256. Bagaimana penyerang mengeksploitasi kelalaian ini untuk memulihkan kunci privat statis server?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Elliptic Curve Public-Key Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Send `(0, 0)` to force the server to output its private key in the TLS ServerHello. | **ID:** Kirim `(0, 0)` untuk memaksa server menampilkan kunci privatnya di ServerHello TLS.
  - _Rationale EN_: Sending `(0, 0)` does not make a server print its private key in ServerHello.
  - _Rationale ID_: Mengirim `(0, 0)` tidak membuat server mencetak kunci privat di ServerHello.
- [   ] `opt_1`: **EN:** Use a large `y` coordinate to overflow the SHA-256 output buffer. | **ID:** Gunakan koordinat `y` besar untuk meluapkan penyangga keluaran SHA-256.
  - _Rationale EN_: SHA-256 accepts arbitrary-length inputs without overflowing; the vulnerability is algebraic.
  - _Rationale ID_: SHA-256 menerima panjang input apa pun; kerentanannya bersifat aljabar.
- [   ] `opt_2`: **EN:** Replay a valid X25519 key to downgrade P-256 into 512-bit RSA. | **ID:** Putar ulang kunci X25519 sah untuk menurunkan P-256 menjadi RSA 512-bit.
  - _Rationale EN_: Curve point coordinates cannot downgrade an ECC endpoint into RSA.
  - _Rationale ID_: Koordinat titik kurva tidak dapat menurunkan titik akhir ECC menjadi RSA.
- [KEY] `opt_3`: **EN:** Send invalid-curve subgroup points to leak the private key modulo small primes. | **ID:** Kirim titik kurva tidak sah ber-subgrup kecil guna membocorkan modulo prima.
  - _Rationale EN_: Correct: Invalid-curve attacks recover the private key modulo small subgroup orders and recombine it via the Chinese Remainder Theorem.
  - _Rationale ID_: Benar: Serangan kurva tidak sah mengekstrak kunci privat modulo orde subgrup kecil lalu menggabungkannya dengan Teorema Sisa Cina.

- **Explanation (EN)**: Because standard short-Weierstrass addition formulas do not depend on the curve parameter `b`, an attacker can supply `(x, y)` on a different curve `y^2 = x^3 - 3x + b'` with small prime-order subgroups, observe whether decryption succeeds, and reconstruct the static private scalar using the Chinese Remainder Theorem.
- **Explanation (ID)**: Karena rumus penjumlahan kurva Weierstrass tidak bergantung pada parameter `b`, penyerang dapat mengirim titik pada kurva lain dengan subgrup berorde prima kecil dan merekonstruksi kunci privat statis melalui Teorema Sisa Cina.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0024 — asymmetric_pki | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise DevOps team plans to keep its internal Root CA online inside a Kubernetes cluster so cert-manager can sign thousands of short-lived microservice certificates daily. Why should the Root CA remain offline behind an Intermediate CA instead?
- **ID Stem**: Tim DevOps perusahaan berencana menjaga Root CA internal tetap daring di kluster Kubernetes agar cert-manager dapat menandatangani ribuan sertifikat layanan mikro berumur pendek tiap hari. Mengapa Root CA sebaiknya tetap luring di balik Intermediate CA?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: PKI Trust Hierarchy & Offline Root CAs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Online Root breach ruins all trust; Intermediate CAs isolate daily risk. | **ID:** Kompromi Root daring merusak semua; Intermediate CA mengisolasi risiko.
  - _Rationale EN_: Correct: If an Intermediate CA is breached, it can be revoked and replaced without redistributing a new Root CA to every endpoint.
  - _Rationale ID_: Benar: Jika Intermediate CA bocor, sertifikatnya dapat dicabut dan diganti tanpa memperbarui Root CA di seluruh perangkat.
- [   ] `opt_1`: **EN:** X.509 standards forbid Root CAs from signing certificates with ECDSA keys. | **ID:** Standar X.509 melarang Root CA menandatangani sertifikat dengan kunci ECDSA.
  - _Rationale EN_: Root CAs can sign ECDSA certificates; the reason for offline roots is blast-radius containment.
  - _Rationale ID_: Root CA dapat menandatangani ECDSA; alasan pemisahan luring adalah pembatasan dampak kompromi.
- [   ] `opt_2`: **EN:** Kubernetes clusters only accept TLS certificates signed by at least five CAs. | **ID:** Kluster Kubernetes hanya menerima sertifikat TLS yang ditandatangani minimal lima CA.
  - _Rationale EN_: A standard two-tier or three-tier PKI (Root -> Intermediate -> Leaf) has no five-CA minimum.
  - _Rationale ID_: PKI dua atau tiga tingkat standar tidak mensyaratkan minimal lima CA.
- [   ] `opt_3`: **EN:** Intermediate CAs encrypt leaf private keys inside the public certificate chain. | **ID:** Intermediate CA mengenkripsi kunci privat daun di dalam rantai sertifikat publik.
  - _Rationale EN_: Leaf private keys stay on the workload and are never placed in the public certificate chain.
  - _Rationale ID_: Kunci privat daun tetap di beban kerja dan tidak pernah masuk ke rantai sertifikat publik.

- **Explanation (EN)**: An online Root CA exposed to automated issuance pipelines creates an existential single point of failure. Keeping the Root CA air-gapped/offline in an HSM and delegating daily issuance to online Intermediate CAs limits compromise blast radius.
- **Explanation (ID)**: Menaruh Root CA secara daring di jalur penerbitan otomatis menciptakan titik kegagalan tunggal yang fatal. Menjaga Root CA tetap luring di HSM dan mendelegasikan penerbitan harian ke Intermediate CA membatasi dampak kompromi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0025 — asymmetric_pki | L2 (Analyze / conceptual)

- **EN Stem**: A consensus protocol deduplicates signed votes by storing `SHA-256(signature_bytes)` as a unique key, assuming each `(message, public_key)` pair has only one valid Ed25519 signature. Why must the verifier enforce strict canonical `S < L` and point checks per RFC 8032?
- **ID Stem**: Sebuah protokol konsensus menyaring suara ganda dengan menyimpan `SHA-256(signature_bytes)` sebagai kunci unik, dengan asumsi tiap pasangan `(pesan, kunci_publik)` hanya punya satu tanda tangan Ed25519 sah. Mengapa verifikator harus menegakkan pemeriksaan kanonik `S < L`?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: FIPS 186-5 — EdDSA Signature Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Canonical `S` checks convert Ed25519 into a symmetric AES-256-GCM tag. | **ID:** Pemeriksaan `S` kanonik mengubah Ed25519 menjadi tag simetris AES-256-GCM.
  - _Rationale EN_: Canonical scalar checks keep Ed25519 as an asymmetric signature scheme.
  - _Rationale ID_: Pemeriksaan skalar kanonik tetap mempertahankan Ed25519 sebagai skema tanda tangan asimetris.
- [KEY] `opt_1`: **EN:** Non-strict verifiers accept S + L, allowing duplicate valid signatures. | **ID:** Verifikator non-ketat menerima S + L, memicu tanda tangan ganda yang sah.
  - _Rationale EN_: Correct: Without `0 <= S < L` and canonical encoding checks, `(R, S)` and `(R, S + L)` can both verify yet hash differently.
  - _Rationale ID_: Benar: Tanpa cek `0 <= S < L` dan pengkodean kanonik, `(R, S)` dan `(R, S + L)` sama-sama lolos namun menghasilkan hash berbeda.
- [   ] `opt_2`: **EN:** Ed25519 signatures expire after 60 seconds unless `S` is padded with zeros. | **ID:** Tanda tangan Ed25519 kedaluwarsa setelah 60 detik kecuali `S` diisi nol.
  - _Rationale EN_: Ed25519 signatures have no built-in 60-second expiry.
  - _Rationale ID_: Tanda tangan Ed25519 tidak memiliki kedaluwarsa bawaan 60 detik.
- [   ] `opt_3`: **EN:** Non-canonical `S` values reveal the signer’s 256-bit private seed directly. | **ID:** Nilai `S` non-kanonik langsung membocorkan benih privat 256-bit penanda tangan.
  - _Rationale EN_: Malleability lets anyone tweak `S` by `L` without learning the private key.
  - _Rationale ID_: Maleabilitas memungkinkan siapa pun mengubah `S` dengan `L` tanpa mengetahui kunci privat.

- **Explanation (EN)**: If an Ed25519 verifier does not reject scalars `S >= L` (the prime subgroup order), anyone can add `L` to `S` to produce a second syntactically different signature that still passes verification, breaking signature-hash deduplication.
- **Explanation (ID)**: Jika verifikator Ed25519 tidak menolak skalar `S >= L`, siapa saja dapat menambahkan `L` ke `S` untuk membuat tanda tangan kedua yang berbeda secara biner namun tetap lolos verifikasi, merusak deduplikasi berbasis hash tanda tangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0026 — asymmetric_pki | L4 (Evaluate / situational_judgment)

- **EN Stem**: Many browsers and mobile clients perform "soft-fail" revocation checks when CRL or OCSP servers are unreachable. Why does automating 7-day or 47-day TLS certificate lifespans via ACME reduce compromise risk compared to 1-year manually renewed certificates?
- **ID Stem**: Banyak peramban dan klien seluler melakukan pemeriksaan pencabutan "soft-fail" saat server CRL atau OCSP tidak terjangkau. Mengapa otomatisasi masa berlaku sertifikat TLS 7-hari atau 47-hari via ACME menekan risiko kompromi dibanding sertifikat manual 1-tahun?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 — Cryptoperiod & Certificate Lifetimes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 7-day certificates use 8192-bit RSA keys that bypass TLS 1.3 handshakes. | **ID:** Sertifikat 7-hari memakai kunci RSA 8192-bit yang melewati jabat tangan TLS 1.3.
  - _Rationale EN_: Short-lived certs use standard ECDSA P-256 or RSA-2048/3072 keys inside normal TLS handshakes.
  - _Rationale ID_: Sertifikat berumur pendek tetap memakai kunci standar di dalam jabat tangan TLS normal.
- [   ] `opt_1`: **EN:** Automated renewal eliminates the need for private keys on the web server. | **ID:** Pembaruan otomatis menghapus kebutuhan kunci privat di server web.
  - _Rationale EN_: Web servers still hold an active private key for each rotated certificate.
  - _Rationale ID_: Server web tetap menyimpan kunci privat aktif untuk setiap sertifikat yang diputar.
- [KEY] `opt_2`: **EN:** Short lifetimes bound stolen-key validity even when live OCSP checks fail. | **ID:** Masa berlaku singkat membatasi usia kunci curian walaupun cek OCSP gagal total.
  - _Rationale EN_: Correct: Natural expiration caps the window of abuse without relying on brittle client-side CRL/OCSP reachability.
  - _Rationale ID_: Benar: Kedaluwarsa alami membatasi jendela penyalahgunaan tanpa bergantung pada ketersediaan CRL/OCSP di sisi klien.
- [   ] `opt_3`: **EN:** ACME certificates embed a self-destruct timer that wipes the attacker’s disk. | **ID:** Sertifikat ACME menyematkan pewaktu hancur-sendiri yang menghapus cakram penyerang.
  - _Rationale EN_: Certificates are passive signed data and cannot execute code on an attacker’s machine.
  - _Rationale ID_: Sertifikat hanyalah data bertanda tangan pasif dan tidak dapat menjalankan kode di perangkat penyerang.

- **Explanation (EN)**: Because many clients soft-fail when revocation responders time out, a stolen 1-year certificate can remain usable for months. Automated short-lived ACME certificates cap exposure to days without manual ops toil.
- **Explanation (ID)**: Karena banyak klien melakukan soft-fail saat responder pencabutan lambat, sertifikat curian berumur 1 tahun tetap bisa dipakai berbulan-bulan. Otomatisasi sertifikat pendek ACME membatasi eksposur secara alami.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0027 — hashing_kdf | L3 (Analyze / analytical)

- **EN Stem**: A file-download service authenticates URLs by computing `token = SHA256(secret || "file=report.pdf")`. Even without knowing `secret`, how can an attacker forge a valid token for `"file=report.pdf&role=admin"` (after accounting for padding), and what fixes it?
- **ID Stem**: Sebuah layanan unduh berkas mengautentikasi URL dengan menghitung `token = SHA256(secret || "file=report.pdf")`. Meski tanpa mengetahui `secret`, bagaimana penyerang dapat memalsukan token sah untuk `"file=report.pdf&role=admin"` (setelah memperhitungkan padding) dan apa perbaikannya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: HMAC & SHA-3 Sponge Immunity to Length Extension | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Switch to `SHA256("file=report.pdf" || secret)` using MD5 instead of SHA-256. | **ID:** Beralih ke `SHA256("file=report.pdf" || secret)` dengan memakai MD5 alih-alih SHA-256.
  - _Rationale EN_: MD5 is collision-broken and suffix MACs `H(m || k)` fail if collisions are found in `m`.
  - _Rationale ID_: MD5 sudah rusak tabrakannya dan MAC sufiks tetap lemah bila tabrakan pesan ditemukan.
- [   ] `opt_1`: **EN:** Truncate the SHA-256 token to 16 bits so padding blocks cannot fit. | **ID:** Potong token SHA-256 menjadi 16 bit agar blok padding tidak muat.
  - _Rationale EN_: A 16-bit tag is trivially brute-forced in 65,536 online guesses.
  - _Rationale ID_: Tag 16-bit sangat mudah ditebak dalam 65.536 percobaan.
- [   ] `opt_2`: **EN:** Encode `secret` in Base64 before concatenating it inside `SHA256(secret || query)`. | **ID:** Kodekan `secret` ke Base64 sebelum digabungkan di dalam `SHA256(secret || query)`.
  - _Rationale EN_: Base64-encoding the secret does not stop Merkle-Damgard length-extension attacks.
  - _Rationale ID_: Mengodekan rahasia ke Base64 tidak menghentikan serangan length-extension Merkle-Damgard.
- [KEY] `opt_3`: **EN:** SHA-256 permits length-extension; replace it with HMAC-SHA256 or SHA-3. | **ID:** SHA-256 rentan length-extension; gantilah dengan HMAC-SHA256 atau SHA-3.
  - _Rationale EN_: Correct: Initializing SHA-256 with the observed digest lets an attacker append data; HMAC and SHA-3 (Keccak) are immune.
  - _Rationale ID_: Benar: Memulai SHA-256 dari ringkasan yang terlihat memungkinkan penambahan data; HMAC dan SHA-3 kebal terhadap serangan ini.

- **Explanation (EN)**: Because SHA-256 uses the Merkle-Damgard construction, its 256-bit output is literally its internal chaining state. An attacker can seed SHA-256 with that output and hash extra data onto the padded message. HMAC-SHA256 (nested hashing) and SHA-3/KMAC prevent length extension.
- **Explanation (ID)**: Karena SHA-256 memakai konstruksi Merkle-Damgard, keluaran 256-bit-nya adalah status internalnya. Penyerang dapat melanjutkan hash dari keluaran tersebut untuk menambah data. HMAC-SHA256 dan SHA-3 kebal terhadap serangan length-extension ini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0028 — hashing_kdf | L2 (Apply / situational_judgment)

- **EN Stem**: During a security review, an engineer defends storing user passwords as `SHA-256(password)` because "SHA-256 is a NIST-approved 256-bit hash." Why is raw SHA-256 unsafe for password storage, and what should replace it?
- **ID Stem**: Dalam tinjauan keamanan, seorang insinyur membela penyimpanan kata sandi memakai `SHA-256(password)` dengan alasan "SHA-256 adalah hash 256-bit resmi NIST." Mengapa SHA-256 mentah tidak aman untuk kata sandi dan apa penggantinya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 9106 — Argon2id Password Hashing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** GPUs crack fast SHA-256 at billions/sec; adopt salted Argon2id hashing. | **ID:** GPU menembus SHA-256 cepat miliaran kali/detik; pakai Argon2id bergaram.
  - _Rationale EN_: Correct: RFC 9106 Argon2id enforces unique per-user salts and configurable RAM/CPU cost to throttle GPU/ASIC cracking.
  - _Rationale ID_: Benar: Argon2id (RFC 9106) memakai garam unik per pengguna serta biaya RAM/CPU untuk menghambat GPU/ASIC.
- [   ] `opt_1`: **EN:** SHA-256 only hashes passwords up to 8 characters; switch to AES-128-ECB. | **ID:** SHA-256 hanya meng-hash sandi hingga 8 karakter; beralih ke AES-128-ECB.
  - _Rationale EN_: SHA-256 hashes arbitrary lengths, and reversible ECB encryption is wrong for password verification.
  - _Rationale ID_: SHA-256 memproses panjang bebas, dan enkripsi ECB yang dapat dibalik keliru untuk penyimpanan sandi.
- [   ] `opt_2`: **EN:** Replace SHA-256 with SHA-512 without a salt so GPU cracking becomes impossible. | **ID:** Ganti SHA-256 dengan SHA-512 tanpa garam agar peretasan GPU menjadi mustahil.
  - _Rationale EN_: Unsalted SHA-512 is still a fast hash cracked at billions of guesses per second on GPUs.
  - _Rationale ID_: SHA-512 tanpa garam tetap merupakan hash cepat yang mudah ditembus miliaran tebakan per detik di GPU.
- [   ] `opt_3`: **EN:** Apply Base64 encoding three times after SHA-256 to add memory hardness. | **ID:** Terapkan pengkodean Base64 tiga kali setelah SHA-256 untuk menambah ketahanan memori.
  - _Rationale EN_: Base64 encoding adds zero cryptographic cost or memory hardness.
  - _Rationale ID_: Pengkodean Base64 tidak menambah biaya komputasi maupun ketahanan memori sama sekali.

- **Explanation (EN)**: Passwords have low human entropy, so attackers run massive dictionary/brute-force attacks on GPUs and ASICs. Fast hashes like SHA-256 optimize for speed (billions of hashes/sec). Argon2id (RFC 9106) combines per-user random salts with high memory usage and time cost.
- **Explanation (ID)**: Kata sandi manusia berentropi rendah sehingga rentan tebakan masif di GPU/ASIC. Hash cepat seperti SHA-256 justru menguntungkan penyerang. Argon2id (RFC 9106) memadukan garam acak per pengguna dengan konsumsi memori besar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0029 — hashing_kdf | L2 (Apply / quantitative)

- **EN Stem**: An authentication microservice configures Argon2id with a memory cost of `m = 64 MiB` per login check and enforces a rate limit of at most 40 concurrent password verifications per pod. How much RAM do those 40 simultaneous Argon2id buffers require (1 GiB = 1,024 MiB)?
- **ID Stem**: Sebuah layanan mikro autentikasi mengonfigurasi Argon2id dengan biaya memori `m = 64 MiB` per pemeriksaan login dan membatasi maksimal 40 verifikasi sandi serentak per pod. Berapa RAM yang dibutuhkan 40 penyangga Argon2id simultan tersebut (1 GiB = 1.024 MiB)?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 9106 — Argon2 Parameter & Memory Trade-offs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 64 MiB total shared across all 40 logins | **ID:** 64 MiB total dipakai bersama oleh 40 login
  - _Rationale EN_: Each independent Argon2id computation needs its own 64 MiB memory array.
  - _Rationale ID_: Setiap komputasi Argon2id terpisah membutuhkan larik memori 64 MiB sendiri.
- [KEY] `opt_1`: **EN:** 2,560 MiB (2.5 GiB) | **ID:** 2.560 MiB (2,5 GiB)
  - _Rationale EN_: Correct: 40 × 64 MiB = 2,560 MiB = 2.5 GiB.
  - _Rationale ID_: Benar: 40 × 64 MiB = 2.560 MiB = 2,5 GiB.
- [   ] `opt_2`: **EN:** 640 MiB (0.625 GiB) | **ID:** 640 MiB (0,625 GiB)
  - _Rationale EN_: 640 MiB only covers 10 concurrent verifications, not 40.
  - _Rationale ID_: 640 MiB hanya mencukupi 10 verifikasi serentak, bukan 40.
- [   ] `opt_3`: **EN:** 4,096 MiB (4.0 GiB) | **ID:** 4.096 MiB (4,0 GiB)
  - _Rationale EN_: 4,096 MiB corresponds to 64 concurrent verifications at 64 MiB each.
  - _Rationale ID_: 4.096 MiB sesuai untuk 64 verifikasi serentak pada 64 MiB.

- **Explanation (EN)**: Because each Argon2id invocation allocates its own `m`-sized memory matrix, 40 concurrent checks at 64 MiB consume 2,560 MiB (2.5 GiB). Bounding concurrency via semaphores/queues prevents memory-exhaustion DoS during credential-stuffing spikes.
- **Explanation (ID)**: Karena tiap eksekusi Argon2id mengalokasikan matriks memorinya sendiri, 40 pemeriksaan serentak sebesar 64 MiB membutuhkan 2.560 MiB (2,5 GiB). Pembatasan konkurensi mencegah kehabisan RAM saat serangan credential stuffing.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0030 — hashing_kdf | L2 (Apply / situational_judgment)

- **EN Stem**: After completing an X25519 key agreement, an engineer needs two 256-bit keys: one for AES-GCM encryption and one for HMAC-SHA256 webhook signing. Why should they pass the shared secret through HKDF with distinct `info` context strings instead of slicing or reusing the raw ECDH output?
- **ID Stem**: Setelah menyelesaikan kesepakatan kunci X25519, seorang insinyur membutuhkan dua kunci 256-bit: satu untuk enkripsi AES-GCM dan satu untuk penandatanganan webhook HMAC-SHA256. Mengapa rahasia bersama harus dilewatkan ke HKDF dengan string konteks `info` berbeda alih-alih memotong atau memakai ulang keluaran ECDH mentah?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: TLS 1.3 HKDF Key Schedule & Domain Separation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** AES-GCM rejects any key that has not been Base64-encoded by HKDF first. | **ID:** AES-GCM menolak kunci apa pun yang belum dikodekan Base64 oleh HKDF terlebih dahulu.
  - _Rationale EN_: AES-GCM takes raw binary bytes; HKDF outputs binary key material, not Base64.
  - _Rationale ID_: AES-GCM menerima byte biner mentah; HKDF menghasilkan materi kunci biner, bukan Base64.
- [   ] `opt_1`: **EN:** Using the same raw key for AES and HMAC automatically doubles key strength. | **ID:** Memakai kunci mentah yang sama untuk AES dan HMAC otomatis menggandakan kekuatan kunci.
  - _Rationale EN_: Reusing keys across primitives violates key separation and can enable cross-primitive attacks.
  - _Rationale ID_: Memakai ulang kunci lintas primitif melanggar pemisahan kunci dan membuka celah serangan silang.
- [KEY] `opt_2`: **EN:** HKDF uniformizes entropy and isolates subkeys using distinct info labels. | **ID:** HKDF menyeragamkan entropi dan memisahkan subkunci memakai label info berbeda.
  - _Rationale EN_: Correct: HKDF-Extract uniformizes DH bits, and HKDF-Expand with distinct `info` strings guarantees independent subkeys.
  - _Rationale ID_: Benar: HKDF-Extract menyeragamkan entropi DH, dan HKDF-Expand dengan label `info` berbeda menjamin subkunci independen.
- [   ] `opt_3`: **EN:** X25519 outputs 64-bit secrets that must be stretched to 256 bits via MD5. | **ID:** X25519 menghasilkan rahasia 64-bit yang harus diperpanjang ke 256 bit lewat MD5.
  - _Rationale EN_: X25519 outputs a 256-bit (32-byte) shared secret, and MD5 is never used in HKDF.
  - _Rationale ID_: X25519 menghasilkan rahasia 256-bit (32 byte), dan MD5 tidak dipakai dalam HKDF.

- **Explanation (EN)**: Raw Diffie-Hellman secrets do not have uniformly distributed bits and must never be reused across multiple primitives. HKDF (Extract + Expand) concentrates entropy and binds each subkey to a unique `info` context label (e.g., `"aes-gcm-v1"` vs `"hmac-webhook-v1"`).
- **Explanation (ID)**: Rahasia Diffie-Hellman mentah belum tentu seragam bitnya dan tidak boleh dipakai ulang untuk dua fungsi berbeda. HKDF mengekstrak entropi lalu menurunkan subkunci independen berdasarkan label `info` yang unik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0031 — hashing_kdf | L1 (Understand / conceptual)

- **EN Stem**: A desktop vault app derives its AES-256 master key directly from the user’s 10-character passphrase using a single call to HKDF-SHA256. Why is HKDF inappropriate for human-chosen passphrases?
- **ID Stem**: Sebuah aplikasi brankas desktop menurunkan kunci utama AES-256 langsung dari frasa sandi 10-karakter pengguna memakai satu panggilan HKDF-SHA256. Mengapa HKDF tidak tepat untuk frasa sandi pilihan manusia?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: Argon2id vs. HKDF Input Entropy Assumptions | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** HKDF cannot accept UTF-8 passphrases shorter than 64 bytes. | **ID:** HKDF tidak dapat menerima frasa sandi UTF-8 yang lebih pendek dari 64 byte.
  - _Rationale EN_: HKDF accepts any byte length, but offers zero brute-force slowdown.
  - _Rationale ID_: HKDF menerima panjang byte berapa pun, namun tidak memberi perlambatan brute-force.
- [   ] `opt_1`: **EN:** HKDF outputs predictable all-zero keys whenever a salt is omitted. | **ID:** HKDF menghasilkan kunci nol semua yang dapat ditebak bila garam dihilangkan.
  - _Rationale EN_: Omitting salt defaults HKDF-Extract to a zero-filled salt, which still hashes the IKM—it does not output all zeros.
  - _Rationale ID_: Menghilangkan garam hanya memakai garam nol di HKDF-Extract, bukan menghasilkan keluaran nol.
- [   ] `opt_2`: **EN:** HKDF encrypts the passphrase in ECB mode instead of hashing it. | **ID:** HKDF mengenkripsi frasa sandi dalam mode ECB alih-alih meng-hash-nya.
  - _Rationale EN_: HKDF is built on HMAC, not AES-ECB.
  - _Rationale ID_: HKDF dibangun di atas HMAC, bukan AES-ECB.
- [KEY] `opt_3`: **EN:** HKDF has no work factor; low-entropy passphrases need Argon2id. | **ID:** HKDF tanpa faktor beban; frasa sandi manusia butuh Argon2id keras-memori.
  - _Rationale EN_: Correct: HKDF is designed only for high-entropy inputs (like ECDH secrets), not human passwords.
  - _Rationale ID_: Benar: HKDF hanya untuk input berentropi tinggi (seperti rahasia ECDH), bukan kata sandi manusia.

- **Explanation (EN)**: HKDF is a fast key-derivation function meant for uniformizing and splitting already high-entropy cryptographic keys. Deriving keys from human passphrases requires a password-based KDF (Argon2id, scrypt, or high-iteration PBKDF2) to slow down offline guessing.
- **Explanation (ID)**: HKDF adalah fungsi derivasi kunci cepat untuk input berentropi tinggi. Menurunkan kunci dari frasa sandi manusia wajib memakai KDF berbasis sandi seperti Argon2id, scrypt, atau PBKDF2 agar tebakan luring melambat drastis.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0032 — hashing_kdf | L2 (Apply / quantitative)

- **EN Stem**: To save index RAM, a storage engine truncates SHA-256 digests to 64 bits as content-addressing keys for 5 billion distinct files. Around how many files does the birthday bound yield roughly a 50% chance of a hash collision?
- **ID Stem**: Untuk menghemat RAM indeks, mesin penyimpanan memotong ringkasan SHA-256 menjadi 64 bit sebagai kunci alamat konten bagi 5 miliar berkas berbeda. Sekitar berapa banyak berkas batas ulang tahun menghasilkan peluang ~50% terjadinya tabrakan hash?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: FIPS 180-4 / SP 800-107 — Truncated Hash Collision Resistance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Around 2^32 files (~4.29 billion) | **ID:** Sekitar 2^32 berkas (~4,29 miliar)
  - _Rationale EN_: Correct: 2^(64/2) = 2^32 ≈ 4.29 billion, so 5 billion files already exceeds the 50% collision mark.
  - _Rationale ID_: Benar: 2^(64/2) = 2^32 ≈ 4,29 miliar, sehingga 5 miliar berkas sudah melewati ambang tabrakan 50%.
- [   ] `opt_1`: **EN:** Around 2^63 files | **ID:** Sekitar 2^63 berkas
  - _Rationale EN_: 2^63 applies to preimage/linear search, not birthday collision pairs.
  - _Rationale ID_: 2^63 berlaku untuk pencarian linear/preimage, bukan tabrakan pasangan ulang tahun.
- [   ] `opt_2`: **EN:** Around 2^16 files (65,536) | **ID:** Sekitar 2^16 berkas (65.536)
  - _Rationale EN_: 2^16 is the birthday bound for a 32-bit hash, not a 64-bit hash.
  - _Rationale ID_: 2^16 adalah batas ulang tahun untuk hash 32-bit, bukan 64-bit.
- [   ] `opt_3`: **EN:** Around 2^128 files | **ID:** Sekitar 2^128 berkas
  - _Rationale EN_: 2^128 is the birthday bound for a full 256-bit SHA-256 digest, not a 64-bit truncation.
  - _Rationale ID_: 2^128 adalah batas ulang tahun untuk SHA-256 penuh 256-bit, bukan potongan 64-bit.

- **Explanation (EN)**: Truncating a hash to `n` bits reduces its birthday collision threshold to roughly `2^(n/2)` items. For `n = 64`, collisions become likely around `2^32` (~4.29 billion) items; use at least 128–256 bits for content addressing.
- **Explanation (ID)**: Memotong hash menjadi `n` bit menurunkan ambang tabrakan ulang tahun ke sekitar `2^(n/2)` item. Untuk `n = 64`, tabrakan mulai sering terjadi di sekitar `2^32` (~4,29 miliar) item.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0033 — hashing_kdf | L1 (Understand / conceptual)

- **EN Stem**: A web application stores Argon2id password hashes with unique random salts in PostgreSQL, and also mixes in a secret 256-bit "pepper" kept inside an HSM/KMS rather than the database. What additional protection does the pepper provide if an attacker dumps the entire PostgreSQL `users` table via SQL injection?
- **ID Stem**: Sebuah aplikasi web menyimpan hash kata sandi Argon2id dengan garam acak unik di PostgreSQL, serta mencampurkan "pepper" rahasia 256-bit yang disimpan di HSM/KMS di luar basis data. Perlindungan tambahan apa yang diberikan pepper jika penyerang menguras seluruh tabel `users` PostgreSQL lewat SQL injection?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: RFC 9106 — Salt & Secret Key (Pepper) Usage | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The pepper allows users to recover forgotten plaintext passwords by email. | **ID:** Pepper memungkinkan pengguna memulihkan kata sandi teks biasa yang lupa lewat email.
  - _Rationale EN_: Argon2id + HMAC/pepper remains strictly one-way.
  - _Rationale ID_: Argon2id + pepper tetap bersifat satu arah dan tidak bisa dibalik.
- [KEY] `opt_1`: **EN:** Without the KMS pepper, offline brute-force fails against SQL DB dumps. | **ID:** Tanpa pepper dari KMS, brute-force luring gagal menembus dump basis data SQL.
  - _Rationale EN_: Correct: Since the pepper is absent from PostgreSQL, a pure DB dump cannot be cracked offline.
  - _Rationale ID_: Benar: Karena pepper tidak berada di PostgreSQL, dump DB saja tidak dapat ditebak secara luring.
- [   ] `opt_2`: **EN:** The pepper removes the need for unique per-user salts in Argon2id. | **ID:** Pepper menghapus kebutuhan garam unik per pengguna pada Argon2id.
  - _Rationale EN_: Unique per-user salts are still mandatory so identical passwords hash differently.
  - _Rationale ID_: Garam unik per pengguna tetap wajib agar kata sandi yang sama menghasilkan hash berbeda.
- [   ] `opt_3`: **EN:** The pepper encrypts SQL injection queries automatically inside the browser. | **ID:** Pepper mengenkripsi kueri SQL injection secara otomatis di dalam peramban.
  - _Rationale EN_: Peppers protect stored hashes server-side and do not prevent SQL injection itself.
  - _Rationale ID_: Pepper melindungi hash tersimpan di sisi server dan tidak mencegah SQL injection.

- **Explanation (EN)**: Salts are public, unique per user, and stored next to the hash to defeat precomputed rainbow tables. A pepper is a secret cryptographic key stored separately (in an HSM/KMS) so a read-only database dump alone cannot be cracked offline.
- **Explanation (ID)**: Garam bersifat publik, unik per pengguna, dan disimpan bersama hash untuk menggagalkan tabel pelangi. Pepper adalah kunci rahasia terpisah di HSM/KMS sehingga pencurian basis data saja tidak cukup untuk menebak sandi secara luring.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0034 — hashing_kdf | L1 (Understand / conceptual)

- **EN Stem**: NIST standardized SHA-3 (Keccak) even though SHA-256 remained unbroken. Beyond immunity to length-extension attacks, why do high-assurance systems value SHA-3 alongside SHA-2?
- **ID Stem**: NIST menstandarkan SHA-3 (Keccak) meskipun SHA-256 tetap belum terpecahkan. Selain kebal terhadap serangan length-extension, mengapa sistem berjaminan tinggi menghargai keberadaan SHA-3 di samping SHA-2?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Cryptographic Hash Standards & Diversity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** SHA-256 is completely broken by birthday collisions at 2^32 operations. | **ID:** SHA-256 sudah hancur total oleh tabrakan ulang tahun pada 2^32 operasi.
  - _Rationale EN_: SHA-256 has 128-bit collision resistance (2^128), not 2^32.
  - _Rationale ID_: SHA-256 memiliki ketahanan tabrakan 128-bit (2^128), bukan 2^32.
- [   ] `opt_1`: **EN:** SHA-3 requires zero CPU cycles because it runs exclusively inside DNS resolvers. | **ID:** SHA-3 tidak membutuhkan siklus CPU karena berjalan eksklusif di dalam resolver DNS.
  - _Rationale EN_: SHA-3 runs in software/hardware like any hash function.
  - _Rationale ID_: SHA-3 dijalankan di perangkat lunak atau keras seperti fungsi hash lainnya.
- [KEY] `opt_2`: **EN:** SHA-3 uses a sponge design, giving diversity and XOF SHAKE. | **ID:** SHA-3 memakai konstruksi spons yang memberi keragaman serta XOF SHAKE.
  - _Rationale EN_: Correct: The sponge design is structurally independent of SHA-2’s Merkle-Damgard design and supports arbitrary-length SHAKE output.
  - _Rationale ID_: Benar: Desain spons berbeda secara struktural dari Merkle-Damgard SHA-2 dan mendukung keluaran panjang fleksibel SHAKE.
- [   ] `opt_3`: **EN:** SHA-3 is a reversible symmetric cipher that can decrypt SHA-256 digests. | **ID:** SHA-3 adalah cipher simetris terbalikkan yang dapat mendekripsi ringkasan SHA-256.
  - _Rationale EN_: SHA-3 is a one-way cryptographic hash family, not a cipher.
  - _Rationale ID_: SHA-3 adalah keluarga fungsi hash satu arah, bukan cipher yang dapat dibalik.

- **Explanation (EN)**: SHA-3 uses the Keccak sponge permutation, structurally distinct from SHA-2’s Merkle-Damgard compression function. This provides cryptographic diversity in case a mathematical breakthrough ever weakens Merkle-Damgard hashes, plus native XOFs (SHAKE128/256).
- **Explanation (ID)**: SHA-3 memakai permutasi spons Keccak yang berbeda secara struktural dari Merkle-Damgard pada SHA-2, memberi keragaman algoritmik serta fungsi keluaran panjang fleksibel (SHAKE128/256).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0035 — hashing_kdf | L1 (Understand / conceptual)

- **EN Stem**: Why did NIST allow HMAC-SHA1 to remain valid for message authentication years after deprecating raw SHA-1 for digital signatures?
- **ID Stem**: Mengapa NIST mengizinkan HMAC-SHA1 tetap berlaku untuk autentikasi pesan bertahun-tahun setelah memensiunkan SHA-1 mentah untuk tanda tangan digital?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-107 — HMAC Security Properties | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** HMAC-SHA1 internally replaces SHA-1 with AES-256-GCM. | **ID:** HMAC-SHA1 secara internal mengganti SHA-1 dengan AES-256-GCM.
  - _Rationale EN_: HMAC-SHA1 executes SHA-1 twice; it does not invoke AES-GCM.
  - _Rationale ID_: HMAC-SHA1 tetap menjalankan SHA-1 dua kali, bukan memanggil AES-GCM.
- [   ] `opt_1`: **EN:** SHA-1 collisions only occur when messages are shorter than 20 bytes. | **ID:** Tabrakan SHA-1 hanya terjadi bila panjang pesan kurang dari 20 byte.
  - _Rationale EN_: SHAttered and chosen-prefix SHA-1 collisions work on multi-block messages.
  - _Rationale ID_: Tabrakan SHA-1 bekerja pada pesan multi-blok, bukan hanya pesan di bawah 20 byte.
- [   ] `opt_2`: **EN:** HMAC tags are verified only by the sender and never transmitted. | **ID:** Tag HMAC hanya diverifikasi oleh pengirim dan tidak pernah dikirim.
  - _Rationale EN_: HMAC tags are always transmitted to the receiver for verification.
  - _Rationale ID_: Tag HMAC selalu dikirim ke penerima untuk diverifikasi.
- [KEY] `opt_3`: **EN:** HMAC’s nested keyed construction does not rely directly on unkeyed collision resistance. | **ID:** Konstruksi berlapiskan kunci HMAC tidak bergantung langsung pada ketahanan tabrakan.
  - _Rationale EN_: Correct: Digital signatures break immediately on hash collisions, whereas HMAC’s outer/inner keyed pads resist collision-based forgery.
  - _Rationale ID_: Benar: Tanda tangan digital langsung rentan terhadap tabrakan hash, sedangkan lapisan kunci dalam/luar HMAC jauh lebih tangguh.

- **Explanation (EN)**: Digital signatures sign unkeyed message digests, so an attacker who finds any two colliding documents can swap a benign signature onto a malicious file. HMAC wraps both inner and outer hashes with secret padded keys, insulating it from pure unkeyed collision attacks (though HMAC-SHA256 is still standard for new systems).
- **Explanation (ID)**: Tanda tangan digital mengesahkan ringkasan tanpa kunci sehingga tabrakan hash langsung merusak keamanan. HMAC membungkus hash dalam dan luar dengan kunci rahasia sehingga tetap tangguh terhadap serangan tabrakan tanpa kunci.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0036 — hashing_kdf | L2 (Apply / situational_judgment)

- **EN Stem**: A healthcare system operating under strict FIPS 140-3 module constraints cannot yet use Argon2id and currently hashes passwords with PBKDF2-HMAC-SHA256 at 1,000 iterations. What remediation aligns with current security baselines?
- **ID Stem**: Sebuah sistem layanan kesehatan di bawah kendala modul FIPS 140-3 belum dapat memakai Argon2id dan saat ini meng-hash kata sandi dengan PBKDF2-HMAC-SHA256 sebanyak 1.000 iterasi. Perbaikan apa yang sesuai dengan standar keamanan saat ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-132 — PBKDF2 Iteration & Salt Guidance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Raise PBKDF2-HMAC-SHA256 iterations to 600,000+ with 128-bit salt. | **ID:** Naikkan iterasi PBKDF2-HMAC-SHA256 ke 600.000+ dengan garam 128-bit.
  - _Rationale EN_: Correct: High iteration counts (e.g., 600,000 for SHA-256) plus unique salts are required when FIPS restricts you to PBKDF2.
  - _Rationale ID_: Benar: Jumlah iterasi tinggi (mis. 600.000 untuk SHA-256) beserta garam acak unik wajib dipakai saat terikat PBKDF2.
- [   ] `opt_1`: **EN:** Lower iterations to 10 and switch the inner PRF from SHA-256 to MD5. | **ID:** Turunkan iterasi menjadi 10 dan ganti PRF dalam dari SHA-256 ke MD5.
  - _Rationale EN_: Lowering iterations and using MD5 makes cracking thousands of times faster and breaks FIPS.
  - _Rationale ID_: Menurunkan iterasi dan memakai MD5 mempercepat peretasan serta melanggar FIPS.
- [   ] `opt_2`: **EN:** Keep 1,000 iterations but remove the salt so all hashes have uniform length. | **ID:** Pertahankan 1.000 iterasi tetapi hapus garam agar semua hash berukuran seragam.
  - _Rationale EN_: Salt does not alter output hash length and is essential against rainbow tables.
  - _Rationale ID_: Garam tidak mengubah panjang keluaran hash dan wajib ada untuk menahan tabel pelangi.
- [   ] `opt_3`: **EN:** Replace PBKDF2 with HKDF-SHA256 set to 1 iteration. | **ID:** Ganti PBKDF2 dengan HKDF-SHA256 yang diatur ke 1 iterasi.
  - _Rationale EN_: HKDF has no iteration stretching and is unsafe for passwords.
  - _Rationale ID_: HKDF tidak memiliki pengulangan iterasi dan tidak aman untuk kata sandi.

- **Explanation (EN)**: When FIPS 140-3 constraints require PBKDF2 instead of Argon2id, legacy 1,000–10,000 iteration counts are far too weak against modern GPUs. Raising PBKDF2-HMAC-SHA256 to ~600,000+ iterations with a unique >=128-bit salt significantly increases attacker cost.
- **Explanation (ID)**: Saat aturan FIPS 140-3 mewajibkan PBKDF2 alih-alih Argon2id, 1.000 iterasi jauh terlalu lemah terhadap GPU modern. Menaikkan iterasi PBKDF2-HMAC-SHA256 ke ~600.000+ dengan garam acak >=128-bit sangat memperberat peretasan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0037 — hashing_kdf | L3 (Analyze / analytical)

- **EN Stem**: An enterprise policy encourages 80-character passphrases, but its legacy authentication service uses `bcrypt`, which silently truncates inputs at 72 bytes. Why must engineers also be careful if they pre-hash with raw binary `SHA-256(password)` before calling C-based `bcrypt`?
- **ID Stem**: Kebijakan perusahaan mendorong frasa sandi 80-karakter, namun layanan autentikasi lawasnya memakai `bcrypt` yang diam-diam memotong input pada byte ke-72. Mengapa insinyur juga harus berhati-hati jika melakukan pra-hash dengan `SHA-256(password)` biner mentah sebelum memanggil `bcrypt` berbasis C?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: Argon2id Arbitrary-Length Input Handling | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** bcrypt requires 512-bit RSA keys instead of Blowfish rounds. | **ID:** bcrypt mewajibkan kunci RSA 512-bit alih-alih putaran Blowfish.
  - _Rationale EN_: bcrypt is a Blowfish-based password KDF with no RSA dependency.
  - _Rationale ID_: bcrypt adalah KDF sandi berbasis Blowfish tanpa ketergantungan RSA.
- [KEY] `opt_1`: **EN:** Raw binary digests may contain `0x00` null bytes, cutting off C strings. | **ID:** Ringkasan biner dapat memuat byte `0x00` yang memotong string C lebih awal.
  - _Rationale EN_: Correct: A `0x00` byte in raw SHA-256 output can terminate C-string bcrypt wrappers; Base64/hex-encoding or migrating to Argon2id avoids this.
  - _Rationale ID_: Benar: Byte `0x00` pada keluaran biner SHA-256 dapat menghentikan string C di bcrypt; gunakan Base64 atau migrasi ke Argon2id.
- [   ] `opt_2`: **EN:** SHA-256 outputs 128 bytes, which still exceeds bcrypt’s 72-byte limit. | **ID:** SHA-256 menghasilkan 128 byte yang tetap melebihi batas 72-byte bcrypt.
  - _Rationale EN_: SHA-256 outputs 32 bytes (44 bytes in Base64), well under 72 bytes.
  - _Rationale ID_: SHA-256 menghasilkan 32 byte (44 byte dalam Base64), jauh di bawah batas 72 byte.
- [   ] `opt_3`: **EN:** Pre-hashing with SHA-256 reverses bcrypt’s Blowfish key schedule back to plaintext. | **ID:** Pra-hash dengan SHA-256 membalikkan jadwal kunci Blowfish bcrypt ke teks biasa.
  - _Rationale EN_: SHA-256 is one-way and does not invert bcrypt.
  - _Rationale ID_: SHA-256 bersifat satu arah dan tidak membalikkan bcrypt.

- **Explanation (EN)**: bcrypt silently drops bytes after 72, and C-based bcrypt implementations treat `0x00` as a string terminator. If pre-hashing for bcrypt, encode the SHA-256/SHA-512 digest in Base64 (never raw binary), or better yet migrate to Argon2id which has no 72-byte limit.
- **Explanation (ID)**: bcrypt membuang byte setelah indeks 72, dan implementasi C memperlakukan `0x00` sebagai akhir string. Jika mempra-hash untuk bcrypt, kodekan ringkasan dalam Base64 (bukan biner mentah), atau migrasi ke Argon2id.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0038 — hashing_kdf | L2 (Apply / situational_judgment)

- **EN Stem**: A developer generates 32-character password-reset tokens using a language’s standard `Math.random()` (non-cryptographic PRNG). After observing just a handful of reset tokens for their own test account, how can an attacker hijack other users’ accounts?
- **ID Stem**: Seorang pengembang membuat token reset kata sandi 32-karakter memakai `Math.random()` standar (PRNG non-kriptografis). Setelah mengamati beberapa token reset untuk akun uji miliknya sendiri, bagaimana penyerang dapat membajak akun pengguna lain?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Random Bit Generation (CSPRNG Requirement) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Exploit SHA-256 length extension on the 32-character reset URL. | **ID:** Eksploitasi length-extension SHA-256 pada URL reset 32-karakter.
  - _Rationale EN_: Random reset tokens are lookup keys, not Merkle-Damgard MACs.
  - _Rationale ID_: Token reset acak adalah kunci pencarian, bukan MAC Merkle-Damgard.
- [   ] `opt_1`: **EN:** Force the CSPRNG to collide at 2^128 guesses in one millisecond. | **ID:** Paksa CSPRNG bertabrakan pada 2^128 tebakan dalam satu milidetik.
  - _Rationale EN_: 2^128 guesses is computationally infeasible; the flaw is predictable non-crypto PRNG state.
  - _Rationale ID_: 2^128 tebakan mustahil dilakukan; celahnya adalah status PRNG non-kriptografis yang dapat diprediksi.
- [KEY] `opt_2`: **EN:** Reconstruct the PRNG’s internal state from observed outputs to predict other users’ tokens. | **ID:** Rekonstruksi status internal PRNG dari keluaran yang diamati untuk menebak token lain.
  - _Rationale EN_: Correct: Non-crypto PRNGs are mathematically reversible from observed outputs; always use a CSPRNG (e.g., `crypto.randomBytes`).
  - _Rationale ID_: Benar: PRNG non-kriptografis dapat dibalik dari beberapa keluaran; selalu gunakan CSPRNG seperti `crypto.randomBytes`.
- [   ] `opt_3`: **EN:** Trigger an AES-GCM padding oracle inside the browser’s `Math.random()` engine. | **ID:** Picu padding oracle AES-GCM di dalam mesin `Math.random()` peramban.
  - _Rationale EN_: `Math.random()` is a statistical PRNG, not an AES-GCM padding engine.
  - _Rationale ID_: `Math.random()` adalah PRNG statistik, bukan mesin padding AES-GCM.

- **Explanation (EN)**: Non-cryptographic PRNGs (such as Mersenne Twister, xorshift, or `Math.random()`) are built for simulation speed, not unpredictability. Observing a small sequence reveals their internal state. Cryptographic tokens, keys, nonces, and salts must always come from an OS-backed CSPRNG.
- **Explanation (ID)**: PRNG non-kriptografis dirancang untuk kecepatan simulasi, bukan ketidakpastian. Mengamati beberapa keluaran cukup untuk menebak status internalnya. Token, kunci, nonce, dan garam wajib berasal dari CSPRNG sistem operasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0039 — crypto_custody | L2 (Apply / situational_judgment)

- **EN Stem**: An engineering team tries to encrypt 50 MB customer uploads by sending the entire file directly to their Cloud KMS `Encrypt` API, which rejects payloads over 4 KB. How does envelope encryption solve this cleanly?
- **ID Stem**: Sebuah tim rekayasa mencoba mengenkripsi unggahan pelanggan 50 MB dengan mengirim seluruh berkas langsung ke API `Encrypt` Cloud KMS, yang menolak muatan di atas 4 KB. Bagaimana enkripsi amplop (envelope encryption) mengatasi hal ini secara bersih?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 — Key Wrapping & Envelope Encryption | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Split the 50 MB file into 12,800 pieces and call KMS `Encrypt` 12,800 times. | **ID:** Pecah berkas 50 MB menjadi 12.800 bagian lalu panggil KMS `Encrypt` 12.800 kali.
  - _Rationale EN_: Calling KMS 12,800 times per file creates massive API latency, throttling, and billing cost.
  - _Rationale ID_: Memanggil KMS 12.800 kali per berkas menimbulkan latensi ekstrem, pembatasan API, dan biaya tinggi.
- [   ] `opt_1`: **EN:** Export the KMS master KEK in plaintext into an environment variable on every app pod. | **ID:** Ekspor KEK utama KMS dalam teks biasa ke variabel lingkungan di setiap pod aplikasi.
  - _Rationale EN_: Exporting the master KEK defeats hardware-backed KMS isolation.
  - _Rationale ID_: Mengekspor KEK utama merusak isolasi perangkat keras KMS.
- [   ] `opt_2`: **EN:** Hash the 50 MB file with SHA-256 and send only the 32-byte digest to KMS. | **ID:** Lakukan hash berkas 50 MB dengan SHA-256 lalu kirim hanya ringkasan 32-byte ke KMS.
  - _Rationale EN_: Hashing is one-way and does not encrypt the 50 MB file.
  - _Rationale ID_: Hashing bersifat satu arah dan tidak mengenkripsi berkas 50 MB.
- [KEY] `opt_3`: **EN:** Encrypt data locally with a fresh DEK, then wrap only that DEK with the KMS KEK. | **ID:** Enkripsi data secara lokal dengan DEK baru, lalu bungkus hanya DEK itu dengan KEK KMS.
  - _Rationale EN_: Correct: Envelope encryption keeps bulk encryption fast/local while keeping the master Key Encryption Key (KEK) inside the KMS/HSM.
  - _Rationale ID_: Benar: Enkripsi amplop menjaga enkripsi data besar tetap lokal dan cepat sambil menyimpan KEK utama di dalam KMS/HSM.

- **Explanation (EN)**: Envelope encryption separates the Data Encryption Key (DEK) from the Key Encryption Key (KEK). The application generates a random DEK, encrypts the 50 MB object locally with AES-GCM, asks KMS to wrap the 32-byte DEK, and stores the wrapped DEK alongside the ciphertext.
- **Explanation (ID)**: Enkripsi amplop memisahkan Data Encryption Key (DEK) dari Key Encryption Key (KEK). Aplikasi membuat DEK acak, mengenkripsi objek 50 MB secara lokal, lalu meminta KMS membungkus DEK 32-byte tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0040 — crypto_custody | L2 (Apply / situational_judgment)

- **EN Stem**: An enterprise stores daily database snapshots in immutable WORM (Write-Once-Read-Many) object-lock buckets for ransomware defense, making individual row deletion inside old backups impossible. How can crypto-shredding satisfy a customer’s legal data-erasure request across those snapshots?
- **ID Stem**: Sebuah perusahaan menyimpan snapshot basis data harian di bucket WORM (Write-Once-Read-Many) yang terkunci imutabel demi pertahanan ransomware, sehingga menghapus satu baris di cadangan lama mustahil dilakukan. Bagaimana crypto-shredding memenuhi permintaan penghapusan data pelanggan pada snapshot tersebut?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 / SP 800-88 — Cryptographic Erasure | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Crypto-shredding deletes the per-user key, making WORM copies unreadable. | **ID:** Hapus kunci unik per pelanggan agar salinan WORM tak dapat dibaca.
  - _Rationale EN_: Correct: Permanently deleting the per-customer key in KMS renders all WORM backup copies of that user’s data cryptographically unrecoverable.
  - _Rationale ID_: Benar: Menghapus kunci per pelanggan secara permanen di KMS membuat seluruh salinan cadangan WORM milik pengguna itu tak dapat dipulihkan.
- [   ] `opt_1`: **EN:** Encrypt all customers with one shared global key and rotate it without deleting the old version. | **ID:** Enkripsi semua pelanggan dengan satu kunci global bersama dan putar tanpa menghapus versi lama.
  - _Rationale EN_: Retaining the old shared key keeps all backup snapshots readable, and deleting it would erase every customer.
  - _Rationale ID_: Menyimpan kunci lama membuat data tetap terbaca, sedangkan menghapusnya akan mengunci seluruh pelanggan lain.
- [   ] `opt_2`: **EN:** Overwrite the WORM bucket’s S3 metadata tags with `deleted=true` while keeping data readable. | **ID:** Timpa tag metadata S3 bucket WORM dengan `deleted=true` sambil membiarkan data terbaca.
  - _Rationale EN_: A metadata flag does not erase or render the underlying personal data unreadable.
  - _Rationale ID_: Penanda metadata tidak menghapus maupun membuat data pribadi menjadi tidak terbaca.
- [   ] `opt_3`: **EN:** Hash the customer’s backup snapshots with SHA-256 while retaining the plaintext snapshots. | **ID:** Lakukan hash snapshot cadangan dengan SHA-256 sambil tetap menyimpan snapshot teks biasa.
  - _Rationale EN_: Keeping plaintext snapshots violates erasure mandates.
  - _Rationale ID_: Menyimpan snapshot teks biasa melanggar kewajiban penghapusan data.

- **Explanation (EN)**: Crypto-shredding isolates each tenant or user with a dedicated encryption key. When a user exercises a right-to-erasure request, destroying their unique key in the KMS/HSM renders all copies—including immutable WORM backups—permanently unreadable.
- **Explanation (ID)**: Crypto-shredding mengisolasi tiap pengguna dengan kunci enkripsi tersendiri. Saat pengguna meminta penghapusan data, memusnahkan kunci uniknya di KMS/HSM membuat seluruh salinan—termasuk cadangan WORM imutabel—tidak dapat dibaca selamanya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0041 — crypto_custody | L4 (Evaluate / analytical)

- **EN Stem**: An organization holds 500 TB of customer media encrypted via envelope encryption (each file has its own random AES-256-GCM DEK wrapped by a KMS KEK). During a routine annual KMS KEK rotation (with no suspected DEK breach), why is it unnecessary to decrypt and re-encrypt all 500 TB of media bytes?
- **ID Stem**: Sebuah organisasi menyimpan 500 TB media pelanggan yang dienkripsi memakai enkripsi amplop (tiap berkas punya DEK AES-256-GCM acak yang dibungkus KEK KMS). Saat rotasi tahunan KEK KMS rutin (tanpa dugaan kebocoran DEK), mengapa tidak perlu mendekripsi dan mengenkripsi ulang seluruh 500 TB data media?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 — Cryptoperiods & Key Rotation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Re-encrypting 500 TB with the same DEK would break SHA-256 collision bounds. | **ID:** Mengenkripsi ulang 500 TB dengan DEK yang sama akan merusak batas tabrakan SHA-256.
  - _Rationale EN_: The efficiency benefit comes from separating KEK rotation from bulk DEK ciphertext.
  - _Rationale ID_: Efisiensi berasal dari pemisahan rotasi KEK dan data DEK, bukan batas tabrakan SHA-256.
- [KEY] `opt_1`: **EN:** Only the small wrapped DEKs need re-wrapping under the new KEK version. | **ID:** Hanya DEK terbungkus berukuran kecil yang perlu dibungkus ulang memakai versi KEK baru.
  - _Rationale EN_: Correct: Re-wrapping 32-byte DEKs updates the KEK cryptoperiod cleanly without moving 500 TB of bulk ciphertext.
  - _Rationale ID_: Benar: Membungkus ulang DEK 32-byte memperbarui periode KEK tanpa memindahkan 500 TB cipherteks besar.
- [   ] `opt_2`: **EN:** KMS automatically deletes all historical KEK versions every midnight. | **ID:** KMS otomatis menghapus seluruh versi KEK historis setiap tengah malam.
  - _Rationale EN_: KMS retains prior KEK versions for decryption until wrapped DEKs are re-wrapped or retired.
  - _Rationale ID_: KMS menyimpan versi KEK lama untuk dekripsi sampai DEK dibungkus ulang atau dipensiunkan.
- [   ] `opt_3`: **EN:** AES-256-GCM keys expire after 365 days and self-decrypt into plaintext. | **ID:** Kunci AES-256-GCM kedaluwarsa setelah 365 hari dan mendekripsi diri ke teks biasa.
  - _Rationale EN_: Symmetric keys have no self-expiring mechanism inside ciphertext.
  - _Rationale ID_: Kunci simetris tidak memiliki mekanisme kedaluwarsa otomatis di dalam cipherteks.

- **Explanation (EN)**: Envelope encryption decouples routine KEK rotation from bulk data. Unless a DEK itself was compromised or approached its nonce invocation limit, rotating the KEK only requires re-wrapping the 32-byte DEK headers (or keeping old KEK versions for decryption while new uploads use the new KEK).
- **Explanation (ID)**: Enkripsi amplop memisahkan rotasi KEK rutin dari data besar. Kecuali DEK sendiri bocor atau mendekati batas nonce, rotasi KEK cukup membungkus ulang tajuk DEK 32-byte.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0042 — crypto_custody | L1 (Understand / conceptual)

- **EN Stem**: A payment processor must protect its root card-signing private key so that even a system administrator with root SSH access to the application host cannot extract the raw key bytes. Why does a FIPS 140-3 Level 3 HSM meet this requirement where a standard secrets manager fails?
- **ID Stem**: Sebuah pemroses pembayaran harus melindungi kunci privat penanda tangan kartu utama sehingga administrator sistem dengan akses SSH root ke host aplikasi pun tidak dapat mengekstrak byte kunci mentah. Mengapa HSM FIPS 140-3 Level 3 memenuhi syarat ini sementara pengelola rahasia standar gagal?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Cryptographic Module & Key Custody Boundaries | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Secrets managers only support symmetric MD5 hashes and cannot store RSA keys. | **ID:** Pengelola rahasia hanya mendukung hash MD5 simetris dan tak bisa menyimpan kunci RSA.
  - _Rationale EN_: Secrets managers can store RSA keys as strings, but they hand the plaintext key back to callers.
  - _Rationale ID_: Pengelola rahasia dapat menyimpan kunci RSA, namun ia mengembalikan kunci mentahnya ke pemanggil.
- [   ] `opt_1`: **EN:** HSMs eliminate the need for any authentication or API authorization before signing. | **ID:** HSM menghapus kebutuhan autentikasi atau otorisasi API sebelum penandatanganan.
  - _Rationale EN_: HSMs strictly enforce operator/role authentication and usage policies.
  - _Rationale ID_: HSM tetap menegakkan autentikasi peran dan kebijakan penggunaan secara ketat.
- [KEY] `opt_2`: **EN:** HSMs execute signing inside tamper-resistant hardware; raw keys never export to host RAM. | **ID:** HSM mengeksekusi penandatanganan di dalam perangkat keras anti-rusak; kunci aman.
  - _Rationale EN_: Correct: Secrets managers hand plaintext keys to the app, whereas HSMs keep non-exportable keys inside physical security boundaries.
  - _Rationale ID_: Benar: Pengelola rahasia menyerahkan kunci teks biasa ke aplikasi, sedangkan HSM menjaga kunci tak terekspor di dalam modul.
- [   ] `opt_3`: **EN:** HSMs store private keys in Base64 inside `/etc/shadow` with 0600 permissions. | **ID:** HSM menyimpan kunci privat dalam Base64 di `/etc/shadow` dengan izin 0600.
  - _Rationale EN_: Root SSH users can read `/etc/shadow`; HSMs use dedicated hardware crypto processors.
  - _Rationale ID_: Pengguna root SSH bisa membaca `/etc/shadow`; HSM memakai prosesor kripto perangkat keras khusus.

- **Explanation (EN)**: A secrets manager is an encrypted key-value store that delivers the secret key into application memory. An HSM generates and holds non-exportable keys inside tamper-evident/tamper-responsive hardware and returns only signatures or wrapped DEKs.
- **Explanation (ID)**: Pengelola rahasia hanyalah penyimpanan nilai-kunci terenkripsi yang mengirim kunci ke memori aplikasi. HSM menghasilkan dan menyimpan kunci non-ekspor di dalam perangkat keras anti-rusak serta hanya mengembalikan hasil tanda tangan atau DEK terbungkus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0043 — crypto_custody | L2 (Evaluate / conceptual)

- **EN Stem**: To back up a 256-bit disaster-recovery key across two executives, a manager proposes giving the first 128 bits to the CFO and the last 128 bits to the CTO. Why is Shamir’s Secret Sharing (e.g., 2-of-3) far superior to naive bit-slicing?
- **ID Stem**: Untuk mencadangkan kunci pemulihan bencana 256-bit kepada dua eksekutif, seorang manajer mengusulkan memberi 128 bit pertama ke CFO dan 128 bit terakhir ke CTO. Mengapa Shamir’s Secret Sharing (mis. 2-dari-3) jauh lebih unggul daripada pemotongan bit naif?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 — Split-Knowledge & Quorum Key Recovery | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Naive bit-slicing automatically converts AES-256 into 3DES-ECB. | **ID:** Pemotongan bit naif otomatis mengubah AES-256 menjadi 3DES-ECB.
  - _Rationale EN_: Bit-slicing weakens key entropy by half per share, without changing cipher algorithms.
  - _Rationale ID_: Pemotongan bit mengurangi entropi kunci hingga separuh per bagian tanpa mengubah algoritma cipher.
- [   ] `opt_1`: **EN:** Shamir’s Secret Sharing allows any 1 share alone to reconstruct the full 256-bit key. | **ID:** Shamir’s Secret Sharing membiarkan 1 bagian saja memulihkan kunci 256-bit penuh.
  - _Rationale EN_: A 1-of-N scheme would have zero quorum protection; M-of-N requires at least M shares.
  - _Rationale ID_: Skema 1-dari-N tidak memiliki perlindungan kuorum; M-dari-N mewajibkan minimal M bagian.
- [   ] `opt_2`: **EN:** Shamir shares can only protect RSA-1024 keys and fail on 256-bit symmetric keys. | **ID:** Bagian Shamir hanya dapat melindungi kunci RSA-1024 dan gagal pada kunci simetris 256-bit.
  - _Rationale EN_: Shamir’s Secret Sharing operates over finite fields on any byte secret, including 256-bit keys.
  - _Rationale ID_: Shamir’s Secret Sharing bekerja di atas medan hingga pada rahasia byte apa pun termasuk kunci 256-bit.
- [KEY] `opt_3`: **EN:** Fewer than M Shamir shares leak zero bits of the secret and tolerate lost shares. | **ID:** Kurang dari M bagian Shamir tak membocorkan satu bit pun dan tahan kehilangan bagian.
  - _Rationale EN_: Correct: Polynomial interpolation gives information-theoretic secrecy for <M shares and availability if N-M shares are lost.
  - _Rationale ID_: Benar: Interpolasi polinomial memberi kerahasiaan sempurna untuk <M bagian serta toleransi kehilangan N-M bagian.

- **Explanation (EN)**: Cutting a 256-bit key into two 128-bit halves has zero fault tolerance if one person is unavailable and reduces brute-force resistance from 2^256 to 2^128 if one half leaks. Shamir M-of-N shares reveal zero information for <M shares and tolerate N-M lost shares.
- **Explanation (ID)**: Memotong kunci 256-bit menjadi dua bagian 128-bit tidak tahan kehilangan dan memangkas ketahanan brute-force jika satu bagian bocor. Bagian Shamir M-dari-N tidak membocorkan informasi apa pun untuk <M bagian sekaligus tahan kehilangan N-M bagian.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0044 — crypto_custody | L2 (Apply / situational_judgment)

- **EN Stem**: To simplify integration testing, a QA engineer copies the production JWT signing key and production database encryption key into the staging Kubernetes cluster. Why does security policy strictly prohibit sharing cryptographic keys across environments?
- **ID Stem**: Demi mempermudah uji integrasi, seorang insinyur QA menyalin kunci penandatangan JWT produksi dan kunci enkripsi basis data produksi ke kluster Kubernetes staging. Mengapa kebijakan keamanan melarang keras berbagi kunci kriptografis antar-lingkungan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 — Key Usage & Environment Separation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Non-prod breaches or debug logs then compromise prod data and forge prod tokens. | **ID:** Kebocoran lingkungan non-produksi atau log debug langsung membocorkan data produksi.
  - _Rationale EN_: Correct: Staging environments have broader developer access and verbose logging, exposing production trust if keys are shared.
  - _Rationale ID_: Benar: Lingkungan staging memiliki akses pengembang lebih luas dan log rinci yang membahayakan produksi jika kunci sama.
- [   ] `opt_1`: **EN:** Staging CPUs run slower clock speeds that corrupt AES-GCM authentication tags. | **ID:** CPU staging berjalan pada kecepatan lebih rendah yang merusak tag autentikasi AES-GCM.
  - _Rationale EN_: CPU clock speed does not alter deterministic cryptographic outputs.
  - _Rationale ID_: Kecepatan clock CPU tidak mengubah hasil matematis kriptografi.
- [   ] `opt_2`: **EN:** Kubernetes namespaces automatically revoke TLS certificates if two clusters share an HMAC key. | **ID:** Namespace Kubernetes otomatis mencabut sertifikat TLS jika dua kluster berbagi kunci HMAC.
  - _Rationale EN_: Kubernetes has no automated cross-cluster HMAC collision detector.
  - _Rationale ID_: Kubernetes tidak memiliki pendeteksi otomatis kunci HMAC lintas kluster.
- [   ] `opt_3`: **EN:** Sharing keys across clusters forces all JWTs to switch from RS256 to plaintext. | **ID:** Berbagi kunci lintas kluster memaksa semua JWT berubah dari RS256 ke teks biasa.
  - _Rationale EN_: The algorithm stays RS256; the vulnerability is cross-environment key exposure and token replay.
  - _Rationale ID_: Algoritmanya tetap RS256; kerentanannya adalah paparan kunci dan pemutaran ulang token lintas lingkungan.

- **Explanation (EN)**: A cryptographic boundary is only as strong as the least-protected environment holding the key. Staging and dev clusters typically have laxer access controls, debug dumps, and developer SSH access—sharing prod keys there undermines production custody.
- **Explanation (ID)**: Batas keamanan kunci hanya sekuat lingkungan terlemah yang menyimpannya. Kluster staging biasanya memiliki akses pengembang lebih longgar dan log debug, sehingga berbagi kunci produksi di sana langsung membahayakan sistem produksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0045 — crypto_custody | L2 (Apply / situational_judgment)

- **EN Stem**: A developer accidentally pushes an active production X.509 private key and an API HMAC secret to a public GitHub repository, then deletes the commit locally and force-pushes 10 minutes later. What is the first mandatory cryptographic response?
- **ID Stem**: Seorang pengembang tak sengaja mendorong kunci privat X.509 produksi aktif dan rahasia HMAC API ke repositori GitHub publik, lalu menghapus komit tersebut secara lokal dan melakukan force-push 10 menit kemudian. Apa respons kriptografis wajib pertama?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 — Compromise Recovery & Revocation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Re-issue a new X.509 certificate using the exact same private key pair. | **ID:** Terbitkan ulang sertifikat X.509 baru memakai pasangan kunci privat yang sama persis.
  - _Rationale EN_: Re-issuing with the same compromised private key leaves the attacker able to impersonate the server.
  - _Rationale ID_: Menerbitkan ulang dengan kunci privat yang sama tetap membiarkan penyerang menyamar sebagai server.
- [KEY] `opt_1`: **EN:** Treat both keys as permanently compromised; revoke the cert and rotate the HMAC key. | **ID:** Anggap kedua kunci kompromi permanen; cabut sertifikat dan putar kunci HMAC.
  - _Rationale EN_: Correct: Public Git scrapers harvest secrets in seconds; force-pushing never guarantees erasure, so revocation and rotation are mandatory.
  - _Rationale ID_: Benar: Scraper Git publik menyalin rahasia dalam hitungan detik; force-push tidak menjamin penghapusan sehingga pencabutan wajib dilakukan.
- [   ] `opt_2`: **EN:** Wait 30 days to see if any unauthorized API calls appear in billing logs first. | **ID:** Tunggu 30 hari untuk melihat apakah ada panggilan API tak sah di log tagihan terlebih dulu.
  - _Rationale EN_: Waiting 30 days leaves an active public private key exposed for MitM and API forgery.
  - _Rationale ID_: Menunggu 30 hari membiarkan kunci privat terbuka untuk serangan MitM dan pemalsuan API.
- [   ] `opt_3`: **EN:** Run `git gc --prune=now` locally so GitHub’s CDN forgets the old commit. | **ID:** Jalankan `git gc --prune=now` secara lokal agar CDN GitHub melupakan komit lama.
  - _Rationale EN_: Local garbage collection has zero effect on external scrapers, forks, or cached GitHub objects.
  - _Rationale ID_: Pembersihan Git lokal tidak memengaruhi scraper eksternal maupun salinan yang sudah terunduh.

- **Explanation (EN)**: Automated bots scan public repositories continuously and capture exposed keys within seconds. Force-pushing cannot recall scraped copies; you must generate a brand-new keypair, revoke the leaked certificate, and rotate the HMAC secret immediately.
- **Explanation (ID)**: Bot otomatis memindai repositori publik terus-menerus dalam hitungan detik. Force-push tidak dapat menarik kembali salinan yang sudah tersalin; Anda harus membuat pasangan kunci baru, mencabut sertifikat bocor, dan memutar rahasia HMAC segera.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0046 — crypto_custody | L1 (Understand / conceptual)

- **EN Stem**: An engineering team proposes reusing a single RSA-3072 keypair for both decrypting incoming partner payloads and signing outgoing legal receipts to reduce HSM slot fees. Why does NIST SP 800-57 prohibit using the same keypair for both decryption and digital signatures?
- **ID Stem**: Sebuah tim rekayasa mengusulkan memakai ulang satu pasangan kunci RSA-3072 untuk mendekripsi muatan mitra sekaligus menandatangani kuitansi hukum keluar demi menghemat slot HSM. Mengapa NIST SP 800-57 melarang pemakaian satu pasangan kunci untuk dekripsi sekaligus tanda tangan digital?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 — Limiting Key Usage to a Single Purpose | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** NIST SP 800-57 forbids RSA keys from ever being stored inside hardware HSMs. | **ID:** NIST SP 800-57 melarang kunci RSA disimpan di dalam perangkat keras HSM.
  - _Rationale EN_: NIST strongly encourages storing sensitive keys inside validated HSMs.
  - _Rationale ID_: NIST justru menganjurkan penyimpanan kunci sensitif di dalam HSM tervalidasi.
- [   ] `opt_1`: **EN:** Decryption keys must always use 64-bit DES while signing keys use RSA. | **ID:** Kunci dekripsi harus selalu memakai DES 64-bit sementara kunci tanda tangan memakai RSA.
  - _Rationale EN_: DES is obsolete; encryption and signing simply need separate dedicated keys.
  - _Rationale ID_: DES sudah usang; enkripsi dan penandatanganan cukup memakai kunci terpisah.
- [KEY] `opt_2`: **EN:** Cross-purpose RSA reuse turns a decryption oracle into a signing oracle. | **ID:** Pemakaian lintas-fungsi RSA mengubah oracle dekripsi menjadi penanda tangan.
  - _Rationale EN_: Correct: Mathematically, RSA decryption and signing both compute `m^d mod N`, enabling cross-protocol oracle abuse.
  - _Rationale ID_: Benar: Secara matematis dekripsi dan penandatanganan RSA sama-sama menghitung `m^d mod N` sehingga rawan penyalahgunaan lintas protokol.
- [   ] `opt_3`: **EN:** HSMs physically burn out if one RSA key signs more than 100 messages. | **ID:** HSM rusak secara fisik jika satu kunci RSA menandatangani lebih dari 100 pesan.
  - _Rationale EN_: HSMs handle millions of operations; the prohibition is mathematical cross-protocol oracle risk.
  - _Rationale ID_: HSM menangani jutaan operasi; larangannya berasal dari risiko oracle lintas protokol.

- **Explanation (EN)**: NIST SP 800-57 mandates key usage separation (enforced via X.509 KeyUsage extensions and HSM key attributes). Because textbook RSA decryption and signing share the same modular exponentiation `x^d mod N`, an attacker who can submit ciphertexts for decryption can trick the key into signing arbitrary hashes.
- **Explanation (ID)**: NIST SP 800-57 mewajibkan pemisahan fungsi kunci. Karena dekripsi dan penandatanganan RSA sama-sama menjalankan eksponensiasi modular `x^d mod N`, penyerang dapat memanfaatkan layanan dekripsi untuk memalsukan tanda tangan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0047 — crypto_custody | L2 (Apply / quantitative)

- **EN Stem**: A telemetry ingest service encrypts 200 million messages per day using AES-256-GCM with random 96-bit IVs under a single active key. To stay strictly below NIST’s 2^32 (~4.295 billion) encryptions-per-key limit, at least how often must the service rotate its active encryption key?
- **ID Stem**: Sebuah layanan telemetri mengenkripsi 200 juta pesan per hari memakai AES-256-GCM dengan IV acak 96-bit di bawah satu kunci aktif. Agar tetap di bawah batas NIST 2^32 (~4,295 miliar) enkripsi per kunci, paling lama berapa hari sekali layanan harus memutar kunci aktifnya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 — Usage-Volume Cryptoperiods | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Every 365 days | **ID:** Setiap 365 hari
  - _Rationale EN_: 365 days × 200M/day = 73 billion messages, exceeding 2^32 by 17×.
  - _Rationale ID_: 365 hari × 200 juta/hari = 73 miliar pesan, melampaui batas 2^32 hingga 17 kali lipat.
- [   ] `opt_1`: **EN:** Every 90 days | **ID:** Setiap 90 hari
  - _Rationale EN_: 90 days × 200M/day = 18 billion messages, over 4× above the 2^32 limit.
  - _Rationale ID_: 90 hari × 200 juta/hari = 18 miliar pesan, lebih dari 4 kali lipat batas 2^32.
- [   ] `opt_2`: **EN:** Every 2 hours | **ID:** Setiap 2 jam
  - _Rationale EN_: 2 hours handles only ~16.7M messages, over-rotating by 250×.
  - _Rationale ID_: 2 jam hanya memproses ~16,7 juta pesan, terlalu sering hingga 250 kali lipat.
- [KEY] `opt_3`: **EN:** Every 21 days or less | **ID:** Setiap 21 hari atau kurang
  - _Rationale EN_: Correct: 4,294,967,296 / 200,000,000 ≈ 21.47 days, so rotating every 21 days (or weekly/biweekly) stays safely below 2^32.
  - _Rationale ID_: Benar: 4.294.967.296 / 200.000.000 ≈ 21,47 hari, sehingga rotasi setiap 21 hari atau kurang tetap aman.

- **Explanation (EN)**: Dividing the 2^32 (~4.295 billion) random-IV invocation budget by 200 million messages/day gives 21.47 days. Rotating every 21 days or less (e.g., weekly or every 14 days) keeps collision probability safely within NIST bounds.
- **Explanation (ID)**: Membagi anggaran 2^32 (~4,295 miliar) pesan dengan 200 juta pesan/hari menghasilkan 21,47 hari. Memutar kunci setiap 21 hari atau kurang menjaga peluang tabrakan IV tetap aman.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0048 — crypto_custody | L2 (Apply / conceptual)

- **EN Stem**: A C/Rust cryptographic daemon decrypts a sensitive key into a heap buffer, uses it, and calls `free()` without wiping the buffer, while the host has disk swap enabled. Why can that key still be recovered hours later?
- **ID Stem**: Sebuah daemon kriptografis C/Rust mendekripsi kunci sensitif ke penyangga heap, memakainya, lalu memanggil `free()` tanpa menghapus isi penyangga, sementara host mengaktifkan swap disk. Mengapa kunci tersebut masih bisa dipulihkan berjam-jam kemudian?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Key Zeroization & Memory Protection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** `free()` leaves key bytes in RAM or swap; lock pages and explicitly zeroize memory. | **ID:** `free()` menyisakan byte kunci di RAM atau swap; kunci halaman dan nolkan memori secara eksplisit.
  - _Rationale EN_: Correct: Memory must be pinned (`mlock`) against swap and wiped with compiler-safe zeroization (`explicit_bzero` / `zeroize`).
  - _Rationale ID_: Benar: Memori harus dikunci (`mlock`) agar tidak masuk ke swap dan dibersihkan dengan fungsi zeroize anti-optimasi.
- [   ] `opt_1`: **EN:** `free()` automatically encrypts freed heap pages using the CPU’s L1 cache. | **ID:** `free()` otomatis mengenkripsi halaman heap yang dibebaskan memakai cache L1 CPU.
  - _Rationale EN_: `free()` simply marks heap blocks available without encrypting or wiping them.
  - _Rationale ID_: `free()` hanya menandai blok heap tersedia kembali tanpa mengenkripsi atau menghapus isinya.
- [   ] `opt_2`: **EN:** Disk swap partitions only store executable binaries and never heap buffers. | **ID:** Partisi swap disk hanya menyimpan biner eksekusi dan tidak pernah menyimpan penyangga heap.
  - _Rationale EN_: Anonymous heap pages are prime candidates for OS paging to disk swap.
  - _Rationale ID_: Halaman heap anonim justru paling sering dipindahkan sistem operasi ke partisi swap.
- [   ] `opt_3`: **EN:** Standard `memset()` before `free()` is guaranteed never to be optimized away by compilers. | **ID:** Fungsi `memset()` standar sebelum `free()` dijamin tidak pernah dihapus oleh kompiler.
  - _Rationale EN_: Optimizing compilers routinely remove dead `memset()` calls right before `free()` unless explicit zeroization intrinsics are used.
  - _Rationale ID_: Kompiler modern sering menghapus panggilan `memset()` tepat sebelum `free()` sebagai dead-store elimination.

- **Explanation (EN)**: Calling `free()` leaves secret bytes intact in RAM, core dumps, or swap files. High-assurance crypto software pins secret memory with `mlock()`/`VirtualLock()` and wipes buffers using compiler-resistant primitives (`explicit_bzero`, `sodium_memzero`, or Rust `zeroize`).
- **Explanation (ID)**: Memanggil `free()` membiarkan byte rahasia tetap utuh di RAM, core dump, atau berkas swap. Perangkat lunak kripto aman mengunci memori dari swap (`mlock`) dan menghapusnya dengan primitif anti-optimasi kompiler.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0049 — crypto_custody | L3 (Analyze / situational_judgment)

- **EN Stem**: An API verifies RS256 JWTs by reading the `alg` header from the incoming token and passing its public RSA key as the verification key to a generic JWT library. How can an attacker forge an arbitrary admin JWT without knowing the RSA private key?
- **ID Stem**: Sebuah API memverifikasi JWT RS256 dengan membaca header `alg` dari token yang masuk dan meneruskan kunci publik RSA-nya sebagai kunci verifikasi ke pustaka JWT generik. Bagaimana penyerang dapat memalsukan JWT admin tanpa mengetahui kunci privat RSA?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-IETF-RFC-SEC` — IETF Security RFCs (RFC 3227 Evidence, RFC 4301 IPsec, RFC 6749 OAuth 2.0, RFC 7489 DMARC, RFC 8446 TLS 1.3) (Section: Cryptographic Algorithm Pinning & Downgrade Prevention | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove the `exp` claim so the public RSA key converts into a private key. | **ID:** Hapus klaim `exp` agar kunci publik RSA berubah menjadi kunci privat.
  - _Rationale EN_: Removing `exp` does not convert a public key into a private key.
  - _Rationale ID_: Menghapus klaim `exp` tidak mengubah kunci publik menjadi kunci privat.
- [KEY] `opt_1`: **EN:** Use alg=HS256 with the RSA public key as HMAC secret; pin alg server-side. | **ID:** Set alg=HS256 memakai kunci publik RSA sebagai rahasia; kunci alg di server.
  - _Rationale EN_: Correct: Algorithm confusion tricks the verifier into treating the public RSA key as a symmetric HMAC secret; always enforce expected `alg`.
  - _Rationale ID_: Benar: Kebingungan algoritma membuat verifikator memakai kunci publik RSA sebagai rahasia HMAC; selalu tetapkan `alg` di sisi server.
- [   ] `opt_2`: **EN:** Set `alg` to AES-GCM so the verifier decrypts the payload into admin claims. | **ID:** Ubah `alg` ke AES-GCM agar verifikator mendekripsi muatan menjadi klaim admin.
  - _Rationale EN_: JWS signature verifiers do not accept symmetric AEAD ciphers as `alg`.
  - _Rationale ID_: Verifikator tanda tangan JWS tidak menerima cipher AEAD sebagai algoritma tanda tangan.
- [   ] `opt_3`: **EN:** Truncate the JWT signature to 4 bytes so RSA verification always returns true. | **ID:** Potong tanda tangan JWT menjadi 4 byte agar verifikasi RSA selalu bernilai benar.
  - _Rationale EN_: Truncated RSA signatures fail padding and modulus length checks.
  - _Rationale ID_: Tanda tangan RSA yang terpotong langsung gagal pada pemeriksaan panjang modulus.

- **Explanation (EN)**: Never let an untrusted token header dictate the cryptographic verification algorithm. Pinning the expected algorithm (`algorithms: ["RS256"]` or `"EdDSA"`) on the server blocks both `alg: none` and RS256-to-HS256 key-confusion attacks.
- **Explanation (ID)**: Jangan pernah membiarkan header token yang tidak tepercaya menentukan algoritma verifikasi kriptografis. Mengunci algoritma yang diharapkan di sisi server mencegah serangan `alg: none` maupun kebingungan kunci RS256 ke HS256.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## CRYPTOGRAPHY-0050 — crypto_custody | L1 (Understand / conceptual)

- **EN Stem**: An architect reviews a new encrypted document format that writes raw ciphertext bytes to disk with no metadata header, hardcoding AES-128-CBC and a single static key in application code. Why does this violate crypto-agility, and what minimal header fields fix it?
- **ID Stem**: Seorang arsitek meninjau format dokumen terenkripsi baru yang menulis byte cipherteks mentah ke cakram tanpa header metadata, mengunci AES-128-CBC dan satu kunci statis di dalam kode aplikasi. Mengapa hal ini melanggar crypto-agility dan kolom header minimal apa yang memperbaikinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: SP 800-57 — Cryptographic Agility & Metadata | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hardcode two different AES-CBC keys and try both on every read without headers. | **ID:** Kunci dua kunci AES-CBC berbeda di kode lalu coba keduanya tiap membaca tanpa header.
  - _Rationale EN_: Trial-and-error decryption fails to scale across rotations or cipher upgrades and risks oracle leaks.
  - _Rationale ID_: Dekripsi coba-coba tidak berskala untuk rotasi berkali-kali atau pembaruan algoritma.
- [   ] `opt_1`: **EN:** Remove all nonces so every file header stays exactly zero bytes long. | **ID:** Hapus seluruh nonce agar tiap header berkas tetap berukuran nol byte.
  - _Rationale EN_: Removing nonces breaks semantic security and AEAD guarantees.
  - _Rationale ID_: Menghapus nonce merusak keamanan semantik dan jaminan AEAD.
- [KEY] `opt_2`: **EN:** Include a versioned key ID (kid) and algorithm ID so keys rotate cleanly. | **ID:** Sertakan ID kunci berversi (kid) dan ID algoritma agar rotasi kunci mulus.
  - _Rationale EN_: Correct: Explicit `kid` and algorithm/version headers allow old and new ciphertexts to coexist during migrations.
  - _Rationale ID_: Benar: Header `kid` dan versi algoritma memungkinkan cipherteks lama dan baru hidup berdampingan saat migrasi.
- [   ] `opt_3`: **EN:** Embed the raw plaintext AES key inside the first 16 bytes of every file. | **ID:** Sematkan kunci AES teks biasa mentah di dalam 16 byte pertama tiap berkas.
  - _Rationale EN_: Embedding the plaintext key exposes every encrypted document to anyone reading the file.
  - _Rationale ID_: Menyematkan kunci teks biasa membuka seluruh isi dokumen kepada siapa saja.

- **Explanation (EN)**: Crypto-agility requires separating data format from hardcoded algorithms and keys. Prefixing ciphertexts with a format version, algorithm suite ID, and key identifier (`kid` or wrapped DEK) enables seamless key rotation and post-quantum upgrades without breaking existing data.
- **Explanation (ID)**: Crypto-agility mewajibkan pemisahan format data dari algoritma dan kunci yang dikunci mati di kode. Menyertakan versi format, ID algoritma, dan `kid` memungkinkan rotasi kunci serta migrasi algoritma berjalan mulus tanpa merusak data lama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

