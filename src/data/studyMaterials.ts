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
  // ================= INDONESIAN NATIONAL & DOMESTIC REGULATORY STUDY GUIDES =================
  {
    id: 'MAT-PBJ-LKPP',
    trackId: 'PBJ-LKPP-L1',
    categoryBadge: { en: 'Indonesia Public Procurement (LKPP)', id: 'Pengadaan Pemerintah (PBJ LKPP RI)' },
    title: {
      en: 'Government Procurement Level-1 (Perpres 16/2018 & Perpres 12/2021)',
      id: 'Pengadaan Barang/Jasa Pemerintah Level-1 (PBJ LKPP RI)',
    },
    subtitle: {
      en: 'PA/KPA/PPK/Pokja roles, Owner Estimate (HPS), e-Katalog, 5% Performance Bond, and 1‰ daily delay penalty.',
      id: 'Peran PA/KPA/PPK/Pokja, penyusunan HPS, e-Purchasing/e-Katalog, Jaminan Pelaksanaan 5%, dan denda 1 permil/hari.',
    },
    overview: {
      en: 'Governs Indonesian central/regional government and ministry procurement transparency from RUP planning, HPS verification, and SPSE electronic bidding to contract execution and handover.',
      id: 'Mengatur tata kelola pengadaan pemerintah RI mulai dari perencanaan RUP, penetapan HPS berbasis bukti, pemilihan via SPSE/e-Katalog, hingga pengendalian kontrak serta serah terima.',
    },
    sections: [
      {
        heading: { en: '1. Pelaku Pengadaan & Penyusunan HPS', id: '1. Peran PPK/Pokja & Ketentuan Harga Perkiraan Sendiri (HPS)' },
        summary: {
          en: 'PPK establishes HPS transparently max 28 working days prior to bid closing based on verifiable market/e-Catalogue data; Pokja runs independent selection.',
          id: 'PPK menyusun HPS paling lambat 28 hari kerja sebelum batas akhir penawaran berbasis survei pasar sah, sedangkan Pokja Pemilihan menilai penawaran secara independen.',
        },
        keyPoints: {
          en: [
            'HPS serves as ceiling verification for Goods/Construction/Other Services (except exceptional e-Catalogue/Direct rules) and is openly announced, while unit-price breakdown stays confidential.',
            'HPS value already incorporates indirect overhead, profit allowance, and statutory VAT (PPN).',
          ],
          id: [
            'Nilai total HPS bersifat terbuka sebagai batas tertinggi penawaran (Barang/Konstruksi/Jasa Lainnya), sementara rincian harga satuan tetap dijaga kerahasiaannya.',
            'Penyusunan HPS wajib memasukkan biaya tak langsung, keuntungan wajar, serta komponen PPN.',
          ],
        },
      },
      {
        heading: { en: '2. Jaminan Pelaksanaan 5% & Denda Keterlambatan 1‰', id: '2. Jaminan Pelaksanaan 5% & Denda Keterlambatan 1‰/Hari' },
        summary: {
          en: 'Performance bonds protect public execution under strict Perpres ratios, including below-80%-HPS safeguards and daily delay fines.',
          id: 'Ketentuan jaminan pelaksanaan dan denda keterlambatan kontrak melindungi keuangan negara dari wanprestasi penyedia.',
        },
        keyPoints: {
          en: [
            'Standard Performance Bond = 5% of contract value; if winning bid is < 80% of HPS, bond rises to 5% of total HPS.',
            'Delay penalty = 1 per-mille (1‰ = 0.001) per day of the delayed contract part or total contract value.',
          ],
          id: [
            'Bila harga penawaran terkoreksi < 80% dari HPS, Jaminan Pelaksanaan dinaikkan menjadi 5% dari nilai total HPS.',
            'Denda keterlambatan dikenakan 1‰ (0,001) per hari dari nilai bagian kontrak atau nilai kontrak keseluruhan sesuai kontrak.',
          ],
        },
      },
    ],
    referenceIds: ['REF-LKPP-PBJ-ID', 'REF-CIPS-ISO20400'],
    estimatedMinutes: 15,
  },
  {
    id: 'MAT-UU-PDP',
    trackId: 'UU-PDP-DPO',
    categoryBadge: { en: 'Indonesia Data Privacy Law', id: 'Hukum Data Pribadi RI' },
    title: {
      en: 'Indonesia Personal Data Protection Law (UU PDP No. 27/2022) & DPO',
      id: 'Pelindungan Data Pribadi (UU PDP No. 27/2022) & Peran DPO',
    },
    subtitle: {
      en: 'Specific vs. general personal data, 6 lawful bases, 3×24h breach notice, cross-border adequacy, and 2% administrative fines.',
      id: 'Data pribadi umum vs spesifik, 6 dasar pemrosesan sah, notifikasi kebocoran 3×24 jam, transfer lintas batas, dan sanksi.',
    },
    overview: {
      en: 'Enacted as Indonesia comprehensive privacy statute (fully enforced from October 2024), UU No. 27/2022 binds electronic and non-electronic Controllers and Processors handling resident data.',
      id: 'UU No. 27 Tahun 2022 mewajibkan Pengendali maupun Prosesor Data Pribadi baik publik maupun swasta menerapkan kepatuhan pemrosesan, DPIA, dan pelaporan insiden.',
    },
    sections: [
      {
        heading: { en: '1. Klasifikasi Data Spesifik & 6 Dasar Pemrosesan Sah', id: '1. Data Spesifik & 6 Dasar Pemrosesan Sah UU PDP' },
        summary: {
          en: 'Biometric, health, financial, genetics, child, and criminal records carry elevated sensitivity and DPIA requirements alongside strict consent/contract bases.',
          id: 'Data kesehatan, biometrik, genetika, keuangan pribadi, anak, serta catatan kejahatan masuk kategori spesifik yang membutuhkan pengamanan ekstra dan DPIA.',
        },
        keyPoints: {
          en: [
            '6 lawful bases: explicit consent, contract performance, legal obligation, vital interest, public service mandate, or balanced legitimate interest.',
            'Organizations processing high-risk large-scale or systematic monitoring must designate an independent Data Protection Officer (PPDP/DPO).',
          ],
          id: [
            'Wajib memiliki salah satu dari 6 dasar pemrosesan sah (persetujuan eksplisit, perjanjian, kewajiban hukum, kepentingan vital, tugas publik, atau kepentingan sah terukur).',
            'Penunjukan PPDP/DPO wajib bagi pengendali skala besar, pemantauan sistematis rutin, atau pemrosesan data spesifik masif.',
          ],
        },
      },
      {
        heading: { en: '2. Notifikasi Kebocoran Data 3×24 Jam & Sanksi Maksimal 2%', id: '2. Notifikasi Insiden 3×24 Jam & Sanksi Administratif' },
        summary: {
          en: 'Upon discovering a personal data breach, Controllers must deliver written notification within 3 × 24 hours (72 hours) to both subjects and authorities.',
          id: 'Saat terjadi kegagalan pelindungan data pribadi, Pengendali wajib menyampaikan pemberitahuan tertulis paling lambat 3 × 24 jam (72 jam).',
        },
        keyPoints: {
          en: [
            'Written breach notices must explain disclosed data categories, time/cause, and remediation containment steps.',
            'Administrative fines can reach up to 2% of annual revenue against violating variables under UU PDP Article 57.',
          ],
          id: [
            'Pemberitahuan tertulis memuat jenis data terungkap, kronologi penyebab, dan langkah pemulihan mitigasi.',
            'Pelanggaran ketentuan dapat dikenai denda administratif paling tinggi 2% dari pendapatan tahunan.',
          ],
        },
      },
    ],
    referenceIds: ['REF-UU-PDP-27-2022', 'REF-DAMA-DMBOK2'],
    estimatedMinutes: 14,
  },
  {
    id: 'MAT-BNSP-PM',
    trackId: 'BNSP-PM',
    categoryBadge: { en: 'BNSP & SKKNI Nasional', id: 'Sertifikasi Profesi BNSP' },
    title: {
      en: 'SKKNI National Project Management & BNSP Competency Certification',
      id: 'Manajemen Proyek Berbasis SKKNI Kemnaker & Uji Kompetensi BNSP',
    },
    subtitle: {
      en: 'Competency units (SKKNI), LSP assessment portfolios (APL-01/02), schedule/cost EVM control, and domestic K3 compliance.',
      id: 'Unit kompetensi SKKNI, portofolio bukti LSP (APL-01/02), pengendalian jadwal & EVM, serta kepatuhan pengadaan & K3 nasional.',
    },
    overview: {
      en: 'Unlike purely multiple-choice international exams, BNSP competency certification assesses real occupational capability (KUK — Kriteria Unjuk Kerja) through documented project portfolios, observation, and assessor interviews.',
      id: 'Berbeda dari ujian pilihan ganda luar negeri semata, sertifikasi BNSP melalui LSP menilai Kompetensi Kerja Nyata (KUK SKKNI) lewat bukti portofolio proyek, observasi praktik, dan wawancara asesor.',
    },
    sections: [
      {
        heading: { en: '1. Skema SKKNI, Unit Kompetensi & Asesmen LSP BNSP', id: '1. Struktur Unit Kompetensi SKKNI & Bukti Asesmen LSP' },
        summary: {
          en: 'Every candidate maps work evidence (Project Charter, WBS, S-Curve, Risk Log, BAST handover) against Kriteria Unjuk Kerja (KUK) criteria for Valid-Authentic-Current-Sufficient (VATM) verification.',
          id: 'Peserta memetakan bukti kerja nyata (Charter, WBS, Kurva-S, Register Risiko, BAST) ke Kriteria Unjuk Kerja agar memenuhi syarat bukti VATM (Valid, Asli, Terkini, Memadai).',
        },
        keyPoints: {
          en: [
            'LSP Assessors verify knowledge, skills, and work attitude (Pengetahuan, Keterampilan, Sikap Kerja) without bias.',
            'Combine S-Curve progress tracking, EVM (CPI/SPI), and formal BAST acceptance documentation cleanly.',
          ],
          id: [
            'Asesor LSP menilai kecakapan Pengetahuan, Keterampilan, dan Sikap Kerja secara objektif menuju keputusan Kompeten (K) / Belum Kompeten (BK).',
            'Integrasikan pemantauan Kurva-S, rasio EVM (CPI/SPI), serta Berita Acara Serah Terima (BAST) proyek.',
          ],
        },
      },
    ],
    referenceIds: ['REF-BNSP-SKKNI-PM-K3', 'REF-PMI-PROCESS-PG-2022'],
    estimatedMinutes: 12,
  },
  {
    id: 'MAT-BSMR-RISK',
    trackId: 'BSMR-BANK-RISK',
    categoryBadge: { en: 'Indonesia Banking Risk (OJK/BSMR)', id: 'Risiko Perbankan (POJK/BSMR)' },
    title: {
      en: 'Indonesia Banking Risk Management (POJK 18/2016 & BSMR/LSPP)',
      id: 'Manajemen Risiko Perbankan Indonesia (POJK 18/POJK.03/2016)',
    },
    subtitle: {
      en: '4 Governance Pillars, 8 OJK Banking Risk Categories, Capital Adequacy (CAR/ATMR), LCR/NSFR, and NPL Asset Quality.',
      id: '4 Pilar Manajemen Risiko, 8 Jenis Risiko Perbankan OJK, Rasio Modal CAR/ATMR, Likuiditas LCR, serta NPL Kredit.',
    },
    overview: {
      en: 'Under OJK Regulation No. 18/POJK.03/2016, every Indonesian commercial bank board, risk unit, and business line must manage 8 standardized risk categories backed by quantitative capital and liquidity buffers.',
      id: 'Sesuai POJK No. 18/POJK.03/2016, seluruh bank umum di Indonesia wajib menerapkan 4 pilar pengawasan atas 8 profil risiko bank secara terintegrasi dengan kecukupan modal KPMM/CAR.',
    },
    sections: [
      {
        heading: { en: '1. 8 Jenis Risiko Perbankan OJK & 4 Pilar Tata Kelola', id: '1. 8 Jenis Risiko Bank (POJK 18/2016) & 4 Pilar Pengawasan' },
        summary: {
          en: 'Covers Credit, Market, Liquidity, Operational, Legal, Reputation, Strategic, and Compliance risks governed via Active Board Oversight, Policies/Limits, Measurement/MIS, and Internal Control.',
          id: 'Mencakup Risiko Kredit, Pasar, Likuiditas, Operasional, Hukum, Reputasi, Stratejik, dan Kepatuhan melalui pengawasan aktif Direksi/Dewan Komisaris.',
        },
        keyPoints: {
          en: [
            'CAR = (Regulatory Capital / Risk-Weighted Assets ATMR) × 100% measures shock-absorption capacity.',
            'LCR (Liquidity Coverage Ratio) requires High-Quality Liquid Assets >= 100% of 30-day stressed net cash outflows.',
          ],
          id: [
            'CAR = (Modal Bank / ATMR) × 100% mengukur kemampuan modal menyerap kerugian tak terduga.',
            'LCR memastikan aset likuid berkualitas tinggi (HQLA) mencukupi arus kas keluar bersih 30 hari kondisi stres.',
          ],
        },
      },
    ],
    referenceIds: ['REF-OJK-POJK18-RISK', 'REF-ISO-31000-2018'],
    estimatedMinutes: 14,
  },
  {
    id: 'MAT-TAX-BREVET',
    trackId: 'TAX-BREVET-AB',
    categoryBadge: { en: 'Indonesian Tax & PSAK', id: 'Perpajakan Indonesia & PSAK' },
    title: {
      en: 'Indonesian Taxation (Brevet A & B: KUP, PPh, PPN) & Fiscal Reconciliation',
      id: 'Perpajakan Indonesia (Brevet A & B: KUP, PPh, PPN) & PSAK',
    },
    subtitle: {
      en: 'Self-assessment KUP, PPh 21 TER / PPh 23 (2%), PPN Output-Input crediting (UU HPP), and Permanent/Temporary Differences.',
      id: 'Sistem self-assessment KUP, PPh 21 TER & PPh 23 (2%), pengkreditan PPN Keluaran-Masukan, dan Koreksi Fiskal PSAK.',
    },
    overview: {
      en: 'Structured around Indonesian Tax Law Harmonization (UU No. 7/2021 — HPP) for finance staff, tax practitioners, and accounting students preparing for Brevet A/B competence.',
      id: 'Disusun merujuk UU Ketentuan Umum Perpajakan (KUP), PPh, PPN, serta UU HPP No. 7 Tahun 2021 bagi staf keuangan, akuntan, dan peserta Brevet A/B.',
    },
    sections: [
      {
        heading: { en: '1. PPN Keluaran vs PPN Masukan & Pemotongan PPh Pasal 23', id: '1. Mekanisme PPN PK-PM & Pemotongan PPh 23 (2%)' },
        summary: {
          en: 'PKP sellers charge Output VAT (Pajak Keluaran), credit valid Input VAT (Pajak Masukan) to remit the net difference monthly, while withholding 2% PPh 23 on domestic corporate service fees.',
          id: 'PKP memungut PPN Keluaran dan mengkreditkan PPN Masukan yang memenuhi syarat formal/material untuk menghitung kurang bayar bulanan, serta memotong PPh 23 sebesar 2% dari DPP jasa.',
        },
        keyPoints: {
          en: [
            'Always compute PPh 23 (2%) against the DPP service base BEFORE adding VAT (never include PPN inside DPP PPh 23).',
            'Commercial accounting profit (PSAK) requires Positive and Negative Fiscal Corrections (Beda Tetap & Beda Waktu) for Corporate Income Tax.',
          ],
          id: [
            'Dasar pemotongan PPh Pasal 23 (2%) adalah jumlah bruto/DPP jasa tanpa memperhitungkan PPN.',
            'Laba akuntansi komersial PSAK harus melewati rekonsiliasi fiskal (koreksi positif/negatif beda tetap dan beda waktu) untuk menentukan Penghasilan Kena Pajak.',
          ],
        },
      },
    ],
    referenceIds: ['REF-DJP-TAX-HPP-ID', 'REF-AACSB-EXEC-CORP'],
    estimatedMinutes: 14,
  },
  {
    id: 'MAT-BNSP-K3',
    trackId: 'BNSP-K3-HSE',
    categoryBadge: { en: 'Kemnaker & BNSP Safety (K3)', id: 'Keselamatan Kerja SMK3 / BNSP' },
    title: {
      en: 'Indonesia Workplace Safety (UU 1/1970, SMK3 PP 50/2012 & BNSP K3)',
      id: 'Ahli K3 Umum, SMK3 (PP No. 50/2012) & Sertifikasi K3 BNSP',
    },
    subtitle: {
      en: 'P2K3 governance, HIRADC hazard hierarchy, LOTO isolation, and Accident Frequency/Severity Rate calculations (per 1M hours).',
      id: 'Struktur P2K3, hierarki pengendalian HIRADC, isolasi energi LOTO, serta perhitungan statistik kecelakaan FR & SR.',
    },
    overview: {
      en: 'Mandatory across Indonesian manufacturing, construction, energy, and high-risk operations employing 100+ workers or hazardous processes under UU No. 1/1970 and PP No. 50/2012.',
      id: 'Kewajiban hukum nasional di sektor industri, konstruksi, pertambangan, dan fasilitas berisiko tinggi (UU No. 1/1970 & PP No. 50/2012 tentang SMK3).',
    },
    sections: [
      {
        heading: { en: '1. Hierarki Pengendalian HIRADC, LOTO & Statistik FR/SR', id: '1. HIRADC, LOTO & Rumus Statistik FR / SR Kemnaker' },
        summary: {
          en: 'Always prioritize Elimination -> Substitution -> Engineering Controls -> Administrative Controls before relying on PPE (APD), while tracking FR and SR normalized to 1,000,000 exposure hours.',
          id: 'Terapkan urutan Eliminasi → Substitusi → Rekayasa Teknik → Pengendalian Administratif sebelum mengandalkan APD, dan hitung FR/SR per 1.000.000 jam kerja orang.',
        },
        keyPoints: {
          en: [
            'Frequency Rate (FR) = (Number of Accidents × 1,000,000) / Total Man-Hours Exposed.',
            'Lockout/Tagout (LOTO) isolates electrical, hydraulic, or thermal energy prior to machine maintenance entry.',
          ],
          id: [
            'Frequency Rate (FR) = (Jumlah Kecelakaan × 1.000.000) / Total Jam Kerja Orang.',
            'Prosedur LOTO memutus seluruh sumber energi mekanik/listrik berbahaya sebelum teknisi melakukan pemeliharaan mesin.',
          ],
        },
      },
    ],
    referenceIds: ['REF-BNSP-SKKNI-PM-K3', 'REF-ISO-31000-2018'],
    estimatedMinutes: 12,
  },
];
