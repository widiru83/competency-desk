import type { BilingualText } from '../types/domain';

export interface StudyMaterialSection {
  heading: BilingualText;
  summary: BilingualText;
  keyPoints: { en: string[]; id: string[] };
}

export interface StudyMaterialModule {
  id: string;
  trackId: string;
  categoryBadge: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  overview: BilingualText;
  sections: StudyMaterialSection[];
  referenceIds: string[];
  estimatedMinutes: number;
}

export const STUDY_MATERIALS: StudyMaterialModule[] = [
  {
    id: 'MAT-BASIC-CHIP',
    trackId: 'BASIC-CHIP',
    categoryBadge: { en: 'Hardware & Semiconductors', id: 'Perangkat Keras & Semikonduktor' },
    title: {
      en: 'Basic Chip, Semiconductors & Microprocessor Architecture',
      id: 'Dasar Chip, Semikonduktor & Arsitektur Mikroprosesor',
    },
    subtitle: {
      en: 'From doped silicon CMOS transistors and Boolean gates to CPU pipelines, SRAM caches, SoCs, and hardware TPM.',
      id: 'Dari transistor CMOS berbahan silikon dan gerbang logika hingga pipeline CPU, cache SRAM, SoC, serta chip keamanan TPM.',
    },
    overview: {
      en: 'Every modern computing device depends on integrated circuits (ICs / microchips) fabricated on crystalline silicon wafers. Understanding physical gate delays, thermal design power (TDP), memory latency hierarchies, and hardware roots of trust bridges software efficiency with silicon reality.',
      id: 'Setiap komputer modern bergantung pada sirkuit terpadu (IC/mikrochip) yang dicetak di atas wafer silikon. Memahami penundaan gerbang logika, batas termal (TDP), hierarki memori, serta jangkar kepercayaan perangkat keras menghubungkan kode perangkat lunak dengan fisika chip.',
    },
    sections: [
      {
        heading: { en: '1. Silicon Wafers, Photolithography & CMOS Transistors', id: '1. Wafer Silikon, Fotolitografi & Transistor CMOS' },
        summary: {
          en: 'Pure silicon is doped into N-type and P-type semiconductors to build complementary MOSFET switches (NMOS + PMOS) with near-zero static leakage except during state switching.',
          id: 'Silikon murni didoping menjadi semikonduktor tipe-N dan tipe-P untuk membentuk sakelar MOSFET komplementer (CMOS) yang efisien energi.',
        },
        keyPoints: {
          en: [
            'Logic gates (NAND, NOR, XOR) implement all arithmetic and control state in Boolean algebra.',
            'Dynamic switching power scales roughly as P = alpha * C * V^2 * f — lowering voltage sharply reduces heat.',
            'Nanometer node labels (e.g., 5nm/3nm) denote transistor generation density; wafer defect yield shapes chip cost.',
          ],
          id: [
            'Gerbang logika (NAND, NOR, XOR) menyusun seluruh unit aritmetika dan kendali biner.',
            'Daya dinamis chip sebanding dengan C * V^2 * f sehingga penurunan tegangan paling efektif menekan panas.',
            'Label node nanometer mencerminkan generasi kerapatan transistor dan tingkat cacat wafer memengaruhi biaya chip.',
          ],
        },
      },
      {
        heading: { en: '2. CPU Fetch-Decode-Execute Pipeline & Cache Hierarchy', id: '2. Pipeline CPU & Hierarki Cache SRAM/DRAM' },
        summary: {
          en: 'CPUs overlap instruction stages via pipelining and bridge the slow DRAM memory wall with fast on-die SRAM caches (L1 -> L2 -> L3).',
          id: 'Prosesor menjalankan instruksi secara paralel bertahap lewat pipelining dan menjembatani lambatnya DRAM memakai cache SRAM di dalam die chip.',
        },
        keyPoints: {
          en: [
            'On-die SRAM L1 cache operates in ~1 ns (nanosecond), whereas off-chip DRAM takes ~60–100 ns.',
            'Branch predictors guess conditional jumps speculatively; mispredictions flush pipeline stages cleanly.',
            'System-on-Chip (SoC) integrates CPU cores, GPU, NPU, memory controller, and security enclaves on one silicon package.',
          ],
          id: [
            'Cache SRAM L1 bekerja dalam orde ~1 ns, sementara DRAM eksternal memakan waktu ~60–100 ns.',
            'Prediktor cabang memperkirakan jalur percabangan; kesalahan prediksi mengharuskan pembersihan pipeline.',
            'SoC menyatukan CPU, GPU, akselerator AI/NPU, pengendali memori, dan enklave keamanan dalam satu kemasan.',
          ],
        },
      },
      {
        heading: { en: '3. Hardware Root of Trust (TPM 2.0 / HSM)', id: '3. Chip Keamanan Perangkat Keras (TPM 2.0 / HSM)' },
        summary: {
          en: 'Software encryption relies on isolated silicon modules that store private keys and measure boot firmware integrity before the OS loads.',
          id: 'Enkripsi perangkat lunak membutuhkan modul silikon terisolasi untuk menyimpan kunci privat serta memverifikasi integritas boot sistem.',
        },
        keyPoints: {
          en: [
            'Trusted Platform Module (TPM) stores sealed disk encryption keys inaccessible to unprivileged RAM reads.',
            'Side-channel defenses protect chip caches against power-analysis and speculative timing leaks.',
          ],
          id: [
            'TPM menyegel kunci enkripsi disk agar tidak bisa dibaca sembarang proses dari memori utama.',
            'Desain chip modern memitigasi serangan kanal samping (side-channel) pada cache spekulatif maupun konsumsi daya.',
          ],
        },
      },
    ],
    referenceIds: ['REF-IEEE-SEMICONDUCTOR-CHIP', 'REF-ACM-IEEE-CS2023'],
    estimatedMinutes: 15,
  },
  {
    id: 'MAT-BLOCKCHAIN',
    trackId: 'BLOCKCHAIN',
    categoryBadge: { en: 'Distributed Ledgers', id: 'Buku Besar Terdistribusi' },
    title: {
      en: 'Blockchain, Consensus Protocols & Smart Contract Architecture',
      id: 'Blockchain, Protokol Konsensus & Arsitektur Smart Contract',
    },
    subtitle: {
      en: 'Cryptographic hash-linked blocks, Merkle proofs, PoW/PoS/PBFT consensus, permissioned vs. public ledgers, and engineering trade-offs.',
      id: 'Blok tertaut hash kriptografis, pohon Merkle, konsensus PoW/PoS/PBFT, ledger permissioned vs publik, dan analisis kelayakan desain.',
    },
    overview: {
      en: 'As standardized in NISTIR 8202, a blockchain is a tamper-evident, append-only distributed digital ledger shared across mutually distrusting nodes without requiring a single central administrator.',
      id: 'Sebagaimana dijelaskan pada NISTIR 8202, blockchain adalah buku besar digital terdistribusi yang bersifat append-only dan tahan manipulasi tanpa harus bertumpu pada satu otoritas pusat tunggal.',
    },
    sections: [
      {
        heading: { en: '1. Hash Pointers, Blocks & Merkle Trees', id: '1. Rantai Hash, Blok & Pohon Merkle' },
        summary: {
          en: 'Each block stores the cryptographic hash of the previous block header and a Merkle root summarizing all included transactions.',
          id: 'Setiap blok menyimpan hash kriptografis header blok sebelumnya serta akar Merkle yang merangkum seluruh transaksi di dalamnya.',
        },
        keyPoints: {
          en: [
            'Altering any past transaction invalidates the Merkle root and every subsequent block hash down the chain.',
            'Transactions are authorized by asymmetric digital signatures proving private-key ownership without revealing the key.',
          ],
          id: [
            'Mengubah satu transaksi lama otomatis merusak akar Merkle dan seluruh hash blok berikutnya.',
            'Setiap transaksi ditandatangani secara asimetris guna membuktikan kepemilikan kunci privat tanpa membocorkannya.',
          ],
        },
      },
      {
        heading: { en: '2. Consensus Models (PoW, PoS, PBFT) & Finality', id: '2. Model Konsensus (PoW, PoS, PBFT) & Finalitas' },
        summary: {
          en: 'Consensus algorithms establish agreement on transaction order despite node crashes or Byzantine (malicious) participants.',
          id: 'Algoritma konsensus menyepakati urutan transaksi sah walaupun terdapat simpul yang mati atau bertindak jahat (Byzantine).',
        },
        keyPoints: {
          en: [
            'Permissionless PoW trades heavy energy expenditure for Sybil resistance with probabilistic finality.',
            'Proof-of-Stake (PoS) relies on bonded economic stake and validator slashing penalties.',
            'Permissioned PBFT/Raft suites offer deterministic finality and high throughput for known consortium members.',
          ],
          id: [
            'PoW tanpa izin mengandalkan kerja komputasi besar untuk mencegah serangan Sybil dengan finalitas probabilistik.',
            'Proof-of-Stake (PoS) memakai jaminan ekonomi validator dengan penalti slashing bila berbuat curang.',
            'PBFT pada konsorsium tertutup memberi finalitas deterministik cepat bagi peserta teridentifikasi.',
          ],
        },
      },
      {
        heading: { en: '3. Smart Contracts & When NOT to Use Blockchain', id: '3. Smart Contract & Kapan Memilih Basis Data Biasa' },
        summary: {
          en: 'Deterministic smart contracts execute automatically on-chain, yet require strict oracle validation, reentrancy guards, and honest database trade-off checks.',
          id: 'Smart contract mengeksekusi logika otomatis di atas ledger, namun rentan risiko oracle dan celah reentrancy sehingga tidak selalu unggul dibanding SQL.',
        },
        keyPoints: {
          en: [
            'Prevent reentrancy by updating contract state balances before making external value calls (Checks-Effects-Interactions).',
            'If a single trusted entity controls writes or high-throughput GDPR erasure is required, traditional ACID databases fit better.',
          ],
          id: [
            'Terapkan pola Checks-Effects-Interactions untuk mencegah serangan reentrancy pada smart contract.',
            'Bila hanya ada satu pengendali tepercaya atau wajib penghapusan data cepat, database ACID konvensional lebih efisien.',
          ],
        },
      },
    ],
    referenceIds: ['REF-NIST-8202-BLOCKCHAIN', 'REF-NIST-CRYPTO-SUITE'],
    estimatedMinutes: 15,
  },
  {
    id: 'MAT-CRYPTO',
    trackId: 'CRYPTOGRAPHY',
    categoryBadge: { en: 'Applied Cryptography & Crypto', id: 'Kriptografi & Keamanan Kripto' },
    title: {
      en: 'Kripto: Applied Cryptography, PKI & Crypto-Asset Custody',
      id: 'Kripto: Kriptografi Terapan, PKI & Keamanan Aset Kripto',
    },
    subtitle: {
      en: 'AES-256-GCM authenticated encryption, SHA-256 hashing, Argon2id password derivation, ECDSA signatures, TLS 1.3, and MPC key governance.',
      id: 'Enkripsi AES-256-GCM, hash SHA-256, derivasi Argon2id, tanda tangan ECDSA, PKI TLS 1.3, serta tata kelola kunci MPC aset kripto.',
    },
    overview: {
      en: 'Modern cryptography guarantees confidentiality, integrity, authentication, and non-repudiation across banking, web transport, and digital-asset systems. Weak key management—not the AES math itself—causes most breaches.',
      id: 'Kriptografi modern menjamin kerahasiaan, keutuhan data, keaslian, dan anti-penyangkalan pada sistem keuangan, jaringan, dan aset kripto. Kebocoran umumnya dipicu kesalahan manajemen kunci, bukan lemahnya algoritma standar.',
    },
    sections: [
      {
        heading: { en: '1. Symmetric AEAD (AES-GCM) vs Hashing & KDFs', id: '1. Enkripsi Simetris AEAD vs Hashing & KDF' },
        summary: {
          en: 'Encryption must remain reversible with the secret key, whereas cryptographic hashing and password KDFs are intentionally one-way.',
          id: 'Enkripsi bersifat dua arah menggunakan kunci rahasia, sedangkan hash dan derivasi sandi dirancang satu arah.',
        },
        keyPoints: {
          en: [
            'Use AES-256-GCM (AEAD) with strictly unique 96-bit nonces to authenticate ciphertext integrity simultaneously.',
            'Passwords require memory-hard salted KDFs (Argon2id / PBKDF2), never bare fast SHA-256 digests.',
          ],
          id: [
            'Gunakan AES-256-GCM dengan nonce unik agar kerahasiaan sekaligus keaslian ciphertext terverifikasi.',
            'Kata sandi harus diturunkan memakai KDF tahan GPU (Argon2id + salt acak), bukan hash cepat SHA-256 mentah.',
          ],
        },
      },
      {
        heading: { en: '2. Asymmetric PKI, ECDSA Signatures & TLS 1.3', id: '2. Kriptografi Asimetris, ECDSA & PKI TLS 1.3' },
        summary: {
          en: 'Public-key cryptography enables scalable key exchange (ECDHE) with forward secrecy and verifiable X.509 certificate trust chains.',
          id: 'Kriptografi kunci publik memungkinkan pertukaran kunci berkerahasiaan maju (forward secrecy) serta verifikasi sertifikat X.509.',
        },
        keyPoints: {
          en: [
            'Digital signatures sign the message digest with a signer private key; anyone verifies with the public key.',
            'Never share private signing keys across microservices; separate encryption keys from signing keys per NIST SP 800-57.',
          ],
          id: [
            'Tanda tangan digital dibuat dari ringkasan hash memakai kunci privat dan diverifikasi publik lewat kunci publik.',
            'Pisahkan fungsi kunci tanda tangan dan kunci enkripsi serta lakukan rotasi berkala sesuai NIST SP 800-57.',
          ],
        },
      },
      {
        heading: { en: '3. Digital-Asset / Crypto Wallet Custody Controls', id: '3. Kontrol Kustodi Dompet & Kunci Aset Kripto' },
        summary: {
          en: 'Institutional crypto stewardship eliminates single points of key compromise via air-gapped cold storage, multisig quorums, and MPC.',
          id: 'Pengamanan aset kripto institusional menghilangkan risiko titik gagal tunggal melalui cold storage, multisig kuorum, dan MPC.',
        },
        keyPoints: {
          en: [
            'Keep hot online wallet balances tightly capped; store reserve funds in offline hardware HSM/cold quorums.',
            'Enforce segregated policy approval (Multi-Party Computation or M-of-N multisig) plus verifiable address allowlists.',
          ],
          id: [
            'Batasi ketat saldo pada hot wallet dan simpan cadangan utama pada hardware HSM / cold wallet luring.',
            'Terapkan persetujuan kuorum MPC atau multisig M-of-N bersama verifikasi alamat tujuan.',
          ],
        },
      },
    ],
    referenceIds: ['REF-NIST-CRYPTO-SUITE', 'REF-NIST-8202-BLOCKCHAIN'],
    estimatedMinutes: 15,
  },
  {
    id: 'MAT-ANTIVIRUS',
    trackId: 'ANTIVIRUS-EDR',
    categoryBadge: { en: 'Endpoint & Malware Defense', id: 'Pertahanan Endpoint & Antivirus' },
    title: {
      en: 'Antivirus, Behavioral EDR/XDR & Malware Incident Defense',
      id: 'Antivirus, Deteksi Perilaku EDR/XDR & Penanganan Malware',
    },
    subtitle: {
      en: 'Signature databases vs. heuristic/behavioral EDR, AMSI script scanning, malware sandboxing, allowlisting, and ransomware containment.',
      id: 'Basis data signature vs deteksi perilaku EDR, pemindaian skrip AMSI, sandbox detonasi, allowlisting, dan isolasi ransomware.',
    },
    overview: {
      en: 'Guided by NIST SP 800-83 Rev. 1 and CIS Control 10, modern endpoint defense fuses signature matching with real-time kernel/AMSI telemetry and automated host containment to halt polymorphic malware and fileless attacks.',
      id: 'Merujuk NIST SP 800-83 Rev. 1 dan CIS Control 10, perlindungan endpoint modern menggabungkan pemindaian signature dengan telemetri perilaku EDR dan isolasi cepat guna membendung malware polimorfik maupun serangan tanpa berkas.',
    },
    sections: [
      {
        heading: { en: '1. Static Signature AV vs. Heuristic & Behavioral EDR', id: '1. Antivirus Signature vs Deteksi Perilaku EDR' },
        summary: {
          en: 'Signature hashes stop known payloads instantly, while EDR watches runtime process trees, memory injection, and script hosts to catch zero-days.',
          id: 'Signature memblokir payload dikenal secara instan, sedangkan EDR mengawasi pohon proses dan injeksi memori untuk mendeteksi ancaman baru.',
        },
        keyPoints: {
          en: [
            'Living-off-the-land attacks abuse signed OS binaries (PowerShell, WMI, curl) where static file hashes look clean.',
            'AMSI (Antimalware Scan Interface) inspects obfuscated PowerShell/VBScript buffers dynamically right before execution.',
          ],
          id: [
            'Teknik living-off-the-land menyalahgunakan utilitas bawaan OS sehingga pemindaian berkas statis tidak cukup.',
            'Antarmuka inspeksi skrip (AMSI) memeriksa skrip terenkripsi/terobfuskasi sesaat sebelum dieksekusi di memori.',
          ],
        },
      },
      {
        heading: { en: '2. Containment, Tamper Protection & Application Allowlisting', id: '2. Karantina Host, Anti-Tamper & Application Allowlisting' },
        summary: {
          en: 'Preventing attackers from disabling endpoint agents and blocking unsigned executables stops ransomware prior to lateral encryption.',
          id: 'Proteksi anti-tamper agen antivirus bersama daftar putih aplikasi memutus pergerakan ransomware sebelum enkripsi menyebar.',
        },
        keyPoints: {
          en: [
            'Enable sensor tamper protection so even compromised local admin scripts cannot terminate the AV/EDR service.',
            'During active ransomware detection, network-isolate the endpoint via EDR first while keeping volatile evidence intact.',
          ],
          id: [
            'Aktifkan tamper protection agar skrip jahat berhak admin sekalipun tidak dapat mematikan layanan antivirus/EDR.',
            'Saat terdeteksi ransomware aktif, lakukan isolasi jaringan endpoint melalui konsol EDR sambil menjaga bukti memori.',
          ],
        },
      },
    ],
    referenceIds: ['REF-NIST-SP800-83-MALWARE', 'REF-NIST-CSF-20'],
    estimatedMinutes: 12,
  },
];
