# SME Offline Review Sheet — BLOCKCHAIN (v1.3.0)

- **Generated**: `2026-12-24T06:45:22.325Z`
- **Package Version**: `v1.3.0`
- **Package SHA-256**: `edca453616e5b90fd64df1c920fd283384df71293d0e3129d9abc93ae963ea78`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## BLOCKCHAIN-0001 — ledger_crypto | L1 (Understand / conceptual)

- **EN Stem**: An enterprise auditor inspects a permissioned ledger and asks why modifying a settled transaction from six months ago cannot go unnoticed by verifying nodes. What mechanism guarantees this tamper evidence?
- **ID Stem**: Seorang auditor perusahaan memeriksa buku besar berizin dan menanyakan mengapa perubahan transaksi enam bulan lalu tidak mungkin luput dari deteksi node verifikator. Mekanisme apa yang menjamin bukti perusakan ini?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Cryptographic Hash Functions & Blocks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Miners digitally sign every past block again whenever a new block is appended. | **ID:** Penambang menandatangani ulang seluruh blok lama setiap kali blok baru ditambahkan.
  - _Rationale EN_: Re-signing all past blocks is unnecessary and infeasible; hash pointers already commit to the full history.
  - _Rationale ID_: Penandatanganan ulang blok lama tidak efisien dan tidak diperlukan karena pointer hash sudah mengikat seluruh riwayat.
- [KEY] `opt_1`: **EN:** Each block header embeds the prior hash, breaking all later links if altered. | **ID:** Setiap header blok menyimpan hash blok sebelumnya, memutus rantai jika diubah.
  - _Rationale EN_: Correct: Hash chaining links every block header to its predecessor, so altering past data invalidates all following headers.
  - _Rationale ID_: Benar: Rantai hash menautkan tiap header blok ke pendahulunya sehingga perubahan data lama merusak semua header berikutnya.
- [   ] `opt_2`: **EN:** Every node encrypts historical transactions with a shared symmetric AES key. | **ID:** Setiap node mengenkripsi transaksi historis memakai kunci simetris AES bersama.
  - _Rationale EN_: Encryption protects confidentiality rather than structural tamper evidence across public or shared ledgers.
  - _Rationale ID_: Enkripsi menjaga kerahasiaan, bukan integritas struktural rantai blok terhadap modifikasi.
- [   ] `opt_3`: **EN:** Old blocks are archived in read-only SQL tables with database triggers. | **ID:** Blok lama diarsipkan ke tabel SQL baca-saja dengan pemicu basis data.
  - _Rationale EN_: SQL triggers are administrative controls in centralized databases, not cryptographic blockchain immutability.
  - _Rationale ID_: Pemicu SQL adalah kontrol administratif basis data terpusat, bukan imutabilitas kriptografis blockchain.

- **Explanation (EN)**: Block headers include the cryptographic hash of the previous block header. Because collision-resistant hashes change unpredictably on any input modification, tampering with an older block invalidates every subsequent block hash.
- **Explanation (ID)**: Header blok memuat hash kriptografis dari header blok sebelumnya. Karena hash tahan-tabrakan berubah total bila input diubah, manipulasi blok lama langsung menggagalkan validasi seluruh blok setelahnya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0002 — ledger_crypto | L2 (Apply / situational_judgment)

- **EN Stem**: A mobile wallet operates over a low-bandwidth cellular connection and needs to confirm that a specific payment was included in a block containing thousands of transactions. How does it verify inclusion without downloading the entire block?
- **ID Stem**: Sebuah dompet seluler beroperasi pada jaringan seluler berkapasitas rendah dan harus memastikan suatu pembayaran masuk dalam blok berisi ribuan transaksi. Bagaimana dompet memverifikasi inklusi tanpa mengunduh seluruh isi blok?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Merkle Trees & Lightweight Verification | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Query a single full node for a boolean yes-or-no flag without cryptographic proof. | **ID:** Tanyakan status ya atau tidak ke satu node penuh tanpa bukti kriptografis.
  - _Rationale EN_: Trusting an unverified boolean response defeats trust-minimized verification.
  - _Rationale ID_: Mempercayai jawaban boolean tanpa bukti kriptografis menghilangkan jaminan verifikasi.
- [   ] `opt_1`: **EN:** Re-execute every smart contract in the prior ten blocks locally on the phone. | **ID:** Eksekusi ulang semua kontrak pintar pada sepuluh blok sebelumnya di ponsel.
  - _Rationale EN_: Re-executing blocks requires full block data and heavy compute, contradicting light-client design.
  - _Rationale ID_: Mengeksekusi ulang blok membutuhkan seluruh data blok dan komputasi besar, bertentangan dengan klien ringan.
- [KEY] `opt_2`: **EN:** Request the Merkle branch sibling hashes and verify against the block header root. | **ID:** Minta cabang hash saudara Merkle lalu verifikasi terhadap akar di header blok.
  - _Rationale EN_: Correct: Light clients (SPV) recompute the Merkle root from the transaction hash and log2(N) sibling hashes.
  - _Rationale ID_: Benar: Klien ringan (SPV) menghitung ulang akar Merkle dari hash transaksi dan log2(N) hash saudara.
- [   ] `opt_3`: **EN:** Download only the first and last transactions of the block to bracket timestamps. | **ID:** Unduh transaksi pertama dan terakhir pada blok untuk memeriksa rentang waktu.
  - _Rationale EN_: Bracketing timestamps does not prove a specific transaction exists inside the block.
  - _Rationale ID_: Memeriksa stempel waktu awal dan akhir tidak membuktikan keberadaan suatu transaksi di dalam blok.

- **Explanation (EN)**: Merkle trees summarize all transactions in a block into a single Merkle root stored in the block header. A light client only needs the transaction and the sibling hashes along its path to reconstruct and match the root.
- **Explanation (ID)**: Pohon Merkle merangkum seluruh transaksi dalam blok menjadi satu akar Merkle di header blok. Klien ringan cukup meminta transaksi terkait dan hash saudara di jalurnya untuk mencocokkan akar tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0003 — ledger_crypto | L2 (Apply / quantitative)

- **EN Stem**: A Layer-1 block packages exactly 4,096 transactions into a balanced binary Merkle tree. How many sibling hashes must a full node send to a light client to prove a single transaction is included in that block?
- **ID Stem**: Sebuah blok Layer-1 mengemas tepat 4.096 transaksi ke dalam pohon Merkle biner seimbang. Berapa banyak hash saudara yang harus dikirim node penuh ke klien ringan untuk membuktikan inklusi satu transaksi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Merkle Trees | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 64 sibling hashes | **ID:** 64 hash saudara
  - _Rationale EN_: 64 equals sqrt(4,096), not log2(4,096).
  - _Rationale ID_: 64 merupakan akar kuadrat dari 4.096, bukan log2(4.096).
- [   ] `opt_1`: **EN:** 2,048 sibling hashes | **ID:** 2.048 hash saudara
  - _Rationale EN_: 2,048 is N/2, which would send half the block rather than a logarithmic proof.
  - _Rationale ID_: 2.048 adalah N/2 yang berarti mengirim separuh blok, bukan bukti logaritmik.
- [   ] `opt_2`: **EN:** 13 sibling hashes | **ID:** 13 hash saudara
  - _Rationale EN_: 13 overcounts by one; the root itself is already in the block header.
  - _Rationale ID_: 13 kelebihan satu tingkat karena akar Merkle sudah ada di header blok.
- [KEY] `opt_3`: **EN:** 12 sibling hashes | **ID:** 12 hash saudara
  - _Rationale EN_: Correct: log2(4,096) = 12 levels, so one sibling hash per level is needed.
  - _Rationale ID_: Benar: log2(4.096) = 12 tingkat, sehingga dibutuhkan satu hash saudara per tingkat.

- **Explanation (EN)**: In a binary Merkle tree of N = 4,096 = 2^12 transactions, the tree depth is 12. Reconstructing the Merkle root from one leaf requires exactly 12 sibling hashes.
- **Explanation (ID)**: Pada pohon Merkle biner berisi N = 4.096 = 2^12 transaksi, kedalaman pohon adalah 12. Merekonstruksi akar Merkle dari satu daun membutuhkan tepat 12 hash saudara.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0004 — ledger_crypto | L3 (Analyze / analytical)

- **EN Stem**: While auditing a custom hardware wallet firmware, a cryptographer discovers two distinct Bitcoin transactions signed by the same address that share the exact same r component in their ECDSA signatures. What is the immediate security consequence?
- **ID Stem**: Saat mengaudit firmware dompet perangkat keras kustom, seorang kriptografer menemukan dua transaksi Bitcoin berbeda dari alamat yang sama dengan nilai komponen r identik pada tanda tangan ECDSA-nya. Apa konsekuensi keamanan langsungnya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: ECDSA Ephemeral Per-Message Secret | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** An attacker can algebraically recover the private key from both signatures. | **ID:** Penyerang dapat memulihkan kunci privat secara aljabar dari kedua tanda tangan.
  - _Rationale EN_: Correct: Identical r values indicate ephemeral nonce k reuse, enabling direct private key extraction.
  - _Rationale ID_: Benar: Nilai r yang sama menandakan penggunaan ulang nonce k sehingga kunci privat dapat dihitung langsung.
- [   ] `opt_1`: **EN:** Miners will reject both transactions because r values must increase monotonically. | **ID:** Penambang akan menolak kedua transaksi karena nilai r harus naik secara monoton.
  - _Rationale EN_: ECDSA r values are random curve x-coordinates and have no monotonic ordering rule.
  - _Rationale ID_: Nilai r pada ECDSA adalah koordinat kurva acak dan tidak memiliki aturan urutan monoton.
- [   ] `opt_2`: **EN:** Only the first transaction settles while the second becomes permanently unspendable. | **ID:** Hanya transaksi pertama yang tuntas sementara transaksi kedua terkunci permanen.
  - _Rationale EN_: Both signatures may be valid on-chain, yet anyone observing them can steal all remaining funds.
  - _Rationale ID_: Kedua tanda tangan tetap sah di rantai, namun siapa pun yang mengamatinya dapat menguras seluruh dana.
- [   ] `opt_3`: **EN:** The public key hashes collide under SHA-256, forcing a soft fork. | **ID:** Hash kunci publik bertabrakan di SHA-256 sehingga memaksa soft fork.
  - _Rationale EN_: ECDSA nonce reuse is a signing-math flaw, not a SHA-256 hash collision.
  - _Rationale ID_: Penggunaan ulang nonce ECDSA adalah cacat matematis tanda tangan, bukan tabrakan hash SHA-256.

- **Explanation (EN)**: ECDSA signatures (r, s) depend on a per-signature random secret k. If k is reused for two different message hashes, solving the two linear equations for s1 and s2 reveals k and then the signer’s private key. Deterministic nonces (RFC 6979) prevent this.
- **Explanation (ID)**: Tanda tangan ECDSA (r, s) bergantung pada rahasia acak k per tanda tangan. Jika k dipakai ulang pada dua pesan berbeda, persamaan linear s1 dan s2 membocorkan k dan kunci privat penanda tangan. Nonce deterministik (RFC 6979) mencegah hal ini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0005 — ledger_crypto | L2 (Evaluate / conceptual)

- **EN Stem**: A PoS protocol team is selecting a signature scheme for embedded validator devices that occasionally boot with low-entropy random number generators. Why do they prefer Ed25519 (EdDSA) over standard randomized ECDSA?
- **ID Stem**: Sebuah tim protokol PoS memilih skema tanda tangan untuk perangkat validator tertanam yang terkadang boot dengan generator angka acak berentropi rendah. Mengapa mereka memilih Ed25519 (EdDSA) dibanding ECDSA acak standar?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Edwards-Curve Digital Signature Algorithm (EdDSA) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Ed25519 removes the need to store any private key material inside the validator. | **ID:** Ed25519 menghapus kebutuhan menyimpan materi kunci privat di dalam validator.
  - _Rationale EN_: Validators still must safeguard their private signing key; only the per-signature nonce RNG dependency is removed.
  - _Rationale ID_: Validator tetap harus menjaga kunci privat penanda tangan; hanya ketergantungan RNG per tanda tangan yang hilang.
- [KEY] `opt_1`: **EN:** Ed25519 derives nonces deterministically from key and message to prevent leaks. | **ID:** Ed25519 menurunkan nonce deterministik dari kunci dan pesan demi cegah bocor.
  - _Rationale EN_: Correct: Deterministic nonce generation in EdDSA prevents weak-RNG nonce reuse attacks.
  - _Rationale ID_: Benar: Pembuatan nonce deterministik pada EdDSA mencegah serangan penggunaan ulang nonce akibat RNG lemah.
- [   ] `opt_2`: **EN:** Ed25519 produces 2,048-bit quantum-resistant keys compatible with lattice KEMs. | **ID:** Ed25519 menghasilkan kunci tahan-kuantum 2.048-bit yang kompatibel dengan KEM kisi.
  - _Rationale EN_: Ed25519 is based on Curve25519 elliptic curve discrete logarithms and is not post-quantum.
  - _Rationale ID_: Ed25519 berbasis logaritma diskrit kurva eliptik Curve25519 dan tidak tahan komputer kuantum.
- [   ] `opt_3`: **EN:** Ed25519 encrypts transaction payloads natively without needing a symmetric cipher. | **ID:** Ed25519 mengenkripsi muatan transaksi secara bawaan tanpa cipher simetris.
  - _Rationale EN_: Ed25519 is a digital signature algorithm for authentication and integrity, not encryption.
  - _Rationale ID_: Ed25519 adalah algoritma tanda tangan digital untuk autentikasi dan integritas, bukan enkripsi.

- **Explanation (EN)**: FIPS 186-5 standardizes EdDSA (including Ed25519), which hashes the private key prefix and message to derive the signing nonce deterministically, eliminating catastrophic key exposure from faulty hardware RNGs.
- **Explanation (ID)**: FIPS 186-5 menstandarkan EdDSA (termasuk Ed25519) yang melakukan hash pada prefiks kunci privat dan pesan untuk membentuk nonce secara deterministik, sehingga kegagalan RNG perangkat keras tidak membocorkan kunci privat.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0006 — ledger_crypto | L3 (Analyze / analytical)

- **EN Stem**: A remittance service submits 20 concurrent payout transactions from a single hot wallet on an account-based blockchain, and all 19 subsequent transactions stall whenever transaction #1 is underpriced. How does a UTXO-based ledger avoid this specific bottleneck?
- **ID Stem**: Sebuah layanan remitansi mengirim 20 transaksi pembayaran serentak dari satu dompet panas di blockchain berbasis akun, lalu 19 transaksi berikutnya tertahan saat transaksi #1 kekurangan biaya. Bagaimana buku besar berbasis UTXO menghindari sumbatan ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Transactions & Ledger State Models | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** UTXO ledgers overwrite a mutable global balance table using optimistic SQL locks. | **ID:** Buku besar UTXO menimpa tabel saldo global yang dapat diubah dengan kunci SQL optimistik.
  - _Rationale EN_: UTXO ledgers do not maintain mutable account balance tables; they track discrete unspent outputs.
  - _Rationale ID_: Buku besar UTXO tidak memakai tabel saldo akun yang ditimpa, melainkan melacak output belum terpakai.
- [   ] `opt_1`: **EN:** UTXO wallets reuse the exact same output twice so miners pick the highest-fee copy. | **ID:** Dompet UTXO membelanjakan output yang sama persis dua kali agar penambang memilih yang tertinggi.
  - _Rationale EN_: Spending the same UTXO twice is a double-spend conflict where only one transaction can confirm.
  - _Rationale ID_: Membelanjakan UTXO yang sama dua kali adalah konflik double-spend yang hanya meloloskan satu transaksi.
- [KEY] `opt_2`: **EN:** Independent UTXOs can be spent in parallel without a single per-account nonce queue. | **ID:** UTXO independen dapat dibelanjakan paralel tanpa antrean nonce tunggal per akun.
  - _Rationale EN_: Correct: Each UTXO is consumed atomically by reference, avoiding sequential account-nonce head-of-line blocking.
  - _Rationale ID_: Benar: Tiap UTXO dibelanjakan secara terpisah sehingga bebas dari antrean berurutan nonce akun.
- [   ] `opt_3`: **EN:** UTXO chains automatically waive transaction fees for hot wallets with over ten outputs. | **ID:** Rantai UTXO otomatis membebaskan biaya transaksi bagi dompet panas dengan lebih dari sepuluh output.
  - _Rationale EN_: UTXO chains still require fees per transaction byte/weight; they do not waive fees for batching.
  - _Rationale ID_: Rantai UTXO tetap memungut biaya transaksi berdasarkan ukuran atau bobot, bukan menggratiskannya.

- **Explanation (EN)**: In account-based ledgers, transactions from one address must execute in strict sequential nonce order. In UTXO ledgers, a wallet holding multiple distinct UTXOs can spend them independently in parallel without nonce-gap blocking.
- **Explanation (ID)**: Pada buku besar berbasis akun, transaksi dari satu alamat harus dieksekusi berurutan sesuai nonce. Pada model UTXO, dompet dengan banyak UTXO terpisah dapat membelanjakannya secara paralel tanpa tertahan celah nonce.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0007 — ledger_crypto | L1 (Understand / conceptual)

- **EN Stem**: A security architect notices that a newly generated blockchain receiving address is a hashed digest of the public key rather than the raw ECDSA public key itself. Besides shorter address formatting, what cryptographic advantage does this provide before funds are spent?
- **ID Stem**: Seorang arsitek keamanan mencatat bahwa alamat penerima blockchain yang baru dibuat berupa ringkasan hash dari kunci publik, bukan kunci publik ECDSA mentah. Selain format lebih pendek, keunggulan kriptografis apa yang diberikan sebelum dana dibelanjakan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Public-Key Cryptography & Addresses | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Hashing the public key allows anyone to reconstruct the private key during recovery. | **ID:** Melakukan hash pada kunci publik memungkinkan siapa saja memulihkan kunci privat saat pemulihan.
  - _Rationale EN_: One-way cryptographic hashes cannot be inverted to recover either public or private keys.
  - _Rationale ID_: Hash satu arah tidak dapat dibalik untuk memulihkan kunci publik maupun kunci privat.
- [   ] `opt_1`: **EN:** It eliminates the need for digital signatures when transferring funds out of the address. | **ID:** Cara ini menghapus kebutuhan tanda tangan digital saat memindahkan dana keluar dari alamat.
  - _Rationale EN_: Spending from a hashed address still requires revealing the public key and providing a valid signature.
  - _Rationale ID_: Membelanjakan dana tetap mewajibkan pengungkapan kunci publik dan tanda tangan digital yang sah.
- [   ] `opt_2`: **EN:** It encrypts the transaction amount so block explorers display zero balances. | **ID:** Cara ini mengenkripsi nominal transaksi sehingga penjelajah blok menampilkan saldo nol.
  - _Rationale EN_: Address hashing does not hide transaction amounts on transparent ledgers.
  - _Rationale ID_: Hashing alamat tidak menyembunyikan nilai transaksi pada buku besar transparan.
- [KEY] `opt_3`: **EN:** The raw public key stays hidden until spend time, adding hash preimage defense. | **ID:** Kunci publik mentah tetap tersembunyi hingga dibelanjakan, memberi lapis preimage hash.
  - _Rationale EN_: Correct: Until a spend reveals the public key, an attacker cannot even run Shor’s or discrete-log attacks against it.
  - _Rationale ID_: Benar: Sebelum transaksi belanja mengungkap kunci publik, penyerang tidak memiliki kunci mentah untuk diserang.

- **Explanation (EN)**: Deriving addresses by hashing the public key keeps the raw public key off-chain until the owner signs a spending transaction, providing an extra preimage resistance barrier against potential elliptic-curve weaknesses.
- **Explanation (ID)**: Menurunkan alamat dengan meng-hash kunci publik menjaga kunci publik mentah tetap tersembunyi hingga pemilik menandatangani transaksi keluar, memberi pertahanan tambahan berupa ketahanan preimage.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0008 — ledger_crypto | L3 (Analyze / situational_judgment)

- **EN Stem**: A crypto exchange’s accounting team exports a non-hardened extended public key (xpub) to an external audit tool to monitor deposit addresses, and a separate bug leaks one child private key derived from that xpub. Why must the exchange treat the entire master seed tree as compromised?
- **ID Stem**: Tim akuntansi bursa kripto mengekspor kunci publik diperluas (xpub) non-hardened ke alat audit eksternal untuk memantau alamat setoran, lalu sebuah bug membocorkan satu kunci privat anak dari xpub tersebut. Mengapa bursa harus menganggap seluruh pohon benih utama telah kompromi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Asymmetric-Key Cryptography & Wallets | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Non-hardened child private key plus xpub reveals the parent private key. | **ID:** Kunci privat anak non-hardened bersama xpub mengungkap kunci privat induk.
  - _Rationale EN_: Correct: Non-hardened derivation uses additive scalar arithmetic, so xpub + child privkey exposes the parent privkey.
  - _Rationale ID_: Benar: Derivasi non-hardened memakai penjumlahan skalar sehingga xpub dan satu kunci privat anak mengungkap kunci privat induk.
- [   ] `opt_1`: **EN:** Every xpub embeds the 24-word mnemonic phrase inside its Base58 checksum. | **ID:** Setiap xpub menyematkan frasa mnemonik 24-kata di dalam checksum Base58-nya.
  - _Rationale EN_: An xpub contains a public key and chain code, never the mnemonic seed words.
  - _Rationale ID_: xpub hanya berisi kunci publik dan kode rantai, bukan kata-kata mnemonik.
- [   ] `opt_2`: **EN:** SHA-256 chain codes automatically broadcast child private keys to peer nodes. | **ID:** Kode rantai SHA-256 otomatis menyiarkan kunci privat anak ke node sejawat.
  - _Rationale EN_: Chain codes are never broadcast to the P2P network and do not leak keys by themselves.
  - _Rationale ID_: Kode rantai tidak disiarkan ke jaringan P2P dan tidak membocorkan kunci dengan sendirinya.
- [   ] `opt_3`: **EN:** All child addresses share the exact same private key in hierarchical wallets. | **ID:** Seluruh alamat anak memakai kunci privat yang sama persis pada dompet hierarkis.
  - _Rationale EN_: Each child index derives a distinct keypair; the vulnerability is specifically non-hardened parent recovery.
  - _Rationale ID_: Tiap indeks anak menurunkan pasangan kunci berbeda; kerentanannya khusus pada pemulihan induk non-hardened.

- **Explanation (EN)**: Non-hardened BIP-32 derivation adds a hash tweak to the parent key. If an attacker obtains both the parent xpub (chain code + parent pubkey) and one non-hardened child private key, they can subtract the tweak to recover the parent private key.
- **Explanation (ID)**: Derivasi BIP-32 non-hardened menambahkan nilai hash ke kunci induk. Jika penyerang memperoleh xpub induk dan satu kunci privat anak non-hardened, ia dapat membalikkan penambahan tersebut untuk memperoleh kunci privat induk.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0009 — ledger_crypto | L1 (Understand / conceptual)

- **EN Stem**: During a protocol design review, an engineer claims SHA-256 offers 256 bits of security against two attackers finding any pair of distinct transactions with identical hashes. Why is this security estimate overstated?
- **ID Stem**: Saat tinjauan desain protokol, seorang insinyur mengklaim SHA-256 memberi keamanan 256 bit terhadap dua pihak yang mencari pasangan transaksi berbeda dengan hash identik. Mengapa perkiraan keamanan ini terlalu tinggi?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-CRYPTO-SUITE` — NIST Cryptographic Standards: FIPS 197 (AES), FIPS 180-4 (SHA), FIPS 186-5 & SP 800-57 Key Management (Section: Secure Hash Standard (SHA-256 Security Strength) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Double-hashing with SHA-256 doubles the collision resistance to 512 bits. | **ID:** Hashing ganda SHA-256 menggandakan ketahanan tabrakan menjadi 512 bit.
  - _Rationale EN_: Applying SHA-256 twice still outputs 256 bits, so collision resistance remains 128 bits.
  - _Rationale ID_: Menerapkan SHA-256 dua kali tetap menghasilkan 256 bit sehingga ketahanan tabrakan tetap 128 bit.
- [KEY] `opt_1`: **EN:** Birthday-bound collision search reduces security to 128 bits, requiring 2^128 work. | **ID:** Pencarian tabrakan batas ulang tahun menurunkan keamanan ke 128 bit (2^128 kerja).
  - _Rationale EN_: Correct: Collision resistance of an n-bit hash is n/2 = 128 bits, whereas preimage resistance is 256 bits.
  - _Rationale ID_: Benar: Ketahanan tabrakan hash n-bit adalah n/2 = 128 bit, sedangkan ketahanan preimage 256 bit.
- [   ] `opt_2`: **EN:** SHA-256 truncates its internal state to 64 bits before outputting block hashes. | **ID:** SHA-256 memotong status internalnya menjadi 64 bit sebelum menghasilkan hash blok.
  - _Rationale EN_: SHA-256 outputs a full 256-bit digest without truncating to 64 bits.
  - _Rationale ID_: SHA-256 menghasilkan ringkasan penuh 256 bit tanpa pemotongan menjadi 64 bit.
- [   ] `opt_3`: **EN:** Preimage resistance is always weaker than collision resistance in Merkle-Damgard hashes. | **ID:** Ketahanan preimage selalu lebih lemah daripada ketahanan tabrakan pada hash Merkle-Damgard.
  - _Rationale EN_: Finding a specific preimage (2^256) is vastly harder than finding any colliding pair (2^128).
  - _Rationale ID_: Mencari preimage tertentu (2^256) jauh lebih sulit dibanding mencari pasangan tabrakan acak (2^128).

- **Explanation (EN)**: Per FIPS 180-4 and NIST SP 800-57, SHA-256 has 256-bit preimage resistance but 128-bit collision resistance because of the birthday paradox (2^(n/2) = 2^128 operations).
- **Explanation (ID)**: Sesuai FIPS 180-4, SHA-256 memiliki ketahanan preimage 256 bit namun ketahanan tabrakan 128 bit akibat paradoks ulang tahun (2^(n/2) = 2^128 operasi).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0010 — ledger_crypto | L1 (Understand / conceptual)

- **EN Stem**: A junior developer worries that a rogue miner could include a transaction spending an already-consumed UTXO inside a valid proof-of-work block and force the network to accept it. How do full nodes prevent this?
- **ID Stem**: Seorang pengembang junior khawatir penambang nakal dapat memasukkan transaksi yang membelanjakan UTXO yang sudah terpakai ke dalam blok proof-of-work lalu memaksa jaringan menerimanya. Bagaimana node penuh mencegah hal ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Full Nodes & Transaction Validation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A central clearinghouse server reverses the rogue block via an admin API. | **ID:** Server kliring terpusat membatalkan blok nakal melalui API admin.
  - _Rationale EN_: Decentralized blockchains have no central admin API to reverse blocks.
  - _Rationale ID_: Blockchain terdesentralisasi tidak memiliki API admin terpusat untuk membatalkan blok.
- [   ] `opt_1`: **EN:** The sender’s wallet automatically burns the duplicate coins upon broadcast. | **ID:** Dompet pengirim otomatis membakar koin ganda saat transaksi disiarkan.
  - _Rationale EN_: Wallets cannot burn coins outside consensus rules; full-node validation enforces uniqueness.
  - _Rationale ID_: Dompet tidak dapat membakar koin di luar aturan konsensus; validasi node penuh yang menegakkan keunikan.
- [KEY] `opt_2`: **EN:** Full nodes independently verify every block and reject any spent-input conflict. | **ID:** Node penuh memverifikasi tiap blok secara mandiri dan menolak konflik input terpakai.
  - _Rationale EN_: Correct: Regardless of PoW difficulty, full nodes discard any block violating state transition or UTXO rules.
  - _Rationale ID_: Benar: Terlepas dari bukti kerja, node penuh menolak blok mana pun yang melanggar aturan status atau UTXO.
- [   ] `opt_3`: **EN:** Full nodes trust the block header hash and skip checking individual transactions. | **ID:** Node penuh mempercayai hash header blok dan melewati pemeriksaan tiap transaksi.
  - _Rationale EN_: Skipping transaction checks is what SPV light clients do, not full validating nodes.
  - _Rationale ID_: Melewati pemeriksaan transaksi hanya dilakukan klien ringan SPV, bukan node penuh.

- **Explanation (EN)**: Even if a miner expends hash power to produce a valid PoW header, every full node independently validates all transactions against its UTXO or account state and rejects invalid blocks.
- **Explanation (ID)**: Meskipun penambang menghabiskan daya hash untuk membuat header PoW yang sah, setiap node penuh memeriksa ulang seluruh transaksi terhadap status UTXO atau akun dan menolak blok yang tidak valid.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0011 — ledger_crypto | L2 (Apply / situational_judgment)

- **EN Stem**: A corporate treasury holds $40M on-chain in a 2-of-2 multisig wallet held by the CFO and CTO. After the CTO’s hardware token nearly failed during travel, the board demands resilience against up to two unavailable signers without letting any two insiders collude to move funds. Which threshold policy satisfies both rules?
- **ID Stem**: Kas perusahaan menyimpan $40 juta di on-chain dalam dompet multisig 2-dari-2 milik CFO dan CTO. Setelah token perangkat keras CTO hampir rusak saat perjalanan, dewan meminta ketahanan terhadap dua penanda tangan yang tidak tersedia sekaligus mencegah dua orang dalam berkolusi memindahkan dana. Kebijakan ambang mana yang memenuhi keduanya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Key Management & Multi-Signature Controls | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Configure a 2-of-4 multisig so any two executives can approve transfers. | **ID:** Terapkan multisig 2-dari-4 agar dua eksekutif mana pun dapat menyetujui transfer.
  - _Rationale EN_: 2-of-4 allows two colluding insiders to move funds, violating the anti-collusion constraint.
  - _Rationale ID_: 2-dari-4 memungkinkan dua orang dalam berkolusi memindahkan dana, melanggar syarat anti-kolusi.
- [   ] `opt_1`: **EN:** Switch to a 4-of-5 multisig stored on a single shared cloud HSM. | **ID:** Gunakan multisig 4-dari-5 yang disimpan pada satu HSM cloud bersama.
  - _Rationale EN_: 4-of-5 only tolerates 1 unavailable signer, and a single HSM creates a single point of failure.
  - _Rationale ID_: 4-dari-5 hanya tahan terhadap 1 penanda tangan absen, dan satu HSM menciptakan titik kegagalan tunggal.
- [   ] `opt_2`: **EN:** Split the $40M evenly into four 1-of-1 single-signature hot wallets. | **ID:** Bagi $40 juta rata ke empat dompet panas tanda tangan tunggal 1-dari-1.
  - _Rationale EN_: Single-signature wallets allow one insider to steal $10M unilaterally.
  - _Rationale ID_: Dompet tanda tangan tunggal memungkinkan satu orang mencuri $10 juta secara sepihak.
- [KEY] `opt_3`: **EN:** Configure a 3-of-5 multisig across five independent hardware keys. | **ID:** Terapkan multisig 3-dari-5 pada lima kunci perangkat keras terpisah.
  - _Rationale EN_: Correct: 3-of-5 tolerates 2 lost/unavailable keys (5 - 3 = 2) and prevents 2 insiders from unilaterally spending.
  - _Rationale ID_: Benar: 3-dari-5 tahan terhadap 2 kunci hilang (5 - 3 = 2) dan mencegah 2 orang berkolusi memindahkan dana.

- **Explanation (EN)**: In an M-of-N multisig, N - M signers can be unavailable without freezing funds, and M signers must collude to spend. With M = 3 and N = 5, up to 2 signers can be offline while 2 colluding insiders cannot spend.
- **Explanation (ID)**: Pada multisig M-dari-N, sebanyak N - M penanda tangan boleh absen tanpa membekukan dana, dan butuh M penanda tangan untuk berkolusi. Dengan M = 3 dan N = 5, maksimal 2 kunci boleh absen dan 2 pihak tidak bisa menguras dana.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0012 — ledger_crypto | L1 (Understand / conceptual)

- **EN Stem**: A compliance officer reviews a Layer-2 ZK-rollup architecture and asks how the Layer-1 smart contract can be certain that 5,000 batched transfers obeyed balance and signature rules without seeing the raw transaction witnesses. Which property enables this?
- **ID Stem**: Seorang petugas kepatuhan meninjau arsitektur ZK-rollup Layer-2 dan menanyakan bagaimana kontrak pintar Layer-1 yakin bahwa 5.000 transfer dalam batch mematuhi aturan saldo dan tanda tangan tanpa melihat saksi transaksi mentah. Properti apa yang memungkinkan ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Privacy & Cryptographic Proofs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Zero-knowledge validity proofs mathematically attest state transitions without revealing inputs. | **ID:** Bukti validitas zero-knowledge membuktikan transisi status tanpa membuka data input.
  - _Rationale EN_: Correct: Soundness guarantees invalid transitions cannot produce a valid proof, while zero-knowledge hides private inputs.
  - _Rationale ID_: Benar: Sifat soundness menjamin transisi tidak sah gagal membuat bukti, sementara zero-knowledge menyembunyikan input.
- [   ] `opt_1`: **EN:** The sequencer encrypts the batch with its own key and posts a plain SHA-256 hash. | **ID:** Sequencer mengenkripsi batch dengan kuncinya sendiri lalu mengirim hash SHA-256 biasa.
  - _Rationale EN_: A plain SHA-256 hash commits to data bytes but does not prove the underlying arithmetic rules were obeyed.
  - _Rationale ID_: Hash SHA-256 biasa hanya mengikat byte data tanpa membuktikan aturan saldo atau tanda tangan dipatuhi.
- [   ] `opt_2`: **EN:** Layer-1 validators wait seven days to see if any user submits a fraud challenge. | **ID:** Validator Layer-1 menunggu tujuh hari untuk melihat apakah ada pengguna yang mengajukan sanggahan.
  - _Rationale EN_: Waiting seven days for fraud challenges describes optimistic rollups, not ZK validity proofs.
  - _Rationale ID_: Menunggu tujuh hari untuk tantangan penipuan adalah mekanisme optimistic rollup, bukan bukti validitas ZK.
- [   ] `opt_3`: **EN:** Miners manually inspect off-chain PDF audit logs signed by the sequencer. | **ID:** Penambang memeriksa log audit PDF off-chain yang ditandatangani oleh sequencer.
  - _Rationale EN_: Manual off-chain PDF inspection is neither automated nor cryptographically enforced on-chain.
  - _Rationale ID_: Pemeriksaan PDF off-chain secara manual tidak otomatis dan tidak ditegakkan secara kriptografis di on-chain.

- **Explanation (EN)**: Zero-knowledge validity proofs (such as SNARKs or STARKs) let a Layer-1 verifier contract verify in milliseconds that a batch of off-chain state transitions satisfied all protocol rules without executing or revealing every witness.
- **Explanation (ID)**: Bukti validitas zero-knowledge (seperti SNARK atau STARK) memungkinkan kontrak verifikator Layer-1 memastikan dalam milidetik bahwa seluruh transisi status off-chain memenuhi aturan protokol tanpa mengeksekusi atau membuka seluruh saksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0013 — ledger_crypto | L2 (Apply / quantitative)

- **EN Stem**: A consortium blockchain configures a 2 MB (2,000,000-byte) block payload limit, an average transaction size of 500 bytes, and a fixed 10-second block interval. Ignoring header overhead, what is the theoretical maximum throughput in transactions per second (TPS)?
- **ID Stem**: Sebuah blockchain konsorsium menetapkan batas muatan blok 2 MB (2.000.000 byte), ukuran transaksi rata-rata 500 byte, dan interval blok tetap 10 detik. Mengabaikan overhead header, berapa throughput maksimum teoretis dalam transaksi per detik (TPS)?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Scalability & Block Parameters | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 40 TPS | **ID:** 40 TPS
  - _Rationale EN_: 40 TPS is off by a factor of 10 from misplacing a decimal.
  - _Rationale ID_: 40 TPS meleset faktor 10 akibat kesalahan koma desimal.
- [KEY] `opt_1`: **EN:** 400 TPS | **ID:** 400 TPS
  - _Rationale EN_: Correct: (2,000,000 / 500) / 10 = 4,000 / 10 = 400 TPS.
  - _Rationale ID_: Benar: (2.000.000 / 500) / 10 = 4.000 / 10 = 400 TPS.
- [   ] `opt_2`: **EN:** 4,000 TPS | **ID:** 4.000 TPS
  - _Rationale EN_: 4,000 is the number of transactions per block, forgetting to divide by the 10-second interval.
  - _Rationale ID_: 4.000 adalah jumlah transaksi per blok, lupa membagi dengan interval 10 detik.
- [   ] `opt_3`: **EN:** 200 TPS | **ID:** 200 TPS
  - _Rationale EN_: 200 TPS corresponds to a 1 MB block or 1,000-byte transactions.
  - _Rationale ID_: 200 TPS sesuai untuk blok 1 MB atau ukuran transaksi 1.000 byte.

- **Explanation (EN)**: Each 2,000,000-byte block holds 4,000 transactions of 500 bytes. Dividing 4,000 transactions by the 10-second block time yields 400 TPS.
- **Explanation (ID)**: Setiap blok berukuran 2.000.000 byte menampung 4.000 transaksi berukuran 500 byte. Membagi 4.000 transaksi dengan waktu blok 10 detik menghasilkan 400 TPS.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0014 — consensus | L1 (Understand / conceptual)

- **EN Stem**: A junior systems engineer proposes replacing Proof-of-Work on a public blockchain with a simple "one node ID, one vote" election to save electricity. Why would this design fail immediately in an open, permissionless internet environment?
- **ID Stem**: Seorang insinyur sistem junior mengusulkan mengganti Proof-of-Work pada blockchain publik dengan pemilihan "satu ID node, satu suara" untuk menghemat listrik. Mengapa desain ini langsung gagal di lingkungan internet publik tanpa izin?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Consensus Models & Sybil Resistance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** SHA-256 requires at least 100 terahashes per second before it can verify a signature. | **ID:** SHA-256 membutuhkan minimal 100 terahash per detik sebelum dapat memverifikasi tanda tangan.
  - _Rationale EN_: Signature and hash verification take microseconds; PoW hash power is for Sybil resistance, not verification.
  - _Rationale ID_: Verifikasi tanda tangan dan hash hanya butuh mikrodetik; daya hash PoW berfungsi sebagai penahan Sybil.
- [   ] `opt_1`: **EN:** Permissionless ledgers require every participant to pass government KYC before syncing. | **ID:** Buku besar tanpa izin mewajibkan setiap peserta lolos KYC pemerintah sebelum sinkronisasi.
  - _Rationale EN_: Permissionless networks explicitly allow open participation without central KYC gatekeepers.
  - _Rationale ID_: Jaringan tanpa izin secara eksplisit mengizinkan partisipasi terbuka tanpa gerbang KYC terpusat.
- [KEY] `opt_2`: **EN:** Attackers can spin up millions of free virtual identities to capture majority votes. | **ID:** Penyerang dapat menciptakan jutaan identitas virtual gratis untuk merebut suara mayoritas.
  - _Rationale EN_: Correct: Without scarce-resource weight (hashrate or stake), forging virtual identities costs virtually nothing.
  - _Rationale ID_: Benar: Tanpa bobot sumber daya langka (hashrate atau stake), pemalsuan identitas virtual hampir tanpa biaya.
- [   ] `opt_3`: **EN:** TCP/IPv4 packets limit each subnet to at most three simultaneous blockchain votes. | **ID:** Paket TCP/IPv4 membatasi tiap subnet hanya untuk maksimal tiga suara blockchain serentak.
  - _Rationale EN_: Network protocols impose no three-vote limit per subnet; identity forging is the real vulnerability.
  - _Rationale ID_: Protokol jaringan tidak membatasi tiga suara per subnet; kerentanan utamanya adalah pemalsuan identitas.

- **Explanation (EN)**: In permissionless networks, anyone can generate thousands of keypairs or cloud VMs. PoW (computational work) and PoS (locked economic capital) tie block-production influence to scarce, costly resources to resist Sybil attacks.
- **Explanation (ID)**: Pada jaringan tanpa izin, siapa saja dapat membuat ribuan pasangan kunci atau VM cloud. PoW (kerja komputasi) dan PoS (modal ekonomi terkunci) menautkan hak suara ke sumber daya langka yang mahal guna menahan serangan Sybil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0015 — consensus | L2 (Apply / quantitative)

- **EN Stem**: A consortium deploys a BFT-based blockchain (PBFT/Tendermint) with 16 equal-weight validator nodes. What is the maximum number of Byzantine (malicious or arbitrarily faulty) validators the network can tolerate while preserving safety and liveness?
- **ID Stem**: Sebuah konsorsium menggelar blockchain berbasis BFT (PBFT/Tendermint) dengan 16 node validator berbobot setara. Berapa jumlah maksimum validator Bizantium (jahat atau rusak acak) yang dapat ditoleransi jaringan sambil menjaga keamanan dan kelangsungan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Byzantine Fault Tolerance & Quorum Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 7 Byzantine validators | **ID:** 7 validator Bizantium
  - _Rationale EN_: 7 corresponds to crash-fault tolerance (2f + 1), which fails against malicious equivocation.
  - _Rationale ID_: 7 sesuai dengan toleransi gagal-henti (2f + 1) yang gagal menghadapi validator jahat.
- [   ] `opt_1`: **EN:** 8 Byzantine validators | **ID:** 8 validator Bizantium
  - _Rationale EN_: At 8 faulty nodes (50%), an adversary can split quorums and halt or double-sign.
  - _Rationale ID_: Dengan 8 node rusak (50%), penyerang dapat memecah kuorum atau menghentikan jaringan.
- [   ] `opt_2`: **EN:** 4 Byzantine validators | **ID:** 4 validator Bizantium
  - _Rationale EN_: 4 is sufficient for N = 13, underestimating the tolerance of 16 nodes.
  - _Rationale ID_: 4 berlaku untuk N = 13, sehingga meremehkan kapasitas toleransi 16 node.
- [KEY] `opt_3`: **EN:** 5 Byzantine validators | **ID:** 5 validator Bizantium
  - _Rationale EN_: Correct: N = 3f + 1 → 16 = 3(5) + 1, so f = 5.
  - _Rationale ID_: Benar: N = 3f + 1 → 16 = 3(5) + 1, jadi f = 5.

- **Explanation (EN)**: BFT consensus requires N >= 3f + 1 nodes to guarantee that any two 2f + 1 quorums overlap in at least one honest node. For N = 16, f = (16 - 1) / 3 = 5.
- **Explanation (ID)**: Konsensus BFT mensyaratkan N >= 3f + 1 node agar dua kuorum berukuran 2f + 1 selalu beririsan minimal pada satu node jujur. Untuk N = 16, f = (16 - 1) / 3 = 5.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0016 — consensus | L3 (Analyze / situational_judgment)

- **EN Stem**: An interbank securities clearinghouse must guarantee that once a $50M bond settlement is marked final on-chain, a temporary network partition cannot reorganize and reverse that block. Why does a BFT-based consensus engine suit this requirement better than longest-chain Proof-of-Work?
- **ID Stem**: Sebuah lembaga kliring efek antarbank harus menjamin bahwa setelah penyelesaian obligasi $50 juta berstatus final di on-chain, partisi jaringan sementara tidak dapat mereorganisasi dan membalikkan blok tersebut. Mengapa mesin konsensus berbasis BFT lebih sesuai daripada Proof-of-Work rantai terpanjang?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Finality & Consensus Trade-offs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** BFT provides deterministic finality on a 2/3+1 commit, preventing chain reorgs. | **ID:** BFT memberi finalitas deterministik saat kuorum 2/3+1 berkomitmen pada blok.
  - _Rationale EN_: Correct: BFT blocks are final upon commit (assuming <1/3 Byzantine nodes), whereas PoW finality is probabilistic.
  - _Rationale ID_: Benar: Blok BFT langsung final setelah komitmen kuorum (asalkan <1/3 node jahat), sedangkan PoW bersifat probabilistik.
- [   ] `opt_1`: **EN:** BFT automatically settles transactions even when 100% of validator nodes are offline. | **ID:** BFT otomatis menuntaskan transaksi meski 100% node validator sedang luring.
  - _Rationale EN_: BFT halts (preserves safety over liveness) when fewer than 2/3+1 validators are reachable.
  - _Rationale ID_: BFT akan berhenti sementara (mengutamakan keamanan) jika kurang dari 2/3+1 validator dapat dijangkau.
- [   ] `opt_2`: **EN:** PoW networks prohibit more than one miner from finding a block every 24 hours. | **ID:** Jaringan PoW melarang lebih dari satu penambang menemukan blok setiap 24 jam.
  - _Rationale EN_: PoW targets short block intervals (e.g., 10 minutes or 12 seconds), not 24 hours.
  - _Rationale ID_: PoW menargetkan interval blok singkat (misalnya 10 menit atau 12 detik), bukan 24 jam.
- [   ] `opt_3`: **EN:** BFT chains store private keys inside unencrypted DNS TXT records for fast audit. | **ID:** Rantai BFT menyimpan kunci privat di catatan DNS TXT tak terenkripsi untuk audit cepat.
  - _Rationale EN_: BFT validators never publish private keys in DNS records.
  - _Rationale ID_: Validator BFT tidak pernah mempublikasikan kunci privat di catatan DNS.

- **Explanation (EN)**: Longest-chain PoW offers probabilistic finality: deeper confirmations exponentially lower reorg odds, but a partition can still orphan recent blocks. BFT consensus provides deterministic finality on commit unless >1/3 of validators equivocate.
- **Explanation (ID)**: PoW rantai terpanjang memberi finalitas probabilistik: makin banyak konfirmasi makin kecil peluang reorganisasi, namun partisi tetap bisa membatalkan blok baru. Konsensus BFT memberi finalitas deterministik begitu kuorum berkomitmen.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0017 — consensus | L2 (Evaluate / conceptual)

- **EN Stem**: During a risk briefing, a board member asks whether an adversary controlling 55% of a PoW network’s hashrate could arbitrarily transfer funds out of the company’s cold-storage address without knowing its private key. What is the accurate technical assessment?
- **ID Stem**: Dalam pengarahan risiko, anggota dewan menanyakan apakah pihak yang menguasai 55% hashrate jaringan PoW dapat semena-mena memindahkan dana dari alamat cold-storage perusahaan tanpa mengetahui kunci privatnya. Mana penilaian teknis yang akurat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: 51% Attacks & Ledger Rules | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** No; a 55% attacker cannot even reverse their own recent exchange deposits. | **ID:** Tidak; penyerang 55% bahkan tidak dapat membalikkan setoran bursanya sendiri.
  - _Rationale EN_: A 51%+ attacker CAN outpace the public chain to double-spend their own recently sent coins.
  - _Rationale ID_: Penyerang 51%+ justru DAPAT mengalahkan rantai publik untuk melakukan double-spend atas koinnya sendiri.
- [KEY] `opt_1`: **EN:** No; 55% hashrate can censor or double-spend own coins, not forge signatures. | **ID:** Tidak; 55% hashrate dapat menyensor atau double-spend koin sendiri, bukan memalsu tanda tangan.
  - _Rationale EN_: Correct: Full nodes still reject any transaction lacking a valid cryptographic signature, regardless of hashrate.
  - _Rationale ID_: Benar: Node penuh tetap menolak transaksi tanpa tanda tangan kriptografis sah, berapa pun hashrate penyerang.
- [   ] `opt_2`: **EN:** Yes; majority hashrate overrides ECDSA verification across all full nodes. | **ID:** Ya; hashrate mayoritas menimpa verifikasi ECDSA di seluruh node penuh.
  - _Rationale EN_: Hashrate orders blocks but cannot bypass signature verification enforced by honest full nodes.
  - _Rationale ID_: Hashrate mengurutkan blok namun tidak dapat melewati verifikasi tanda tangan oleh node penuh jujur.
- [   ] `opt_3`: **EN:** Yes; controlling over 50% hashrate grants access to the genesis block master key. | **ID:** Ya; menguasai lebih dari 50% hashrate memberi akses ke kunci utama blok genesis.
  - _Rationale EN_: Blockchains have no genesis master key capable of spending user UTXOs.
  - _Rationale ID_: Blockchain tidak memiliki kunci utama blok genesis yang dapat membelanjakan UTXO pengguna.

- **Explanation (EN)**: A 51%+ PoW attacker can mine a secret longer fork to reverse their own recent payments (double-spend) and censor new transactions, but cannot mint unlimited coins or spend others’ addresses without valid digital signatures.
- **Explanation (ID)**: Penyerang PoW 51%+ dapat menambang cabang rahasia lebih panjang untuk membalikkan pembayarannya sendiri (double-spend) dan menyensor transaksi baru, tetapi tidak bisa memalsukan tanda tangan untuk mencuri alamat orang lain.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0018 — consensus | L1 (Understand / conceptual)

- **EN Stem**: A staking provider configures an active-active high-availability cluster where two validator servers hold the exact same signing key and simultaneously attest to competing blocks at the same slot. Why does modern Proof-of-Stake penalize this setup severely?
- **ID Stem**: Sebuah penyedia staking mengonfigurasi kluster ketersediaan tinggi aktif-aktif di mana dua server validator memegang kunci tanda tangan yang sama persis dan serentak mengesahkan blok bersaing pada slot yang sama. Mengapa Proof-of-Stake modern menghukum keras konfigurasi ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Proof of Stake & Accountability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The protocol permanently bans the validator’s IPv6 address from TCP port 30303. | **ID:** Protokol memblokir permanen alamat IPv6 validator dari port TCP 30303.
  - _Rationale EN_: Slashing operates on-chain against locked stake, not by permanent IPv6 firewall bans.
  - _Rationale ID_: Slashing bekerja di on-chain terhadap stake terkunci, bukan pemblokiran IPv6 permanen.
- [   ] `opt_1`: **EN:** Both competing blocks merge into a single super-block with combined gas limits. | **ID:** Kedua blok yang bersaing bergabung menjadi satu blok super dengan batas gas gabungan.
  - _Rationale EN_: Conflicting blocks at the same slot cannot merge; one is orphaned and the double-signer is slashed.
  - _Rationale ID_: Blok yang bertentangan pada slot yang sama tidak dapat digabung; penanda tangan ganda akan terkena slashing.
- [KEY] `opt_2`: **EN:** Double-signing at one slot is provable equivocation, triggering stake slashing. | **ID:** Penandatanganan ganda pada satu slot adalah ekuivokasi yang memicu pemotongan stake.
  - _Rationale EN_: Correct: PoS solves "nothing-at-stake" by destroying (slashing) staked collateral upon cryptographic proof of equivocation.
  - _Rationale ID_: Benar: PoS mengatasi masalah nothing-at-stake dengan memangkas (slashing) jaminan stake saat ada bukti tanda tangan ganda.
- [   ] `opt_3`: **EN:** Running two servers doubles the validator’s staking APY rewards automatically. | **ID:** Menjalankan dua server otomatis menggandakan imbalan APY staking validator.
  - _Rationale EN_: Duplicate signing keys do not double rewards; they cause slashable offenses.
  - _Rationale ID_: Kunci penanda tangan ganda tidak menggandakan imbalan, melainkan memicu pelanggaran slashing.

- **Explanation (EN)**: To defeat the "nothing-at-stake" problem where validators could vote on every fork for free, PoS protocols slash (burn) staked funds whenever two conflicting signatures for the same height or slot are submitted as fraud evidence.
- **Explanation (ID)**: Untuk mengatasi masalah nothing-at-stake saat validator bisa memilih semua cabang tanpa biaya, protokol PoS memotong (slashing) dana stake bila bukti tanda tangan ganda pada ketinggian atau slot yang sama diserahkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0019 — consensus | L3 (Analyze / quantitative)

- **EN Stem**: Using the Nakamoto (q/p)^z approximation for an attacker controlling q = 10% of network hashrate (honest p = 90%), how does the attacker’s asymptotic probability of overtaking the chain drop when a merchant waits for z = 6 confirmations?
- **ID Stem**: Menggunakan aproksimasi Nakamoto (q/p)^z bagi penyerang yang menguasai q = 10% hashrate jaringan (jujur p = 90%), bagaimana peluang asimtotik penyerang menyalip rantai turun ketika pedagang menunggu z = 6 konfirmasi?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Proof of Work & Confirmation Depth | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It drops linearly to 10% / 6, or roughly 1.67%. | **ID:** Peluangnya turun linear menjadi 10% / 6, atau sekitar 1,67%.
  - _Rationale EN_: Confirmation security scales exponentially with z, not linearly as q/z.
  - _Rationale ID_: Keamanan konfirmasi meningkat eksponensial terhadap z, bukan linear seperti q/z.
- [   ] `opt_1`: **EN:** It reaches mathematical zero because PoW forbids forks longer than 5 blocks. | **ID:** Peluangnya menjadi nol mutlak karena PoW melarang cabang lebih dari 5 blok.
  - _Rationale EN_: PoW finality is probabilistic and never reaches strict mathematical zero.
  - _Rationale ID_: Finalitas PoW bersifat probabilistik dan tidak pernah mencapai nol mutlak secara matematis.
- [   ] `opt_2`: **EN:** It rises to 60% because the attacker gets six independent block tries. | **ID:** Peluangnya naik menjadi 60% karena penyerang mendapat enam percobaan blok.
  - _Rationale EN_: Each confirmation requires the attacker to win an additional block ahead of the honest chain.
  - _Rationale ID_: Tiap konfirmasi justru mewajibkan penyerang menyalip lebih banyak blok di belakang rantai jujur.
- [KEY] `opt_3`: **EN:** It drops exponentially to roughly (1/9)^6, below 0.0002%. | **ID:** Peluangnya turun eksponensial ke sekitar (1/9)^6, di bawah 0,0002%.
  - _Rationale EN_: Correct: (0.10 / 0.90)^6 = (1/9)^6 ≈ 1.88 × 10^-6 (< 0.0002%).
  - _Rationale ID_: Benar: (0,10 / 0,90)^6 = (1/9)^6 ≈ 1,88 × 10^-6 (< 0,0002%).

- **Explanation (EN)**: In Nakamoto consensus, waiting z confirmations forces a minority attacker (q < p) to overcome an increasing deficit, causing success odds to decay exponentially with z.
- **Explanation (ID)**: Dalam konsensus Nakamoto, menunggu z konfirmasi memaksa penyerang minoritas (q < p) mengejar ketertinggalan yang makin besar sehingga peluang suksesnya turun secara eksponensial terhadap z.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0020 — consensus | L1 (Understand / conceptual)

- **EN Stem**: Core developers propose increasing a blockchain’s maximum block size from 1 MB to 2 MB. Why is this change classified as a hard fork rather than a soft fork?
- **ID Stem**: Pengembang inti mengusulkan menaikkan batas ukuran blok maksimum dari 1 MB menjadi 2 MB. Mengapa perubahan ini diklasifikasikan sebagai hard fork dan bukan soft fork?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Forks (Soft Forks and Hard Forks) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** It relaxes a rule, so unupgraded nodes reject 2 MB blocks and split chains. | **ID:** Aturan dilonggarkan sehingga node lama menolak blok 2 MB dan memicu pemisahan rantai.
  - _Rationale EN_: Correct: Expanding valid block limits makes previously invalid blocks valid, breaking backward compatibility.
  - _Rationale ID_: Benar: Memperlonggar batas blok membuat blok yang dulu tidak sah menjadi sah sehingga memutus kompatibilitas mundur.
- [   ] `opt_1`: **EN:** It tightens a rule, so unupgraded nodes accept all new blocks automatically. | **ID:** Aturan diperketat sehingga node lama otomatis menerima seluruh blok baru.
  - _Rationale EN_: Tightening rules describes a backward-compatible soft fork, not raising the block size limit.
  - _Rationale ID_: Memperketat aturan adalah ciri soft fork yang kompatibel mundur, bukan menaikkan batas ukuran blok.
- [   ] `opt_2`: **EN:** Hard forks only refer to changes in smart contract gas fees, never block sizes. | **ID:** Hard fork hanya merujuk pada perubahan biaya gas kontrak pintar, bukan ukuran blok.
  - _Rationale EN_: Any consensus rule expansion—including block size, opcode changes, or emission—is a hard fork.
  - _Rationale ID_: Setiap pelonggaran aturan konsensus—termasuk ukuran blok atau opcode—merupakan hard fork.
- [   ] `opt_3`: **EN:** Soft forks require wiping the entire genesis ledger and restarting from block 0. | **ID:** Soft fork mewajibkan penghapusan seluruh buku besar genesis dan mulai ulang dari blok 0.
  - _Rationale EN_: Neither soft forks nor normal hard forks erase historical blocks prior to the activation height.
  - _Rationale ID_: Baik soft fork maupun hard fork normal tidak menghapus riwayat blok sebelum ketinggian aktivasi.

- **Explanation (EN)**: A soft fork tightens consensus rules so new blocks remain valid to older nodes. A hard fork relaxes or expands rules (such as raising block size from 1 MB to 2 MB), causing unupgraded nodes to reject new blocks and diverge.
- **Explanation (ID)**: Soft fork memperketat aturan konsensus sehingga blok baru tetap sah bagi node lama. Hard fork melonggarkan aturan (seperti menaikkan ukuran blok dari 1 MB ke 2 MB), membuat node yang belum diperbarui menolak blok baru dan bercabang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0021 — consensus | L3 (Analyze / analytical)

- **EN Stem**: A subsea fiber cut splits a global validator set into two isolated 50% halves for four hours. How does a Tendermint-style BFT network behave during the outage compared to a Nakamoto PoW network?
- **ID Stem**: Putusnya kabel bawah laut membelah himpunan validator global menjadi dua bagian terisolasi 50%-50% selama empat jam. Bagaimana perilaku jaringan BFT ala Tendermint selama gangguan dibanding jaringan PoW Nakamoto?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Network Partitions & Consensus Behavior | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both BFT and PoW elect a single DNS root server as temporary tie-breaker. | **ID:** Baik BFT maupun PoW memilih satu server akar DNS sebagai penentu sementara.
  - _Rationale EN_: Decentralized consensus protocols never delegate block finality to DNS root servers.
  - _Rationale ID_: Protokol konsensus terdesentralisasi tidak pernah menyerahkan finalitas blok ke server DNS.
- [KEY] `opt_1`: **EN:** BFT halts block finalization to preserve safety; PoW mines two diverging chains. | **ID:** BFT menghentikan finalisasi blok demi keamanan; PoW menambang dua rantai bercabang.
  - _Rationale EN_: Correct: Neither 50% half reaches 2/3+1 quorum in BFT (halting), while PoW keeps mining on both sides until healed.
  - _Rationale ID_: Benar: Kedua sisi 50% gagal mencapai kuorum 2/3+1 di BFT (berhenti), sedangkan PoW terus menambang di kedua sisi.
- [   ] `opt_2`: **EN:** BFT finalizes separate ledgers on both halves and merges all conflicting spends later. | **ID:** BFT memfinalisasi buku besar terpisah di kedua sisi lalu menggabungkan konflik belakangan.
  - _Rationale EN_: BFT is designed specifically to prevent conflicting finalizations; 50% cannot finalize.
  - _Rationale ID_: BFT dirancang khusus untuk mencegah finalisasi ganda; kuorum 50% tidak dapat memfinalisasi.
- [   ] `opt_3`: **EN:** PoW automatically freezes all mining difficulty adjustments until both halves reconnect. | **ID:** PoW otomatis membekukan seluruh penambangan sampai kedua sisi tersambung kembali.
  - _Rationale EN_: PoW miners on each side continue producing blocks independently at reduced hashrate.
  - _Rationale ID_: Penambang PoW di tiap sisi tetap memproduksi blok secara mandiri dengan laju lebih lambat.

- **Explanation (EN)**: Under CAP theorem trade-offs, BFT prioritizes consistency/safety: without a 2/3+1 supermajority, both halves halt rather than finalize conflicting states. PoW prioritizes availability/liveness: both sides keep mining, and the shorter fork is orphaned upon reconnection.
- **Explanation (ID)**: Sesuai kompromi teorema CAP, BFT mengutamakan konsistensi/keamanan: tanpa supermayoritas 2/3+1, kedua sisi berhenti agar tidak terjadi status ganda. PoW mengutamakan ketersediaan: kedua sisi terus menambang lalu rantai terpendek gugur saat tersambung.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0022 — consensus | L2 (Apply / quantitative)

- **EN Stem**: A Proof-of-Stake network with 900,000 total staked tokens requires strictly more than 2/3 of total stake to attest in order to finalize checkpoints. What is the minimum amount of stake going offline simultaneously that will halt finality?
- **ID Stem**: Jaringan Proof-of-Stake dengan total 900.000 token yang di-stake mensyaratkan lebih dari 2/3 total stake memberi pengesahan untuk memfinalisasi checkpoint. Berapa jumlah minimum stake yang luring serentak sehingga finalitas terhenti?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Proof of Stake & Liveness Thresholds | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 600,000 tokens offline | **ID:** 600.000 token luring
  - _Rationale EN_: 600,000 is the 2/3 quorum itself, not the 1/3 offline threshold that breaks quorum.
  - _Rationale ID_: 600.000 adalah batas kuorum 2/3 itu sendiri, bukan ambang 1/3 luring yang memecah kuorum.
- [   ] `opt_1`: **EN:** 150,000 tokens offline | **ID:** 150.000 token luring
  - _Rationale EN_: With 150,000 offline, 750,000 (83.3%) remain online—well above the 2/3 requirement.
  - _Rationale ID_: Dengan 150.000 luring, masih ada 750.000 (83,3%) daring—jauh di atas syarat 2/3.
- [KEY] `opt_2`: **EN:** 300,000 tokens offline | **ID:** 300.000 token luring
  - _Rationale EN_: Correct: 900,000 - 300,000 = 600,000, which is not strictly > 2/3 (600,000), so finality halts.
  - _Rationale ID_: Benar: 900.000 - 300.000 = 600.000, tidak lebih dari 2/3 sehingga finalitas berhenti.
- [   ] `opt_3`: **EN:** 450,000 tokens offline | **ID:** 450.000 token luring
  - _Rationale EN_: 450,000 is 50%; finality already halts earlier at 1/3 (300,000) offline.
  - _Rationale ID_: 450.000 adalah 50%; finalitas sudah berhenti lebih awal saat 1/3 (300.000) luring.

- **Explanation (EN)**: Because finality requires >2/3 of active stake online, losing 1/3 or more of stake (300,000 of 900,000 tokens) prevents the remaining 600,000 tokens from reaching a >2/3 supermajority.
- **Explanation (ID)**: Karena finalitas membutuhkan >2/3 stake aktif daring, hilangnya 1/3 atau lebih stake (300.000 dari 900.000 token) membuat sisa 600.000 token gagal mencapai supermayoritas >2/3.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0023 — consensus | L1 (Understand / conceptual)

- **EN Stem**: Following a major ASIC hardware generation upgrade, total network hashrate on a PoW blockchain doubles within one month. How does the protocol prevent block production from permanently running twice as fast?
- **ID Stem**: Setelah pembaruan generasi perangkat keras ASIC besar-besaran, total hashrate jaringan blockchain PoW berlipat dua dalam satu bulan. Bagaimana protokol mencegah produksi blok berjalan dua kali lebih cepat secara permanen?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Proof of Work & Difficulty Adjustment | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Full nodes throttle TCP bandwidth to delay block propagation by 50%. | **ID:** Node penuh mencekik bandwidth TCP untuk menunda propagasi blok sebesar 50%.
  - _Rationale EN_: Throttling network propagation increases orphan rates rather than adjusting mining difficulty.
  - _Rationale ID_: Mencekik propagasi jaringan justru menaikkan tingkat blok yatim, bukan mengatur kesulitan penambangan.
- [   ] `opt_1`: **EN:** Miners vote manually on-chain every hour to cap individual ASIC clock speeds. | **ID:** Penambang memberi suara manual di on-chain tiap jam untuk membatasi kecepatan ASIC.
  - _Rationale EN_: Difficulty adjustment is algorithmic and deterministic from block timestamps, not a manual vote.
  - _Rationale ID_: Penyesuaian kesulitan bersifat algoritmik dari stempel waktu blok, bukan pemungutan suara manual.
- [   ] `opt_2`: **EN:** The block reward halves immediately whenever hashrate rises by 100%. | **ID:** Imbalan blok langsung terpotong separuh setiap kali hashrate naik 100%.
  - _Rationale EN_: Block reward halvings follow fixed block-height schedules, not hashrate spikes.
  - _Rationale ID_: Pemotongan imbalan blok mengikuti jadwal ketinggian blok tetap, bukan lonjakan hashrate.
- [KEY] `opt_3`: **EN:** Difficulty retargeting lowers the target hash threshold to restore target intervals. | **ID:** Penyesuaian kesulitan menurunkan ambang hash target untuk memulihkan interval.
  - _Rationale EN_: Correct: Periodic difficulty adjustment compares elapsed epoch time against expected time and tightens the target.
  - _Rationale ID_: Benar: Penyesuaian kesulitan berkala membandingkan waktu epok aktual dengan target dan memperketat ambang hash.

- **Explanation (EN)**: PoW difficulty adjustment recalculates the valid block-hash target at fixed block intervals based on how fast the previous epoch was mined, keeping average block times stable regardless of hashrate growth.
- **Explanation (ID)**: Penyesuaian kesulitan PoW menghitung ulang target hash blok pada interval blok tetap berdasarkan kecepatan epok sebelumnya, menjaga waktu blok rata-rata tetap stabil meski hashrate melonjak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0024 — consensus | L3 (Analyze / analytical)

- **EN Stem**: A PoW chain cuts its target block interval to 1 second while raising block size to 10 MB, but block propagation across global peers takes 2.5 seconds. Why does this destabilize consensus and favor large mining pools?
- **ID Stem**: Sebuah rantai PoW memangkas interval blok target menjadi 1 detik sambil menaikkan ukuran blok ke 10 MB, padahal propagasi blok lintas node global butuh 2,5 detik. Mengapa kondisi ini mengguncang konsensus dan menguntungkan pool penambangan besar?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Mining Pools & Block Propagation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** High orphan rates waste small miners’ work on stale tips while big pools self-build. | **ID:** Tingkat blok yatim tinggi membuang kerja penambang kecil sementara pool besar unggul.
  - _Rationale EN_: Correct: Large pools immediately mine on their own blocks without propagation delay, earning disproportionate rewards.
  - _Rationale ID_: Benar: Pool besar langsung menambang di atas bloknya sendiri tanpa jeda propagasi sehingga meraih pangsa imbalan berlebih.
- [   ] `opt_1`: **EN:** Orphaned blocks automatically double the circulating token supply every epoch. | **ID:** Blok yatim otomatis menggandakan pasokan token beredar pada setiap epok.
  - _Rationale EN_: Orphaned blocks are discarded from the canonical chain and their block rewards are not spendable.
  - _Rationale ID_: Blok yatim dibuang dari rantai kanonik sehingga imbalan bloknya tidak dapat dibelanjakan.
- [   ] `opt_2`: **EN:** SHA-256 verification fails whenever blocks exceed 4 MB in transit. | **ID:** Verifikasi SHA-256 gagal setiap kali ukuran blok melebihi 4 MB saat transit.
  - _Rationale EN_: SHA-256 hashes arbitrary message lengths cleanly; the bottleneck is network propagation delay.
  - _Rationale ID_: SHA-256 dapat meng-hash panjang pesan berapa pun; hambatannya adalah latensi propagasi jaringan.
- [   ] `opt_3`: **EN:** Small miners gain an unfair advantage because stale blocks pay triple transaction fees. | **ID:** Penambang kecil justru diuntungkan karena blok usang membayar biaya transaksi tiga kali lipat.
  - _Rationale EN_: Stale/orphan blocks earn zero canonical block rewards, penalizing slower-connected small miners.
  - _Rationale ID_: Blok usang/yatim tidak mendapat imbalan kanonik, sehingga merugikan penambang kecil yang lebih lambat.

- **Explanation (EN)**: When propagation time exceeds or rivals block interval, miners waste hashpower on stale chains. A large pool mining 30% of blocks skips propagation delay on its own blocks, compounding centralization and lowering effective security.
- **Explanation (ID)**: Saat waktu propagasi menyamai atau melampaui interval blok, penambang membuang daya pada rantai usang. Pool besar melewati jeda propagasi pada blok buatannya sendiri, mempercepat sentralisasi dan menurunkan keamanan rantai.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0025 — consensus | L3 (Analyze / situational_judgment)

- **EN Stem**: A treasury manager submits a $500,000 token swap on a public AMM with a 5% slippage tolerance directly to the public mempool. Within the same block, bots buy before the swap and sell immediately after, forcing the treasury to pay near the full 5% worse price. What happened and how is it mitigated?
- **ID Stem**: Seorang manajer kas mengirim swap token $500.000 di AMM publik dengan toleransi slippage 5% langsung ke mempool publik. Dalam blok yang sama, bot membeli sebelum swap dan menjual tepat sesudahnya sehingga kas membayar hampir 5% lebih mahal. Apa yang terjadi dan bagaimana mitigasinya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Transaction Ordering & Block Producers | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** A Merkle root mismatch; mitigate by lowering the gas price to 1 wei. | **ID:** Ketidakcocokan akar Merkle; mitigasi dengan menurunkan harga gas menjadi 1 wei.
  - _Rationale EN_: Setting 1 wei stalls inclusion and leaves the transaction exposed in the mempool even longer.
  - _Rationale ID_: Menetapkan 1 wei justru menunda inklusi dan membuat transaksi terpapar lebih lama di mempool.
- [KEY] `opt_1`: **EN:** A mempool sandwich attack; mitigate with tight slippage and private order-flow RPCs. | **ID:** Serangan sandwich mempool; mitigasi dengan slippage ketat dan RPC alur order privat.
  - _Rationale EN_: Correct: Tight slippage caps extractable value, and private RPCs/batch auctions hide pending swaps from public searchers.
  - _Rationale ID_: Benar: Slippage ketat membatasi nilai yang dapat diekstrak, sementara RPC privat menyembunyikan transaksi dari bot mempool.
- [   ] `opt_2`: **EN:** An ECDSA nonce collision; mitigate by switching from MetaMask to a paper wallet. | **ID:** Tabrakan nonce ECDSA; mitigasi dengan beralih dari MetaMask ke dompet kertas.
  - _Rationale EN_: Sandwich attacks exploit transparent transaction ordering, not ECDSA signature nonces.
  - _Rationale ID_: Serangan sandwich memanfaatkan transparansi urutan transaksi, bukan nonce tanda tangan ECDSA.
- [   ] `opt_3`: **EN:** A 51% chain reorganization; mitigate by waiting 12 block confirmations before signing. | **ID:** Reorganisasi rantai 51%; mitigasi dengan menunggu 12 konfirmasi blok sebelum menandatangani.
  - _Rationale EN_: Sandwiching occurs inside a single block before confirmation, not via a 51% reorg.
  - _Rationale ID_: Serangan sandwich terjadi di dalam satu blok sebelum konfirmasi, bukan melalui reorganisasi 51%.

- **Explanation (EN)**: Searchers monitor public mempools for large swaps with generous slippage, bribing block builders to front-run and back-run the trade (sandwiching). Tight slippage limits, TWAPs, or private/encrypted order flow prevent this MEV extraction.
- **Explanation (ID)**: Bot memantau mempool publik untuk mencari swap besar dengan slippage longgar guna menyelipkan transaksi sebelum dan sesudahnya (sandwich). Slippage ketat atau jalur order privat melindungi swap dari ekstraksi MEV ini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0026 — consensus | L4 (Evaluate / situational_judgment)

- **EN Stem**: Six competing shipping competitors launch a shared customs ledger using Raft ordering because it has low latency. During a security review, legal counsel warns that one competitor could deliberately modify its orderer binary to send conflicting block proposals. Why must they migrate from Raft to a BFT protocol?
- **ID Stem**: Enam perusahaan pelayaran yang bersaing meluncurkan buku besar kepabeanan bersama memakai Raft karena latensinya rendah. Saat tinjauan keamanan, penasihat hukum memperingatkan satu pesaing bisa memodifikasi biner orderer untuk mengirim proposal blok yang bertentangan. Mengapa mereka harus bermigrasi dari Raft ke protokol BFT?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Permissioned Consensus Models | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** BFT eliminates the need for TLS encryption between consortium validator nodes. | **ID:** BFT menghapus kebutuhan enkripsi TLS antar-node validator konsorsium.
  - _Rationale EN_: Transport security (TLS) and consensus fault models are separate layers; BFT still benefits from TLS.
  - _Rationale ID_: Keamanan transpor (TLS) dan model kesalahan konsensus adalah lapisan terpisah.
- [   ] `opt_1`: **EN:** Raft requires Proof-of-Work GPU mining on every customs container event. | **ID:** Raft mewajibkan penambangan GPU Proof-of-Work pada tiap peristiwa kontainer.
  - _Rationale EN_: Raft is a leader-based crash-fault consensus algorithm with zero PoW mining.
  - _Rationale ID_: Raft adalah algoritma konsensus berbasis pemimpin tanpa penambangan PoW sama sekali.
- [KEY] `opt_2`: **EN:** Raft only tolerates crash faults and assumes honest leaders, unlike BFT. | **ID:** Raft hanya tahan gagal-henti dan mengasumsikan pemimpin jujur, berbeda dengan BFT.
  - _Rationale EN_: Correct: CFT (Raft/Paxos) handles crashed nodes but cannot defend against malicious or equivocating participants.
  - _Rationale ID_: Benar: CFT (Raft/Paxos) hanya menangani node mati, bukan peserta jahat yang mengirim suara bertentangan.
- [   ] `opt_3`: **EN:** Raft cannot store more than 100 transactions per day without PostgreSQL. | **ID:** Raft tidak dapat menyimpan lebih dari 100 transaksi per hari tanpa PostgreSQL.
  - _Rationale EN_: Raft has high throughput and needs no PostgreSQL; its limitation is its trust model, not throughput.
  - _Rationale ID_: Raft memiliki throughput tinggi tanpa PostgreSQL; keterbatasannya adalah model kepercayaan, bukan kapasitas.

- **Explanation (EN)**: Crash-Fault Tolerant (CFT) protocols like Raft assume all nodes run honest code and only fail by stopping. When mutually distrusting organizations share governance, BFT consensus is required to tolerate malicious or compromised nodes.
- **Explanation (ID)**: Protokol Crash-Fault Tolerant (CFT) seperti Raft berasumsi semua node jujur dan hanya bisa mati mendadak. Jika organisasi yang saling tidak sepenuhnya percaya berbagi tata kelola, dibutuhkan konsensus BFT untuk menahan node yang berkompromi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0027 — smart_contracts | L2 (Apply / situational_judgment)

- **EN Stem**: An EVM treasury contract’s withdraw() function verifies the caller’s balance, sends ETH using msg.sender.call{value: amount}(""), and then sets balances[msg.sender] = 0 on the next line. How can an attacker drain the vault, and what pattern fixes it?
- **ID Stem**: Fungsi withdraw() pada kontrak kas EVM memeriksa saldo pemanggil, mengirim ETH lewat msg.sender.call{value: amount}(""), lalu baru menetapkan balances[msg.sender] = 0 di baris berikutnya. Bagaimana penyerang menguras kas dan pola apa yang memperbaikinya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Smart Contracts & Execution Risks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** The attacker overflows uint256 gas counters; fix by using tx.origin instead of msg.sender. | **ID:** Penyerang meluapkan penghitung gas uint256; perbaiki dengan memakai tx.origin daripada msg.sender.
  - _Rationale EN_: Using tx.origin introduces phishing vulnerabilities and does not stop reentrancy.
  - _Rationale ID_: Memakai tx.origin justru membuka kerentanan phishing dan tidak menghentikan reentrancy.
- [   ] `opt_1`: **EN:** Miners duplicate the call opcode; fix by marking withdraw() as a view function. | **ID:** Penambang menggandakan opcode call; perbaiki dengan menandai withdraw() sebagai fungsi view.
  - _Rationale EN_: A view function cannot modify state or transfer ETH.
  - _Rationale ID_: Fungsi view tidak dapat mengubah status maupun mengirim ETH.
- [   ] `opt_2`: **EN:** The ABI encoder leaks private keys; fix by converting the mapping to an array. | **ID:** Encoder ABI membocorkan kunci privat; perbaiki dengan mengubah mapping menjadi array.
  - _Rationale EN_: Reentrancy is a control-flow/state-ordering flaw, unrelated to ABI key leakage or mappings.
  - _Rationale ID_: Reentrancy adalah cacat urutan kontrol dan status, bukan kebocoran kunci ABI.
- [KEY] `opt_3`: **EN:** Recursive fallback re-enters withdraw() before balances update. | **ID:** Fallback rekursif masuk ulang sebelum saldo diperbarui; terapkan Checks-Effects-Interactions.
  - _Rationale EN_: Correct: Updating state (Effects) before the external call (Interactions) plus a reentrancy guard blocks recursive drains.
  - _Rationale ID_: Benar: Memperbarui status (Effects) sebelum panggilan eksternal (Interactions) dan memakai reentrancy guard mencegah pengurasan.

- **Explanation (EN)**: When a contract makes an external call before updating its internal state, a malicious contract’s fallback function can re-enter withdraw() repeatedly while the old balance still passes the check. Applying Checks-Effects-Interactions (and a mutex guard) prevents this.
- **Explanation (ID)**: Saat kontrak memanggil pihak luar sebelum memperbarui status internalnya, fungsi fallback kontrak jahat dapat masuk ulang ke withdraw() berulang kali selama saldo lama masih lolos pemeriksaan. Pola Checks-Effects-Interactions menutup celah ini.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0028 — smart_contracts | L3 (Analyze / analytical)

- **EN Stem**: A DeFi lending protocol values collateral by reading the instantaneous reserve ratio of a single on-chain AMM liquidity pool. Within one block, an attacker borrows a $20M flash loan, skews the AMM pool ratio, borrows excess stablecoins, and repays the flash loan. Which architectural fix prevents this?
- **ID Stem**: Sebuah protokol pinjaman DeFi menilai agunan dengan membaca rasio cadangan seketika dari satu kolam likuiditas AMM on-chain. Dalam satu blok, penyerang meminjam flash loan $20 juta, menggeser rasio kolam AMM, meminjam stablecoin berlebih, lalu melunasi flash loan. Perbaikan arsitektur mana yang mencegah hal ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Oracles & Off-Chain Data Integrity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Use multi-source oracles or TWAPs instead of single-pool spot reserves. | **ID:** Gunakan oracle multi-sumber atau TWAP, bukan cadangan spot satu kolam.
  - _Rationale EN_: Correct: Multi-block TWAPs and independent aggregated oracle feeds cannot be manipulated atomically in one transaction.
  - _Rationale ID_: Benar: TWAP multi-blok dan umpan oracle agregat independen tidak dapat dimanipulasi secara atomik dalam satu transaksi.
- [   ] `opt_1`: **EN:** Require borrowers to sign transactions with RSA-2048 instead of ECDSA. | **ID:** Wajibkan peminjam menandatangani transaksi dengan RSA-2048 alih-alih ECDSA.
  - _Rationale EN_: Signature algorithms do not affect AMM pool price manipulation.
  - _Rationale ID_: Algoritma tanda tangan tidak mencegah manipulasi harga kolam AMM.
- [   ] `opt_2`: **EN:** Increase the Solidity compiler version to 0.8.x so overflow checks block flash loans. | **ID:** Naikkan versi kompiler Solidity ke 0.8.x agar cek overflow memblokir flash loan.
  - _Rationale EN_: Checked arithmetic prevents integer overflow, not economic spot-price skewing.
  - _Rationale ID_: Aritmetika terperiksa mencegah integer overflow, bukan pergeseran harga spot ekonomi.
- [   ] `opt_3`: **EN:** Cap block gas limits at 50,000 gas across the entire Layer-1 network. | **ID:** Batasi gas blok di 50.000 gas pada seluruh jaringan Layer-1.
  - _Rationale EN_: A smart contract cannot set Layer-1 block gas limits, and 50,000 gas would break normal transactions.
  - _Rationale ID_: Kontrak pintar tidak dapat mengatur batas gas blok Layer-1 dan 50.000 gas akan melumpuhkan transaksi normal.

- **Explanation (EN)**: Reading a single-pool spot price lets a flash-loan attacker distort collateral valuation atomically within one transaction. Time-Weighted Average Prices (TWAP) over multiple blocks or decentralized medianized oracles eliminate single-tx spot manipulation.
- **Explanation (ID)**: Membaca harga spot satu kolam memungkinkan penyerang flash loan mendistorsi nilai agunan dalam satu transaksi. TWAP multi-blok atau oracle terdesentralisasi berbasis median menghilangkan manipulasi spot satu transaksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0029 — smart_contracts | L2 (Apply / situational_judgment)

- **EN Stem**: A tokenized bond contract distributes quarterly coupons by looping through an array of all token holders and pushing payouts in a single distributeAll() call. After 4,500 investors onboard, distributeAll() permanently reverts with an out-of-gas error. How should the contract be redesigned?
- **ID Stem**: Sebuah kontrak obligasi ter-tokenisasi membagikan kupon kuartalan dengan mengulang array seluruh pemegang token dalam satu panggilan distributeAll(). Setelah 4.500 investor bergabung, distributeAll() selalu gagal karena kehabisan gas. Bagaimana kontrak seharusnya dirancang ulang?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Smart Contract Execution & Resource Limits | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Use delegatecall to execute the loop inside an unverified user wallet. | **ID:** Gunakan delegatecall untuk menjalankan perulangan di dalam dompet pengguna tak terverifikasi.
  - _Rationale EN_: Delegating execution to untrusted external contracts risks total storage takeover.
  - _Rationale ID_: Mendelegasikan eksekusi ke kontrak luar yang tidak tepercaya berisiko pengambilalihan penyimpanan.
- [KEY] `opt_1`: **EN:** Adopt a pull-over-push claim pattern so each holder withdraws in O(1) gas. | **ID:** Terapkan pola tarik (pull-over-push) agar tiap pemegang menarik dalam gas O(1).
  - _Rationale EN_: Correct: Pull payments bound gas per transaction to O(1) regardless of total investor count.
  - _Rationale ID_: Benar: Pembayaran pola tarik membatasi gas per transaksi tetap O(1) berapa pun jumlah investor.
- [   ] `opt_2`: **EN:** Hardcode tx.gasprice to zero inside the Solidity constructor. | **ID:** Tetapkan tx.gasprice menjadi nol di dalam konstruktor Solidity.
  - _Rationale EN_: Contracts cannot waive gas consumption limits enforced by the EVM block gas cap.
  - _Rationale ID_: Kontrak tidak dapat menghapus batas konsumsi gas blok yang ditegakkan oleh EVM.
- [   ] `opt_3`: **EN:** Store the investor array inside an off-chain JSON file on IPFS without Merkle proofs. | **ID:** Simpan array investor di berkas JSON off-chain pada IPFS tanpa bukti Merkle.
  - _Rationale EN_: An unverified off-chain JSON file cannot enforce deterministic on-chain payouts.
  - _Rationale ID_: Berkas JSON off-chain tanpa verifikasi kriptografis tidak dapat menegakkan pembayaran on-chain.

- **Explanation (EN)**: Unbounded loops in push distributions hit the block gas limit as user lists grow, causing permanent denial of service. Switching to a pull-payment pattern lets each user claim their entitlement in constant O(1) gas.
- **Explanation (ID)**: Perulangan tak terbatas pada distribusi push akan menabrak batas gas blok seiring bertambahnya pengguna hingga kontrak macet permanen. Pola pull-payment memungkinkan tiap pengguna mengklaim haknya dengan biaya gas konstan O(1).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0030 — smart_contracts | L2 (Apply / quantitative)

- **EN Stem**: An EVM smart contract call consumes 150,000 gas when the block base fee is 20 gwei and the sender sets a 2 gwei priority fee (1 ETH = 10^9 gwei). How much ETH is burned versus paid to the validator?
- **ID Stem**: Panggilan kontrak pintar EVM menghabiskan 150.000 gas saat biaya dasar blok 20 gwei dan pengirim menetapkan tip prioritas 2 gwei (1 ETH = 10^9 gwei). Berapa ETH yang dibakar dibanding yang dibayarkan ke validator?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Transaction Fees & Execution Metering | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 0.0033 ETH burned; 0 ETH paid to validator | **ID:** 0,0033 ETH dibakar; 0 ETH ke validator
  - _Rationale EN_: Only the base fee is burned; the priority fee goes to the block proposer.
  - _Rationale ID_: Hanya biaya dasar yang dibakar; biaya prioritas tetap diberikan ke pengusul blok.
- [   ] `opt_1`: **EN:** 0.03 ETH burned; 0.003 ETH paid to validator | **ID:** 0,03 ETH dibakar; 0,003 ETH ke validator
  - _Rationale EN_: Off by a factor of 10 in gwei-to-ETH conversion (10^9 gwei = 1 ETH).
  - _Rationale ID_: Meleset faktor 10 pada konversi gwei ke ETH (10^9 gwei = 1 ETH).
- [KEY] `opt_2`: **EN:** 0.003 ETH burned; 0.0003 ETH paid to validator | **ID:** 0,003 ETH dibakar; 0,0003 ETH ke validator
  - _Rationale EN_: Correct: 150,000 × 20 gwei = 3,000,000 gwei (0.003 ETH) burned; 150,000 × 2 gwei = 300,000 gwei (0.0003 ETH) tip.
  - _Rationale ID_: Benar: 150.000 × 20 gwei = 0,003 ETH dibakar; 150.000 × 2 gwei = 0,0003 ETH tip validator.
- [   ] `opt_3`: **EN:** 0.0003 ETH burned; 0.003 ETH paid to validator | **ID:** 0,0003 ETH dibakar; 0,003 ETH ke validator
  - _Rationale EN_: This reverses the base fee (burned) and priority tip (validator reward).
  - _Rationale ID_: Nilai ini menukar antara biaya dasar yang dibakar dan tip prioritas untuk validator.

- **Explanation (EN)**: Under EIP-1559 fee accounting, BaseFee × GasUsed (20 × 150,000 = 3,000,000 gwei = 0.003 ETH) is burned, while PriorityFee × GasUsed (2 × 150,000 = 300,000 gwei = 0.0003 ETH) goes to the validator.
- **Explanation (ID)**: Dalam skema biaya EIP-1559, BaseFee × GasUsed (20 × 150.000 = 0,003 ETH) dibakar, sedangkan PriorityFee × GasUsed (2 × 150.000 = 0,0003 ETH) dibayarkan kepada validator.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0031 — smart_contracts | L3 (Analyze / analytical)

- **EN Stem**: A team upgrades an ERC-20 token behind an EVM delegatecall proxy by inserting a new boolean variable `paused` at the top of the V2 implementation contract before `totalSupply`. Immediately after the upgrade, `totalSupply` reads garbage values. What caused this corruption?
- **ID Stem**: Sebuah tim memperbarui token ERC-20 di balik proxy delegatecall EVM dengan menyisipkan variabel boolean baru `paused` di bagian paling atas kontrak implementasi V2 sebelum `totalSupply`. Seketika setelah pembaruan, `totalSupply` membaca nilai acak. Apa penyebab kerusakan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Smart Contract Lifecycle & Upgrades | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Boolean variables require 512-bit slots that overwrite adjacent ECDSA keys. | **ID:** Variabel boolean butuh slot 512-bit yang menimpa kunci ECDSA di sebelahnya.
  - _Rationale EN_: EVM storage slots are 256-bit (32 bytes), and contracts do not store user ECDSA private keys.
  - _Rationale ID_: Slot penyimpanan EVM berukuran 256-bit (32 byte) dan kontrak tidak menyimpan kunci privat ECDSA.
- [   ] `opt_1`: **EN:** The proxy forgot to re-hash the Merkle root of the bytecode during deployment. | **ID:** Proxy lupa meng-hash ulang akar Merkle dari bytecode saat deployment.
  - _Rationale EN_: Bytecode hashing does not govern storage slot alignment across upgrades.
  - _Rationale ID_: Hashing bytecode tidak mengatur keselarasan slot penyimpanan antar-pembaruan kontrak.
- [   ] `opt_2`: **EN:** delegatecall automatically wipes all proxy storage whenever a new implementation is linked. | **ID:** delegatecall otomatis menghapus seluruh penyimpanan proxy setiap kali implementasi baru ditautkan.
  - _Rationale EN_: delegatecall preserves proxy storage across upgrades; that persistence is why slot layout must remain append-only.
  - _Rationale ID_: delegatecall justru mempertahankan penyimpanan proxy; karena itulah tata letak slot harus tetap selaras.
- [KEY] `opt_3`: **EN:** Inserting a variable shifted storage slot indices under delegatecall. | **ID:** Menyisipkan variabel menggeser indeks slot penyimpanan pada delegatecall.
  - _Rationale EN_: Correct: Storage variables map to sequential 32-byte slots; new variables must only be appended after existing ones.
  - _Rationale ID_: Benar: Variabel status dipetakan ke slot 32-byte berurutan sehingga variabel baru hanya boleh ditambahkan di bagian akhir.

- **Explanation (EN)**: Because delegatecall executes implementation code in the proxy’s storage context, variables are read by fixed slot number (slot 0, slot 1, etc.). Inserting a variable at the top shifts every subsequent variable’s slot index and corrupts state.
- **Explanation (ID)**: Karena delegatecall menjalankan kode implementasi dalam konteks penyimpanan proxy, variabel dibaca berdasarkan nomor slot tetap. Menyisipkan variabel di atas menggeser indeks seluruh variabel di bawahnya dan merusak data.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0032 — smart_contracts | L4 (Evaluate / situational_judgment)

- **EN Stem**: A security audit of a $15M custody protocol reveals that a single developer EOA wallet holds direct permission to call upgradeTo() on the main UUPS proxy with zero delay. Why is this flagged as a critical governance risk, and what control mitigates it?
- **ID Stem**: Audit keamanan protokol kustodi $15 juta mengungkap bahwa satu dompet EOA milik pengembang memegang izin langsung memanggil upgradeTo() pada proxy UUPS utama tanpa jeda waktu. Mengapa ini ditandai sebagai risiko tata kelola kritis dan kontrol apa yang memitigasinya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Smart Contract Governance & Access Control | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** One compromised key can drain funds instantly; enforce multisig plus a timelock. | **ID:** Satu kunci bocor bisa langsung menguras dana; wajibkan multisig dan timelock.
  - _Rationale EN_: Correct: Multisig removes single-key compromise, and a timelock gives users a window to exit before upgrades activate.
  - _Rationale ID_: Benar: Multisig menghilangkan risiko satu kunci, sedangkan timelock memberi pengguna waktu keluar sebelum pembaruan aktif.
- [   ] `opt_1`: **EN:** Single EOA admins pay higher gas fees; switch to a 1-of-1 smart wallet. | **ID:** Admin EOA tunggal membayar gas lebih mahal; beralih ke dompet pintar 1-dari-1.
  - _Rationale EN_: A 1-of-1 wallet still leaves a single point of compromise.
  - _Rationale ID_: Dompet 1-dari-1 tetap menyisakan titik kompromi tunggal.
- [   ] `opt_2`: **EN:** UUPS proxies cannot be upgraded by EOAs; only miners can invoke upgradeTo(). | **ID:** Proxy UUPS tidak dapat diperbarui oleh EOA; hanya penambang yang bisa memanggil upgradeTo().
  - _Rationale EN_: UUPS upgrade authorization is enforced inside the contract’s _authorizeUpgrade check, typically an admin address.
  - _Rationale ID_: Otorisasi pembaruan UUPS diatur dalam fungsi kontrak, umumnya oleh alamat admin.
- [   ] `opt_3`: **EN:** Hide the proxy implementation address from block explorers so attackers cannot find it. | **ID:** Sembunyikan alamat implementasi proxy dari penjelajah blok agar penyerang tidak menemukannya.
  - _Rationale EN_: All on-chain storage slots and transactions are public; security by obscurity does not protect admin keys.
  - _Rationale ID_: Semua slot penyimpanan dan transaksi on-chain bersifat publik; menyembunyikan alamat tidak melindungi kunci admin.

- **Explanation (EN)**: If a single EOA controls proxy upgrades without delay, a phished key or rogue insider can replace contract logic and drain all assets in one block. Transferring admin rights to a multisig behind a public timelock mitigates both risks.
- **Explanation (ID)**: Jika satu EOA mengendalikan pembaruan proxy tanpa jeda, kunci yang tercuri dapat mengganti logika kontrak dan menguras aset dalam satu blok. Memindahkan hak admin ke multisig dengan timelock publik memitigasi kedua risiko tersebut.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0033 — smart_contracts | L1 (Understand / conceptual)

- **EN Stem**: A legacy smart contract authorizes fund transfers using `require(tx.origin == owner)` instead of `msg.sender`. How can an attacker bypass this check without stealing the owner’s private key?
- **ID Stem**: Sebuah kontrak pintar lawas mengotorisasi transfer dana memakai `require(tx.origin == owner)` alih-alih `msg.sender`. Bagaimana penyerang dapat melewati pemeriksaan ini tanpa mencuri kunci privat pemilik?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Smart Contract Security Vulnerabilities | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Call selfdestruct() on the legacy contract from any unprivileged address. | **ID:** Panggil selfdestruct() pada kontrak lawas dari alamat tanpa hak akses mana pun.
  - _Rationale EN_: External callers cannot invoke selfdestruct unless the contract explicitly exposes it.
  - _Rationale ID_: Pemanggil luar tidak dapat menjalankan selfdestruct kecuali kontrak menyediakannya secara terbuka.
- [KEY] `opt_1`: **EN:** Trick the owner into calling a decoy contract that calls this contract. | **ID:** Pancing pemilik memanggil kontrak umpan yang lalu memanggil kontrak ini.
  - _Rationale EN_: Correct: Because tx.origin remains the owner’s EOA across nested calls, the legacy check passes.
  - _Rationale ID_: Benar: Karena tx.origin tetap berupa EOA pemilik di sepanjang panggilan bersarang, pemeriksaan tersebut lolos.
- [   ] `opt_2`: **EN:** Broadcast a transaction with gasPrice = 0 to spoof tx.origin at the mempool. | **ID:** Siarkan transaksi dengan gasPrice = 0 untuk memalsukan tx.origin di mempool.
  - _Rationale EN_: Nodes verify transaction signatures and never allow unauthenticated spoofing of tx.origin.
  - _Rationale ID_: Node memverifikasi tanda tangan transaksi dan tidak mengizinkan pemalsuan tx.origin.
- [   ] `opt_3`: **EN:** Replay a transaction from a testnet onto mainnet using the same nonce. | **ID:** Putar ulang transaksi dari testnet ke mainnet dengan nonce yang sama.
  - _Rationale EN_: Chain IDs (EIP-155) and owner checks prevent cross-chain replay.
  - _Rationale ID_: Chain ID (EIP-155) mencegah pemutaran ulang lintas jaringan.

- **Explanation (EN)**: tx.origin tracks the original EOA that initiated the call chain, whereas msg.sender tracks the immediate caller. If the owner interacts with a malicious contract (e.g., claiming an airdrop), that contract can call the victim contract while tx.origin still equals owner.
- **Explanation (ID)**: tx.origin melacak EOA awal yang memulai rantai panggilan, sedangkan msg.sender melacak pemanggil langsung. Jika pemilik berinteraksi dengan kontrak umpan, kontrak itu bisa memanggil kontrak korban dengan tx.origin tetap milik pemilik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0034 — smart_contracts | L1 (Understand / conceptual)

- **EN Stem**: A developer new to Solidity asks why the EVM has no built-in opcode to fetch live JSON prices directly from an external HTTPS REST API during contract execution. What fundamental blockchain requirement prevents this?
- **ID Stem**: Seorang pengembang baru Solidity menanyakan mengapa EVM tidak memiliki opcode bawaan untuk mengambil harga JSON langsung dari API REST HTTPS eksternal saat eksekusi kontrak. Persyaratan mendasar blockchain apa yang mencegah hal ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Smart Contract Determinism & Oracles | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** HTTPS requests exceed the 256-bit word size of Solidity integers. | **ID:** Permintaan HTTPS melebihi ukuran kata 256-bit dari integer Solidity.
  - _Rationale EN_: Word size has nothing to do with network I/O sandboxing.
  - _Rationale ID_: Ukuran kata integer tidak ada hubungannya dengan isolasi I/O jaringan.
- [   ] `opt_1`: **EN:** External APIs are only permitted on Proof-of-Work chains, not Proof-of-Stake. | **ID:** API eksternal hanya diizinkan pada rantai Proof-of-Work, bukan Proof-of-Stake.
  - _Rationale EN_: Determinism applies equally to PoW, PoS, and permissioned BFT smart contract engines.
  - _Rationale ID_: Determinisme berlaku sama pada mesin kontrak pintar PoW, PoS, maupun BFT berizin.
- [KEY] `opt_2`: **EN:** Nodes must execute deterministically to reach identical state. | **ID:** Node harus mengeksekusi deterministik demi status akhir identik.
  - _Rationale EN_: Correct: External APIs can return different responses or fail across nodes, which would shatter consensus.
  - _Rationale ID_: Benar: API eksternal bisa memberi respons berbeda atau gagal antar-node sehingga merusak konsensus.
- [   ] `opt_3`: **EN:** EVM bytecode only supports UDP packets and lacks TLS 1.3 cipher suites. | **ID:** Bytecode EVM hanya mendukung paket UDP dan tidak memiliki cipher suite TLS 1.3.
  - _Rationale EN_: The EVM is sandboxed from all network I/O (both UDP and TCP) by design for determinism.
  - _Rationale ID_: EVM diisolasi dari seluruh I/O jaringan (baik UDP maupun TCP) demi determinisme.

- **Explanation (EN)**: Every validating node independently re-executes smart contract transactions. If contracts made live network calls or read local clocks/RNGs, nodes would receive different answers and diverge on state. Oracles push signed/attested data on-chain instead.
- **Explanation (ID)**: Setiap node validator mengeksekusi ulang transaksi kontrak pintar secara mandiri. Jika kontrak memanggil API langsung, node bisa mendapat hasil berbeda dan gagal mencapai konsensus. Karena itu data eksternal masuk melalui transaksi oracle.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0035 — smart_contracts | L4 (Evaluate / analytical)

- **EN Stem**: An on-chain raffle contract awarding a $100,000 prize selects the winner using `uint256(blockhash(block.number - 1)) % participants.length`. Why is this randomness source unsafe, and what should replace it?
- **ID Stem**: Sebuah kontrak undian on-chain berhadiah $100.000 memilih pemenang memakai `uint256(blockhash(block.number - 1)) % participants.length`. Mengapa sumber keacakan ini tidak aman dan apa penggantinya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Smart Contract Security & Randomness | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Modulo arithmetic leaks private keys; replace % with SHA-256 bit shifting. | **ID:** Aritmetika modulo membocorkan kunci privat; ganti % dengan pergeseran bit SHA-256.
  - _Rationale EN_: Modulo does not leak private keys; the flaw is predictable and proposer-biasable entropy.
  - _Rationale ID_: Operasi modulo tidak membocorkan kunci privat; masalahnya adalah entropi yang dapat diprediksi validator.
- [   ] `opt_1`: **EN:** block.number resets to zero after every 10,000 blocks on EVM chains. | **ID:** block.number kembali ke nol setiap 10.000 blok pada rantai EVM.
  - _Rationale EN_: block.number increments monotonically and never resets every 10,000 blocks.
  - _Rationale ID_: block.number bertambah monoton dan tidak pernah kembali ke nol setiap 10.000 blok.
- [   ] `opt_2`: **EN:** Replace blockhash with block.timestamp, which validators cannot influence at all. | **ID:** Ganti blockhash dengan block.timestamp yang sama sekali tidak bisa dipengaruhi validator.
  - _Rationale EN_: Validators can also manipulate block.timestamp within protocol drift bounds and know it at proposal time.
  - _Rationale ID_: Validator juga dapat menggeser block.timestamp dalam batas toleransi dan mengetahuinya saat mengusulkan blok.
- [KEY] `opt_3`: **EN:** Validators can bias or predict block hashes; use a cryptographic VRF oracle. | **ID:** Validator dapat memprediksi atau memengaruhi hash blok; gunakan oracle VRF kriptografis.
  - _Rationale EN_: Correct: A block proposer can withhold unfavorable blocks or compute outcomes in advance; VRF provides verifiable unbiased randomness.
  - _Rationale ID_: Benar: Pengusul blok dapat menahan blok yang merugikan atau menghitung hasil lebih dulu; VRF memberi keacakan terverifikasi.

- **Explanation (EN)**: Block attributes like blockhash and block.timestamp are known to or biasable by block proposers, and any contract calling in the same block can read them. Verifiable Random Functions (VRF) or commit-reveal schemes provide unbiased, verifiable randomness.
- **Explanation (ID)**: Atribut blok seperti blockhash dan block.timestamp diketahui serta dapat dipengaruhi pengusul blok. Verifiable Random Function (VRF) atau skema commit-reveal menyediakan keacakan yang dapat diverifikasi tanpa bias pengusul.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0036 — smart_contracts | L2 (Apply / situational_judgment)

- **EN Stem**: A corporate DeFi operations wallet grants `type(uint256).max` (unlimited) USDC approval to a third-party aggregator router for a single $5,000 swap. Three months later, that router is exploited and the wallet loses $2M in idle USDC. Which operational control prevents this?
- **ID Stem**: Dompet operasi DeFi perusahaan memberi izin (approval) USDC tak terbatas `type(uint256).max` ke router agregator pihak ketiga untuk satu swap $5.000. Tiga bulan kemudian router itu diretas dan dompet kehilangan $2 juta USDC menganggur. Kontrol operasional apa yang mencegah ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Tokenized Assets & Authorization Scope | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Grant exact per-transaction allowances or revoke approvals immediately after settlement. | **ID:** Berikan izin sesuai nominal transaksi atau cabut approval segera setelah selesai.
  - _Rationale EN_: Correct: Scoping allowances to the exact swap amount (or revoking afterward) caps exposure to $5,000 instead of $2M.
  - _Rationale ID_: Benar: Membatasi izin sesuai nominal swap (atau mencabutnya setelah transaksi) membatasi eksposur maksimal $5.000.
- [   ] `opt_1`: **EN:** Store all USDC in the same wallet and rely on EIP-1559 base fees to block drains. | **ID:** Simpan semua USDC di dompet yang sama dan andalkan biaya dasar EIP-1559 untuk memblokir.
  - _Rationale EN_: EIP-1559 gas fees do not block authorized transferFrom calls by approved spenders.
  - _Rationale ID_: Biaya gas EIP-1559 tidak memblokir panggilan transferFrom oleh pihak yang sudah diberi izin.
- [   ] `opt_2`: **EN:** Rotate the wallet’s ECDSA public key while keeping the same smart contract address. | **ID:** Putar kunci publik ECDSA dompet sambil mempertahankan alamat kontrak yang sama.
  - _Rationale EN_: In EOA wallets, changing the private/public key changes the address itself; existing allowances on the old address stay active.
  - _Rationale ID_: Pada dompet EOA, mengganti kunci berarti mengganti alamat; izin pada alamat lama tetap berlaku jika dana masih di sana.
- [   ] `opt_3`: **EN:** Switch from ERC-20 transferFrom to raw ETH transfers to bypass approvals. | **ID:** Beralih dari transferFrom ERC-20 ke transfer ETH mentah untuk melewati sistem izin.
  - _Rationale EN_: USDC is an ERC-20 token and cannot be moved as native ETH.
  - _Rationale ID_: USDC adalah token ERC-20 yang tidak dapat dipindahkan sebagai ETH asli.

- **Explanation (EN)**: Unlimited ERC-20 approvals persist indefinitely until revoked. If an approved spender contract is later compromised, it can call transferFrom() up to the wallet’s full balance. Scoping approvals to exact amounts or using ephemeral/signature-based permits minimizes blast radius.
- **Explanation (ID)**: Izin ERC-20 tak terbatas berlaku permanen hingga dicabut. Jika kontrak penerima izin diretas di kemudian hari, ia dapat menguras seluruh saldo token melalui transferFrom(). Membatasi nominal izin atau mencabutnya langsung meminimalkan risiko.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0037 — smart_contracts | L3 (Analyze / analytical)

- **EN Stem**: In a Solidity staking contract without floating-point types, a developer writes `reward = (amount / 10000) * basisPoints` where `amount = 8500` and `basisPoints = 500` (5%). What value does `reward` evaluate to, and how should the expression be fixed?
- **ID Stem**: Dalam kontrak staking Solidity tanpa tipe floating-point, pengembang menulis `reward = (amount / 10000) * basisPoints` dengan `amount = 8500` dan `basisPoints = 500` (5%). Berapa nilai `reward` yang dihasilkan dan bagaimana cara memperbaikinya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Smart Contract Logic & Arithmetic | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** It reverts with division-by-zero; swap the numerator and denominator. | **ID:** Kontrak gagal karena pembagian nol; tukar pembilang dan penyebutnya.
  - _Rationale EN_: 10000 is non-zero, so it does not revert; it silently truncates to zero.
  - _Rationale ID_: 10000 bukan nol sehingga tidak revert, melainkan diam-diam terpotong menjadi nol.
- [KEY] `opt_1`: **EN:** It truncates to 0; multiply first as `(amount * basisPoints) / 10000`. | **ID:** Hasilnya terpotong menjadi 0; kalikan dulu menjadi `(amount * basisPoints) / 10000`.
  - _Rationale EN_: Correct: Integer division 8500 / 10000 = 0; multiplying first yields 4,250,000 / 10000 = 425.
  - _Rationale ID_: Benar: Pembagian bulat 8500 / 10000 = 0; mengalikan dulu menghasilkan 4.250.000 / 10000 = 425.
- [   ] `opt_2`: **EN:** It rounds up to 500; cast both operands to float64 before dividing. | **ID:** Hasilnya dibulatkan ke 500; ubah kedua operan menjadi float64 sebelum membagi.
  - _Rationale EN_: Solidity has no float64 runtime type, and EVM integer division truncates down, not up.
  - _Rationale ID_: Solidity tidak memiliki tipe float64 dan pembagian bulat EVM selalu memotong ke bawah.
- [   ] `opt_3`: **EN:** It evaluates to 425 automatically because the EVM uses IEEE-754 decimals. | **ID:** Hasilnya otomatis 425 karena EVM memakai desimal IEEE-754.
  - _Rationale EN_: The EVM only supports integer arithmetic and truncates remainders on division.
  - _Rationale ID_: EVM hanya mendukung aritmetika bilangan bulat dan membuang sisa pembagian.

- **Explanation (EN)**: Because the EVM performs integer division that truncates toward zero, dividing before multiplying destroys precision for inputs smaller than the denominator. Multiplying before dividing (`(amount * basisPoints) / 10000`) yields the exact 425.
- **Explanation (ID)**: Karena EVM melakukan pembagian bilangan bulat yang membuang pecahan, membagi sebelum mengalikan menghilangkan presisi untuk nilai di bawah penyebut. Mengalikan terlebih dahulu menghasilkan angka tepat 425.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0038 — smart_contracts | L2 (Evaluate / conceptual)

- **EN Stem**: Before deploying an immutable cross-chain vault holding $50M, a team has 100% line coverage from standard unit tests. Why do senior smart contract auditors still require stateful invariant fuzzing or formal verification?
- **ID Stem**: Sebelum men-deploy brankas lintas rantai imutabel senilai $50 juta, sebuah tim sudah mencapai cakupan baris 100% dari uji unit standar. Mengapa auditor kontrak pintar senior tetap mewajibkan stateful invariant fuzzing atau verifikasi formal?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Smart Contract Verification & Assurance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Line coverage tools cannot measure gas fees on Ethereum testnets. | **ID:** Alat cakupan baris tidak dapat mengukur biaya gas pada testnet Ethereum.
  - _Rationale EN_: Gas profiling is separate from testing multi-step state-machine exploits.
  - _Rationale ID_: Pengukuran gas terpisah dari pengujian celah urutan status multi-langkah.
- [   ] `opt_1`: **EN:** Fuzzing replaces the need for access control modifiers like onlyOwner. | **ID:** Fuzzing menggantikan kebutuhan modifier kontrol akses seperti onlyOwner.
  - _Rationale EN_: Fuzzing verifies access controls; it does not replace them.
  - _Rationale ID_: Fuzzing menguji ketahanan kontrol akses, bukan menggantikannya.
- [KEY] `opt_2`: **EN:** Unit tests miss adversarial call sequences that break global invariants. | **ID:** Uji unit melewatkan urutan panggilan musuh yang merusak invarian global.
  - _Rationale EN_: Correct: Stateful fuzzing and formal proofs test arbitrary call orders and extreme inputs against invariants like solvency.
  - _Rationale ID_: Benar: Stateful fuzzing dan pembuktian formal menguji urutan panggilan acak dan input ekstrem terhadap invarian solvabilitas.
- [   ] `opt_3`: **EN:** Formal verification automatically upgrades buggy contracts after mainnet launch. | **ID:** Verifikasi formal otomatis memperbarui kontrak bermasalah setelah peluncuran mainnet.
  - _Rationale EN_: Formal verification happens pre-deployment and cannot alter immutable bytecode post-launch.
  - _Rationale ID_: Verifikasi formal dilakukan sebelum deployment dan tidak dapat mengubah bytecode imutabel setelah rilis.

- **Explanation (EN)**: 100% line coverage only proves every line ran in anticipated scenarios. Stateful invariant fuzzing and formal verification systematically search across arbitrary call sequences and edge values to prove critical invariants (e.g., total claims <= vault reserves) always hold.
- **Explanation (ID)**: Cakupan baris 100% hanya membuktikan setiap baris berjalan pada skenario terduga. Stateful invariant fuzzing dan verifikasi formal menelusuri urutan panggilan acak dan nilai ekstrem untuk membuktikan invarian kritis (misalnya total klaim <= cadangan brankas) selalu terjaga.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0039 — enterprise_fit | L4 (Evaluate / situational_judgment)

- **EN Stem**: An internal HR department at a single retail corporation proposes building a private blockchain to record employee leave requests, even though the HR database administrator is already trusted by all departments. According to NISTIR 8202 suitability criteria, what should the enterprise architect recommend?
- **ID Stem**: Departemen SDM internal di satu perusahaan ritel mengusulkan membangun blockchain privat untuk mencatat pengajuan cuti karyawan, padahal administrator basis data SDM sudah dipercaya semua divisi. Menurut kriteria kelayakan NISTIR 8202, apa rekomendasi arsitek perusahaan?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Application Considerations — When to Use a Blockchain | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Deploy a public Proof-of-Work chain so employees can mine their own leave approvals. | **ID:** Gelar rantai Proof-of-Work publik agar karyawan dapat menambang persetujuan cutinya.
  - _Rationale EN_: Public PoW exposes internal HR data and adds unnecessary mining latency.
  - _Rationale ID_: PoW publik memaparkan data SDM internal dan menambah latensi penambangan yang tidak perlu.
- [   ] `opt_1`: **EN:** Adopt a 20-node permissioned BFT cluster inside the same HR VPC. | **ID:** Terapkan kluster BFT berizin 20-node di dalam VPC SDM yang sama.
  - _Rationale EN_: Running 20 BFT nodes under one admin gives consensus overhead without true decentralization.
  - _Rationale ID_: Menjalankan 20 node BFT di bawah satu admin hanya menambah kerumitan tanpa desentralisasi nyata.
- [   ] `opt_2`: **EN:** Store leave balances on a Layer-2 rollup to comply with corporate payroll. | **ID:** Simpan saldo cuti di Layer-2 rollup demi kepatuhan penggajian perusahaan.
  - _Rationale EN_: Rollups still anchor to public chains and are overkill for single-entity internal HR workflows.
  - _Rationale ID_: Rollup tetap berlabuh ke rantai publik dan berlebihan untuk alur kerja SDM satu perusahaan.
- [KEY] `opt_3`: **EN:** Use a central SQL DB with audit logs; single writers need no chain. | **ID:** Pakai SQL terpusat dengan log audit; satu penulis tak butuh rantai.
  - _Rationale EN_: Correct: Without multiple mutually distrusting writers, blockchain adds consensus overhead with zero governance benefit.
  - _Rationale ID_: Benar: Tanpa banyak penulis yang saling tidak percaya, blockchain hanya menambah beban konsensus tanpa manfaat tata kelola.

- **Explanation (EN)**: NISTIR 8202 emphasizes that blockchains are suited when multiple parties need a shared, tamper-evident ledger without a single trusted intermediary. When one organization controls all writes and is already trusted, a standard relational database with append-only audit logs is superior.
- **Explanation (ID)**: NISTIR 8202 menegaskan bahwa blockchain cocok saat banyak pihak butuh buku besar bersama tanpa perantara tunggal yang dipercaya. Bila satu organisasi sudah mengendalikan seluruh penulisan dan dipercaya, basis data relasional dengan log audit jauh lebih unggul.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0040 — enterprise_fit | L3 (Analyze / analytical)

- **EN Stem**: Five regulated commercial banks are building a shared trade-finance ledger. Regulators mandate that only KYC-vetted banks may operate validator nodes and that bilateral invoice terms between Bank A and Bank B remain invisible to Banks C, D, and E. Which architecture fits best?
- **ID Stem**: Lima bank komersial teregulasi membangun buku besar pembiayaan perdagangan bersama. Regulator mewajibkan hanya bank lolos KYC yang boleh menjalankan node validator dan ketentuan faktur bilateral antara Bank A dan Bank B tetap tersembunyi dari Bank C, D, dan E. Arsitektur mana yang paling sesuai?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Permissioned vs. Permissionless Blockchains | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** A permissioned ledger (Fabric or Besu) with PKI and private data. | **ID:** Buku besar berizin (Fabric/Besu) dengan PKI dan data privat.
  - _Rationale EN_: Correct: Permissioned ledgers enforce node identity via PKI and isolate bilateral payloads using channels or private state.
  - _Rationale ID_: Benar: Buku besar berizin menegakkan identitas node via PKI serta mengisolasi data bilateral melalui kanal atau status privat.
- [   ] `opt_1`: **EN:** A public permissionless Proof-of-Work network storing plaintext JSON invoices. | **ID:** Jaringan Proof-of-Work publik tanpa izin yang menyimpan faktur JSON teks biasa.
  - _Rationale EN_: Public PoW allows anonymous miners and exposes plaintext invoices globally.
  - _Rationale ID_: PoW publik mengizinkan penambang anonim dan memaparkan faktur teks biasa secara global.
- [   ] `opt_2`: **EN:** A single-node MySQL database hosted exclusively on Bank A’s internal laptop. | **ID:** Basis data MySQL satu node yang di-host eksklusif di laptop internal Bank A.
  - _Rationale EN_: A single-node DB on Bank A’s hardware gives Bank A unilateral control over competitors’ records.
  - _Rationale ID_: Basis data tunggal di perangkat Bank A memberi Bank A kendali sepihak atas catatan pesaingnya.
- [   ] `opt_3`: **EN:** An unpermissioned meme-token Layer-1 chain using open mempools without encryption. | **ID:** Rantai Layer-1 token publik tanpa izin dengan mempool terbuka tanpa enkripsi.
  - _Rationale EN_: Open mempools leak bilateral invoice terms and fail regulatory node-vetting mandates.
  - _Rationale ID_: Mempool terbuka membocorkan isi faktur bilateral dan melanggar aturan verifikasi node regulator.

- **Explanation (EN)**: Permissioned enterprise platforms like Hyperledger Fabric (via Membership Service Providers and private channels/collections) and Hyperledger Besu (with permissioning and Tessera privacy) satisfy regulated node identity and bilateral confidentiality.
- **Explanation (ID)**: Platform perusahaan berizin seperti Hyperledger Fabric (dengan MSP dan kanal/koleksi privat) serta Hyperledger Besu memenuhi persyaratan identitas node teregulasi dan kerahasiaan data bilateral antarbank.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0041 — enterprise_fit | L4 (Evaluate / situational_judgment)

- **EN Stem**: A fintech treasury team is choosing between an Optimistic Rollup and a ZK-Rollup for settling high-value institutional USDC transfers back to Ethereum L1 via the canonical bridge, and they cannot accept a 7-day withdrawal delay. Which L2 design avoids that challenge window?
- **ID Stem**: Tim kas fintech memilih antara Optimistic Rollup dan ZK-Rollup untuk menyelesaikan transfer USDC institusional bernilai besar kembali ke Ethereum L1 melalui jembatan kanonik, dan mereka tidak dapat menerima jeda penarikan 7 hari. Desain L2 mana yang menghindari jendela sanggahan tersebut?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Scalability & Layer-2 Architectures | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** State channels, because they publish every institutional transfer in plaintext on L1. | **ID:** Kanal status, karena mempublikasikan setiap transfer institusional secara terbuka di L1.
  - _Rationale EN_: State channels keep intermediate transfers off-chain between fixed counterparties and are not general L2 rollups.
  - _Rationale ID_: Kanal status menyimpan transfer perantara di off-chain antar-pihak tetap dan bukan rollup umum.
- [KEY] `opt_1`: **EN:** ZK-Rollup, because L1 finalizes withdrawals once the validity proof verifies. | **ID:** ZK-Rollup, karena L1 memfinalisasi penarikan begitu bukti validitas terverifikasi.
  - _Rationale EN_: Correct: Validity proofs prove correctness upfront on L1, eliminating the 7-day fraud-proof challenge period.
  - _Rationale ID_: Benar: Bukti validitas membuktikan kebenaran di muka pada L1 sehingga menghapus masa tunggu sanggahan 7 hari.
- [   ] `opt_2`: **EN:** Optimistic Rollup, because fraud proofs settle canonical withdrawals in 12 seconds. | **ID:** Optimistic Rollup, karena bukti penipuan menuntaskan penarikan kanonik dalam 12 detik.
  - _Rationale EN_: Canonical Optimistic Rollup bridges require waiting out the multi-day challenge window (typically 7 days).
  - _Rationale ID_: Jembatan kanonik Optimistic Rollup mewajibkan masa tunggu tantangan multi-hari (umumnya 7 hari).
- [   ] `opt_3`: **EN:** Sidechains, because they inherit 100% of Ethereum L1 security with zero bridges. | **ID:** Sidechain, karena mewarisi 100% keamanan Ethereum L1 tanpa jembatan sama sekali.
  - _Rationale EN_: Sidechains rely on their own validator set and bridge security, not L1 validity/fraud proofs.
  - _Rationale ID_: Sidechain bergantung pada himpunan validator dan keamanannya sendiri, bukan bukti L1.

- **Explanation (EN)**: Optimistic Rollups assume batches are valid and rely on a 7-day challenge window for anyone to submit a fraud proof. ZK-Rollups attach a cryptographic validity proof to every batch, allowing canonical L1 withdrawals as soon as L1 verifies the proof.
- **Explanation (ID)**: Optimistic Rollup mengasumsikan batch sah dan butuh jendela sanggahan 7 hari untuk bukti penipuan. ZK-Rollup menyertakan bukti validitas kriptografis di tiap batch sehingga penarikan kanonik L1 langsung final begitu bukti diverifikasi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0042 — enterprise_fit | L2 (Apply / situational_judgment)

- **EN Stem**: A regional healthcare consortium wants an immutable audit trail of patient consent approvals while complying with statutory right-to-erasure mandates (such as GDPR Article 17 / UU PDP). How should patient data be structured relative to the blockchain?
- **ID Stem**: Sebuah konsorsium layanan kesehatan regional menginginkan jejak audit imutabel atas persetujuan pasien sekaligus mematuhi hak penghapusan data (seperti Pasal 17 GDPR / UU PDP). Bagaimana data pasien seharusnya distrukturkan terhadap blockchain?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Privacy & Regulatory Constraints | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Store raw patient records on-chain using Base64 encoding to satisfy privacy laws. | **ID:** Simpan rekaman pasien mentah di on-chain memakai pengkodean Base64 demi kepatuhan privasi.
  - _Rationale EN_: Base64 is trivial encoding, not encryption or erasure, and leaves PII permanently exposed.
  - _Rationale ID_: Base64 hanyalah pengkodean biasa yang mudah dibaca, bukan enkripsi atau penghapusan data.
- [   ] `opt_1`: **EN:** Hash the patient’s national ID without a salt so anyone can look it up on-chain. | **ID:** Lakukan hash nomor identitas nasional tanpa garam agar siapa saja bisa mencarinya.
  - _Rationale EN_: Unsalted hashes of low-entropy national IDs are trivially reversed via rainbow/brute-force tables.
  - _Rationale ID_: Hash tanpa garam atas nomor identitas berentropi rendah sangat mudah dibalik dengan tabel pelangi.
- [KEY] `opt_2`: **EN:** Store PII off-chain in erasable databases and anchor only salted hashes on-chain. | **ID:** Simpan PII off-chain di basis data yang dapat dihapus dan jangkarkan hash bergaram on-chain.
  - _Rationale EN_: Correct: Deleting the off-chain record (and/or its encryption key) satisfies erasure while the salted hash leaves zero PII on-chain.
  - _Rationale ID_: Benar: Menghapus rekaman off-chain (atau kunci enkripsinya) memenuhi hak hapus sementara hash bergaram tidak menyisakan PII.
- [   ] `opt_3`: **EN:** Write plaintext patient names on-chain and ask every node to run SQL DELETE later. | **ID:** Tulis nama pasien teks biasa di on-chain lalu minta tiap node menjalankan SQL DELETE nanti.
  - _Rationale EN_: Immutable replicated blocks cannot be selectively deleted via SQL DELETE without breaking consensus.
  - _Rationale ID_: Blok imutabel yang tereplikasi tidak dapat dihapus selektif dengan SQL DELETE tanpa merusak konsensus.

- **Explanation (EN)**: Immutable ledgers conflict with data erasure if personal data is written on-chain. Storing PII off-chain (encrypted or in an erasable store) and anchoring only salted hashes or commitments on-chain preserves verifiability without trapping PII.
- **Explanation (ID)**: Buku besar imutabel berbenturan dengan hak penghapusan jika data pribadi ditulis langsung ke rantai. Menyimpan PII di off-chain dan hanya menjangkarkan hash bergaram di on-chain menjaga keterujian tanpa mengunci PII.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0043 — enterprise_fit | L1 (Understand / conceptual)

- **EN Stem**: A coffee distributor advertises that recording farm shipments on a blockchain mathematically guarantees the beans are 100% organic. What limitation of blockchain technology does this claim overlook?
- **ID Stem**: Seorang distributor kopi mengiklankan bahwa pencatatan pengiriman kebun di blockchain menjamin secara matematis bahwa biji kopi 100% organik. Keterbatasan teknologi blockchain apa yang diabaikan klaim ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Physical-to-Digital Attestation Limitations | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Blockchain hash functions only accept numeric financial amounts, not agricultural SKUs. | **ID:** Fungsi hash blockchain hanya menerima angka keuangan, bukan SKU pertanian.
  - _Rationale EN_: Hashes accept arbitrary bytes including supply-chain SKU metadata.
  - _Rationale ID_: Fungsi hash menerima byte data apa pun termasuk metadata SKU rantai pasok.
- [   ] `opt_1`: **EN:** Supply chain barcodes automatically trigger ECDSA slashing on farm sensors. | **ID:** Kode batang rantai pasok otomatis memicu pemotongan ECDSA pada sensor kebun.
  - _Rationale EN_: Barcodes do not trigger cryptographic slashing on physical sensors.
  - _Rationale ID_: Kode batang tidak memicu pemotongan kriptografis pada sensor fisik.
- [   ] `opt_2`: **EN:** Permissioned ledgers delete physical shipment records after 30 days by default. | **ID:** Buku besar berizin otomatis menghapus catatan pengiriman fisik setelah 30 hari.
  - _Rationale EN_: Ledgers retain historical records; the gap is physical-to-digital attestation, not retention.
  - _Rationale ID_: Buku besar menyimpan riwayat catatan; celahnya ada pada pembuktian fakta fisik saat pencatatan.
- [KEY] `opt_3`: **EN:** Ledgers preserve data after entry but cannot verify physical-world truth at origin. | **ID:** Buku besar menjaga data setelah masuk namun tak bisa memverifikasi fakta fisik asal.
  - _Rationale EN_: Correct: The "oracle problem" means false physical inputs logged at the source remain immutably false on-chain.
  - _Rationale ID_: Benar: Masalah oracle berarti input fisik palsu yang dicatat di hulu akan tetap tercatat palsu secara imutabel.

- **Explanation (EN)**: Blockchains enforce integrity of digital records once submitted, but cannot independently verify whether a physical farmer or IoT sensor told the truth before signing. Tamper-evident hardware, independent auditors, and physical seals are still required.
- **Explanation (ID)**: Blockchain menjamin integritas catatan digital setelah dikirim, tetapi tidak dapat memverifikasi sendiri apakah petani atau sensor IoT memasukkan fakta fisik yang jujur. Audit fisik dan segel perangkat keras tetap dibutuhkan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0044 — enterprise_fit | L2 (Apply / situational_judgment)

- **EN Stem**: Two financial institutions trade tokenized corporate bonds on a shared ledger, but currently transfer the bond on Tuesday and wire fiat cash on Wednesday, creating overnight counterparty default risk. How does on-chain atomic Delivery-versus-Payment (DvP) eliminate this risk?
- **ID Stem**: Dua lembaga keuangan memperdagangkan obligasi korporasi ter-tokenisasi di buku besar bersama, namun saat ini mengirim obligasi pada Selasa dan mentransfer kas fiat pada Rabu sehingga muncul risiko gagal bayar semalam. Bagaimana Delivery-versus-Payment (DvP) atomik on-chain menghilangkan risiko ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Financial Use Cases & Atomic Settlement | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Both asset and cash legs execute atomically in one transaction or both revert. | **ID:** Kaki aset dan kas dieksekusi atomik dalam satu transaksi atau keduanya batal.
  - _Rationale EN_: Correct: Atomic DvP ties both transfers into a single state transition, removing principal/settlement lag risk.
  - _Rationale ID_: Benar: DvP atomik mengikat kedua transfer dalam satu transisi status sehingga risiko jeda penyelesaian hilang.
- [   ] `opt_1`: **EN:** The seller’s bond is burned on Tuesday and re-minted manually by a bank clerk on Friday. | **ID:** Obligasi penjual dibakar pada Selasa dan dicetak ulang manual oleh staf bank pada Jumat.
  - _Rationale EN_: Manual burning and re-minting preserves multi-day operational and counterparty risk.
  - _Rationale ID_: Pembakaran dan pencetakan ulang manual tetap menyisakan risiko operasional dan jeda hari.
- [   ] `opt_2`: **EN:** Both institutions share one master private key to avoid signing two transactions. | **ID:** Kedua lembaga berbagi satu kunci privat utama agar tidak menandatangani dua transaksi.
  - _Rationale EN_: Sharing one private key destroys non-repudiation and custody isolation.
  - _Rationale ID_: Berbagi satu kunci privat merusak nir-penyangkalan dan isolasi kustodi.
- [   ] `opt_3`: **EN:** The ledger waits 30 days before confirming either leg to average out FX volatility. | **ID:** Buku besar menunggu 30 hari sebelum mengonfirmasi kedua sisi untuk meratakan volatilitas.
  - _Rationale EN_: Delaying settlement increases counterparty exposure rather than eliminating it.
  - _Rationale ID_: Menunda penyelesaian justru memperbesar eksposur pihak lawan.

- **Explanation (EN)**: Atomic DvP executes the delivery of tokenized securities and the payment of tokenized cash within one indivisible smart contract transaction—either both legs succeed together or neither occurs.
- **Explanation (ID)**: DvP atomik mengeksekusi penyerahan efek ter-tokenisasi dan pembayaran kas ter-tokenisasi dalam satu transaksi kontrak pintar yang tak terpisahkan—keduanya berhasil bersamaan atau batal bersama.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0045 — enterprise_fit | L4 (Evaluate / analytical)

- **EN Stem**: An industry consortium launches a 10-validator BFT ledger where the founding anchor bank operates 4 validator nodes and six partner firms operate 1 node each. Why does this governance allocation undermine consortium neutrality?
- **ID Stem**: Sebuah konsorsium industri meluncurkan buku besar BFT 10-validator di mana bank pendiri mengoperasikan 4 node validator dan enam perusahaan mitra masing-masing 1 node. Mengapa alokasi tata kelola ini melemahkan netralitas konsorsium?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Consortium Governance & Node Distribution | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 4 nodes automatically grant the bank 51% Proof-of-Work mining superiority. | **ID:** 4 node otomatis memberi bank keunggulan penambangan Proof-of-Work 51%.
  - _Rationale EN_: BFT consortiums do not use Proof-of-Work mining, and 4/10 is 40%, not 51%.
  - _Rationale ID_: Konsorsium BFT tidak memakai Proof-of-Work dan 4/10 adalah 40%, bukan 51%.
- [KEY] `opt_1`: **EN:** Holding 4 of 10 nodes exceeds 1/3, letting the bank unilaterally halt finality. | **ID:** Memegang 4 dari 10 node melebihi 1/3, membiarkan bank menghentikan finalitas sepihak.
  - _Rationale EN_: Correct: With N=10, quorum needs 7 nodes (2f+1). Taking 4 nodes offline leaves only 6, halting all consensus.
  - _Rationale ID_: Benar: Dengan N=10, kuorum butuh 7 node. Mematikan 4 node menyisakan 6 node sehingga konsensus terhenti.
- [   ] `opt_2`: **EN:** Operating 4 nodes allows the bank to decrypt private channels of the other 6 firms. | **ID:** Mengoperasikan 4 node membiarkan bank mendekripsi kanal privat milik 6 mitra lainnya.
  - _Rationale EN_: Channel encryption/isolation is separate from BFT validator count.
  - _Rationale ID_: Enkripsi atau isolasi kanal terpisah dari jumlah node validator BFT.
- [   ] `opt_3`: **EN:** BFT requires every participant to run an odd number of nodes to compute SHA-256. | **ID:** BFT mewajibkan setiap peserta menjalankan jumlah node ganjil untuk menghitung SHA-256.
  - _Rationale EN_: SHA-256 has no node-parity requirement, and BFT works with N=10 (3f+1 for f=3).
  - _Rationale ID_: SHA-256 tidak mensyaratkan jumlah node ganjil, dan BFT tetap berjalan pada N=10.

- **Explanation (EN)**: In a 10-node BFT network, consensus requires 7 agreeing validators (2f+1 where f=3). Because the anchor bank controls 4 nodes, it can unilaterally deny quorum and freeze the entire consortium ledger.
- **Explanation (ID)**: Pada jaringan BFT 10-node, konsensus butuh 7 validator setuju (2f+1 dengan f=3). Karena bank pendiri memegang 4 node, ia dapat menggagalkan kuorum dan membekukan seluruh buku besar konsorsium secara sepihak.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0046 — enterprise_fit | L2 (Apply / situational_judgment)

- **EN Stem**: A logistics platform plans to store 10 MB scanned PDF bills of lading directly inside EVM smart contract storage so every partner can retrieve them. Why does an enterprise architect reject on-chain PDF storage, and what alternative is standard?
- **ID Stem**: Sebuah platform logistik berencana menyimpan berkas PDF konosemen berukuran 10 MB langsung di penyimpanan kontrak pintar EVM agar semua mitra dapat mengunduhnya. Mengapa arsitek perusahaan menolak penyimpanan PDF on-chain dan apa alternatif standarnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: On-Chain vs. Off-Chain Data Storage | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Storing PDFs on-chain automatically converts them into executable Solidity bytecode. | **ID:** Menyimpan PDF di on-chain otomatis mengubahnya menjadi bytecode Solidity yang dapat dieksekusi.
  - _Rationale EN_: Data stored in contract storage is passive bytes, not executed as bytecode.
  - _Rationale ID_: Data di penyimpanan kontrak hanyalah byte pasif, bukan bytecode yang dieksekusi.
- [   ] `opt_1`: **EN:** Off-chain storage requires running a Proof-of-Work miner inside every PDF reader. | **ID:** Penyimpanan off-chain mewajibkan penambang Proof-of-Work di dalam setiap pembaca PDF.
  - _Rationale EN_: Off-chain object stores or IPFS nodes need no PoW mining.
  - _Rationale ID_: Penyimpanan objek off-chain atau node IPFS tidak memerlukan penambangan PoW.
- [KEY] `opt_2`: **EN:** On-chain blobs bloat nodes; store off-chain with an on-chain hash. | **ID:** Blob on-chain membengkakkan tiap node dan boros gas; simpan off-chain dengan hash on-chain.
  - _Rationale EN_: Correct: Storing the PDF off-chain (e.g., S3 or IPFS) and anchoring its SHA-256 hash on-chain preserves integrity at minimal cost.
  - _Rationale ID_: Benar: Menyimpan PDF di off-chain dan menjangkarkan hash SHA-256 di on-chain menjaga integritas dengan biaya minimal.
- [   ] `opt_3`: **EN:** EVM smart contracts reject any file containing more than 128 ASCII characters. | **ID:** Kontrak pintar EVM menolak berkas apa pun yang berisi lebih dari 128 karakter ASCII.
  - _Rationale EN_: The EVM has no 128-character limit; the barrier is replication bloat and gas cost.
  - _Rationale ID_: EVM tidak memiliki batas 128 karakter; hambatannya adalah pembengkakan replikasi dan biaya gas.

- **Explanation (EN)**: Every full node must replicate on-chain state, making large binary storage prohibitively expensive and slow to sync. Best practice is storing large documents off-chain (object storage or IPFS) and anchoring their cryptographic hash on-chain.
- **Explanation (ID)**: Setiap node penuh harus mereplikasi status on-chain sehingga penyimpanan berkas besar sangat mahal dan memperlambat sinkronisasi. Praktik terbaik adalah menyimpan dokumen di off-chain dan hanya mencatat hash kriptografisnya di on-chain.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0047 — enterprise_fit | L1 (Understand / conceptual)

- **EN Stem**: A university issues digital diplomas using Decentralized Identifiers (DIDs) and Verifiable Credentials so employers can verify authenticity in seconds without calling the registrar. What actually resides on the public blockchain in this architecture?
- **ID Stem**: Sebuah universitas menerbitkan ijazah digital memakai Decentralized Identifier (DID) dan Verifiable Credential agar perusahaan dapat memverifikasi keasliannya dalam hitungan detik tanpa menelepon bagian akademik. Apa yang sebenarnya disimpan di blockchain publik pada arsitektur ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Identity Management & PKI Alternatives | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Every graduate’s full academic transcript and national ID in plaintext. | **ID:** Seluruh transkrip nilai lengkap dan nomor identitas lulusan dalam teks biasa.
  - _Rationale EN_: Publishing transcripts on-chain violates privacy laws and defeats selective disclosure.
  - _Rationale ID_: Mempublikasikan transkrip di on-chain melanggar privasi dan meniadakan pengungkapan selektif.
- [   ] `opt_1`: **EN:** The university’s private signing key so employers can re-sign diplomas. | **ID:** Kunci privat penanda tangan universitas agar perusahaan dapat menandatangani ulang ijazah.
  - _Rationale EN_: The issuer’s private key must never leave its secure custody; only the public key is published.
  - _Rationale ID_: Kunci privat penerbit tidak boleh keluar dari kustodi aman; hanya kunci publik yang dipublikasikan.
- [   ] `opt_2`: **EN:** Scanned JPEG images of every physical paper diploma. | **ID:** Gambar pindaian JPEG dari setiap ijazah kertas fisik.
  - _Rationale EN_: DID/VC architectures verify cryptographic signatures, not on-chain JPEG scans.
  - _Rationale ID_: Arsitektur DID/VC memverifikasi tanda tangan kriptografis, bukan pindaian JPEG di on-chain.
- [KEY] `opt_3`: **EN:** Only the issuer’s DID public key document and revocation status, not student transcripts. | **ID:** Hanya dokumen kunci publik DID penerbit dan status pencabutan, bukan transkrip nilai.
  - _Rationale EN_: Correct: Keeping the credential off-chain in the graduate’s wallet protects privacy while anchoring trust in the issuer’s DID.
  - _Rationale ID_: Benar: Menyimpan kredensial di dompet lulusan melindungi privasi sementara kepercayaan bertumpu pada DID penerbit.

- **Explanation (EN)**: In a DID/Verifiable Credential system, the blockchain acts as a decentralized PKI registry holding issuer public keys and revocation lists. The signed diploma credential remains off-chain with the student, enabling private, instant verification.
- **Explanation (ID)**: Dalam sistem DID/Verifiable Credential, blockchain berperan sebagai registri PKI terdesentralisasi yang menyimpan kunci publik penerbit dan daftar pencabutan. Ijazah bertanda tangan tetap berada di off-chain bersama mahasiswa.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0048 — enterprise_fit | L3 (Analyze / analytical)

- **EN Stem**: An asset manager bridges $30M of native tokens from Chain A to Chain B using a lock-and-mint bridge secured by a 3-of-5 external validator multisig. One week later, three bridge signers are compromised and the Chain A lockbox is drained. What happens to the wrapped tokens held on Chain B?
- **ID Stem**: Seorang manajer aset menjembatani token asli senilai $30 juta dari Rantai A ke Rantai B memakai jembatan lock-and-mint yang diamankan multisig validator eksternal 3-dari-5. Sepekan kemudian, tiga penanda tangan jembatan diretas dan brankas Rantai A terkuras. Apa yang terjadi pada token terbungkus (wrapped) di Rantai B?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Interoperability & Cross-Chain Risks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** They remain on Chain B but become unbacked and effectively worthless against Chain A. | **ID:** Token tetap ada di Rantai B namun kehilangan agunan dan tak bernilai terhadap Rantai A.
  - _Rationale EN_: Correct: Wrapped tokens are IOUs backed by the Chain A lockbox; draining the lockbox breaks their backing.
  - _Rationale ID_: Benar: Token terbungkus adalah bukti klaim atas brankas Rantai A; jika brankas terkuras, jaminannya hilang.
- [   ] `opt_1`: **EN:** Chain B miners automatically reimburse holders by minting native Chain B gas tokens. | **ID:** Penambang Rantai B otomatis mengganti rugi pemegang dengan mencetak token gas asli Rantai B.
  - _Rationale EN_: Chain B consensus has no mechanism or obligation to bail out third-party bridge failures.
  - _Rationale ID_: Konsensus Rantai B tidak memiliki mekanisme maupun kewajiban menalangi kegagalan jembatan pihak ketiga.
- [   ] `opt_2`: **EN:** Chain A automatically rolls back one week of blocks to restore the lockbox. | **ID:** Rantai A otomatis memutar balik blok selama satu minggu untuk memulihkan brankas.
  - _Rationale EN_: Established chains do not roll back weeks of settled blocks for application-level bridge exploits.
  - _Rationale ID_: Rantai publik tidak memutar balik blok berminggu-minggu akibat peretasan kontrak jembatan.
- [   ] `opt_3`: **EN:** The 3-of-5 bridge keys self-destruct and convert wrapped tokens into native Chain A coins. | **ID:** Kunci jembatan 3-dari-5 menghancurkan diri dan mengubah token terbungkus menjadi koin asli Rantai A.
  - _Rationale EN_: Compromised bridge keys cannot magically convert wrapped IOUs into native coins on another chain.
  - _Rationale ID_: Kunci jembatan yang diretas tidak dapat mengubah token IOU menjadi koin asli di rantai lain.

- **Explanation (EN)**: Lock-and-mint bridges concentrate collateral in a source-chain vault controlled by bridge verifiers. If the bridge’s validator set or verification contract is compromised and the vault is drained, wrapped tokens on the destination chain lose their backing.
- **Explanation (ID)**: Jembatan lock-and-mint memusatkan agunan di brankas rantai asal yang dikendalikan verifikator jembatan. Jika verifikator atau kontraknya diretas dan brankas terkuras, token terbungkus di rantai tujuan langsung kehilangan jaminannya.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0049 — enterprise_fit | L2 (Evaluate / conceptual)

- **EN Stem**: An equities exchange operates a central limit order book matching engine with 50-microsecond latency and 200,000 orders per second. Why is replacing this core matching engine with a geographically distributed blockchain consensus layer unsuitable?
- **ID Stem**: Sebuah bursa saham mengoperasikan mesin pencocokan buku order terpusat berlatensi 50 mikrodetik dan 200.000 order per detik. Mengapa mengganti mesin pencocokan inti ini dengan lapisan konsensus blockchain terdistribusi geografis tidak sesuai?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Performance Limitations & Suitability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Distributed ledgers require 24-hour batch windows before accepting any order. | **ID:** Buku besar terdistribusi mewajibkan jendela batch 24 jam sebelum menerima order.
  - _Rationale EN_: Blockchains process blocks in seconds, not 24-hour windows, though still far slower than 50 microseconds.
  - _Rationale ID_: Blockchain memproses blok dalam hitungan detik, bukan 24 jam, namun tetap jauh lebih lambat dari 50 mikrodetik.
- [KEY] `opt_1`: **EN:** Cross-node consensus round-trips add milliseconds to seconds, breaching microsecond SLAs. | **ID:** Putaran konsensus lintas node menambah milidetik hingga detik, melanggar SLA mikrodetik.
  - _Rationale EN_: Correct: Speed-of-light network propagation and multi-round BFT voting cannot match 50-microsecond in-memory matching.
  - _Rationale ID_: Benar: Propagasi jaringan lintas lokasi dan voting BFT multi-putaran jauh lebih lambat dari pencocokan memori 50 mikrodetik.
- [   ] `opt_2`: **EN:** Blockchains cannot represent integer share prices or ticker symbols. | **ID:** Blockchain tidak dapat merepresentasikan harga saham bulat maupun simbol emiten.
  - _Rationale EN_: Ledgers easily represent prices and tickers; the disqualifying constraint is consensus latency.
  - _Rationale ID_: Buku besar mudah merepresentasikan harga dan simbol; kendala utamanya adalah latensi konsensus.
- [   ] `opt_3`: **EN:** Equities regulators forbid cryptographic signatures on institutional trade confirmations. | **ID:** Regulator saham melarang tanda tangan kriptografis pada konfirmasi perdagangan institusional.
  - _Rationale EN_: Regulators welcome cryptographic auditability; only real-time microsecond matching is incompatible.
  - _Rationale ID_: Regulator mendukung auditabilitas kriptografis; hanya pencocokan real-time mikrodetik yang tidak cocok.

- **Explanation (EN)**: Consensus across distributed nodes incurs network round-trip latency (milliseconds to seconds) and serialization overhead. Exchanges may use blockchains for post-trade T+0/T+1 clearing and settlement, but not for microsecond order-book matching.
- **Explanation (ID)**: Konsensus antar-node terdistribusi menimbulkan latensi perjalanan jaringan (milidetik hingga detik). Bursa dapat memakai blockchain untuk kliring pasca-perdagangan, namun tidak cocok untuk mesin pencocokan order berlatensi mikrodetik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## BLOCKCHAIN-0050 — enterprise_fit | L2 (Apply / quantitative)

- **EN Stem**: An enterprise consortium blockchain produces a block every 15 seconds with a sustained average block size of 500 KB (0.5 MB). Assuming a 365-day year and decimal gigabytes (1 GB = 1,000 MB), roughly how much raw block data does each full node accumulate in one year?
- **ID Stem**: Sebuah blockchain konsorsium perusahaan menghasilkan satu blok setiap 15 detik dengan ukuran blok rata-rata stabil 500 KB (0,5 MB). Dengan asumsi setahun 365 hari dan gigabita desimal (1 GB = 1.000 MB), kira-kira berapa banyak data blok mentah yang terkumpul di tiap node penuh dalam satu tahun?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-NIST-8202-BLOCKCHAIN` — NISTIR 8202: Blockchain Technology Overview (Distributed Ledgers, Consensus & Smart Contracts) (Section: Node Storage & Scalability Planning | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** About 2,102 GB (2.10 TB) | **ID:** Sekitar 2.102 GB (2,10 TB)
  - _Rationale EN_: 2,102 GB corresponds to 1 MB blocks rather than 0.5 MB blocks.
  - _Rationale ID_: 2.102 GB sesuai dengan blok 1 MB, bukan blok 0,5 MB.
- [   ] `opt_1`: **EN:** About 175 GB (0.175 TB) | **ID:** Sekitar 175 GB (0,175 TB)
  - _Rationale EN_: 175 GB represents roughly two months of growth, not a full 365-day year.
  - _Rationale ID_: 175 GB hanya mencerminkan pertumbuhan sekitar dua bulan, bukan satu tahun penuh.
- [KEY] `opt_2`: **EN:** About 1,051 GB (1.05 TB) | **ID:** Sekitar 1.051 GB (1,05 TB)
  - _Rationale EN_: Correct: (31,536,000 / 15) × 0.5 MB = 2,102,400 × 0.5 MB = 1,051,200 MB ≈ 1,051 GB.
  - _Rationale ID_: Benar: (31.536.000 / 15) × 0,5 MB = 2.102.400 × 0,5 MB = 1.051.200 MB ≈ 1.051 GB.
- [   ] `opt_3`: **EN:** About 105 GB (0.105 TB) | **ID:** Sekitar 105 GB (0,105 TB)
  - _Rationale EN_: 105 GB is off by a factor of 10 from undercounting seconds per year.
  - _Rationale ID_: 105 GB meleset faktor 10 akibat kurang menghitung jumlah detik per tahun.

- **Explanation (EN)**: At 4 blocks per minute (2,102,400 blocks per 365-day year) and 0.5 MB per block, each full node appends 1,051,200 MB (~1.05 TB) of raw block history annually, underscoring why capacity planning and state pruning matter.
- **Explanation (ID)**: Dengan 4 blok per menit (2.102.400 blok per tahun) dan 0,5 MB per blok, setiap node penuh menambah 1.051.200 MB (~1,05 TB) data blok mentah per tahun, sehingga perencanaan kapasitas dan pemangkasan status sangat penting.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

