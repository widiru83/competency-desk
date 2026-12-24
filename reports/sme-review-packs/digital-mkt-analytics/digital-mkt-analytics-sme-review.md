# SME Offline Review Sheet — DIGITAL-MKT-ANALYTICS (v1.2.0)

- **Generated**: `2026-12-24T06:16:57.065Z`
- **Package Version**: `v1.2.0`
- **Package SHA-256**: `29d1490f82dae765500081e8aabb64305437699eefb72c7796a023a82d127c8f`
- **Items Count**: `50`
- **Current Status**: `PENDING_INDEPENDENT_REVIEW` (`practice_preview`)

---

## DIGITAL-MKT-ANALYTICS-0001 — mkt_tech_seo | L3 (Analyze / analytical)

- **EN Stem**: Field CrUX telemetry shows an e-commerce category page passing INP (110ms) and CLS (0.04) but failing LCP at 3.9 seconds (Good <= 2.5s). Inspecting the DOM reveals the above-the-fold hero banner `<img>` carries `loading="lazy"` and appears only after a client-side JavaScript bundle executes. Which optimization directly repairs LCP?
- **ID Stem**: Telemetri CrUX lapangan menunjukkan halaman kategori e-niaga lolos INP (110ms) dan CLS (0,04), tetapi gagal LCP pada 3,9 detik (ambang Baik <= 2,5d). Pemeriksaan DOM mengungkap gambar banner utama di atas lipatan memakai `loading="lazy"` dan baru muncul setelah bundel JavaScript klien berjalan. Optimasi mana yang langsung memperbaiki LCP?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Core Web Vitals & Page Experience — Largest Contentful Paint (LCP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Remove `loading="lazy"` from the hero image, render it in initial HTML, and add `fetchpriority="high"`. | **ID:** Hapus `loading="lazy"` dari gambar utama, render langsung di HTML awal, dan tambahkan `fetchpriority="high"`.
  - _Rationale EN_: Correct: Immediate HTML discovery plus high fetch priority eliminates JavaScript wait and lazy-load deferral on the LCP element.
  - _Rationale ID_: Benar: Penemuan langsung di HTML awal disertai prioritas unduh tinggi memangkas jeda JavaScript dan penundaan lazy-load pada elemen LCP.
- [   ] `opt_1`: **EN:** Apply `loading="lazy"` to every header logo and CSS stylesheet so initial bandwidth focuses on analytics tags. | **ID:** Terapkan `loading="lazy"` pada seluruh logo header dan berkas CSS agar lebar pita awal terfokus pada tag analitik.
  - _Rationale EN_: Lazy-loading above-the-fold assets further delays visual rendering and harms LCP.
  - _Rationale ID_: Menunda pemuatan aset di atas lipatan justru memperlambat tampilan awal dan memperburuk LCP.
- [   ] `opt_2`: **EN:** Add explicit `width` and `height` attributes alone without changing JavaScript rendering or lazy loading. | **ID:** Tambahkan atribut `width` dan `height` saja tanpa mengubah cara render JavaScript maupun atribut lazy loading.
  - _Rationale EN_: Explicit dimensions prevent CLS layout shifts, not slow resource discovery for LCP.
  - _Rationale ID_: Dimensi eksplisit mencegah pergeseran tata letak CLS, bukan keterlambatan penemuan gambar LCP.
- [   ] `opt_3`: **EN:** Block the hero CDN folder inside `robots.txt` so Googlebot ignores heavy image bytes during crawl. | **ID:** Blokir folder CDN gambar utama di `robots.txt` agar Googlebot mengabaikan ukuran gambar besar saat merayapi.
  - _Rationale EN_: Blocking page assets in `robots.txt` prevents Googlebot from rendering the page properly and does not improve user CrUX LCP.
  - _Rationale ID_: Memblokir aset di `robots.txt` mengganggu perenderan halaman oleh Googlebot dan tidak memperbaiki pengalaman pengguna nyata.

- **Explanation (EN)**: Core Web Vitals classify LCP <= 2.5s as Good. Above-the-fold LCP images must never use `loading="lazy"` and should be discoverable in the initial HTML document with `fetchpriority="high"`.
- **Explanation (ID)**: Core Web Vitals menetapkan batas Baik LCP <= 2,5 detik. Gambar LCP di atas lipatan tidak boleh memakai `loading="lazy"` dan harus segera terlihat pada HTML awal dengan `fetchpriority="high"`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0002 — mkt_tech_seo | L1 (Understand / conceptual)

- **EN Stem**: An online apparel store previously passed First Input Delay (FID) at 45ms, yet fails Core Web Vitals after INP became official (reporting 440ms vs the <= 200ms Good target) whenever shoppers click size filters. Why did INP expose a problem FID missed?
- **ID Stem**: Toko busana daring sebelumnya lolos First Input Delay (FID) di 45ms, namun gagal Core Web Vitals setelah INP resmi berlaku (tercatat 440ms dibanding target Baik <= 200ms) saat pembeli mengeklik filter ukuran. Mengapa INP menyingkap masalah yang luput dari FID?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Core Web Vitals — Interaction to Next Paint (INP) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** INP measures server TTFB across global CDN nodes rather than browser UI speed. | **ID:** INP mengukur TTFB server di node CDN global alih-alih kecepatan antarmuka.
  - _Rationale EN_: TTFB measures network initial response; INP measures main-thread responsiveness to user input.
  - _Rationale ID_: TTFB mengukur respons awal jaringan, sedangkan INP mengukur responsivitas antarmuka terhadap input pengguna.
- [   ] `opt_1`: **EN:** INP fails automatically whenever a page uses responsive CSS Grid instead of Bootstrap floats. | **ID:** INP otomatis gagal setiap kali halaman memakai CSS Grid responsif alih-alih tata letak float Bootstrap.
  - _Rationale EN_: Modern CSS Grid does not inherently cause 440ms interaction delays; bloated JavaScript event handlers and synchronous DOM recalculations do.
  - _Rationale ID_: CSS Grid modern bukan penyebab jeda 440ms; penangan JavaScript berat dan pemblokiran main thread lah pemicunya.
- [   ] `opt_2`: **EN:** INP penalizes pages whose largest image finishes downloading in under 1.5 seconds. | **ID:** INP menghukum halaman yang gambar terbesarnya selesai diunduh di bawah 1,5 detik.
  - _Rationale EN_: Fast image loading helps LCP and has no negative penalty on INP.
  - _Rationale ID_: Pengunduhan gambar cepat membantu LCP dan tidak memberi penalti pada INP.
- [KEY] `opt_3`: **EN:** INP covers every interaction across the whole page visit, not just the first tap. | **ID:** INP mengukur setiap interaksi sepanjang kunjungan halaman, bukan sekadar ketukan pertama.
  - _Rationale EN_: Correct: Unlike FID, INP captures processing time and presentation delay for all interactions throughout page lifetime.
  - _Rationale ID_: Benar: Berbeda dari FID, INP menilai waktu pemrosesan dan penundaan tampilan untuk semua interaksi selama halaman dibuka.

- **Explanation (EN)**: INP (`<= 200ms` Good) evaluates the worst-case responsiveness (typically 98th percentile) across the full visit, including event handler execution and next frame paint—exposing sluggish filter clicks and bloated third-party scripts.
- **Explanation (ID)**: INP (`<= 200ms` Baik) menilai responsivitas hampir terburuk sepanjang kunjungan termasuk eksekusi handler dan render bingkai berikutnya, sehingga klik filter yang macet langsung terdeteksi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0003 — mkt_tech_seo | L2 (Apply / situational_judgment)

- **EN Stem**: An article page records a poor CLS score of 0.31 (threshold <= 0.1) because a client-side A/B testing script injects a 90px promotional banner at the top of the viewport 800ms after initial paint, shoving the headline and links down as readers start tapping. What stops this layout shift?
- **ID Stem**: Halaman artikel mencatat skor CLS buruk sebesar 0,31 (ambang <= 0,1) karena skrip uji A/B sisi klien menyisipkan banner promo 90px di puncak layar 800ms setelah tampilan awal muncul, menggeser judul dan tautan ke bawah saat pembaca hendak mengetuk. Apa yang menghentikan pergeseran ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Core Web Vitals — Cumulative Layout Shift (CLS) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Remove `width` and `height` on photos so images flow naturally. | **ID:** Hapus atribut `width` dan `height` pada foto agar gambar mengalir bebas.
  - _Rationale EN_: Removing image dimensions creates additional layout shifts as photos download.
  - _Rationale ID_: Menghapus dimensi gambar justru menambah pergeseran tata letak saat gambar selesai dimuat.
- [   ] `opt_1`: **EN:** Add `rel="canonical"` pointing from the promo banner script URL back to the article URL. | **ID:** Tambahkan `rel="canonical"` dari URL skrip banner promo mengarah kembali ke URL artikel.
  - _Rationale EN_: Canonical tags govern URL indexing consolidation and have zero effect on browser layout shifts.
  - _Rationale ID_: Tag kanonik mengatur konsolidasi pengindeksan URL dan tidak memengaruhi pergeseran tata letak.
- [KEY] `opt_2`: **EN:** Reserve a `90px` `min-height` slot in initial CSS or render the promo server-side. | **ID:** Cadangkan slot `min-height: 90px` di CSS awal atau render banner dari sisi server.
  - _Rationale EN_: Correct: Pre-allocating space ensures surrounding content never jumps downward when the promo resolves.
  - _Rationale ID_: Benar: Mencadangkan ruang sejak awal mencegah konten di bawahnya terdorong turun saat banner muncul.
- [   ] `opt_3`: **EN:** Delay the promotional banner injection until 3.5 seconds after page load so it counts outside CLS. | **ID:** Tunda penyisipan banner promo hingga 3,5 detik setelah halaman dimuat agar tidak masuk hitungan CLS.
  - _Rationale EN_: CLS tracks unexpected shifts across the entire page session window, not just the first three seconds.
  - _Rationale ID_: CLS mencatat pergeseran tak terduga sepanjang seluruh sesi halaman, bukan hanya tiga detik awal.

- **Explanation (EN)**: CLS (`<= 0.1` Good) penalizes unexpected shifts occurring more than 500ms after user input throughout the page lifecycle. Always reserve explicit dimensions (`aspect-ratio`, `min-height`) for ads, embeds, and banners.
- **Explanation (ID)**: CLS (`<= 0,1` Baik) menghitung pergeseran tak terduga di luar 500ms setelah interaksi pengguna sepanjang halaman terbuka. Cadangkan selalu ukuran wadah secara eksplisit.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0004 — mkt_tech_seo | L3 (Analyze / situational_judgment)

- **EN Stem**: An SEO specialist wants 40,000 internal search-result URLs (`/search?q=...`) removed from Google’s index, so they add both `<meta name="robots" content="noindex">` on those pages AND `Disallow: /search` in `robots.txt`. Two months later, thousands still appear in SERPs marked "Indexed, though blocked by robots.txt". Why?
- **ID Stem**: Seorang spesialis SEO ingin 40.000 URL hasil pencarian internal (`/search?q=...`) terhapus dari indeks Google, sehingga ia memasang `<meta name="robots" content="noindex">` di halaman tersebut SEKALIGUS `Disallow: /search` di `robots.txt`. Dua bulan kemudian, ribuan URL masih tampil di hasil pencarian dengan status "Diindeks, meski diblokir robots.txt". Mengapa?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Block Search Indexing with noindex — robots.txt vs Meta Robots | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Search Console drops `noindex` URLs once listed in `sitemap.xml`. | **ID:** Search Console menghapus URL `noindex` setelah didaftarkan di `sitemap.xml`.
  - _Rationale EN_: Sitemaps should list canonical indexable URLs, not pages intended for removal.
  - _Rationale ID_: Sitemap seharusnya hanya memuat URL kanonik yang layak indeks, bukan halaman yang ingin dihapus.
- [KEY] `opt_1`: **EN:** Disallowing `/search` in `robots.txt` blocks Googlebot from fetching the `noindex` tag. | **ID:** Memblokir `/search` di `robots.txt` menghalangi Googlebot membaca tag `noindex`.
  - _Rationale EN_: Correct: `robots.txt` controls crawling, not indexing; to honor `noindex`, bots must be allowed to fetch the tag or HTTP header.
  - _Rationale ID_: Benar: `robots.txt` mengendalikan perayapan, bukan pengindeksan; agar `noindex` terbaca, bot harus diizinkan mengunduh halaman atau header HTTP.
- [   ] `opt_2`: **EN:** Google ignores `<meta name="robots" content="noindex">` on query-parameter URLs unless `nofollow` is added. | **ID:** Google mengabaikan `<meta name="robots" content="noindex">` pada URL berparameter kecuali disertai `nofollow`.
  - _Rationale EN_: Google honors `noindex` cleanly on parameterized URLs once crawled; `nofollow` is unnecessary for de-indexing.
  - _Rationale ID_: Google mematuhi `noindex` pada URL berparameter begitu dirayapi tanpa memerlukan `nofollow`.
- [   ] `opt_3`: **EN:** Removing URLs from the index requires returning HTTP `302` redirects to the homepage instead of `noindex`. | **ID:** Menghapus URL dari indeks mewajibkan pengalihan HTTP `302` ke beranda alih-alih memakai `noindex`.
  - _Rationale EN_: Temporary 302 redirects are unnecessary and still fail if `robots.txt` blocks crawling.
  - _Rationale ID_: Pengalihan sementara 302 tidak diperlukan dan tetap tidak terbaca bila `robots.txt` memblokir jalur tersebut.

- **Explanation (EN)**: Never combine `Disallow` in `robots.txt` with `noindex` when trying to de-index existing URLs. Allow crawling temporarily so Googlebot sees `noindex` (or `X-Robots-Tag: noindex`) and drops the URLs cleanly.
- **Explanation (ID)**: Jangan menggabungkan `Disallow` di `robots.txt` dengan `noindex` ketika ingin menghapus URL yang terlanjur terindeks. Izinkan perayapan agar Googlebot membaca `noindex` dan mengeluarkannya dari indeks.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0005 — mkt_tech_seo | L2 (Apply / analytical)

- **EN Stem**: An engineering squad updates the canonical tag helper across an e-commerce catalog so both `/jackets?utm_source=newsletter` AND `/jackets?page=3` emit `<link rel="canonical" href="https://shop.example/jackets" />`. What is the SEO risk of this blanket rule?
- **ID Stem**: Tim rekayasa mengubah pembangkit tag kanonik katalog e-niaga sehingga baik `/jackets?utm_source=newsletter` MAUPUN `/jackets?page=3` mengeluarkan `<link rel="canonical" href="https://shop.example/jackets" />`. Apa risiko SEO dari aturan menyeluruh ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Pagination & Canonicalization — Consolidating Duplicate URLs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** UTMs consolidate cleanly, but canonicalizing `page=3` to page 1 hides deeper products. | **ID:** UTM terkonsolidasi baik, namun mengkanonikkan `page=3` ke halaman 1 menyembunyikan produk.
  - _Rationale EN_: Correct: Each paginated view holds unique product links and should use a self-referencing canonical, unlike pure parameter duplicates.
  - _Rationale ID_: Benar: Setiap halaman paginasi memuat tautan produk unik sehingga wajib memakai kanonik ke dirinya sendiri, berbeda dengan parameter pelacakan.
- [   ] `opt_1`: **EN:** Google treats `utm_source` URLs as unique pages needing `410 Gone`. | **ID:** Google memperlakukan URL `utm_source` sebagai halaman terpisah butuh `410`.
  - _Rationale EN_: Returning 410 on UTM-tagged campaign links would break all newsletter and ad landing pages for real visitors.
  - _Rationale ID_: Mengembalikan status 410 pada tautan UTM akan memutus kunjungan pengguna dari iklan dan buletin.
- [   ] `opt_2`: **EN:** Canonicalizing `page=3` to page 1 forces Googlebot to merge all 300 products onto page 1 visually. | **ID:** Mengarahkan kanonik `page=3` ke halaman 1 memaksa Googlebot menggabungkan seluruh 300 produk secara visual ke halaman 1.
  - _Rationale EN_: Google does not combine HTML across pages from a canonical tag; it simply treats page 3 as a duplicate of page 1.
  - _Rationale ID_: Google tidak menggabungkan isi HTML halaman berbeda lewat tag kanonik, melainkan menganggap halaman 3 duplikat halaman 1.
- [   ] `opt_3`: **EN:** Self-referencing canonicals on `/jackets?page=3` trigger a manual duplicate-content penalty. | **ID:** Kanonik ke diri sendiri pada `/jackets?page=3` memicu penalti konten duplikat manual dari Google.
  - _Rationale EN_: Self-referencing canonicals on distinct paginated views are the documented Google Search Central best practice.
  - _Rationale ID_: Kanonik mandiri pada tiap halaman paginasi justru merupakan praktik resmi Google Search Central.

- **Explanation (EN)**: Canonicalize pure tracking/session parameters (`?utm_*`) back to the clean URL, while giving sequential paginated series (`/jackets?page=3`) a self-referencing canonical so search engines crawl and retain links to deeper catalog items.
- **Explanation (ID)**: Arahkan parameter pelacakan murni (`?utm_*`) ke URL kanonik bersih, sementara halaman paginasi berurutan (`/jackets?page=3`) harus memakai kanonik ke dirinya sendiri agar tautan produk di halaman dalam tetap dirayapi.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0006 — mkt_tech_seo | L4 (Evaluate / short_case)

- **EN Stem**: A regional SaaS company launches an Indonesian site (`/id/`) and a Singapore English site (`/sg/`). They place `hreflang="id-ID"` and `hreflang="en-SG"` annotations on `/sg/`, yet forget to add `hreflang` tags on `/id/` pointing back, and also set `<link rel="canonical">` on `/id/` pointing to `/sg/`. Why does Google ignore their `hreflang` setup?
- **ID Stem**: Perusahaan SaaS regional meluncurkan situs Indonesia (`/id/`) dan Inggris Singapura (`/sg/`). Mereka memasang anotasi `hreflang="id-ID"` dan `hreflang="en-SG"` di `/sg/`, tetapi lupa memasang tag balik di `/id/`, serta mengarahkan `<link rel="canonical">` dari `/id/` ke `/sg/`. Mengapa Google mengabaikan konfigurasi `hreflang` tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Localized Versions — Tell Google About Localized Versions of Your Page | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** `hreflang` works strictly across country ccTLDs (`.id`, `.sg`), never subfolders. | **ID:** `hreflang` hanya bekerja lintas domain negara ccTLD (`.id`, `.sg`), bukan subfolder.
  - _Rationale EN_: `hreflang` works identically across subdirectories, subdomains, and ccTLDs.
  - _Rationale ID_: `hreflang` bekerja penuh pada subdirektori, subdomain, maupun ccTLD.
- [   ] `opt_1`: **EN:** ISO code `id-ID` is invalid because `hreflang` expects full country names like `indonesia`. | **ID:** Kode ISO `id-ID` tidak valid karena `hreflang` mewajibkan nama negara lengkap seperti `indonesia`.
  - _Rationale EN_: `id-ID` follows valid ISO 639-1 language + ISO 3166-1 Alpha-2 region format.
  - _Rationale ID_: `id-ID` sudah sesuai format standar ISO 639-1 dan ISO 3166-1 Alpha-2.
- [   ] `opt_2`: **EN:** Google requires `x-default` to point to a `404` page before regional alternates are honored. | **ID:** Google mewajibkan `x-default` mengarah ke halaman `404` sebelum varian regional dapat diproses.
  - _Rationale EN_: `x-default` points to a language selector or fallback landing page, never a 404.
  - _Rationale ID_: `x-default` mengarah ke halaman pemilih bahasa atau bawaan global, bukan halaman 404.
- [KEY] `opt_3`: **EN:** Missing return links on `/id/` and pointing its canonical to `/sg/` break the cluster. | **ID:** Tag balik yang hilang di `/id/` serta kanonik ke `/sg/` merusak klaster `hreflang`.
  - _Rationale EN_: Correct: Each locale page must self-canonicalize and declare bidirectional return links to every alternate in the set.
  - _Rationale ID_: Benar: Setiap halaman bahasa harus memakai kanonik ke dirinya sendiri dan mencantumkan tautan balik dua arah ke seluruh varian.

- **Explanation (EN)**: Two common `hreflang` killers are missing return links (A points to B, but B fails to point back to A and itself) and pointing localized pages’ `rel="canonical"` to another language version—which tells Google `/id/` is not meant to be indexed.
- **Explanation (ID)**: Dua penyebab umum kegagalan `hreflang` adalah absennya tautan balik timbal-balik serta kanonik yang menunjuk ke versi bahasa lain sehingga Google menganggap halaman lokal tidak untuk diindeks.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0007 — mkt_tech_seo | L2 (Apply / conceptual)

- **EN Stem**: Auditing a marketplace’s `sitemap.xml`, you discover 62,000 URLs inside one file—including `301` redirected legacy slugs and `noindex` tag pages. Which two rules violate Google’s XML sitemap guidelines?
- **ID Stem**: Saat mengaudit `sitemap.xml` sebuah lokapasar, Anda menemukan 62.000 URL dalam satu berkas—termasuk slug lama berstatus `301` dan halaman tag berstatus `noindex`. Dua aturan mana yang melanggar pedoman sitemap XML Google?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Build and Submit a Sitemap — Size Limits & URL Selection | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Putting `<lastmod>` ISO dates on updated product pages instead of leaving timestamps blank. | **ID:** Menyertakan tanggal ISO `<lastmod>` pada halaman produk yang diperbarui alih-alih mengosongkan stempel waktu.
  - _Rationale EN_: Accurate `<lastmod>` timestamps actually help Google schedule efficient recrawls.
  - _Rationale ID_: Tanggal `<lastmod>` yang akurat justru membantu Google menjadwalkan perayapan ulang secara efisien.
- [   ] `opt_1`: **EN:** Listing canonical HTTP `200 OK` product pages without adding `utm_source=sitemap` parameters. | **ID:** Mencantumkan halaman produk kanonik HTTP `200 OK` tanpa menambahkan parameter `utm_source=sitemap`.
  - _Rationale EN_: Clean canonical URLs without UTM parameters are required; adding UTMs in sitemaps corrupts indexing and attribution.
  - _Rationale ID_: URL bersih tanpa parameter UTM adalah kewajiban; menambah UTM di sitemap merusak kanonikalisasi.
- [KEY] `opt_2`: **EN:** Exceeding 50,000 URLs per file and mixing redirects or `noindex` pages into the sitemap. | **ID:** Melampaui 50.000 URL per berkas dan mencampur halaman redirect atau `noindex` ke sitemap.
  - _Rationale EN_: Correct: Split into multiple sitemaps under a sitemap index (<= 50,000 URLs / 50MB each) and exclude redirects, 4xx, and `noindex` URLs.
  - _Rationale ID_: Benar: Pecah ke beberapa sitemap lewat indeks sitemap (<= 50.000 URL / 50MB per berkas) dan keluarkan URL redirect maupun `noindex`.
- [   ] `opt_3`: **EN:** Using HTTPS URLs instead of HTTP URLs and omitting `<priority>0.9</priority>` tags. | **ID:** Memakai URL HTTPS alih-alih HTTP dan tidak mencantumkan tag `<priority>0.9</priority>`.
  - _Rationale EN_: HTTPS is preferred and Google explicitly ignores `<priority>` and `<changefreq>` hints.
  - _Rationale ID_: HTTPS dianjurkan dan Google mengabaikan nilai `<priority>` serta `<changefreq>`.

- **Explanation (EN)**: Keep each XML sitemap <= 50,000 URLs and <= 50MB uncompressed (linked via a sitemap index), and restrict entries strictly to canonical, HTTP 200, indexable pages with accurate `<lastmod>` dates.
- **Explanation (ID)**: Batasi setiap berkas sitemap maksimal 50.000 URL dan 50MB tanpa kompresi melalui indeks sitemap, dan isi hanya dengan URL kanonik berstatus HTTP 200 yang layak diindeks.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0008 — mkt_tech_seo | L4 (Evaluate / situational_judgment)

- **EN Stem**: To win star ratings in Google SERPs quickly, a growth marketer asks engineering to inject a static `4.9`-star `AggregateRating` JSON-LD block onto B2B service pages that contain no visible customer reviews. Why must the technical SEO lead reject this?
- **ID Stem**: Agar cepat meraih ikon bintang di hasil pencarian Google, seorang pemasar meminta tim teknik menyisipkan blok JSON-LD `AggregateRating` statis bernilai `4,9` pada halaman layanan B2B yang tidak menampilkan ulasan pelanggan secara visual. Mengapa pimpinan SEO teknis harus menolaknya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: General Structured Data Guidelines — Content Visibility & Quality | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Adding `AggregateRating` lowers INP by blocking image decoding. | **ID:** Menambah `AggregateRating` menurunkan INP karena memblokir gambar.
  - _Rationale EN_: Small JSON-LD metadata blocks have negligible render impact; the issue is policy violation and manual penalties.
  - _Rationale ID_: Blok metadata JSON-LD berukuran kecil hampir tidak memengaruhi INP; risikonya adalah pelanggaran kebijakan konten.
- [KEY] `opt_1`: **EN:** Structured data must match visible copy; hidden ratings risk a manual spam action. | **ID:** Data terstruktur wajib sesuai teks tampil; rating tersembunyi berisiko penalti manual.
  - _Rationale EN_: Correct: Google Search Central explicitly prohibits marking up reviews/ratings not visible on the page or self-serving corporate ratings.
  - _Rationale ID_: Benar: Google melarang keras markup ulasan yang tidak tampil di halaman maupun penilaian sepihak, yang dapat memicu pencabutan rich result.
- [   ] `opt_2`: **EN:** JSON-LD blocks cannot render inside `<head>` and must be written in Microdata attributes on `<footer>`. | **ID:** Blok JSON-LD tidak dapat dibaca di dalam `<head>` dan wajib ditulis memakai atribut Microdata pada `<footer>`.
  - _Rationale EN_: JSON-LD in `<head>` or `<body>` is Google’s recommended structured data format.
  - _Rationale ID_: JSON-LD di dalam `<head>` justru merupakan format data terstruktur yang paling disarankan Google.
- [   ] `opt_3`: **EN:** `AggregateRating` requires an `xml` sitemap upload before Googlebot parses JSON-LD scripts. | **ID:** `AggregateRating` mewajibkan unggahan sitemap `xml` khusus sebelum Googlebot mengurai skrip JSON-LD.
  - _Rationale EN_: Googlebot parses JSON-LD during normal rendering regardless of special sitemap uploads.
  - _Rationale ID_: Googlebot mengurai JSON-LD saat perenderan halaman biasa tanpa syarat sitemap khusus.

- **Explanation (EN)**: Structured data policies require parity between JSON-LD and what users actually see on the page. Injecting invisible or self-authored ratings violates Google’s spam policies and triggers rich-result manual actions.
- **Explanation (ID)**: Kebijakan data terstruktur menuntut kesesuaian penuh antara JSON-LD dan konten yang tampil bagi pengguna. Menyisipkan rating fiktif atau tersembunyi melanggar pedoman spam Google.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0009 — mkt_tech_seo | L3 (Analyze / short_case)

- **EN Stem**: A 4,000-SKU footwear store lets users combine 6 filter dimensions plus 4 sort options into crawlable `<a href>` URLs, resulting in Googlebot wasting 85% of crawl hits on combinations like `/shoes?color=beige&sort=newest&price=200-300&width=wide`. Which architectural fix protects crawl budget while preserving high-value SEO landing pages?
- **ID Stem**: Toko sepatu dengan 4.000 SKU membiarkan 6 dimensi filter dan 4 opsi urut membentuk tautan `<a href>` yang dapat dirayapi, sehingga 85% kunjungan Googlebot terbuang pada kombinasi seperti `/shoes?color=beige&sort=newest&price=200-300&width=wide`. Perbaikan arsitektur mana yang melindungi anggaran perayapan sekaligus menjaga halaman SEO bernilai tinggi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Crawl Budget Management — Controlling Faceted Navigation & Parameters | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Index only curated single facets and block multi-filter/sort traps in `robots.txt`. | **ID:** Indeks faset tunggal pilihan saja dan blokir kombinasi multi-filter atau sortir di `robots.txt`.
  - _Rationale EN_: Correct: Curating indexable single facets while cutting infinite multi-parameter crawl paths stops bot traps without sacrificing valuable category demand.
  - _Rationale ID_: Benar: Mempertahankan halaman faset utama yang dicari pengguna sembari memutus jalur kombinasi parameter tak terbatas menyelamatkan anggaran perayapan.
- [   ] `opt_1`: **EN:** Submit all 18 million parameter URLs across 360 XML sitemaps. | **ID:** Daftarkan seluruh 18 juta URL parameter ke dalam 360 sitemap XML.
  - _Rationale EN_: Submitting millions of near-empty parameter URLs worsens crawl waste and dilutes site quality.
  - _Rationale ID_: Mendaftarkan jutaan kombinasi kosong memperparah pemborosan rayapan dan menurunkan kualitas situs.
- [   ] `opt_2`: **EN:** Return HTTP `503 Service Unavailable` whenever Googlebot requests any URL containing a query string. | **ID:** Kembalikan HTTP `503 Service Unavailable` setiap kali Googlebot meminta URL yang mengandung query string.
  - _Rationale EN_: Persistent 503 responses signal server instability and can trigger broad site de-indexing.
  - _Rationale ID_: Respons 503 berulang memberi sinyal kerusakan server dan dapat menurunkan frekuensi rayap situs secara menyeluruh.
- [   ] `opt_3`: **EN:** Use `<meta name="robots" content="noindex">` while keeping all 18 million `<a href>` combinations crawlable. | **ID:** Pasang `<meta name="robots" content="noindex">` sambil membiarkan seluruh 18 juta tautan `<a href>` tetap dirayapi.
  - _Rationale EN_: Relying solely on `noindex` still forces Googlebot to waste crawl budget fetching each URL before discovering the tag.
  - _Rationale ID_: Mengandalkan `noindex` saja tetap memaksa Googlebot menghabiskan kuota perayapan untuk mengunduh jutaan URL tersebut.

- **Explanation (EN)**: Unlike small sites, large catalogs must stop Googlebot *before* it fetches combinatorial filter/sort permutations (via `robots.txt` rules on sort/multi-param patterns or client-side filter state) while exposing clean canonical URLs only for proven search-demand facets.
- **Explanation (ID)**: Pada katalog besar, hentikan pemborosan sebelum Googlebot mengunduh jutaan kombinasi sortir/multi-filter, sembari menjaga URL bersih yang terindeks hanya untuk kategori faset dengan permintaan pencarian nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0010 — mkt_tech_seo | L3 (Analyze / analytical)

- **EN Stem**: After migrating to a React Single Page Application, an expired job board still leaves 12,000 deleted job URLs returning HTTP `200 OK` before client-side JavaScript renders "Listing Expired". Search Console flags a surge in Soft 404s. How should engineering resolve this cleanly?
- **ID Stem**: Setelah bermigrasi ke Single Page Application React, situs lowongan kerja mendapati 12.000 URL lowongan kedaluwarsa tetap mengembalikan HTTP `200 OK` sebelum JavaScript klien menampilkan teks "Lowongan Berakhir". Search Console melaporkan lonjakan Soft 404. Bagaimana tim teknik memperbaikinya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: JavaScript SEO Basics — Soft 404 Errors & HTTP Status Codes | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Redirect via JS to `/404-page` while returning HTTP `200 OK`. | **ID:** Alihkan lewat JS ke `/404-page` dengan status HTTP `200 OK`.
  - _Rationale EN_: Redirecting to a 200 OK error page is the textbook trigger for Soft 404 classification.
  - _Rationale ID_: Mengalihkan ke halaman galat berstatus 200 OK justru menjadi penyebab utama klasifikasi Soft 404.
- [   ] `opt_1`: **EN:** Add `JobPosting` JSON-LD schema with `validThrough` in the future so Googlebot stops flagging missing jobs. | **ID:** Tambahkan skema JSON-LD `JobPosting` dengan tanggal `validThrough` di masa depan agar Googlebot berhenti menandai lowongan hilang.
  - _Rationale EN_: Marking expired jobs as active violates structured data quality rules and risks manual penalties.
  - _Rationale ID_: Menandai lowongan kedaluwarsa sebagai masih aktif melanggar kebijakan data terstruktur Google.
- [   ] `opt_2`: **EN:** Keep returning `200 OK` and increase server cache TTL to 30 days so Googlebot crawls expired jobs faster. | **ID:** Pertahankan status `200 OK` dan naikkan TTL cache server menjadi 30 hari agar Googlebot merayapi lebih cepat.
  - _Rationale EN_: Caching broken 200 OK responses preserves the Soft 404 defect.
  - _Rationale ID_: Menyimpan respons 200 OK di cache hanya mempertahankan kecacatan Soft 404.
- [KEY] `opt_3`: **EN:** Return genuine HTTP `404` or `410` from SSR/edge routing for deleted job routes. | **ID:** Kembalikan HTTP `404` atau `410` asli dari perutean SSR/edge bagi lowongan terhapus.
  - _Rationale EN_: Correct: True 404/410 HTTP headers immediately inform crawlers the resource is gone without wasting rendering queues.
  - _Rationale ID_: Benar: Header HTTP 404/410 asli langsung memberi tahu perayap bahwa halaman telah tiada tanpa menghabiskan antrean perenderan.

- **Explanation (EN)**: Single Page Applications frequently serve a `200 OK` HTML shell for nonexistent routes. Emitting authentic HTTP `404`/`410` responses at the edge/SSR layer—or dynamically adding `<meta name="robots" content="noindex">` in client routing—resolves Soft 404s properly.
- **Explanation (ID)**: SPA sering membalas rute yang tidak ada dengan cangkang HTML berstatus `200 OK`. Mengembalikan HTTP `404`/`410` di lapisan server/edge (atau menyuntikkan `noindex` secara dinamis) menuntaskan Soft 404 dengan benar.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0011 — mkt_tech_seo | L2 (Apply / situational_judgment)

- **EN Stem**: Six weeks after rebranding to a new domain, organic traffic drops 48%. A crawl audit shows old product URLs pass through three sequential `302` hops before landing on the new domain’s homepage rather than equivalent product pages. Which two actions recover lost ranking signals?
- **ID Stem**: Enam minggu setelah rebranding ke domain baru, trafik organik turun 48%. Audit rayapan menemukan URL produk lama melewati tiga lompatan `302` beruntun sebelum berakhir di beranda domain baru alih-alih halaman produk padanannya. Dua tindakan mana yang memulihkan sinyal peringkat?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Site Moves with URL Changes — Redirect Mapping & Chain Avoidance | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep the 3-hop `302` chain and block the old domain in `robots.txt`. | **ID:** Biarkan rantai `302` dan blokir domain lama di `robots.txt`.
  - _Rationale EN_: Blocking the old domain prevents Googlebot from even seeing the redirects, completely severing equity transfer.
  - _Rationale ID_: Memblokir domain lama membuat Googlebot gagal membaca aturan pengalihan sehingga seluruh sinyal hilang.
- [   ] `opt_1`: **EN:** Serve `200 OK` duplicate copies on both domains simultaneously without canonicals or redirects. | **ID:** Tayangkan salinan duplikat `200 OK` di kedua domain bersamaan tanpa tag kanonik maupun pengalihan.
  - _Rationale EN_: Running identical live duplicates splits signals and causes index cannibalization across domains.
  - _Rationale ID_: Menayangkan dua domain identik tanpa kanonik atau pengalihan memecah sinyal peringkat.
- [KEY] `opt_2`: **EN:** Swap `302` chains for single-hop `301` redirects to matching product URLs. | **ID:** Ganti rantai `302` menjadi pengalihan `301` satu lompatan ke halaman produk padanan.
  - _Rationale EN_: Correct: Single-hop `301` redirects to topically equivalent destinations preserve relevance and eliminate chain latency.
  - _Rationale ID_: Benar: Pengalihan `301` satu lompatan ke halaman yang relevan mempertahankan otoritas tautan dan menghilangkan latensi rantai.
- [   ] `opt_3`: **EN:** Keep redirecting all legacy product URLs to the homepage using `302` so link equity concentrates on one URL. | **ID:** Terus arahkan seluruh URL produk lama ke beranda memakai `302` agar otoritas tautan terkumpul di satu URL.
  - _Rationale EN_: Mass-redirecting distinct deep pages to the homepage is treated as a soft 404 by Google and destroys topical relevance.
  - _Rationale ID_: Mengalihkan massal halaman spesifik ke beranda kerap dianggap soft 404 dan menghilangkan relevansi topik.

- **Explanation (EN)**: During a permanent site migration, map every legacy URL 1-to-1 via a single-hop `301` (or `308`) to its closest equivalent destination, update internal links/sitemaps to the new URLs, and avoid mass homepage redirects.
- **Explanation (ID)**: Pada migrasi permanen, petakan tiap URL lama satu-ke-satu dengan `301` (atau `308`) satu lompatan ke halaman padanannya, perbarui tautan internal serta sitemap, dan hindari pengalihan massal ke beranda.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0012 — mkt_tech_seo | L1 (Understand / conceptual)

- **EN Stem**: To simplify mobile layouts on a separate adaptive template, developers strip out 800-word buying guides, customer Q&A tabs, and `FAQPage` JSON-LD on smartphone user agents while keeping them on desktop. Why do organic rankings drop across both desktop and mobile searches?
- **ID Stem**: Demi menyederhanakan tampilan seluler pada templat adaptif terpisah, pengembang menghapus panduan belanja 800 kata, tab tanya-jawab, dan JSON-LD `FAQPage` khusus pada user-agent ponsel sementara versi desktop tetap lengkap. Mengapa peringkat organik turun baik di pencarian desktop maupun seluler?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Mobile-First Indexing Best Practices — Content & Metadata Parity | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Adaptive serving is banned unless sites use `m.example.com` subdomains. | **ID:** Penyajian adaptif dilarang kecuali memakai subdomain `m.example.com`.
  - _Rationale EN_: Responsive design is preferred, and dynamic serving is allowed provided content and metadata parity hold.
  - _Rationale ID_: Desain responsif paling dianjurkan, sedangkan penyajian dinamis tetap sah asalkan konten dan metadata setara.
- [KEY] `opt_1`: **EN:** Mobile-first indexing evaluates the mobile DOM, so omitted copy and schema vanish. | **ID:** Pengindeksan mobile-first menilai DOM seluler sehingga teks dan skema terhapus hilang.
  - _Rationale EN_: Correct: Mobile-first indexing requires full content, media, and structured data parity between mobile and desktop.
  - _Rationale ID_: Benar: Pengindeksan mobile-first menuntut kesetaraan penuh isi teks, media, dan data terstruktur antara seluler dan desktop.
- [   ] `opt_2`: **EN:** Googlebot penalizes accordion tabs on mobile even when the text remains present in the mobile DOM. | **ID:** Googlebot memberi penalti pada tab akordeon di seluler meskipun teksnya tetap ada dalam DOM seluler.
  - _Rationale EN_: Content inside expandable mobile accordions/tabs in the DOM is indexed at full weight under mobile-first indexing.
  - _Rationale ID_: Konten di dalam tab atau akordeon seluler yang tetap ada di DOM diindeks secara penuh oleh Google.
- [   ] `opt_3`: **EN:** Desktop rankings drop only because desktop CSS files exceed 100KB when mobile assets are stripped. | **ID:** Peringkat desktop turun semata-mata karena ukuran CSS desktop melebihi 100KB saat aset seluler dipangkas.
  - _Rationale EN_: The ranking loss stems from missing semantic text and structured data on the mobile DOM crawled by Googlebot Smartphone.
  - _Rationale ID_: Penurunan peringkat terjadi karena hilangnya teks semantik dan data terstruktur pada DOM seluler yang dirayapi.

- **Explanation (EN)**: Because Google indexes and ranks using the Smartphone crawler, stripping copy, internal links, or JSON-LD from mobile views removes them from Google’s evaluation. Use expandable accordions in the mobile DOM rather than deleting content.
- **Explanation (ID)**: Karena Google menilai halaman lewat perayap seluler, menghapus teks, tautan internal, atau JSON-LD pada tampilan ponsel membuatnya hilang dari penilaian. Gunakan akordeon yang tetap memuat konten di DOM seluler.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0013 — mkt_tech_seo | L2 (Apply / situational_judgment)

- **EN Stem**: Thirty high-margin enterprise solution pages appear in `sitemap.xml` but receive zero internal links from navigation, category hubs, or related articles—and sidebar banners link using generic "Learn more" text. What internal linking improvements directly strengthen crawl discovery and relevance?
- **ID Stem**: Tiga puluh halaman solusi korporat bermargin tinggi tercantum di `sitemap.xml` namun tidak memiliki satu pun tautan internal dari navigasi, pusat kategori, maupun artikel terkait—dan banner samping hanya memakai teks tautan "Pelajari lebih lanjut". Perbaikan tautan internal apa yang memperkuat penemuan rayapan dan relevansi?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Link Best Practices — Crawlable Links & Descriptive Anchor Text | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Add contextual internal links from category hubs with descriptive anchor text. | **ID:** Tambahkan tautan internal kontekstual dari halaman kategori memakai teks jangkar jelas.
  - _Rationale EN_: Correct: Contextual internal links remove orphan status, shorten click depth, and supply clear topical anchor signals.
  - _Rationale ID_: Benar: Tautan internal kontekstual menghilangkan status halaman yatim, memperpendek kedalaman klik, dan memberi sinyal topik yang jelas.
- [   ] `opt_1`: **EN:** Keep pages unlinked and ping the XML sitemap API every hour. | **ID:** Biarkan tanpa tautan dan panggil API sitemap XML setiap jam.
  - _Rationale EN_: Sitemaps aid discovery but cannot replace internal links for authority distribution and site structure signals.
  - _Rationale ID_: Sitemap membantu penemuan awal namun tidak menggantikan tautan internal dalam mengalirkan konteks dan bobot struktur.
- [   ] `opt_2`: **EN:** Stuff 250 exact-match keyword links into the global footer across every page on the domain. | **ID:** Sisipkan 250 tautan kata kunci persis ke dalam footer global di setiap halaman domain.
  - _Rationale EN_: Excessive repetitive keyword-stuffed footer links look manipulative and dilute user navigation clarity.
  - _Rationale ID_: Menjejali footer dengan ratusan tautan kata kunci persis terkesan manipulatif dan mengganggu navigasi.
- [   ] `opt_3`: **EN:** Replace `<a href>` navigation tags with `<div onclick="navigate()">` event handlers to speed up DOM parsing. | **ID:** Ganti tag navigasi `<a href>` dengan event handler `<div onclick="navigate()">` agar penguraian DOM lebih cepat.
  - _Rationale EN_: Googlebot follows crawlable `<a href>` links reliably; `onclick` divs risk breaking link discovery and accessibility.
  - _Rationale ID_: Googlebot merayapi tautan `<a href>` standar; `div` dengan `onclick` berisiko memutus penemuan tautan dan aksesibilitas.

- **Explanation (EN)**: Crawlable `<a href>` internal links with descriptive anchor text connect orphan pages to the site’s topical graph, distributing internal authority and guiding both visitors and crawlers.
- **Explanation (ID)**: Tautan internal `<a href>` yang dapat dirayapi dengan teks jangkar deskriptif menghubungkan halaman yatim ke struktur topik situs sekaligus membantu pengguna dan perayap.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0014 — mkt_tech_seo | L4 (Evaluate / analytical)

- **EN Stem**: An electronics retailer handles two SKU states poorly: (1) popular smartphones temporarily out of stock for 10 days are deleted and return `404`, and (2) a discontinued 2019 laptop model with a direct 2026 replacement still sits unmaintained without links. Which status-code mapping follows Search Central best practice?
- **ID Stem**: Peritel elektronik menangani dua status SKU secara keliru: (1) ponsel populer yang habis sementara selama 10 hari langsung dihapus dan mengembalikan `404`, dan (2) laptop model 2019 yang sudah berhenti produksi padahal punya penerus langsung 2026 dibiarkan usang tanpa tautan. Pemetaan kode status mana yang sesuai pedoman Search Central?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Ecommerce SEO — Handling Out-of-Stock & Discontinued Product Pages | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Return `410 Gone` immediately whenever a SKU sells out for a weekend, then recreate a brand-new URL on Monday. | **ID:** Kembalikan `410 Gone` seketika setiap kali SKU habis pada akhir pekan, lalu buat URL baru pada hari Senin.
  - _Rationale EN_: Returning 410 drops the URL from Google’s index and forces brand-new indexing delays every restock.
  - _Rationale ID_: Status 410 menghapus URL dari indeks dan memicu perlambatan pengindeksan ulang tiap kali stok masuk.
- [   ] `opt_1`: **EN:** Redirect every permanently discontinued laptop straight to the store homepage via `302` temporary redirects. | **ID:** Alihkan seluruh laptop yang berhenti produksi permanen langsung ke beranda toko memakai pengalihan sementara `302`.
  - _Rationale EN_: Irrelevant homepage redirects frustrate users and register as soft 404s rather than preserving specific product intent.
  - _Rationale ID_: Pengalihan ke beranda mengecewakan pencari produk spesifik dan sering diperlakukan sebagai soft 404.
- [   ] `opt_2`: **EN:** Serve `500 Internal Server Error` on temporarily out-of-stock items so Googlebot waits 10 days before re-checking. | **ID:** Sajikan `500 Internal Server Error` pada barang habis sementara agar Googlebot menunggu 10 hari sebelum memeriksa ulang.
  - _Rationale EN_: 5xx server errors degrade site crawl health and risk de-indexing if sustained.
  - _Rationale ID_: Galat server 5xx merusak kesehatan rayapan domain dan berisiko menurunkan indeks.
- [KEY] `opt_3`: **EN:** Keep temporary stockouts at `200 OK` (with `OutOfStock` schema) and `301` retired SKUs to direct successors. | **ID:** Pertahankan stok kosong sementara `200 OK` (`OutOfStock` di skema) dan alihkan `301` SKU lama ke penerus langsungnya.
  - _Rationale EN_: Correct: Preserves rankings during brief restocks and passes users/equity smoothly to direct successors, reserving `404`/`410` for truly obsolete items with no replacement.
  - _Rationale ID_: Benar: Menjaga peringkat saat stok kosong singkat dan meneruskan pengguna serta otoritas ke penerus langsung, menyisakan `404`/`410` bagi item tanpa pengganti.

- **Explanation (EN)**: Inventory lifecycle SEO balances continuity with cleanliness: keep temporary out-of-stock pages live (`200 OK` + accurate `Offer` availability), `301` retired products to true successors, and return `404`/`410` when obsolete products have no close replacement.
- **Explanation (ID)**: Pengelolaan siklus hidup produk menjaga kesinambungan: pertahankan `200 OK` untuk stok kosong sementara, gunakan `301` ke produk penerus langsung, dan berikan `404`/`410` untuk produk yang benar-benar usai tanpa pengganti.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0015 — mkt_tech_seo | L4 (Evaluate / short_case)

- **EN Stem**: Raw server access logs reveal 400,000 daily hits claiming the `Googlebot` user-agent string hitting checkout API endpoints, yet Google Search Console’s Crawl Stats report shows only 25,000 daily requests. How should the technical SEO and SRE team verify whether those extra hits are real Googlebot before applying WAF blocks?
- **ID Stem**: Log akses server mentah mencatat 400.000 permintaan harian ber-user-agent `Googlebot` ke titik akhir API pembayaran, namun laporan Crawl Stats di Google Search Console hanya mencatat 25.000 permintaan harian. Bagaimana tim SEO teknis dan SRE memverifikasi apakah trafik tambahan tersebut Googlebot asli sebelum memblokirnya di WAF?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-W3C-UX-SEO-OWASP` — W3C WCAG 2.2 Accessibility Standard & Google Search Central Documentation (Section: Verifying Googlebot and Other Google Crawlers — DNS & IP Range Checks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Trust the User-Agent header automatically and raise Search Console Crawl Rate limit to maximum. | **ID:** Percayai header User-Agent tersebut secara otomatis dan naikkan batas laju rayap Search Console ke maksimum.
  - _Rationale EN_: Ignoring spoofed scrapers pretending to be Googlebot allows API scraping and server strain to continue.
  - _Rationale ID_: Membiarkan scraper yang menyamar sebagai Googlebot membuka celah penyalahgunaan API dan beban server.
- [   ] `opt_1`: **EN:** Add `Crawl-delay: 60` in `robots.txt` expecting Googlebot to slow checkout API hits immediately. | **ID:** Tambahkan `Crawl-delay: 60` di `robots.txt` dengan harapan Googlebot memperlambat akses API pembayaran.
  - _Rationale EN_: Googlebot does not honor the non-standard `Crawl-delay` directive, and spoofed scrapers ignore `robots.txt` completely.
  - _Rationale ID_: Googlebot tidak memakai arahan `Crawl-delay`, dan scraper palsu mengabaikan `robots.txt` sepenuhnya.
- [KEY] `opt_2`: **EN:** Run reverse-and-forward DNS verification (`*.googlebot.com` / `*.google.com`) or match official crawler IP JSON. | **ID:** Jalankan verifikasi DNS balik-maju (`*.googlebot.com` / `*.google.com`) atau cocokkan daftar JSON IP resmi Google.
  - _Rationale EN_: Correct: User-Agent headers are easily forged; reverse + forward DNS or official IP ranges confirm genuine Googlebot traffic safely.
  - _Rationale ID_: Benar: Header User-Agent mudah dipalsukan; verifikasi DNS dua arah atau rentang IP resmi Google memastikan keaslian perayap tanpa salah blokir.
- [   ] `opt_3`: **EN:** Block every request containing `Googlebot` in the User-Agent string at the CDN firewall immediately. | **ID:** Blokir seluruh permintaan yang mengandung kata `Googlebot` pada User-Agent di firewall CDN seketika.
  - _Rationale EN_: Blanket-blocking the Googlebot User-Agent kills organic search crawling and de-indexes the entire site.
  - _Rationale ID_: Memblokir semua permintaan berlabel Googlebot akan melumpuhkan perayapan pencarian organik situs.

- **Explanation (EN)**: Malicious scrapers routinely impersonate the `Googlebot` User-Agent to bypass basic rate limits. Validating client IPs via reverse + forward DNS (`host <ip>` -> `*.googlebot.com` -> forward match) or Google’s published `googlebot.json` IP ranges prevents accidentally blocking genuine search indexing.
- **Explanation (ID)**: Scraper kerap memalsukan User-Agent `Googlebot` untuk menembus pembatasan laju. Validasi IP melalui DNS balik-maju atau daftar IP resmi `googlebot.json` melindungi situs tanpa memutus pengindeksan asli.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0016 — mkt_funnel_roas | L2 (Apply / quantitative)

- **EN Stem**: During Q1, a B2B SaaS firm spends $36,000 on paid ads, $9,000 on agency creative production, and $15,000 on marketing tools and SDR salaries directly supporting acquisition. The firm acquires 150 net new paying customers in Q1 (100 from paid channels, 50 from organic search). What is the fully loaded Blended CAC across all 150 new customers?
- **ID Stem**: Selama K1, perusahaan SaaS B2B membelanjakan $36.000 untuk iklan berbayar, $9.000 untuk produksi kreatif agensi, serta $15.000 untuk alat pemasaran dan gaji SDR yang mendukung akuisisi. Perusahaan memperoleh 150 pelanggan berbayar baru pada K1 (100 dari kanal berbayar, 50 dari pencarian organik). Berapa Blended CAC beban penuh untuk seluruh 150 pelanggan baru?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-FARRIS-MKT-METRICS` — Marketing Metrics: The Manager’s Guide to Measuring Marketing Performance (Section: Cost-Per-Acquisition & Resource Efficiency | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** $360 per new customer. | **ID:** $360 per pelanggan baru.
  - _Rationale EN_: $360 equals Paid Media Spend / Paid Customers ($36,000 / 100), not fully loaded Blended CAC.
  - _Rationale ID_: $360 adalah rasio belanja media berbayar per pelanggan berbayar ($36.000 / 100), bukan Blended CAC beban penuh.
- [KEY] `opt_1`: **EN:** $400 per new customer. | **ID:** $400 per pelanggan baru.
  - _Rationale EN_: Correct: Total acquisition cost = $36,000 + $9,000 + $15,000 = $60,000; Blended CAC = $60,000 / 150 = $400.
  - _Rationale ID_: Benar: Total biaya akuisisi = $36.000 + $9.000 + $15.000 = $60.000; Blended CAC = $60.000 / 150 = $400.
- [   ] `opt_2`: **EN:** $240 per new customer. | **ID:** $240 per pelanggan baru.
  - _Rationale EN_: $240 ($36,000 / 150) excludes agency production and SDR/tool overhead, understating unit acquisition cost.
  - _Rationale ID_: $240 ($36.000 / 150) hanya menghitung belanja media iklan tanpa biaya agensi, alat, dan SDR.
- [   ] `opt_3`: **EN:** $600 per new customer. | **ID:** $600 per pelanggan baru.
  - _Rationale EN_: $600 divides total $60,000 blended spend solely by the 100 paid customers rather than all 150 new customers.
  - _Rationale ID_: $600 membagi seluruh $60.000 hanya dengan 100 pelanggan berbayar, padahal Blended CAC memakai total 150 pelanggan baru.

- **Explanation (EN)**: Fully loaded Blended CAC sums all sales and marketing acquisition outlays (`$36k + $9k + $15k = $60k`) divided by total new customers (`150`) = `$400`. Reporting only ad-spend-only CAC (`$240`) misleads budget planning.
- **Explanation (ID)**: Blended CAC beban penuh menjumlahkan seluruh biaya akuisisi penjualan dan pemasaran (`$36k + $9k + $15k = $60k`) dibagi total pelanggan baru (`150`) = `$400`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0017 — mkt_funnel_roas | L2 (Apply / quantitative)

- **EN Stem**: A subscription learning app generates $40 monthly ARPU at a 75% gross margin, experiences 5% monthly customer churn, and spends $200 CAC per subscriber. Using gross-margin-adjusted LTV (`(ARPU * Gross Margin%) / Monthly Churn`), what are the LTV and LTV:CAC ratio?
- **ID Stem**: Aplikasi belajar berlangganan menghasilkan ARPU bulanan $40 dengan margin kotor 75%, tingkat churn bulanan 5%, dan CAC $200 per pelanggan. Menggunakan LTV berbasis margin kotor (`(ARPU * Margin Kotor%) / Churn Bulanan`), berapa nilai LTV dan rasio LTV:CAC-nya?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-FARRIS-MKT-METRICS` — Marketing Metrics: The Manager’s Guide to Measuring Marketing Performance (Section: Sustainable Lifetime Value & Acquisition Return | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** LTV = $600; LTV:CAC = 3.0:1. | **ID:** LTV = $600; LTV:CAC = 3,0:1.
  - _Rationale EN_: Correct: Monthly gross profit = $40 * 0.75 = $30; Average lifetime = 1 / 0.05 = 20 months; LTV = $30 * 20 = $600; Ratio = 600 / 200 = 3.0:1.
  - _Rationale ID_: Benar: Laba kotor bulanan = $40 * 0,75 = $30; rata-rata masa langganan = 1 / 0,05 = 20 bulan; LTV = $600; rasio = 600 / 200 = 3,0:1.
- [   ] `opt_1`: **EN:** LTV = $800; LTV:CAC = 4.0:1. | **ID:** LTV = $800; LTV:CAC = 4,0:1.
  - _Rationale EN_: $800 ($40 / 0.05) omits the 75% gross margin adjustment, overstating true contribution lifetime value.
  - _Rationale ID_: $800 ($40 / 0,05) melupakan penyesuaian margin kotor 75% sehingga melebih-lebihkan kontribusi laba.
- [   ] `opt_2`: **EN:** LTV = $400; LTV:CAC = 2.0:1. | **ID:** LTV = $400; LTV:CAC = 2,0:1.
  - _Rationale EN_: $400 assumes a 7.5% churn rate or 50% gross margin rather than 5% churn and 75% gross margin.
  - _Rationale ID_: $400 mengasumsikan churn 7,5% atau margin 50%, bukan churn 5% dan margin 75%.
- [   ] `opt_3`: **EN:** LTV = $1,200; LTV:CAC = 6.0:1. | **ID:** LTV = $1.200; LTV:CAC = 6,0:1.
  - _Rationale EN_: $1,200 double-counts or assumes a 2.5% monthly churn rate.
  - _Rationale ID_: $1.200 memakai asumsi masa hidup 40 bulan (churn 2,5%), bukan 20 bulan.

- **Explanation (EN)**: Always adjust LTV for Gross Margin (`$40 * 75% = $30/mo` contribution) before dividing by churn (`5% -> 20 months`) to obtain `$600` LTV and a healthy `3.0:1` LTV:CAC ratio.
- **Explanation (ID)**: Selalu sesuaikan LTV dengan margin kotor (`$40 * 75% = $30/bulan`) sebelum dibagi laju churn (`5% -> 20 bulan`) untuk memperoleh LTV `$600` dan rasio `3,0:1`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0018 — mkt_funnel_roas | L2 (Apply / quantitative)

- **EN Stem**: An HR workflow SaaS pays $960 CAC per SMB client. Each client pays $100 per month with an 80% gross margin. How many months does it take to recover CAC (CAC Payback Period)?
- **ID Stem**: SaaS alur kerja SDM menanggung CAC $960 per klien UKM. Setiap klien membayar $100 per bulan dengan margin kotor 80%. Berapa bulan waktu yang dibutuhkan untuk menutup kembali biaya CAC (CAC Payback Period)?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-FARRIS-MKT-METRICS` — Marketing Metrics: The Manager’s Guide to Measuring Marketing Performance (Section: Cash Payback & Campaign Sustainability | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 9.6 months. | **ID:** 9,6 bulan.
  - _Rationale EN_: 9.6 months ($960 / $100) forgets to multiply monthly revenue by the 80% gross margin.
  - _Rationale ID_: 9,6 bulan ($960 / $100) lupa mengalikan pendapatan bulanan dengan margin kotor 80%.
- [   ] `opt_1`: **EN:** 7.7 months. | **ID:** 7,7 bulan.
  - _Rationale EN_: 7.7 months erroneously multiplies CAC by 0.80 instead of applying 0.80 to revenue.
  - _Rationale ID_: 7,7 bulan keliru mengalikan CAC dengan 0,80, padahal margin kotor diterapkan pada pendapatan.
- [   ] `opt_2`: **EN:** 15.0 months. | **ID:** 15,0 bulan.
  - _Rationale EN_: 15.0 months corresponds to a $64 monthly gross contribution (64% margin), not 80%.
  - _Rationale ID_: 15,0 bulan mengasumsikan kontribusi kotor $64/bulan (margin 64%), bukan 80%.
- [KEY] `opt_3`: **EN:** 12.0 months. | **ID:** 12,0 bulan.
  - _Rationale EN_: Correct: Monthly gross profit = $100 * 0.80 = $80; Payback = $960 / $80 = 12.0 months.
  - _Rationale ID_: Benar: Laba kotor bulanan = $100 * 0,80 = $80; Payback = $960 / $80 = 12,0 bulan.

- **Explanation (EN)**: Monthly gross contribution is `$100 * 80% = $80`. Recovering a `$960` CAC therefore takes `960 / 80 = 12.0` months. Using raw revenue (`9.6` months) underestimates working-capital lockup.
- **Explanation (ID)**: Kontribusi laba kotor bulanan adalah `$100 * 80% = $80`. Untuk menutup CAC `$960` diperlukan `960 / 80 = 12,0` bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0019 — mkt_funnel_roas | L4 (Evaluate / quantitative)

- **EN Stem**: A skincare e-commerce brand operates at a 40% gross margin after COGS, payment fees, and fulfillment shipping. Its Meta Shopping campaign reports a `2.2x` ROAS (`$2.20` revenue per `$1.00` ad spend). What is the Break-Even ROAS, and is this campaign profitable on first-order contribution?
- **ID Stem**: Merek perawatan kulit e-niaga memiliki margin kotor 40% setelah HPP, biaya pembayaran, dan ongkos kirim pemenuhan. Kampanye Meta Shopping mencatat ROAS `2,2x` (`$2,20` pendapatan per `$1,00` belanja iklan). Berapa Break-Even ROAS-nya, dan apakah kampanye ini untung pada kontribusi pesanan pertama?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-FARRIS-MKT-METRICS` — Marketing Metrics: The Manager’s Guide to Measuring Marketing Performance (Section: Margin-Adjusted Media ROI | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Break-Even ROAS = 2.00x; Yes — any ROAS above 2.0x covers media and fulfillment costs. | **ID:** Break-Even ROAS = 2,00x; Ya — setiap ROAS di atas 2,0x menutup biaya media dan pemenuhan.
  - _Rationale EN_: 2.00x breaks even only at a 50% gross margin, whereas this brand operates at 40%.
  - _Rationale ID_: 2,00x hanya impas pada margin kotor 50%, sedangkan merek ini bermargin 40%.
- [   ] `opt_1`: **EN:** Break-Even ROAS = 4.00x; No — the campaign loses $0.60 per $1.00 of ad spend. | **ID:** Break-Even ROAS = 4,00x; Tidak — kampanye rugi $0,60 per $1,00 belanja iklan.
  - _Rationale EN_: 4.00x corresponds to a 25% gross margin, not 40%.
  - _Rationale ID_: 4,00x adalah titik impas untuk margin kotor 25%, bukan 40%.
- [KEY] `opt_2`: **EN:** Break-Even ROAS = 2.50x; No — at 2.2x ROAS, the campaign loses $0.12 per $1.00 of ad spend. | **ID:** Break-Even ROAS = 2,50x; Tidak — pada ROAS 2,2x, kampanye rugi $0,12 per $1,00 belanja iklan.
  - _Rationale EN_: Correct: Break-Even ROAS = 1 / 0.40 = 2.50x. At 2.2x, gross profit is 2.20 * 0.40 = $0.88 against $1.00 ad spend -> -$0.12 net loss.
  - _Rationale ID_: Benar: Break-Even ROAS = 1 / 0,40 = 2,50x. Pada 2,2x, laba kotor hanya 2,20 * 0,40 = $0,88 melawan biaya iklan $1,00 -> rugi $0,12.
- [   ] `opt_3`: **EN:** Break-Even ROAS = 1.67x; Yes — at 2.2x ROAS, the campaign generates positive first-order contribution. | **ID:** Break-Even ROAS = 1,67x; Ya — pada ROAS 2,2x, kampanye menghasilkan kontribusi positif pesanan pertama.
  - _Rationale EN_: 1.67x applies to a 60% gross margin (`1 / 0.60`), reversing COGS and gross margin.
  - _Rationale ID_: 1,67x berlaku untuk margin kotor 60% (`1 / 0,60`), tertukar antara biaya pokok dan margin kotor.

- **Explanation (EN)**: Break-Even ROAS equals `1 / Gross Margin %` = `1 / 0.40 = 2.50x`. At `2.2x`, each dollar of ad spend yields `$0.88` in gross profit (`$2.20 * 40%`), losing `$0.12` per ad dollar unless proven repeat LTV offsets the deficit.
- **Explanation (ID)**: Break-Even ROAS = `1 / Margin Kotor %` = `1 / 0,40 = 2,50x`. Pada ROAS `2,2x`, setiap $1 iklan hanya menghasilkan laba kotor `$0,88` sehingga merugi `$0,12` pada pesanan perdana.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0020 — mkt_funnel_roas | L4 (Evaluate / quantitative)

- **EN Stem**: An athletic apparel brand (50% gross margin) compares two Google Shopping tiers: Tier 1 spends $10,000 and generates $50,000 revenue (`5.0x` ROAS), while Tier 2 spends $30,000 and generates $102,000 revenue (`3.4x` ROAS). Which tier yields higher Contribution Margin After Ad Spend (CMAS), and by how much?
- **ID Stem**: Merek pakaian olahraga (margin kotor 50%) membandingkan dua skenario Google Shopping: Skenario 1 membelanjakan $10.000 dengan pendapatan $50.000 (`5,0x` ROAS), sedangkan Skenario 2 membelanjakan $30.000 dengan pendapatan $102.000 (`3,4x` ROAS). Skenario mana yang menghasilkan Contribution Margin After Ad Spend (CMAS) lebih besar, dan berapa selisihnya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-FARRIS-MKT-METRICS` — Marketing Metrics: The Manager’s Guide to Measuring Marketing Performance (Section: Incremental Profit vs Ratio Metrics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Both tiers deliver identical $15,000 CMAS because marginal return shrinks at $30,000 spend. | **ID:** Kedua skenario menghasilkan CMAS identik $15.000 karena imbal hasil marjinal menyusut pada belanja $30.000.
  - _Rationale EN_: The incremental $20,000 spend added $52,000 revenue ($26,000 gross profit), netting +$6,000 incremental profit.
  - _Rationale ID_: Tambahan belanja $20.000 memberi tambahan pendapatan $52.000 ($26.000 laba kotor), menambah laba bersih +$6.000.
- [KEY] `opt_1`: **EN:** Tier 2 yields $6,000 higher CMAS ($21,000 vs $15,000). | **ID:** Skenario 2 menghasilkan CMAS $6.000 lebih tinggi ($21.000 vs $15.000).
  - _Rationale EN_: Correct: Tier 1 CMAS = ($50k * 0.50) - $10k = $15,000; Tier 2 CMAS = ($102k * 0.50) - $30k = $51k - $30k = $21,000 (+$6,000).
  - _Rationale ID_: Benar: CMAS 1 = ($50rb * 0,50) - $10rb = $15.000; CMAS 2 = ($102rb * 0,50) - $30rb = $21.000 (unggul $6.000).
- [   ] `opt_2`: **EN:** Tier 1 yields $6,000 higher CMAS because 5.0x ROAS outperforms 3.4x ROAS on efficiency. | **ID:** Skenario 1 menghasilkan CMAS $6.000 lebih tinggi karena ROAS 5,0x lebih efisien dibanding 3,4x.
  - _Rationale EN_: Confuses percentage efficiency (ROAS) with total profit dollars generated after ad spend.
  - _Rationale ID_: Menyamakan persentase efisiensi ROAS dengan total dolar laba bersih setelah iklan.
- [   ] `opt_3`: **EN:** Tier 2 yields $32,000 higher CMAS ($72,000 vs $40,000). | **ID:** Skenario 2 menghasilkan CMAS $32.000 lebih tinggi ($72.000 vs $40.000).
  - _Rationale EN_: $72,000 vs $40,000 subtracts Ad Spend from Gross Revenue without applying the 50% gross margin.
  - _Rationale ID_: $72.000 vs $40.000 mengurangkan belanja iklan langsung dari pendapatan kotor tanpa margin 50%.

- **Explanation (EN)**: Optimizing strictly for the highest percentage ROAS starves profitable scale. Tier 2’s incremental `$20k` spend produced `$52k` incremental revenue (`2.6x` marginal ROAS, still above the `2.0x` break-even), lifting net CMAS from `$15,000` to `$21,000`.
- **Explanation (ID)**: Mengejar persentase ROAS tertinggi semata membatasi pertumbuhan laba absolut. Tambahan belanja `$20rb` di Skenario 2 menghasilkan ROAS marjinal `2,6x` (di atas titik impas `2,0x`) sehingga CMAS naik menjadi `$21.000`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0021 — mkt_funnel_roas | L2 (Apply / quantitative)

- **EN Stem**: A B2B software campaign spends $12,000 at an average CPC of $2.00. Its landing page converts 5.0% of clicks into qualified demo requests, and the sales team closes 20% of demo requests into paid annual deals. How many closed deals are won, and what is the Cost Per Closed Deal?
- **ID Stem**: Kampanye perangkat lunak B2B membelanjakan $12.000 dengan rata-rata CPC $2,00. Halaman arahan mengonversi 5,0% klik menjadi permintaan demo tervalidasi, dan tim penjualan menutup 20% permintaan demo menjadi kontrak tahunan berbayar. Berapa jumlah kontrak yang terjual dan berapa Biaya per Kontrak Tertutup?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-FARRIS-MKT-METRICS` — Marketing Metrics: The Manager’s Guide to Measuring Marketing Performance (Section: Full-Funnel Conversion Economics | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** 60 closed deals at $200 CPA. | **ID:** 60 kontrak terjual dengan CPA $200.
  - _Rationale EN_: Correct: Clicks = 12,000 / 2 = 6,000; Demo leads = 6,000 * 0.05 = 300; Deals = 300 * 0.20 = 60; CPA = 12,000 / 60 = $200.
  - _Rationale ID_: Benar: Klik = 12.000 / 2 = 6.000; Demo = 6.000 * 0,05 = 300; Kontrak = 300 * 0,20 = 60; CPA = 12.000 / 60 = $200.
- [   ] `opt_1`: **EN:** 300 closed deals at $40 CPA. | **ID:** 300 kontrak terjual dengan CPA $40.
  - _Rationale EN_: 300 ($40 CPL) is the Cost Per Demo Request before applying the 20% sales close rate.
  - _Rationale ID_: 300 ($40 CPL) adalah jumlah dan biaya per permintaan demo sebelum dikalikan laju tutup penjualan 20%.
- [   ] `opt_2`: **EN:** 120 closed deals at $100 CPA. | **ID:** 120 kontrak terjual dengan CPA $100.
  - _Rationale EN_: 120 assumes either a 40% close rate or 10% landing page conversion rate.
  - _Rationale ID_: 120 mengasumsikan laju tutup penjualan 40% atau konversi halaman arahan 10%.
- [   ] `opt_3`: **EN:** 30 closed deals at $400 CPA. | **ID:** 30 kontrak terjual dengan CPA $400.
  - _Rationale EN_: 30 halves the true 60-deal outcome from 6,000 * 0.05 * 0.20.
  - _Rationale ID_: 30 hanya setengah dari hasil sebenarnya 6.000 * 0,05 * 0,20 = 60 kontrak.

- **Explanation (EN)**: Funnel math chains each step: `$12,000 / $2.00 = 6,000` clicks -> `6,000 * 5% = 300` demo requests (`$40` CPL) -> `300 * 20% = 60` closed deals -> `$12,000 / 60 = $200` Cost Per Closed Deal.
- **Explanation (ID)**: Perhitungan corong berantai: `$12.000 / $2,00 = 6.000` klik -> `6.000 * 5% = 300` demo (`$40` CPL) -> `300 * 20% = 60` kontrak -> CPA akhir `$200`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0022 — mkt_funnel_roas | L3 (Analyze / analytical)

- **EN Stem**: Increasing monthly paid search spend from $20,000 to $40,000 raises total attributed revenue from $100,000 to $128,000. Although average ROAS still reads `3.2x` (above the `2.5x` break-even ROAS), why should the media buyer dial back the added $20,000?
- **ID Stem**: Menaikkan belanja iklan pencarian dari $20.000 menjadi $40.000 meningkatkan total pendapatan terukur dari $100.000 ke $128.000. Meskipun ROAS rata-rata masih terbaca `3,2x` (di atas Break-Even ROAS `2,5x`), mengapa pengelola media harus menahan tambahan belanja $20.000 tersebut?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-FARRIS-MKT-METRICS` — Marketing Metrics: The Manager’s Guide to Measuring Marketing Performance (Section: Marginal Efficiency & Budget Saturation | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Average ROAS of `3.2x` is mathematically miscalculated whenever spend doubles within one quarter. | **ID:** ROAS rata-rata `3,2x` salah hitung secara matematis setiap kali belanja berlipat ganda dalam satu kuartal.
  - _Rationale EN_: $128,000 / $40,000 indeed equals 3.2x; the trap is using average efficiency instead of marginal efficiency for scaling decisions.
  - _Rationale ID_: $128.000 / $40.000 memang benar 3,2x; jebakannya terletak pada pemakaian rata-rata alih-alih nilai marjinal.
- [   ] `opt_1`: **EN:** Break-Even ROAS automatically doubles to `5.0x` whenever monthly media budgets exceed $30,000. | **ID:** Break-Even ROAS otomatis berlipat ganda menjadi `5,0x` setiap kali anggaran media bulanan melampaui $30.000.
  - _Rationale EN_: Break-Even ROAS depends on product gross margin, not total media spend volume.
  - _Rationale ID_: Break-Even ROAS bergantung pada margin kotor produk, bukan besarnya anggaran media.
- [   ] `opt_2`: **EN:** Google Ads stops reporting conversions accurately once campaign spend rises above $25,000. | **ID:** Google Ads berhenti mencatat konversi secara akurat begitu belanja kampanye melampaui $25.000.
  - _Rationale EN_: Spend level does not break conversion tracking; auction saturation causes marginal efficiency to decline.
  - _Rationale ID_: Besarnya anggaran tidak merusak pelacakan konversi; kejenuhan lelang lah yang menurunkan efisiensi tambahan.
- [KEY] `opt_3`: **EN:** Marginal ROAS on the added $20k is only `1.4x` ($28k / $20k), losing money below the `2.5x` break-even threshold. | **ID:** ROAS marjinal pada tambahan $20rb hanya `1,4x` ($28rb / $20rb), merugi di bawah ambang impas `2,5x`.
  - _Rationale EN_: Correct: Marginal ROAS isolates the return of the last dollars added, exposing steep diminishing returns masked by average ROAS.
  - _Rationale ID_: Benar: ROAS marjinal mengisolasi imbal hasil dari dolar belanja tambahan, menyingkap penurunan imbal hasil yang tertutup rata-rata.

- **Explanation (EN)**: At `$20k` spend, ROAS was `5.0x`. Adding `$20k` more produced only `$28k` incremental revenue (`1.4x` marginal ROAS), well below the `2.5x` break-even threshold—meaning the second `$20k` burned profit earned by the first `$20k`.
- **Explanation (ID)**: Pada belanja `$20rb`, ROAS adalah `5,0x`. Tambahan `$20rb` berikutnya hanya menambah `$28rb` pendapatan (`1,4x` ROAS marjinal), jauh di bawah batas impas `2,5x` sehingga menggerus laba.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0023 — mkt_funnel_roas | L4 (Evaluate / short_case)

- **EN Stem**: An ad network dashboard reports a `7.2x` ROAS for a dynamic retargeting campaign targeting users who already added items to cart in the past 24 hours. When the analytics team runs a clean 20% randomized ghost-ad holdout test, the retargeting group converts only 1.1% higher than the zero-ad control group, making true incremental ROAS `1.3x`. Why did the platform dashboard overstate value?
- **ID Stem**: Dasbor jaringan iklan melaporkan ROAS `7,2x` untuk kampanye retargeting dinamis yang menyasar pengguna yang sudah memasukkan barang ke keranjang dalam 24 jam terakhir. Saat tim analitik menjalankan uji tahan acak (holdout) 20% iklan hantu, kelompok retargeting hanya unggul konversi 1,1% dibanding kontrol tanpa iklan sehingga ROAS inkremental nyatanya cuma `1,3x`. Mengapa dasbor platform melebih-lebihkan hasilnya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Isolating Causal Outcomes & Counterfactuals | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Retargeting view-through windows underestimate conversions unless extended from 1 day to 90 days. | **ID:** Jendela atribusi view-through meremehkan konversi kecuali diperpanjang dari 1 hari menjadi 90 hari.
  - _Rationale EN_: Extending view-through windows inflates false organic credit claiming even further.
  - _Rationale ID_: Memperpanjang jendela view-through justru memperparah klaim palsu atas transaksi organik.
- [   ] `opt_1`: **EN:** Adding UTM tags to organic direct bookmarks makes platform dashboards match incremental ROAS. | **ID:** Menambahkan tag UTM pada penanda buku organik langsung membuat dasbor platform menyamai ROAS inkremental.
  - _Rationale EN_: UTMs cannot separate baseline organic demand from ad-induced conversions.
  - _Rationale ID_: Tag UTM tidak mampu memisahkan permintaan organik alami dari konversi yang dipicu iklan.
- [KEY] `opt_2`: **EN:** Retargeting claimed credit for high-intent shoppers who would buy organically anyway. | **ID:** Retargeting mengklaim kredit pembeli berniat tinggi yang tetap membeli secara organik.
  - _Rationale EN_: Correct: Observational platform attribution confuses correlation with causality; randomized holdouts isolate true incremental lift.
  - _Rationale ID_: Benar: Atribusi bawaan platform mencampuradukkan korelasi dengan kausalitas; uji tahan acak mengisolasi dampak inkremental sejati.
- [   ] `opt_3`: **EN:** Holdout groups accidentally block Google Analytics JavaScript for users in the control cohort. | **ID:** Kelompok holdout secara tidak sengaja memblokir JavaScript Google Analytics bagi pengguna di kohort kontrol.
  - _Rationale EN_: Proper ghost-ad / PSA holdout tests track both cohorts identically through first-party analytics.
  - _Rationale ID_: Uji holdout yang benar melacak kedua kohort secara identik melalui analitik pihak pertama.

- **Explanation (EN)**: Ad platforms optimize toward users already likely to convert, then take attribution credit via clicks and view-throughs. Randomized holdouts or matched-market geo-lift studies reveal true incremental ROI.
- **Explanation (ID)**: Platform iklan cenderung menyasar pengguna yang sudah berniat membeli lalu mengklaim kredit konversi. Uji tahan acak atau geo-lift mengukur dampak inkremental murni.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0024 — mkt_funnel_roas | L2 (Analyze / conceptual)

- **EN Stem**: A consumer appliance brand evaluates channels strictly via last-click attribution, sees Branded Search and Direct winning 78% of revenue, and cuts its YouTube awareness and SEO content budgets completely. Three months later, total revenue—including Branded Search conversions—falls sharply. What explains this collapse?
- **ID Stem**: Merek peralatan rumah tangga menilai kanal semata lewat atribusi klik-terakhir, melihat Pencarian Merek dan Langsung meraih 78% pendapatan, lalu memangkas total anggaran kesadaran YouTube dan konten SEO. Tiga bulan kemudian, total pendapatan—termasuk konversi Pencarian Merek—anjlok tajam. Apa penjelasannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-FARRIS-MKT-METRICS` — Marketing Metrics: The Manager’s Guide to Measuring Marketing Performance (Section: Multi-Channel Contribution Across the Funnel | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Direct traffic should be attributed using a 1-second click window inside `robots.txt`. | **ID:** Trafik langsung harus diatribusikan memakai jendela klik 1 detik di dalam berkas `robots.txt`.
  - _Rationale EN_: `robots.txt` governs bot crawling and plays no role in attribution windows.
  - _Rationale ID_: `robots.txt` mengatur perayapan bot dan tidak berkaitan dengan jendela atribusi.
- [KEY] `opt_1`: **EN:** Last-click over-credited bottom-funnel demand capture while hiding YouTube and SEO discovery contributions. | **ID:** Klik-terakhir memuji penangkap permintaan hilir sekaligus menyembunyikan kontribusi penemuan YouTube dan SEO.
  - _Rationale EN_: Correct: Upper-funnel discovery creates brand recall that later converts through branded search or direct visits.
  - _Rationale ID_: Benar: Kanal penemuan hulu membangun ingatan merek yang kemudian berkonversi melalui pencarian nama merek atau kunjungan langsung.
- [   ] `opt_2`: **EN:** YouTube viewability pixels expire after 90 days and retroactively delete historical Google Ads conversions. | **ID:** Piksel keterlihatan YouTube kedaluwarsa setelah 90 hari dan menghapus riwayat konversi Google Ads secara surut.
  - _Rationale EN_: Historical logged conversions are not deleted; new demand stopped entering the top of the funnel.
  - _Rationale ID_: Riwayat konversi tidak terhapus; yang berhenti adalah aliran minat baru di puncak corong.
- [   ] `opt_3`: **EN:** Google Search penalizes exact-match brand ads whenever a company pauses its YouTube channel. | **ID:** Google Search memberi penalti pada iklan merek persis setiap kali perusahaan menjeda kanal YouTube-nya.
  - _Rationale EN_: Search ad auction quality does not penalize pausing YouTube; fewer prospective buyers searched the brand name.
  - _Rationale ID_: Lelang iklan pencarian tidak menghukum jeda YouTube; jumlah pencari nama merek berkurang karena kesadaran menurun.

- **Explanation (EN)**: Last-click attribution rewards the final doorway (branded search, coupon affiliates, direct) while crediting zero to discovery channels that sparked awareness. Pairing data-driven attribution with incrementality tests protects full-funnel demand.
- **Explanation (ID)**: Atribusi klik-terakhir memusatkan kredit pada pintu keluar terakhir dan menihilkan kontribusi kanal kesadaran. Memadukan atribusi berbasis data dan uji inkremental menjaga kesehatan permintaan jangka panjang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0025 — mkt_funnel_roas | L2 (Apply / situational_judgment)

- **EN Stem**: To measure clicks on a homepage hero carousel, a merchandiser tags the internal banner link with `?utm_source=homepage&utm_medium=hero_banner`. Soon, paid search and email conversion reports drop while `homepage / hero_banner` claims thousands of sales. Why must internal links never carry UTM parameters?
- **ID Stem**: Untuk mengukur klik pada karosel utama beranda, seorang staf menautkan banner internal dengan `?utm_source=homepage&utm_medium=hero_banner`. Tak lama kemudian, laporan konversi iklan pencarian dan surel anjlok sementara `homepage / hero_banner` mengklaim ribuan penjualan. Mengapa tautan internal tidak boleh memakai parameter UTM?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-GA4-ADS-DOCS` — Google Analytics Help Center (GA4) & Google Ads Help — Measurement Documentation (Section: Campaign URL Builder & Promotion Events — Traffic-Source Attribution | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Internal UTMs overwrite external acquisition sources; measure internal banners using GA4 `select_promotion` events. | **ID:** UTM internal menimpa sumber akuisisi eksternal; ukur banner internal memakai event `select_promotion` GA4.
  - _Rationale EN_: Correct: UTM parameters are reserved exclusively for inbound external traffic; internal promos should use event tracking.
  - _Rationale ID_: Benar: Parameter UTM khusus untuk trafik masuk eksternal; promosi di dalam situs dilacak memakai event internal.
- [   ] `opt_1`: **EN:** GA4 blocks pages containing `utm_medium` from loading JavaScript tracking scripts. | **ID:** GA4 memblokir halaman yang mengandung `utm_medium` agar tidak memuat skrip pelacakan JavaScript.
  - _Rationale EN_: GA4 reads UTMs normally—the problem is corrupting session/first-user campaign attribution.
  - _Rationale ID_: GA4 tetap memuat skripnya; masalahnya adalah rusaknya data sumber akuisisi asli pengunjung.
- [   ] `opt_2`: **EN:** Internal UTMs should simply use uppercase `UTM_SOURCE=HOMEPAGE` to separate them from lowercase ad tags. | **ID:** UTM internal cukup memakai huruf kapital `UTM_SOURCE=HOMEPAGE` untuk memisahkannya dari tag iklan huruf kecil.
  - _Rationale EN_: Inconsistent casing fragments GA4 rows further and still overwrites external attribution.
  - _Rationale ID_: Perbedaan huruf besar-kecil justru memecah baris laporan dan tetap menimpa sumber eksternal.
- [   ] `opt_3`: **EN:** Internal UTMs prevent Googlebot from rendering the homepage hero carousel under Core Web Vitals. | **ID:** UTM internal menghalangi Googlebot merender karosel utama beranda pada penilaian Core Web Vitals.
  - _Rationale EN_: While internal UTM links create duplicate URL parameters for SEO, the immediate reporting breakage is attribution overwriting.
  - _Rationale ID_: Dampak langsung pada pelaporan konversi adalah tertimpanya sumber asal pengguna eksternal.

- **Explanation (EN)**: UTM parameters (`utm_source`, `utm_medium`, `utm_campaign`) belong strictly on external inbound links with standardized lowercase taxonomy. Measure internal homepage banners using GA4 ecommerce events (`view_promotion`, `select_promotion`).
- **Explanation (ID)**: Parameter UTM hanya boleh dipasang pada tautan masuk dari luar situs dengan penamaan huruf kecil konsisten. Banner internal dilacak memakai event GA4 seperti `select_promotion`.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0026 — mkt_funnel_roas | L4 (Evaluate / analytical)

- **EN Stem**: A regional bank notices 45% of its Google Ads budget goes to exact-match ads on its own brand name, boasting an 18x ROAS. Yet SERP checks show zero competitors bidding on the bank’s trademark and the bank ranks #1 organically with sitelinks. How should the analytics team test whether brand ad spend is cannibalizing free organic clicks?
- **ID Stem**: Bank regional mendapati 45% anggaran Google Ads terserap pada kata kunci persis nama mereknya sendiri dengan ROAS 18x. Namun pemeriksaan SERP menunjukkan tidak ada kompetitor yang menawar merek tersebut dan situs bank sudah berada di peringkat #1 organik beserta sitelink. Bagaimana tim analitik menguji apakah iklan merek hanya mengkanibal klik organik gratis?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Paid vs Organic Synergy & Counterfactual Testing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Trust the 18x platform ROAS blindly because high ROAS always proves zero cannibalization. | **ID:** Percayai ROAS 18x platform sepenuhnya karena ROAS tinggi selalu membuktikan tidak ada kanibalisasi.
  - _Rationale EN_: Uncontested brand terms show huge platform ROAS precisely because existing loyal users click the top sponsored link instead of the #1 organic link right below it.
  - _Rationale ID_: Kata kunci merek tanpa pesaing menghasilkan ROAS tinggi justru karena pengunjung lama mengeklik iklan teratas alih-alih tautan organik #1 di bawahnya.
- [   ] `opt_1`: **EN:** De-index the bank’s own #1 organic homepage using `noindex` so paid search ROI becomes cleaner to measure. | **ID:** Hapus beranda organik #1 milik bank memakai `noindex` agar ROI iklan pencarian lebih bersih diukur.
  - _Rationale EN_: Removing organic visibility destroys free brand traffic and permanently hurts domain trust.
  - _Rationale ID_: Menghapus visibilitas organik membuang trafik gratis dan merusak kehadiran pencarian resmi bank.
- [   ] `opt_2`: **EN:** Shift all non-brand acquisition budget into brand exact-match terms until ROAS exceeds 25x. | **ID:** Pindahkan seluruh anggaran akuisisi non-merek ke kata kunci persis merek hingga ROAS melampaui 25x.
  - _Rationale EN_: Starving non-brand discovery traps the bank into harvesting existing awareness with zero new customer growth.
  - _Rationale ID_: Menghentikan akuisisi non-merek menghentikan pertumbuhan nasabah baru.
- [KEY] `opt_3`: **EN:** Run a matched-region geo holdout pausing brand search ads in test cities to measure net organic recapture. | **ID:** Jalankan uji tahan wilayah sepadan yang menjeda iklan merek di kota uji untuk mengukur serapan ulang organik.
  - _Rationale EN_: Correct: Matched-market brand holdouts quantify true incremental clicks versus organic cannibalization.
  - _Rationale ID_: Benar: Uji tahan wilayah terukur membuktikan seberapa besar klik organik menggantikan iklan tanpa kehilangan konversi bersih.

- **Explanation (EN)**: When competitors do not bid on your brand and your #1 organic listing dominates the screen, paid brand search frequently recaptures free clicks. A controlled geo-holdout reveals true incremental lift before reallocating funds to non-brand demand.
- **Explanation (ID)**: Bila kompetitor tidak menawar nama merek Anda dan hasil organik #1 mendominasi layar, iklan merek sering kali hanya memakan klik organik gratis. Uji tahan wilayah terukur memastikan efisiensi nyata.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0027 — mkt_funnel_roas | L3 (Analyze / analytical)

- **EN Stem**: Over four weeks, a Meta prospecting ad set’s CPA jumps from $18 to $31. Diagnostic metrics show: 7-day Frequency climbed from 1.6 to 5.2, outbound CTR fell from 1.85% to 0.72%, CPM rose 12%, while Landing Page Conversion Rate held steady at 4.1%. What is the primary bottleneck?
- **ID Stem**: Selama empat minggu, CPA set iklan prospek Meta melonjak dari $18 menjadi $31. Metrik diagnostik mencatat: Frekuensi 7-harian naik dari 1,6 ke 5,2, CTR keluar turun dari 1,85% ke 0,72%, CPM naik 12%, sementara tingkat konversi halaman arahan (LP CVR) tetap stabil di 4,1%. Apa sumbatan utamanya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-AMEC-IEF` — AMEC Integrated Evaluation Framework (IEF) (Section: Outputs & Out-takes — Diagnosing Attention Decay Before Conversion | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Missing `hreflang` return tags between Indonesia and Singapore checkout URLs. | **ID:** Hilangnya tag balik `hreflang` antara URL checkout Indonesia dan Singapura.
  - _Rationale EN_: `hreflang` governs organic international search indexing, not paid Meta ad creative fatigue.
  - _Rationale ID_: `hreflang` mengatur pengindeksan pencarian organik internasional, bukan kelelahan iklan berbayar.
- [   ] `opt_1`: **EN:** GA4 `user_pseudo_id` expiration inflating outbound ad click counts artificially. | **ID:** Masa berlaku `user_pseudo_id` GA4 yang kedaluwarsa menaikkan jumlah klik iklan keluar secara semu.
  - _Rationale EN_: GA4 cookie expiration does not alter Meta platform CTR or impression frequency metrics.
  - _Rationale ID_: Masa berlaku cookie GA4 tidak memengaruhi frekuensi tayangan maupun CTR di platform Meta.
- [KEY] `opt_2`: **EN:** Ad creative fatigue and audience saturation, while landing page UX remains healthy. | **ID:** Kelelahan materi iklan dan kejenuhan audiens sementara halaman arahan tetap sehat.
  - _Rationale EN_: Correct: Rising frequency paired with collapsing CTR and unchanged LP CVR pinpoints pre-click creative fatigue.
  - _Rationale ID_: Benar: Lonjakan frekuensi disertai anjloknya CTR saat LP CVR stabil menandakan kelelahan kreatif sebelum klik.
- [   ] `opt_3`: **EN:** Broken checkout UX on the landing page caused by a Core Web Vitals CLS regression. | **ID:** Kerusakan UX checkout pada halaman arahan akibat penurunan Core Web Vitals CLS.
  - _Rationale EN_: Landing page CVR remained steady at 4.1%, ruling out post-click checkout breakage.
  - _Rationale ID_: Konversi halaman arahan stabil di 4,1%, menyingkirkan dugaan kerusakan pasca-klik.

- **Explanation (EN)**: Isolating pre-click vs post-click metrics prevents misdirected fixes: steady LP CVR clears the website, whereas Frequency > 5 plus a >50% CTR drop indicates users have seen the same creative too often.
- **Explanation (ID)**: Memisahkan metrik pra-klik dan pasca-klik mencegah salah diagnosis: LP CVR yang stabil membuktikan situs aman, sedangkan Frekuensi tinggi dengan CTR merosot menandai kelelahan materi kreatif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0028 — mkt_funnel_roas | L1 (Understand / conceptual)

- **EN Stem**: Under the AMEC Integrated Evaluation Framework, a quarterly report lists "4.2 million ad impressions and 36 blog articles published" under Outcomes. How should an analytics lead reclassify those metrics accurately?
- **ID Stem**: Dalam AMEC Integrated Evaluation Framework, laporan kuartalan mencantumkan "4,2 juta impresi iklan dan 36 artikel blog terbit" pada kolom Outcomes. Bagaimana pimpinan analitik mengklasifikasikan ulang metrik tersebut secara tepat?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AMEC-IEF` — AMEC Integrated Evaluation Framework (IEF) (Section: Taxonomy — Inputs, Activities, Outputs, Out-takes, Outcomes & Impact | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Delete Outputs completely from dashboards because AMEC forbids tracking reach or impressions. | **ID:** Hapus Outputs sepenuhnya dari dasbor karena AMEC melarang pencatatan jangkauan maupun impresi.
  - _Rationale EN_: AMEC tracks Outputs as leading operational context—just never as substitutes for Outcomes or Impact.
  - _Rationale ID_: AMEC tetap mencatat Outputs sebagai konteks operasional, asal tidak ditukar sebagai Outcomes atau Impact.
- [KEY] `opt_1`: **EN:** Reclassify them as Outputs, saving Outcomes for measurable audience behavior changes. | **ID:** Klasifikasikan sebagai Outputs dan simpan Outcomes untuk perubahan tindakan audiens.
  - _Rationale EN_: Correct: Outputs measure what was distributed/reached; Outcomes measure target-group behavioral/attitude shifts; Impact measures bottom-line organizational value.
  - _Rationale ID_: Benar: Outputs mengukur keluaran yang dikirim/menjangkau; Outcomes mengukur perubahan perilaku audiens; Impact mengukur dampak bisnis akhir.
- [   ] `opt_2`: **EN:** Move them up to Organizational Impact because impressions directly equal brand equity revenue. | **ID:** Naikkan ke Organizational Impact karena impresi setara langsung dengan pendapatan ekuitas merek.
  - _Rationale EN_: Impressions alone are delivery exposure (Outputs), not financial or strategic Impact.
  - _Rationale ID_: Impresi hanyalah paparan distribusi (Outputs), bukan dampak finansial organisasi.
- [   ] `opt_3`: **EN:** Reclassify published articles as Inputs alongside agency media spend budgets. | **ID:** Klasifikasikan artikel terbit sebagai Inputs bersama anggaran belanja media agensi.
  - _Rationale EN_: Budget and briefs are Inputs; shipped articles and impressions delivered are Outputs.
  - _Rationale ID_: Anggaran dan riset awal adalah Inputs; artikel terbit dan impresi adalah Outputs.

- **Explanation (EN)**: AMEC’s Integrated Evaluation Framework prevents vanity-metric inflation by distinguishing Inputs (budget), Outputs (impressions, assets shipped), Out-takes (attention/comprehension), Outcomes (conversions/adoption), and Impact (margin, LTV, growth).
- **Explanation (ID)**: Kerangka AMEC membedakan Inputs (anggaran), Outputs (impresi, aset rilis), Out-takes (perhatian/pemahaman), Outcomes (konversi/tindakan), dan Impact (laba bersih/pertumbuhan jangka panjang).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0029 — mkt_funnel_roas | L2 (Apply / situational_judgment)

- **EN Stem**: A B2B cybersecurity vendor switches Google Ads to Maximize Conversions targeting a "Download Whitepaper" form. Cost-per-Lead drops 60%, yet sales complains 92% of leads are students or invalid Gmail addresses and SQL pipeline plunges. What structural measurement fix realigns ad bidding to revenue?
- **ID Stem**: Vendor keamanan siber B2B mengarahkan Google Ads ke Maximize Conversions dengan target formulir "Unduh Whitepaper". Biaya per prospek turun 60%, namun tim penjualan mengeluh 92% prospek adalah mahasiswa atau alamat Gmail acak sehingga pipa SQL merosot. Perbaikan pengukuran struktural mana yang menyelaraskan penawaran iklan ke pendapatan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-GA4-ADS-DOCS` — Google Analytics Help Center (GA4) & Google Ads Help — Measurement Documentation (Section: Offline Data Import & Enhanced Conversions for Leads | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Import CRM-verified SQL and Closed-Won values via Offline Conversion Tracking to optimize bidding on qualified pipeline. | **ID:** Impor kembali status SQL dan Closed-Won terverifikasi CRM lewat Offline Conversion Tracking demi menawar pipa berkualitas.
  - _Rationale EN_: Correct: Value-based offline conversion imports train bidding algorithms on buyers who pass qualification rather than free-PDF seekers.
  - _Rationale ID_: Benar: Impor konversi luring berbasis nilai CRM melatih algoritma iklan mencari pembeli tervalidasi, bukan sekadar pengunduh PDF gratis.
- [   ] `opt_1`: **EN:** Lower the daily budget by 50% while keeping optimization locked onto the whitepaper thank-you page. | **ID:** Turunkan anggaran harian 50% sambil tetap mengunci optimasi algoritma pada halaman terima kasih whitepaper.
  - _Rationale EN_: Lower spend on the same shallow signal still buys low-quality PDF clicks.
  - _Rationale ID_: Menurunkan anggaran pada sinyal dangkal yang sama tetap mendatangkan pengunduh non-pembeli.
- [   ] `opt_2`: **EN:** Switch all campaign attribution to last-click Direct traffic inside CRM notes. | **ID:** Ubah seluruh atribusi kampanye menjadi trafik Langsung klik-terakhir pada catatan CRM.
  - _Rationale EN_: Manual direct attribution removes bidding signals entirely rather than feeding GCLID/hashed-match quality back.
  - _Rationale ID_: Mengganti ke atribusi langsung justru memutus sinyal pembelajaran penawaran iklan.
- [   ] `opt_3`: **EN:** Add 18 mandatory phone and tax-ID fields to the whitepaper download popup without CRM feedback. | **ID:** Tambahkan 18 kolom wajib telepon dan NPWP pada popup unduhan whitepaper tanpa umpan balik CRM.
  - _Rationale EN_: Excessive ungated form friction kills whitepaper engagement without giving ad algorithms downstream SQL/revenue signals.
  - _Rationale ID_: Beban formulir berlebihan mematikan minat awal tanpa memberi algoritma sinyal kualitas penjualan hilir.

- **Explanation (EN)**: Ad algorithms deliver whatever signal you optimize for. Importing CRM-validated SQLs and deal values via Offline Conversion Imports (using GCLID/click IDs and consented hashed first-party identifiers) teaches bidding models to bid up high-value B2B buyers.
- **Explanation (ID)**: Algoritma iklan mengikuti sinyal konversi yang ditetapkan. Mengimpor SQL dan nilai kesepakatan dari CRM melalui Offline Conversion Tracking mengarahkan penawaran pada calon pembeli B2B sejati.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0030 — mkt_funnel_roas | L4 (Evaluate / short_case)

- **EN Stem**: An e-commerce subscription box shows healthy blended 12-month LTV across all customers. However, when segmented by acquisition cohort, subscribers acquired via "50% Off First Box" ads churn 78% before month 2 and generate -$14 cumulative margin, while full-price/bundle cohorts retain at 68%. What reporting practice prevents this trap?
- **ID Stem**: Layanan kotak langganan e-niaga menampilkan rata-rata LTV 12 bulan yang tampak sehat secara agregat. Namun saat disegmentasi per kohort akuisisi, pelanggan dari iklan "Diskon 50% Kotak Pertama" mengalami churn 78% sebelum bulan ke-2 dengan margin kumulatif -$14, sedangkan kohort harga normal/paket bertahan 68%. Praktik pelaporan apa yang mencegah jebakan ini?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-FARRIS-MKT-METRICS` — Marketing Metrics: The Manager’s Guide to Measuring Marketing Performance (Section: Cohort Retention & Net Value Realization | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Increase the first-box discount to 75% off so upfront conversion rates double and blended CAC looks lower. | **ID:** Naikkan diskon kotak pertama menjadi 75% agar tingkat konversi awal berlipat ganda dan CAC gabungan tampak lebih rendah.
  - _Rationale EN_: Deepening unprofitable acquisition discounts accelerates negative-margin subscriber churn.
  - _Rationale ID_: Memperbesar diskon yang merugi hanya mempercepat pembakaran kas oleh pemburu promo satu kali.
- [   ] `opt_1`: **EN:** Exclude churned first-month subscribers from LTV calculations as "non-serious trials". | **ID:** Keluarkan pelanggan yang berhenti di bulan pertama dari perhitungan LTV sebagai "uji coba tidak serius".
  - _Rationale EN_: Removing failed paid subscribers artificially inflates LTV and hides real acquisition losses.
  - _Rationale ID_: Menghapus pelanggan berbayar yang cepat berhenti memalsukan angka LTV dan menutupi kerugian akuisisi.
- [   ] `opt_2`: **EN:** Switch all cohort charts to cumulative impressions so month-2 churn stops distorting revenue graphs. | **ID:** Ganti seluruh grafik kohort menjadi impresi kumulatif agar churn bulan ke-2 tidak mengganggu grafik pendapatan.
  - _Rationale EN_: Retreating to output vanity metrics hides critical profitability leaks.
  - _Rationale ID_: Kembali ke metrik output semu menutup mata terhadap kebocoran profitabilitas nyata.
- [KEY] `opt_3`: **EN:** Segment cohort payback and net margin by acquisition promo instead of blended LTV. | **ID:** Pantau margin bersih dan retensi per kohort promo akuisisi, bukan LTV gabungan.
  - _Rationale EN_: Correct: Cohort-segmented unit economics expose discount-hunter churn early so acquisition spend shifts to durable cohorts.
  - _Rationale ID_: Benar: Ekonomi unit tersegmen per kohort menyingkap churn pemburu diskon sejak dini sehingga anggaran dialihkan ke kohort bernilai.

- **Explanation (EN)**: Blended averages hide heterogeneous cohorts. Tracking payback and net contribution margin by acquisition promo code and channel reveals when steep discounts attract one-time bargain hunters who never renew.
- **Explanation (ID)**: Angka rata-rata gabungan menyembunyikan perbedaan kualitas antarkohort. Pelacakan margin kontribusi dan retensi berdasarkan kode promo akuisisi segera mendeteksi kampanye diskon yang merugikan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0031 — mkt_cro_ab | L4 (Evaluate / situational_judgment)

- **EN Stem**: An A/B checkout test configured for an equal 50/50 traffic split logs 51,800 users in Control and 48,200 users in Treatment (`p < 0.0001` on a chi-square balance check), while Treatment shows a "+7.5% conversion lift". What must the experimentation lead do first?
- **ID Stem**: Uji A/B checkout yang dikonfigurasi dengan pembagian trafik seimbang 50/50 mencatat 51.800 pengguna di Kontrol dan 48.200 pengguna di Perlakuan (`p < 0,0001` pada uji keseimbangan chi-square), sementara Perlakuan menunjukkan "+7,5% kenaikan konversi". Apa langkah pertama yang wajib diambil pimpinan eksperimen?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Diagnostic Validity Checks | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Randomly delete 3,600 rows from Control in SQL so both groups equal 48,200 before calling the test valid. | **ID:** Hapus 3.600 baris secara acak dari Kontrol lewat SQL agar kedua kelompok sama-sama 48.200 sebelum menyatakan uji valid.
  - _Rationale EN_: Trimming Control rows does not fix missing non-random survivorship bias inside Treatment.
  - _Rationale ID_: Memotong baris Kontrol tidak memperbaiki bias seleksi yang menghilangkan pengguna tertentu dari Perlakuan.
- [   ] `opt_1`: **EN:** Change the significance level from `alpha = 0.05` to `alpha = 0.10` to compensate for the uneven group sizes. | **ID:** Ubah tingkat signifikansi dari `alpha = 0,05` menjadi `alpha = 0,10` untuk mengompensasi ukuran kelompok yang timpang.
  - _Rationale EN_: Relaxing alpha cannot correct systematic bias in experiment assignment or telemetry loss.
  - _Rationale ID_: Melonggarkan alpha tidak memperbaiki bias sistematis dalam pembagian atau pencatatan varian.
- [KEY] `opt_2`: **EN:** Halt inference due to Sample Ratio Mismatch (SRM) and audit why 3,600 Treatment sessions dropped or failed logging. | **ID:** Batalkan klaim kenaikan akibat Sample Ratio Mismatch (SRM) dan audit mengapa 3.600 sesi Perlakuan hilang dari log.
  - _Rationale EN_: Correct: A 51.8/48.2 split across 100k users has virtually zero chance under fair randomization (SD = ~158 users vs 1,800 deviation), signaling broken tracking or differential redirects/crashes.
  - _Rationale ID_: Benar: Ketimpangan 51,8/48,2 pada 100rb pengguna nyaris mustahil terjadi secara acak dan menandakan kehilangan log, redirect lambat, atau crash di varian Perlakuan.
- [   ] `opt_3`: **EN:** Ship Treatment immediately because 48,200 users is already well above minimum sample size. | **ID:** Rilis Perlakuan seketika karena 48.200 pengguna sudah jauh melampaui ukuran sampel minimum.
  - _Rationale EN_: Large sample size makes the SRM deviation even *more* certain to be an instrumentation or survivorship bias bug—for instance, slow users bouncing before Treatment’s tag fires.
  - _Rationale ID_: Sampel besar justru membuktikan penyimpangan SRM pasti berasal dari cacat teknis, misalnya pengguna lambat gugur sebelum tag Perlakuan tercatat.

- **Explanation (EN)**: For `N = 100,000` at 50/50 split, expected count is `50,000` with standard deviation `sqrt(100,000 * 0.25) = 158.1`. A `+/- 1,800` swing (`> 11` standard deviations!) is a classic SRM caused by asymmetric redirects, JS errors, or bot filtering, making the `+7.5%` lift untrustworthy.
- **Explanation (ID)**: Pada `N = 100.000` dengan rasio 50/50, simpangan baku acak hanya `158,1`. Selisih `1.800` (`> 11` simpangan baku) adalah SRM parah akibat bug pengalihan, galat JS, atau penyaringan bot sehingga angka `+7,5%` tidak sah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0032 — mkt_cro_ab | L2 (Apply / quantitative)

- **EN Stem**: In a properly powered checkout A/B test with zero SRM, Control converts at `4.0%` (`400` orders / `10,000` sessions) and Treatment converts at `5.0%` (`500` orders / `10,000` sessions), with steady `$80` Average Order Value (AOV). What are the absolute lift, relative lift, and incremental revenue generated per 100,000 monthly checkout sessions?
- **ID Stem**: Dalam uji A/B checkout yang berdaya statistik cukup tanpa SRM, Kontrol berkonversi `4,0%` (`400` pesanan / `10.000` sesi) dan Perlakuan berkonversi `5,0%` (`500` pesanan / `10.000` sesi), dengan nilai pesanan rata-rata (AOV) tetap `$80`. Berapa kenaikan absolut, kenaikan relatif, dan tambahan pendapatan per 100.000 sesi checkout bulanan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Translating Conversion Lift to Revenue | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** +1.0 percentage point absolute, +25.0% relative lift, +$100,000 incremental monthly revenue. | **ID:** +1,0 poin persentase absolut, +25,0% kenaikan relatif, +$100.000 tambahan pendapatan bulanan.
  - _Rationale EN_: $100,000 forgets to multiply 1,000 incremental orders by the $80 AOV (or uses $100 AOV).
  - _Rationale ID_: $100.000 lupa mengalikan 1.000 tambahan pesanan dengan AOV $80.
- [KEY] `opt_1`: **EN:** +1.0 percentage point absolute, +25.0% relative lift, +$80,000 incremental monthly revenue. | **ID:** +1,0 poin persentase absolut, +25,0% kenaikan relatif, +$80.000 tambahan pendapatan bulanan.
  - _Rationale EN_: Correct: Absolute = 5.0% - 4.0% = +1.0 pp; Relative = 1.0% / 4.0% = +25.0%; Extra orders per 100k = 100,000 * 0.01 = 1,000 orders * $80 = +$80,000.
  - _Rationale ID_: Benar: Absolut = 5,0% - 4,0% = +1,0 pp; Relatif = 1,0% / 4,0% = +25,0%; Tambahan pesanan per 100rb sesi = 1.000 * $80 = +$80.000.
- [   ] `opt_2`: **EN:** +1.0 percentage point absolute, +1.0% relative lift, +$8,000 incremental monthly revenue. | **ID:** +1,0 poin persentase absolut, +1,0% kenaikan relatif, +$8.000 tambahan pendapatan bulanan.
  - _Rationale EN_: Conflates 1.0 percentage point with 1.0% relative lift (`1/4 = 25%`) and misplaces a decimal on 100,000 * 0.01.
  - _Rationale ID_: Menyamakan 1,0 poin persentase dengan kenaikan relatif 1,0% (`1/4 = 25%`) serta salah menggeser desimal pendapatan.
- [   ] `opt_3`: **EN:** +25.0 percentage points absolute, +20.0% relative lift, +$100,000 incremental monthly revenue. | **ID:** +25,0 poin persentase absolut, +20,0% kenaikan relatif, +$100.000 tambahan pendapatan bulanan.
  - _Rationale EN_: 20% uses Treatment (`5.0%`) as the denominator (`1/5`) instead of Control (`4.0%`), and +25 pp swaps relative and absolute labels.
  - _Rationale ID_: 20% memakai Perlakuan (`5,0%`) sebagai penyebut alih-alih Kontrol (`4,0%`), dan +25 pp tertukar dengan kenaikan relatif.

- **Explanation (EN)**: Moving from `4.0%` to `5.0%` is a `+1.0` percentage-point absolute gain and `(5 - 4) / 4 = +25%` relative lift. Across `100,000` sessions, `1%` equals `1,000` incremental orders x `$80` AOV = `$80,000` monthly revenue.
- **Explanation (ID)**: Naik dari `4,0%` ke `5,0%` berarti selisih absolut `+1,0` poin persentase dan kenaikan relatif `+25%`. Pada `100.000` sesi, `1%` menghasilkan `1.000` pesanan baru x `$80` = `$80.000` per bulan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0033 — mkt_cro_ab | L2 (Apply / quantitative)

- **EN Stem**: At 80% statistical power (`alpha = 0.05`), detecting a 10% relative conversion lift on a product page requires 16,000 visitors per variant (32,000 total), taking 2 weeks. The PM decides to tighten the Minimum Detectable Effect (MDE) to a 5% relative lift instead. Approximately how many visitors per variant and how many weeks will the test now require?
- **ID Stem**: Pada daya statistik 80% (`alpha = 0,05`), mendeteksi kenaikan konversi relatif 10% di halaman produk membutuhkan 16.000 pengunjung per varian (total 32.000), selama 2 minggu. Manajer produk meminta Minimum Detectable Effect (MDE) diperketat menjadi kenaikan relatif 5%. Kira-kira berapa pengunjung per varian dan berapa minggu durasi uji yang kini diperlukan?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Power, Precision & Runtime Trade-offs | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Approximately 64,000 visitors per variant (4x sample), taking roughly 8 weeks. | **ID:** Kira-kira 64.000 pengunjung per varian (4x lipat sampel), memakan sekitar 8 minggu.
  - _Rationale EN_: Correct: Sample size scales as `1 / MDE^2`; halving MDE from 10% to 5% multiplies sample size and duration by `(10/5)^2 = 4x`.
  - _Rationale ID_: Benar: Ukuran sampel berbanding terbalik dengan kuadrat MDE (`1 / MDE^2`); membelah dua MDE menjadi 5% melipatempatkan sampel dan durasi (`4x`).
- [   ] `opt_1`: **EN:** Approximately 32,000 visitors per variant (2x sample), taking roughly 4 weeks. | **ID:** Kira-kira 32.000 pengunjung per varian (2x lipat sampel), memakan sekitar 4 minggu.
  - _Rationale EN_: Assumes linear `1 / MDE` scaling instead of quadratic `1 / MDE^2` variance scaling.
  - _Rationale ID_: Mengasumsikan skala linear `1 / MDE` alih-alih hukum kuadrat terbalik `1 / MDE^2`.
- [   ] `opt_2`: **EN:** Approximately 8,000 visitors per variant (0.5x sample), taking roughly 1 week. | **ID:** Kira-kira 8.000 pengunjung per varian (0,5x sampel), memakan sekitar 1 minggu.
  - _Rationale EN_: Smaller differences are harder to distinguish from noise and demand much larger, not smaller, samples.
  - _Rationale ID_: Selisih yang lebih kecil justru lebih sulit dibedakan dari derau acak sehingga butuh sampel jauh lebih besar.
- [   ] `opt_3`: **EN:** Approximately 256,000 visitors per variant (16x sample), taking roughly 32 weeks. | **ID:** Kira-kira 256.000 pengunjung per varian (16x sampel), memakan sekitar 32 minggu.
  - _Rationale EN_: 16x scaling corresponds to quartering MDE (2.5%), not halving it to 5%.
  - _Rationale ID_: Kelipatan 16x terjadi jika MDE diperkecil menjadi seperempat (2,5%), bukan setengah (5%).

- **Explanation (EN)**: Because standard error decreases with `1 / sqrt(n)`, halving the MDE (`10% -> 5%`) requires `(2)^2 = 4x` as many observations (`16,000 * 4 = 64,000` per variant, `~8 weeks`).
- **Explanation (ID)**: Karena galat baku menyusut sebanding dengan `1 / akar(n)`, memperkecil MDE setengahnya (`10% -> 5%`) menuntut sampel `4x` lipat (`64.000` per varian atau sekitar `8 minggu`).

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0034 — mkt_cro_ab | L1 (Understand / conceptual)

- **EN Stem**: An e-commerce manager plans a 14-day fixed-horizon A/B test at `alpha = 0.05`, yet checks the dashboard every morning and halts the experiment on Day 3 the moment `p = 0.042` flashes green. Why does this "peeking" habit undermine launch decisions?
- **ID Stem**: Seorang manajer e-niaga merencanakan uji A/B horizon tetap 14 hari pada `alpha = 0,05`, namun memeriksa dasbor setiap pagi dan menghentikan eksperimen di Hari ke-3 begitu `p = 0,042` menyala hijau. Mengapa kebiasaan "mengintip" ini merusak keputusan peluncuran?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Preventing False Positives & Winner’s Curse | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Opening dashboards daily alters cookies for active Treatment users. | **ID:** Membuka dasbor harian mengubah cookie pengunjung varian Perlakuan.
  - _Rationale EN_: Dashboard reads are passive; the bias comes from conditional stopping decisions on noisy intermediate p-values.
  - _Rationale ID_: Membaca dasbor tidak mengubah cookie pengguna; bias muncul dari keputusan menghentikan uji berdasarkan fluktuasi awal.
- [   ] `opt_1`: **EN:** Stopping on Day 3 automatically guarantees 99% statistical power because the p-value crossed 0.05 quickly. | **ID:** Berhenti pada Hari ke-3 otomatis menjamin daya statistik 99% karena p-value cepat melewati batas 0,05.
  - _Rationale EN_: Early p-values under small N suffer extreme variance and inflated effect-size estimates ("winner’s curse").
  - _Rationale ID_: P-value dini pada sampel kecil memiliki varians tinggi dan sering melebih-lebihkan efek asli.
- [   ] `opt_2`: **EN:** Fixed-horizon tests require deleting Day 1 and Day 2 data whenever `p` drops below 0.05 before Day 7. | **ID:** Uji horizon tetap mewajibkan penghapusan data Hari 1 dan Hari 2 setiap kali `p` turun di bawah 0,05 sebelum Hari 7.
  - _Rationale EN_: Post-hoc data deletion introduces bias; the proper rule is waiting until the pre-calculated sample completes or running sequential testing.
  - _Rationale ID_: Menghapus data secara selektif justru memicu bias; aturan benarnya adalah menunggu hingga target sampel penuh.
- [KEY] `opt_3`: **EN:** Repeated peeking at fixed-horizon p-values inflates false positives far past 5%. | **ID:** Mengintip p-value uji tetap berulang kali melambungkan positif palsu di atas 5%.
  - _Rationale EN_: Correct: Random noise frequently crosses `p < 0.05` temporarily on small early samples; stopping on the first dip invalidates fixed-horizon guarantees unless sequential alpha-spending is used.
  - _Rationale ID_: Benar: Fluktuasi acak awal kerap menyentuh `p < 0,05` sesaat; berhenti pada momen pertama tersebut melanggar asumsi uji tetap kecuali memakai metode sekuensial.

- **Explanation (EN)**: Checking fixed-horizon tests daily for two weeks without correction can raise the effective false-positive rate above 20% instead of 5%. Pre-commit sample size and run duration—or adopt always-valid sequential / Bayesian decision rules.
- **Explanation (ID)**: Mengintip hasil uji horizon tetap setiap hari tanpa koreksi dapat melambungkan kesalahan Tipe I melampaui 20%. Tetapkan ukuran sampel dan durasi di muka, atau gunakan pengujian sekuensial yang valid.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0035 — mkt_cro_ab | L3 (Analyze / analytical)

- **EN Stem**: A low-traffic B2B pricing page runs a 7-day A/B test with only 500 visitors per variant (`p = 0.38`, 95% CI for lift spans `-18% to +42%`). The product manager concludes, "This proves our new annual pricing toggle has no effect." Why is that conclusion flawed?
- **ID Stem**: Halaman harga B2B bertrafik rendah menjalankan uji A/B 7 hari dengan hanya 500 pengunjung per varian (`p = 0,38`, rentang CI 95% dari `-18% hingga +42%`). Manajer produk menyimpulkan, "Ini membuktikan sakelar harga tahunan baru tidak berdampak apa-apa." Mengapa kesimpulan itu keliru?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Confidence Bounds & Type II Risk | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** 500 visitors per arm triggers a Sample Ratio Mismatch flag in GA4. | **ID:** 500 pengunjung per varian langsung memicu tanda SRM di GA4.
  - _Rationale EN_: Equal 500/500 groups have zero SRM; the issue is low statistical power and wide confidence bounds.
  - _Rationale ID_: Kelompok seimbang 500/500 tidak mengalami SRM; masalahnya adalah kurangnya daya statistik.
- [   ] `opt_1`: **EN:** Pricing tests must run exclusively at `alpha = 0.50` so small B2B sites achieve significance in under a week. | **ID:** Uji halaman harga wajib dijalankan pada `alpha = 0,50` agar situs B2B kecil mencapai signifikansi di bawah seminggu.
  - _Rationale EN_: Setting alpha to 0.50 would accept a 50% coin-flip false positive rate.
  - _Rationale ID_: Menggunakan alpha 0,50 berarti menerima peluang kesalahan acak sebesar 50%.
- [KEY] `opt_2`: **EN:** The test is underpowered; `-18% to +42%` cannot rule out large gains or losses. | **ID:** Uji kekurangan daya statistik; rentang `-18% hingga +42%` belum memastikan efek nol.
  - _Rationale EN_: Correct: Failing to reject the null hypothesis under low sample size leaves high Type II error (`beta`), not proof of equivalence.
  - _Rationale ID_: Benar: Gagal menolak hipotesis nol pada sampel kecil mencerminkan kurangnya daya statistik, bukan bukti bahwa kedua varian sama.
- [   ] `opt_3`: **EN:** Any A/B test with `p > 0.05` mathematically proves the null hypothesis of exact 0.0% difference. | **ID:** Setiap uji A/B dengan `p > 0,05` secara matematis membuktikan hipotesis nol berupa selisih persis 0,0%.
  - _Rationale EN_: "Absence of evidence is not evidence of absence"; p > 0.05 simply means the experiment lacked precision to decide.
  - _Rationale ID_: P > 0,05 hanya berarti bukti belum cukup kuat untuk membedakan efek dari kebetulan, bukan bukti kesamaan mutlak.

- **Explanation (EN)**: When a confidence interval spans `-18% to +42%`, a huge real win (+25%) or huge loss (-15%) remains plausible. Low-traffic B2B pages require longer durations, bold hypotheses (larger MDE), or qualitative usability testing rather than underpowered A/B calls.
- **Explanation (ID)**: Rentang kepercayaan `-18% hingga +42%` menunjukkan pengujian belum presisi untuk menyimpulkan apa pun. Halaman bertrafik rendah lebih cocok diuji dengan durasi cukup, perubahan berdampak besar, atau riset kegunaan kualitatif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0036 — mkt_cro_ab | L4 (Evaluate / situational_judgment)

- **EN Stem**: A travel booking experiment defaults travel-insurance protection to "Checked" during checkout, lifting initial Checkout Revenue per Visitor by +6.4% (`p = 0.002`). However, post-purchase guardrail monitoring reveals chargebacks and cancellation support calls rose +38%. How should the CRO council decide?
- **ID Stem**: Eksperimen pemesanan perjalanan secara bawaan mencentang asuransi perjalanan saat checkout, menaikkan Pendapatan Checkout per Pengunjung +6,4% (`p = 0,002`). Namun pemantauan metrik pengaman pasca-pembelian mencatat lonjakan keluhan pembatalan dan tolak bayar (chargeback) sebesar +38%. Bagaimana dewan CRO harus memutuskan?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-AMEC-IEF` — AMEC Integrated Evaluation Framework (IEF) (Section: Organizational Impact — Balancing Short-Term Conversion with Trust Guardrails | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Extend the test 90 days hoping pre-checked chargebacks fade away. | **ID:** Perpanjang uji 90 hari agar chargeback turun dengan sendirinya.
  - _Rationale EN_: Exposing more customers to a deceptive default compounds brand damage and payment-gateway risk.
  - _Rationale ID_: Membiarkan pola manipulatif berjalan lebih lama memperbesar kerusakan reputasi dan risiko sanksi.
- [KEY] `opt_1`: **EN:** Reject Treatment because +38% chargeback guardrail regression outweighs +6.4% OEC. | **ID:** Tolak varian karena lonjakan chargeback +38% mengalahkan kenaikan OEC +6,4%.
  - _Rationale EN_: Correct: Guardrail metrics exist specifically to veto deceptive or brittle wins that shift hidden costs downstream.
  - _Rationale ID_: Benar: Metrik pengaman berfungsi membatalkan kemenangan semu yang memindahkan biaya dan ketidakpuasan ke hilir.
- [   ] `opt_2`: **EN:** Ship the pre-checked variant to 100% because primary conversion OEC always overrides downstream support metrics. | **ID:** Rilis varian tercentang otomatis ke 100% karena OEC konversi utama selalu mengalahkan metrik dukungan hilir.
  - _Rationale EN_: Pre-checked add-ons destroy customer trust, inflate payment processor chargeback fees, and invite consumer-protection sanctions.
  - _Rationale ID_: Opsi tambahan tercentang diam-diam merusak kepercayaan pelanggan dan memicu penalti penyedia pembayaran.
- [   ] `opt_3`: **EN:** Disable support-ticket logging for travel-insurance buyers so the guardrail dashboard turns green. | **ID:** Nonaktifkan pencatatan tiket bantuan untuk pembeli asuransi perjalanan agar dasbor pengaman kembali hijau.
  - _Rationale EN_: Suppressing measurement hides operational failure and worsens chargeback exposure.
  - _Rationale ID_: Menyembunyikan pelaporan keluhan hanya menutupi kerusakan operasional.

- **Explanation (EN)**: Optimizing a local funnel OEC without guardrails invites dark patterns and technical debt. Guardrails (net margin after refunds, support contacts, Core Web Vitals, opt-out rates) protect long-term customer lifetime value.
- **Explanation (ID)**: Mengoptimalkan metrik konversi lokal tanpa metrik pengaman membuka celah pola manipulatif. Metrik pengaman seperti retur, chargeback, dan kontak bantuan menjaga nilai jangka panjang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0037 — mkt_cro_ab | L1 (Understand / conceptual)

- **EN Stem**: A high-traffic food delivery app reaches its required 50,000-user sample size in just 36 hours (Monday morning to Tuesday afternoon) and wants to stop its homepage layout test immediately. Why should the experimentation team keep the test running for at least 7 to 14 days?
- **ID Stem**: Aplikasi pesan-antar makanan bertrafik tinggi mencapai target 50.000 pengguna hanya dalam 36 jam (Senin pagi hingga Selasa sore) dan ingin segera menghentikan uji tata letak beranda. Mengapa tim eksperimen tetap harus menjalankannya minimal 7 hingga 14 hari?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Capturing Full Behavioral Cycles | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Full 7–14 day cycles cover weekday vs weekend shifts and expose novelty decay. | **ID:** Siklus 7–14 hari menangkap pola hari kerja vs akhir pekan dan peluruhan kebaruan.
  - _Rationale EN_: Correct: High-traffic sites still vary strongly by day-of-week mix and returning-user adaptation over time.
  - _Rationale ID_: Benar: Trafik tinggi tetap memiliki variasi perilaku antara hari kerja dan akhir pekan serta efek kebaruan pada pengguna berulang.
- [   ] `opt_1`: **EN:** GA4 event counts remain unprocessed in BigQuery until a full calendar week elapses. | **ID:** Hitungan event GA4 tetap belum diproses di BigQuery hingga satu minggu kalender penuh berlalu.
  - _Rationale EN_: The constraint is behavioral day-of-week representativeness and novelty decay, not database processing delay.
  - _Rationale ID_: Alasannya adalah keterwakilan pola hari dalam seminggu dan peluruhan efek kebaruan, bukan jeda olah data.
- [   ] `opt_2`: **EN:** Statistical significance formulas break mathematically whenever a sample is collected faster than 72 hours. | **ID:** Rumus signifikansi statistik rusak secara matematis setiap kali sampel terkumpul lebih cepat dari 72 jam.
  - _Rationale EN_: Z-tests compute cleanly on 36-hour data, but the sample is unrepresentative of weekend and payday purchasing cycles.
  - _Rationale ID_: Uji statistik tetap bisa dihitung, namun sampel 36 jam tidak mewakili perilaku akhir pekan maupun siklus gajian.
- [   ] `opt_3`: **EN:** Sample Ratio Mismatch checks can only execute on Sundays after midnight. | **ID:** Pemeriksaan Sample Ratio Mismatch hanya dapat dijalankan pada hari Minggu setelah tengah malam.
  - _Rationale EN_: SRM monitoring runs continuously from hour one.
  - _Rationale ID_: Pemantauan SRM dapat dijalankan terus-menerus sejak jam pertama.

- **Explanation (EN)**: Hitting raw `N` in 36 hours ignores weekday vs weekend cohorts (office lunches vs family dinners) and short-lived curiosity clicks (novelty effect). Running at least 1–2 full weekly cycles improves external validity.
- **Explanation (ID)**: Mencapai jumlah sampel dalam 36 jam mengabaikan perbedaan kebiasaan hari kerja vs akhir pekan serta efek penasaran sesaat. Menjalankan minimal 1–2 minggu penuh menjaga validitas eksternal hasil.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0038 — mkt_cro_ab | L2 (Apply / analytical)

- **EN Stem**: A growth team tests Control against 5 distinct landing page hero variants simultaneously (`A/B/C/D/E/F`), evaluating each at an unadjusted `alpha = 0.05` threshold. Variant D hits `p = 0.038` while the other four show zero lift. Why is calling Variant D a proven winner risky without multiple-comparison adjustment?
- **ID Stem**: Tim pertumbuhan menguji Kontrol melawan 5 varian hero halaman arahan secara bersamaan (`A/B/C/D/E/F`), menilai masing-masing pada ambang `alpha = 0,05` tanpa koreksi. Varian D mencapai `p = 0,038` sementara empat lainnya nol dampak. Mengapa menyebut Varian D pemenang sah berisiko tanpa koreksi pengujian berganda?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Multi-Arm Hypothesis Discipline | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Adding 5 variants boosts power, making `p = 0.038` stronger. | **ID:** Menambah 5 varian menaikkan daya sehingga `p = 0,038` lebih kuat.
  - _Rationale EN_: Splitting traffic across 6 cells lowers per-arm sample size and power while multiplying false-positive opportunities.
  - _Rationale ID_: Membagi trafik ke 6 kelompok menurunkan daya tiap varian sekaligus memperbanyak peluang positif palsu.
- [   ] `opt_1`: **EN:** Multiple variants automatically trigger `noindex` penalties inside Google Search Console. | **ID:** Banyaknya varian otomatis memicu penalti `noindex` di dalam Google Search Console.
  - _Rationale EN_: Multiple testing is a statistical inference issue, unrelated to search indexation directives.
  - _Rationale ID_: Pengujian berganda adalah isu inferensi statistik, bukan aturan pengindeksan pencarian.
- [   ] `opt_2`: **EN:** Variant D should be shipped immediately only if `p` rises above `0.10` in post-hoc segmentation. | **ID:** Varian D harus segera dirilis hanya jika `p` naik di atas `0,10` pada segmentasi pasca-uji.
  - _Rationale EN_: Higher p-values mean weaker evidence against chance, not stronger validation.
  - _Rationale ID_: P-value yang lebih tinggi menunjukkan bukti lebih lemah terhadap peluang acak.
- [KEY] `opt_3`: **EN:** Five unadjusted comparisons raise false-positive risk to ~22.6% without correction. | **ID:** Lima perbandingan tanpa koreksi menaikkan risiko positif palsu hingga ~22,6%.
  - _Rationale EN_: Correct: `1 - (1 - 0.05)^5 ≈ 22.6%` family-wise error risk; adjusting alpha (e.g., `0.05 / 5 = 0.01`) keeps false discoveries controlled.
  - _Rationale ID_: Benar: Risiko galat keluarga menjadi `1 - 0,95^5 ≈ 22,6%`; penyesuaian ambang (misal Bonferroni `0,05 / 5 = 0,01`) mengendalikan positif palsu.

- **Explanation (EN)**: Each extra comparison at `alpha = 0.05` adds another roll of the dice. Across 5 treatment comparisons against Control, family-wise false-positive probability jumps to `1 - 0.95^5 = 22.6%`. Apply Dunnett, Benjamini-Hochberg FDR, or Bonferroni (`0.05 / 5 = 0.01`)—or keep tests focused on 1–2 strong hypotheses.
- **Explanation (ID)**: Setiap perbandingan tambahan pada `alpha = 0,05` memperbesar risiko positif palsu hingga `22,6%` pada 5 varian. Terapkan koreksi Bonferroni (`0,01`), Dunnett, atau batasi jumlah varian agar uji lebih fokus.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0039 — mkt_cro_ab | L3 (Analyze / short_case)

- **EN Stem**: Halfway through an experiment, engineers adjust traffic allocation from 80/20 to 50/50 during a weekend mobile ad campaign. Looking at raw totals, Treatment beats Control separately on Mobile (3.0% vs 2.5%) AND on Desktop (6.0% vs 5.5%), yet the overall aggregated table shows Treatment trailing Control (3.9% vs 4.5%). What caused this apparent paradox?
- **ID Stem**: Di tengah eksperimen, insinyur mengubah alokasi trafik dari 80/20 menjadi 50/50 tepat saat kampanye iklan seluler akhir pekan berjalan. Pada total gabungan mentah, Perlakuan mengungguli Kontrol di Seluler (3,0% vs 2,5%) MAUPUN di Desktop (6,0% vs 5,5%), tetapi angka gabungan total menunjukkan Perlakuan kalah dari Kontrol (3,9% vs 4,5%). Apa penyebab paradoks ini?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Avoiding Aggregation & Mix Bias | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Treatment actually lost on both devices, but rounding percentages masked the underlying loss. | **ID:** Perlakuan sebenarnya kalah di kedua perangkat, namun pembulatan persentase menutupi kekalahan tersebut.
  - _Rationale EN_: Exact segment rates (+0.5 pp on both Mobile and Desktop) can mathematically reverse in pooled averages when group weights differ sharply.
  - _Rationale ID_: Secara matematis, keunggulan di setiap segmen memang dapat berbalik pada rata-rata gabungan jika bobot segmen tidak seimbang.
- [   ] `opt_1`: **EN:** GA4 `User-ID` stitching merged multiple customers into a single Desktop order. | **ID:** Penjahitan `User-ID` GA4 menggabungkan beberapa pelanggan menjadi satu pesanan Desktop.
  - _Rationale EN_: Order deduplication does not create a mid-flight 80/20 -> 50/50 weighting reversal.
  - _Rationale ID_: Penggabungan identitas tidak menyebabkan pembalikan bobot alokasi 80/20 menjadi 50/50.
- [KEY] `opt_2`: **EN:** Simpson’s Paradox from changing split weights mid-test across shifting device mix. | **ID:** Paradoks Simpson akibat perubahan rasio alokasi di tengah uji saat bobot perangkat bergeser.
  - _Rationale EN_: Correct: Changing split ratios mid-flight confounds variant assignment with device/time mix; never alter split weights mid-test or analyze pre/post periods separately.
  - _Rationale ID_: Benar: Mengubah rasio pembagian di tengah uji mengacaukan bobot perangkat/waktu antarvarian; analisis harus dipisah per periode atau rasio dijaga tetap sejak awal.
- [   ] `opt_3`: **EN:** Browser localStorage automatically inverted Desktop and Mobile conversion events in Control. | **ID:** LocalStorage peramban otomatis membalikkan event konversi Desktop dan Seluler pada kelompok Kontrol.
  - _Rationale EN_: Reversal arises purely from weighted mix imbalance (Simpson’s Paradox), not storage corruption.
  - _Rationale ID_: Pembalikan angka agregat murni terjadi akibat ketimpangan bobot komposisi sampel (Paradoks Simpson).

- **Explanation (EN)**: Changing A/B traffic weights mid-experiment while channel or device mix fluctuates breaks equal weighting, producing Simpson’s Paradox. Keep split ratios fixed throughout a test—or restart cleanly after an allocation change.
- **Explanation (ID)**: Mengubah rasio alokasi trafik di tengah eksperimen saat komposisi perangkat/kanal berubah merusak kesetaraan bobot dan memicu Paradoks Simpson. Kunci rasio tetap sepanjang uji atau mulai ulang.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0040 — mkt_cro_ab | L2 (Apply / situational_judgment)

- **EN Stem**: Session replays and form-field analytics show 34% of mobile shoppers abandon a credit-card form right on the "Promo Code" box (leaving to hunt coupons and never returning). Which CRO hypothesis is structured most rigorously for an A/B test?
- **ID Stem**: Rekaman sesi dan analitik kolom formulir menunjukkan 34% pembeli seluler meninggalkan formulir kartu kredit tepat pada kotak "Kode Promo" (keluar mencari kupon lalu tidak kembali). Hipotesis CRO mana yang tersusun paling ketat untuk uji A/B?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-KOHAVI-OCE-2020` — Trustworthy Online Controlled Experiments: A Practical Guide to A/B Testing (Section: Evidence-Based Hypothesis Framing | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Add a 30-second auto-playing video beside the Promo Code box. | **ID:** Pasang video putar otomatis 30 detik di samping kotak Kode Promo.
  - _Rationale EN_: Auto-playing video slows mobile Core Web Vitals and adds cognitive distraction.
  - _Rationale ID_: Video putar otomatis membebani performa seluler dan memecah fokus pembayaran.
- [KEY] `opt_1`: **EN:** Collapsing the Promo box behind a subtle toggle will cut coupon exits without hurting AOV. | **ID:** Menyembunyikan kotak Promo di balik tautan halus menekan keluar cari kupon tanpa turun AOV.
  - _Rationale EN_: Correct: Ties observed behavioral evidence (`34%` exit on Promo box) to a specific change, predicted OEC lift, and guardrail (`AOV`).
  - _Rationale ID_: Benar: Menautkan bukti perilaku (`34%` keluar di kotak promo) dengan perubahan spesifik, prediksi kenaikan OEC, dan metrik pengaman (`AOV`).
- [   ] `opt_2`: **EN:** Changing the Pay Now button from navy blue to bright orange will feel fresher and increase general brand engagement. | **ID:** Mengganti tombol Bayar Sekarang dari biru dongker menjadi oranye terang akan terasa lebih segar dan menaikkan keterlibatan merek.
  - _Rationale EN_: Color swap ignores the diagnosed Promo Code exit friction and lacks measurable falsifiable criteria.
  - _Rationale ID_: Mengubah warna tombol mengabaikan temuan hambatan kotak kode promo dan tidak terukur.
- [   ] `opt_3`: **EN:** Deleting all promo discounts permanently from the business model will raise revenue immediately on Day 1. | **ID:** Menghapus seluruh diskon promo secara permanen dari model bisnis akan menaikkan pendapatan pada Hari ke-1.
  - _Rationale EN_: Eliminating promotional codes altogether alters merchandising strategy rather than testing checkout distraction.
  - _Rationale ID_: Menghapus program promo mengubah strategi bisnis alih-alih menguji penyederhanaan antarmuka.

- **Explanation (EN)**: Evidence-backed CRO hypotheses follow "Based on [quantitative + qualitative observation], changing [specific element] for [target segment] will improve [primary OEC] while preserving [guardrail]."
- **Explanation (ID)**: Hipotesis CRO berbasis bukti memadukan temuan observasi perilaku, intervensi spesifik, target OEC utama, serta metrik pengaman yang terukur.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0041 — mkt_ga4_privacy | L1 (Understand / conceptual)

- **EN Stem**: A marketing analyst migrating legacy reports to Google Analytics 4 insists on creating every interaction exclusively with three rigid parameters named `event_category`, `event_action`, and `event_label`. Why does GA4’s native event-driven architecture recommend descriptive event names and structured parameters instead?
- **ID Stem**: Seorang analis pemasaran yang bermigrasi ke Google Analytics 4 bersikeras merekam seluruh interaksi hanya memakai tiga parameter kaku `event_category`, `event_action`, dan `event_label`. Mengapa arsitektur berbasis event bawaan GA4 menyarankan nama event deskriptif dan parameter terstruktur?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-GA4-ADS-DOCS` — Google Analytics Help Center (GA4) & Google Ads Help — Measurement Documentation (Section: Events & Parameters — GA4 Event-Driven Data Model | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** GA4 models every hit as an event with parameters for unified web/app funnels. | **ID:** GA4 memodelkan semua interaksi sebagai event berparameter untuk analisis lintas platform.
  - _Rationale EN_: Correct: Specific event names (e.g., `generate_lead`, `select_plan`) paired with domain parameters (`plan_tier`, `billing_cycle`) unlock native funnels and BigQuery clarity.
  - _Rationale ID_: Benar: Nama event spesifik bersama parameter kontekstual (`plan_tier`, `billing_cycle`) mendukung eksplorasi corong dan skema BigQuery yang jauh lebih bersih.
- [   ] `opt_1`: **EN:** GA4 prohibits tracking more than three distinct event names. | **ID:** GA4 melarang pelacakan lebih dari tiga nama event berbeda.
  - _Rationale EN_: GA4 supports recommended and custom event names broadly (up to 500 distinct event names per app/web setup cleanly).
  - _Rationale ID_: GA4 mendukung ratusan nama event standar dan kustom secara luas.
- [   ] `opt_2`: **EN:** Event parameters in GA4 automatically delete the need to register custom dimensions in the UI. | **ID:** Parameter event di GA4 otomatis meniadakan kebutuhan mendaftarkan dimensi kustom di antarmuka laporan.
  - _Rationale EN_: Custom parameters still must be registered as custom dimensions/metrics to appear inside standard GA4 UI reports.
  - _Rationale ID_: Parameter kustom tetap perlu didaftarkan sebagai dimensi/metrik kustom agar tampil di laporan standar UI GA4.
- [   ] `opt_3`: **EN:** Universal Analytics hit types (`pageview`, `social`, `timing`) remain the underlying BigQuery export tables in GA4. | **ID:** Tipe hit Universal Analytics (`pageview`, `social`, `timing`) tetap menjadi struktur tabel ekspor BigQuery di GA4.
  - _Rationale EN_: GA4 BigQuery export uses nested `event_name` and `event_params` rows, not legacy UA hit tables.
  - _Rationale ID_: Ekspor BigQuery GA4 menggunakan baris bersarang `event_name` dan `event_params`, bukan tabel hit UA lama.

- **Explanation (EN)**: Unlike Universal Analytics’ fixed hit types, GA4 models everything—page views, scrolls, video plays, and purchases—as events enriched with typed key-value parameters across web and mobile streams.
- **Explanation (ID)**: Berbeda dari tipe hit kaku di Universal Analytics, GA4 memodelkan seluruh interaksi sebagai event yang diperkaya parameter kunci-nilai lintas web dan aplikasi seluler.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0042 — mkt_ga4_privacy | L1 (Understand / analytical)

- **EN Stem**: A SaaS customer reads a pricing post on their Android phone, signs up on a work laptop, and upgrades on a tablet—yet GA4 counts three separate users in the funnel. Sending which non-PII identifier upon authentication connects those sessions in GA4?
- **ID Stem**: Seorang pelanggan SaaS membaca artikel harga di ponsel Android, mendaftar di laptop kantor, lalu meningkatkan paket di tablet—namun GA4 menghitung tiga pengguna terpisah di corong konversi. Pengiriman pengenal non-PII mana saat autentikasi yang menyatukan sesi-sesi tersebut di GA4?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-GA4-ADS-DOCS` — Google Analytics Help Center (GA4) & Google Ads Help — Measurement Documentation (Section: Reporting Identity — User-ID vs Device-ID (user_pseudo_id) | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Pass the user’s plaintext email address and national ID number directly into the `user_pseudo_id` field. | **ID:** Kirimkan alamat surel polos dan NIK pengguna langsung ke kolom `user_pseudo_id`.
  - _Rationale EN_: Sending plaintext PII violates Google Analytics Terms of Service and UU PDP data-minimization safeguards.
  - _Rationale ID_: Mengirim PII polos melanggar Ketentuan Layanan GA4 sekaligus prinsip perlindungan data UU PDP.
- [   ] `opt_1`: **EN:** Append `utm_id=same_user` to every internal link inside the web application. | **ID:** Tambahkan `utm_id=same_user` pada setiap tautan internal di dalam aplikasi web.
  - _Rationale EN_: `utm_id` is a campaign identifier, not a cross-device user identity key.
  - _Rationale ID_: `utm_id` adalah pengenal kampanye pemasaran, bukan kunci identitas pengguna lintas perangkat.
- [   ] `opt_2`: **EN:** Disable cookies completely so GA4 automatically merges different IP addresses at the ISP level. | **ID:** Nonaktifkan cookie sepenuhnya agar GA4 otomatis menggabungkan alamat IP berbeda di tingkat penyedia internet.
  - _Rationale EN_: GA4 drops IP addresses for privacy and cannot deterministically stitch separate home/work IPs without `User-ID`.
  - _Rationale ID_: GA4 tidak menyimpan IP mentah dan tidak dapat menggabungkan IP kantor/rumah secara deterministik tanpa `User-ID`.
- [KEY] `opt_3`: **EN:** Pass an opaque internal `user_id` upon sign-in so GA4 stitches authenticated devices above `user_pseudo_id`. | **ID:** Kirimkan `user_id` internal non-PII saat masuk agar GA4 menjahit perangkat terautentikasi di atas `user_pseudo_id`.
  - _Rationale EN_: Correct: GA4 prioritizes `User-ID` over device `user_pseudo_id` (and modeling in Blended identity) without exposing raw PII.
  - _Rationale ID_: Benar: GA4 memprioritaskan `User-ID` di atas `user_pseudo_id` peramban tanpa memaparkan data identitas pribadi mentah.

- **Explanation (EN)**: Device-scoped `user_pseudo_id` resets across browsers and devices. Setting a persistent, non-PII internal `user_id` on authenticated sessions enables accurate cross-device funnel and LTV attribution in GA4.
- **Explanation (ID)**: `user_pseudo_id` hanya berlaku per peramban atau instansi aplikasi. Mengirimkan `user_id` internal yang non-PII setelah pengguna masuk memungkinkan penyatuan perjalanan lintas perangkat di GA4.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0043 — mkt_ga4_privacy | L4 (Evaluate / situational_judgment)

- **EN Stem**: After an engineer registers `exact_click_timestamp` and `request_uuid` as GA4 Custom Dimensions, half of the standard traffic acquisition tables collapse into an `(other)` row. What caused this and how do you fix it?
- **ID Stem**: Setelah seorang insinyur mendaftarkan `exact_click_timestamp` dan `request_uuid` sebagai Dimensi Kustom GA4, separuh tabel akuisisi standar menyusut menjadi baris `(other)`. Apa penyebabnya dan bagaimana memperbaikinya?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-GA4-ADS-DOCS` — Google Analytics Help Center (GA4) & Google Ads Help — Measurement Documentation (Section: High-Cardinality Dimensions & the (other) Row — BigQuery Export | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Move user-scoped custom dimensions into `utm_term` parameters. | **ID:** Pindahkan dimensi kustom pengguna ke dalam parameter `utm_term`.
  - _Rationale EN_: `robots.txt` is unrelated to GA4 dimensions and abusing `utm_term` destroys search keyword attribution.
  - _Rationale ID_: `robots.txt` tidak terkait dimensi GA4 dan penyalahgunaan `utm_term` merusak data kata kunci.
- [   ] `opt_1`: **EN:** Double the number of `page_view` tags fired per load so `(other)` rows dilute proportionally. | **ID:** Gandakan jumlah tag `page_view` yang dikirim tiap muat halaman agar baris `(other)` menyusut secara proporsional.
  - _Rationale EN_: Duplicating pageviews doubles hit inflation and worsens table saturation.
  - _Rationale ID_: Menggandakan `page_view` merusak seluruh metrik lalu lintas dan memperparah kepenuhan tabel.
- [KEY] `opt_2`: **EN:** High cardinality caused `(other)` rows; remove UI dimensions and query in BigQuery. | **ID:** Kardinalitas tinggi memicu baris `(other)`; hapus dimensi UI dan olah di BigQuery.
  - _Rationale EN_: Correct: High-cardinality values (>500 unique daily values) saturate standard GA4 tables into `(other)`, whereas raw event params still export cleanly to BigQuery.
  - _Rationale ID_: Benar: Nilai unik terlalu banyak memenuhi batas tabel standar GA4 sehingga dirangkum ke `(other)`, sementara parameter mentah tetap dapat dianalisis di BigQuery.
- [   ] `opt_3`: **EN:** GA4 requires every custom dimension to contain at least 10,000 unique values per hour to render normally. | **ID:** GA4 mewajibkan setiap dimensi kustom memiliki minimal 10.000 nilai unik per jam agar tampil normal.
  - _Rationale EN_: High uniqueness causes `(other)` aggregation; low-cardinality categorical dimensions perform cleanly.
  - _Rationale ID_: Justru tingginya keunikan nilai lah yang memicu baris `(other)`, bukan rendahnya nilai unik.

- **Explanation (EN)**: Standard GA4 reports cap underlying table rows; registering unbounded timestamps, UUIDs, or query strings as Custom Dimensions quickly pushes reports into `(other)`. Keep UI dimensions low-cardinality (e.g., `plan_tier`, `error_type`) and inspect granular IDs in BigQuery.
- **Explanation (ID)**: Laporan standar GA4 memiliki batas baris tabel; mendaftarkan stempel waktu atau UUID sebagai Dimensi Kustom segera memicu pengelompokan `(other)`. Batasi dimensi UI pada kategori bernilai ringkas dan olah ID unik di BigQuery.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0044 — mkt_ga4_privacy | L1 (Understand / conceptual)

- **EN Stem**: When a visitor declines analytics and advertising cookies on a site running Advanced Google Consent Mode v2, which behavior accurately describes how GA4 handles measurement?
- **ID Stem**: Ketika pengunjung menolak cookie analitik dan periklanan pada situs yang menjalankan Google Consent Mode v2 tingkat lanjut (Advanced), perilaku mana yang tepat menggambarkan cara GA4 memproses pengukuran?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-GA4-ADS-DOCS` — Google Analytics Help Center (GA4) & Google Ads Help — Measurement Documentation (Section: Consent Mode v2 — Behavioral & Conversion Modeling Signals | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Consent Mode v2 fingerprints denied browsers into `User-ID` rows. | **ID:** Consent Mode v2 memakai sidik jari peramban menjadi baris `User-ID`.
  - _Rationale EN_: Consent Mode never performs canvas fingerprinting or cross-session User-ID creation on denied users.
  - _Rationale ID_: Consent Mode tidak melakukan sidik jari kanvas maupun pembuatan User-ID bagi pengguna yang menolak izin.
- [KEY] `opt_1`: **EN:** GA4 skips tracking cookies and sends cookieless pings for aggregate modeling. | **ID:** GA4 menahan cookie pelacakan dan mengirim sinyal tanpa pengenal untuk pemodelan.
  - _Rationale EN_: Correct: Advanced Consent Mode v2 sets `ad_storage`, `analytics_storage`, `ad_user_data`, and `ad_personalization` to `denied`, avoiding persistent cookie storage while supporting modeled conversions.
  - _Rationale ID_: Benar: Consent Mode v2 menjaga status `denied` pada keempat sinyal izin tanpa menyimpan cookie pengenal sambil memungkinkan pemodelan agregat.
- [   ] `opt_2`: **EN:** Consent Mode v2 forces persistent `_ga` cookies into localStorage whenever `analytics_storage` is denied. | **ID:** Consent Mode v2 memaksa penyimpanan cookie `_ga` persisten ke localStorage setiap kali `analytics_storage` ditolak.
  - _Rationale EN_: Bypassing denied consent via localStorage violates consent laws and Consent Mode specifications.
  - _Rationale ID_: Menyimpan pengenal persisten di localStorage saat izin ditolak melanggar hukum privasi dan spesifikasi Consent Mode.
- [   ] `opt_3`: **EN:** Consent Mode v2 requires only `analytics_storage` and removes `ad_user_data` and `ad_personalization` entirely. | **ID:** Consent Mode v2 hanya memakai `analytics_storage` dan menghapus sinyal `ad_user_data` serta `ad_personalization`.
  - _Rationale EN_: `ad_user_data` and `ad_personalization` are specifically the two new v2 parameters.
  - _Rationale ID_: Justru `ad_user_data` dan `ad_personalization` adalah dua parameter baru inti dari Consent Mode v2.

- **Explanation (EN)**: Google Consent Mode v2 introduces `ad_user_data` and `ad_personalization` alongside `ad_storage` and `analytics_storage`. Under Advanced mode, denied tags refrain from setting/reading advertising or analytics cookies and transmit cookieless, non-identifying pings for statistical modeling (subject to local legal thresholds).
- **Explanation (ID)**: Consent Mode v2 menambahkan `ad_user_data` dan `ad_personalization` di samping `ad_storage` dan `analytics_storage`. Pada status ditolak, tag tidak membaca/menulis cookie pelacakan dan hanya mengirim sinyal tanpa pengenal untuk pemodelan statistik.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0045 — mkt_ga4_privacy | L4 (Evaluate / situational_judgment)

- **EN Stem**: An agency proposes migrating pixels to a server-side Google Tag Manager (sGTM) container on `metrics.brand.id`, claiming: "Because the server talks directly to ad APIs, we no longer need to honor the user’s Reject All consent choice." Which assessment is legally and technically accurate?
- **ID Stem**: Sebuah agensi mengusulkan pemindahan piksel ke kontainer server-side Google Tag Manager (sGTM) pada `metrics.brand.id` dengan klaim: "Karena server berkomunikasi langsung ke API iklan, kita tidak perlu lagi mematuhi pilihan Tolak Semua dari pengguna." Penilaian mana yang tepat secara hukum dan teknis?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pasal 20–21 — Persetujuan Sah & Transparansi Pemrosesan Data Pribadi | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Reject the bypass: sGTM aids PII scrubbing and speed, yet consent still binds ad APIs. | **ID:** Tolak pintasan: sGTM membantu redaksi PII dan kecepatan, tetapi izin tetap mengikat.
  - _Rationale EN_: Correct: Moving network calls from browser to server does not waive consent obligations under UU PDP or platform policies.
  - _Rationale ID_: Benar: Memindahkan panggilan jaringan dari peramban ke server tidak menghapus kewajiban izin berdasarkan UU PDP maupun kebijakan platform.
- [   ] `opt_1`: **EN:** Approve the bypass since server-to-server calls skip consent rules. | **ID:** Setujui pintasan karena panggilan antar-server bebas aturan izin.
  - _Rationale EN_: Processing and sharing personal identifiers server-side without valid lawful basis directly breaches data protection laws such as UU PDP.
  - _Rationale ID_: Memproses dan membagikan pengenal pribadi di sisi server tanpa dasar hukum sah melanggar langsung UU PDP.
- [   ] `opt_2`: **EN:** Reject sGTM entirely because server containers cannot forward events to GA4 or strip sensitive URL parameters. | **ID:** Tolak sGTM sepenuhnya karena kontainer server tidak mampu meneruskan event ke GA4 maupun menghapus parameter URL sensitif.
  - _Rationale EN_: sGTM excels at PII redaction, reduced browser JS execution, and controlled data routing—it simply must enforce consent.
  - _Rationale ID_: sGTM justru unggul untuk menyaring PII dan meringankan beban skrip peramban selama tetap mematuhi status izin.
- [   ] `opt_3`: **EN:** Allow server-side forwarding only if client tags are renamed inside `robots.txt` first. | **ID:** Izinkan penerusan sisi server hanya jika tag klien diganti namanya di dalam berkas `robots.txt` terlebih dahulu.
  - _Rationale EN_: `robots.txt` controls web crawlers and provides zero legal consent basis.
  - _Rationale ID_: `robots.txt` mengatur perayap web dan tidak memberi dasar persetujuan hukum.

- **Explanation (EN)**: Server-side tagging delivers real engineering and privacy value—reducing client JavaScript bloat, redacting PII/IPs before third parties receive them, and securing cookies—but transmitting user data to ad vendors when consent is denied remains unlawful.
- **Explanation (ID)**: Server-side tagging memberi manfaat nyata berupa pengurangan skrip peramban dan penyaringan PII sebelum diteruskan ke vendor, namun mengirim data pengguna yang menolak izin tetap melanggar hukum.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0046 — mkt_ga4_privacy | L2 (Apply / situational_judgment)

- **EN Stem**: An Indonesian health-tech web app loads personalized third-party ad retargeting tags automatically on landing, claiming that a tiny footer note saying "By browsing you agree to our Privacy Policy" satisfies UU No. 27 Tahun 2022 (UU PDP). Under Pasal 20–22 of UU PDP, why does this fail compliance?
- **ID Stem**: Aplikasi web healthtech di Indonesia langsung memuat tag penargetan ulang iklan pihak ketiga saat halaman dibuka, dengan dalih catatan kecil di footer "Dengan menjelajah Anda menyetujui Kebijakan Privasi" sudah memenuhi UU No. 27 Tahun 2022 (UU PDP). Menurut Pasal 20–22 UU PDP, mengapa cara ini tidak patuh?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pasal 20 ayat (2) huruf a, Pasal 21 & Pasal 22 — Persetujuan Sah yang Eksplisit | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** UU PDP allows implied footer consent on HTTPS e-commerce domains. | **ID:** UU PDP mengizinkan izin implisit di footer pada domain HTTPS.
  - _Rationale EN_: Transport encryption (HTTPS) protects transit security, not lawful consent validity.
  - _Rationale ID_: Enkripsi HTTPS melindungi keamanan jalur jaringan, bukan menggantikan persetujuan sah.
- [   ] `opt_1`: **EN:** UU PDP exempts all digital marketing cookies from Pasal 20 unless physical paper signatures are collected. | **ID:** UU PDP membebaskan seluruh cookie pemasaran digital dari Pasal 20 kecuali tanda tangan kertas fisik dikumpulkan.
  - _Rationale EN_: Electronic opt-in records (recorded electronic consent per Pasal 22) are valid when explicit and verifiable—paper is not required, nor are marketing cookies exempt.
  - _Rationale ID_: Persetujuan elektronik yang sah dan terekam berlaku dalam UU PDP tanpa tanda tangan kertas, dan pelacakan pemasaran tetap tunduk pada aturan.
- [   ] `opt_2`: **EN:** UU PDP permits auto-firing third-party ad profiling so long as the banner uses `aria-live="assertive"`. | **ID:** UU PDP memperbolehkan profil iklan pihak ketiga menyala otomatis asal spanduk memakai `aria-live="assertive"`.
  - _Rationale EN_: ARIA attributes support assistive technology accessibility, not lawful data processing bases.
  - _Rationale ID_: Atribut ARIA mendukung aksesibilitas pembaca layar, bukan dasar hukum pemrosesan data.
- [KEY] `opt_3`: **EN:** UU PDP consent must be explicit, specific, and actively given before tracking starts. | **ID:** Izin UU PDP harus eksplisit, spesifik per tujuan, dan aktif sebelum pelacakan berjalan.
  - _Rationale EN_: Correct: Implied browse-wrap notices and pre-loaded ad profiling fail explicit, recorded consent requirements under UU PDP.
  - _Rationale ID_: Benar: Pemberitahuan implisit pasif dan pemuatan profil iklan otomatis tidak memenuhi syarat persetujuan sah eksplisit dalam UU PDP.

- **Explanation (EN)**: Under UU No. 27 Tahun 2022 (UU PDP) Pasal 20–22, relying on consent as lawful basis for advertising/profiling requires clear notice of purpose, explicit uncoerced opt-in (electronic or written), and recorded proof before non-essential trackers execute.
- **Explanation (ID)**: Berdasarkan UU No. 27 Tahun 2022 (UU PDP) Pasal 20–22, persetujuan untuk pelacakan pemasaran memerlukan kejelasan tujuan, pilihan aktif tanpa paksaan, serta bukti rekaman persetujuan sebelum pelacak non-esensial aktif.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0047 — mkt_ga4_privacy | L2 (Apply / situational_judgment)

- **EN Stem**: An e-commerce app lets shoppers opt into personalized ad tracking via a one-tap banner, yet requires shoppers who want to revoke consent later to email a scanned ID card to customer support and wait 14 days. Under UU PDP (Pasal 40 & Pasal 22), what must product and martech engineering implement instead?
- **ID Stem**: Aplikasi e-niaga memungkinkan pembeli menyetujui pelacakan iklan personalisasi lewat spanduk satu ketukan, namun mewajibkan pembeli yang ingin mencabut persetujuan untuk mengirim surel berisi pindaian KTP ke layanan pelanggan dan menunggu 14 hari. Menurut UU PDP (Pasal 40 & Pasal 22), apa yang wajib dibangun tim produk dan martech?
- **Correct Key(s)**: `opt_2`
- **Primary Reference**: `REF-UU-PDP-27-2022` — Undang-Undang Republik Indonesia No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP) jo. PP No. 33 Tahun 2026 (Section: Pasal 40 & Pasal 22 — Hak Penarikan Persetujuan & Bukti Perekaman | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Keep syncing retargeting audiences 90 days after consent removal. | **ID:** Lanjutkan sinkronisasi audiens iklan 90 hari seusai pencabutan.
  - _Rationale EN_: Continuing ad processing after consent withdrawal breaches Pasal 40 obligations to cease processing.
  - _Rationale ID_: Meneruskan pemrosesan iklan setelah pencabutan izin melanggar kewajiban penghentian pemrosesan.
- [   ] `opt_1`: **EN:** Ask users to verify consent revocation via third-party social login popups every page load. | **ID:** Minta pengguna memverifikasi pencabutan izin melalui popup masuk media sosial pihak ketiga setiap halaman dimuat.
  - _Rationale EN_: Adding unnecessary friction and third-party authentication blocks withdrawal.
  - _Rationale ID_: Menambah hambatan dan ketergantungan pihak ketiga mempersulit hak pencabutan.
- [KEY] `opt_2`: **EN:** Offer self-serve revocation as easy as opt-in, stop ad tags, and log timestamps. | **ID:** Sediakan pencabutan mandiri semudah persetujuan, hentikan tag iklan, dan catat waktu.
  - _Rationale EN_: Correct: Symmetric self-serve revocation immediately updates Consent Mode signals, halts audience syncs, and maintains verifiable audit trails.
  - _Rationale ID_: Benar: Pencabutan mandiri yang simetris langsung memperbarui sinyal Consent Mode, menghentikan sinkronisasi audiens, dan menyimpan jejak audit.
- [   ] `opt_3`: **EN:** Force users to create a new guest account so old consent records expire automatically after 365 days. | **ID:** Minta pengguna membuat akun tamu baru agar catatan persetujuan lama kedaluwarsa otomatis setelah 365 hari.
  - _Rationale EN_: Refusing active revocation violates Data Subject withdrawal rights under UU PDP Pasal 40.
  - _Rationale ID_: Menolak pencabutan aktif melanggar hak subjek data menarik persetujuan dalam UU PDP Pasal 40.

- **Explanation (EN)**: UU PDP Pasal 40 protects the right to withdraw consent, and Pasal 22 requires proof of consent state. A persistent footer/settings "Privacy Preferences" control must flip Consent Mode flags immediately and stop CRM audience exports.
- **Explanation (ID)**: UU PDP Pasal 40 melindungi hak penarikan persetujuan dan Pasal 22 mensyaratkan bukti catatan persetujuan. Kontrol "Preferensi Privasi" yang mudah dijangkau harus langsung menghentikan tag dan ekspor audiens iklan.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0048 — mkt_ga4_privacy | L2 (Apply / situational_judgment)

- **EN Stem**: An audit of GA4 Pages and Screens reports reveals thousands of `page_location` URLs formatted like `/confirm?email=sari.putri@bank.co.id&ktp=317104...`. Why is this a critical emergency, and what two-layer fix resolves it?
- **ID Stem**: Audit laporan Halaman dan Layar GA4 menemukan ribuan URL `page_location` berformat `/confirm?email=sari.putri@bank.co.id&ktp=317104...`. Mengapa hal ini darurat kritis dan perbaikan dua lapis apa yang menuntaskannya?
- **Correct Key(s)**: `opt_1`
- **Primary Reference**: `REF-GA4-ADS-DOCS` — Google Analytics Help Center (GA4) & Google Ads Help — Measurement Documentation (Section: Data Redaction & Best Practices to Avoid Sending PII | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Leave GA4 history untouched and hide `?email=` in Looker charts. | **ID:** Biarkan riwayat GA4 dan saring `?email=` di grafik Looker saja.
  - _Rationale EN_: Dashboard visual filters leave raw PII sitting inside GA4 and BigQuery storage.
  - _Rationale ID_: Filter visual dasbor tetap membiarkan PII mentah tersimpan di dalam GA4 dan BigQuery.
- [KEY] `opt_1`: **EN:** Stop putting PII in URLs, scrub query params pre-ingestion, and purge tainted GA4 rows. | **ID:** Hentikan PII di URL, saring parameter sebelum GA4, dan hapus data historis tercemar.
  - _Rationale EN_: Correct: Fixing the URL generator at the source while enabling client/sGTM redaction and GA4 Data Deletion Requests removes both ongoing and historical exposure.
  - _Rationale ID_: Benar: Memperbaiki pembuat URL di sumbernya sambil menyaring parameter di GTM/sGTM dan mengajukan Data Deletion Request membersihkan paparan berjalan maupun historis.
- [   ] `opt_2`: **EN:** Simply register `email` and `ktp` as private Custom Dimensions in GA4 so Google encrypts them inside reports. | **ID:** Cukup daftarkan `email` dan `ktp` sebagai Dimensi Kustom privat di GA4 agar Google mengenkripsinya di laporan.
  - _Rationale EN_: Registering PII fields exposes them inside UI tables and still violates GA4’s strict ban on PII ingestion.
  - _Rationale ID_: Mendaftarkan kolom PII justru menampilkannya di tabel UI dan tetap melanggar larangan PII GA4.
- [   ] `opt_3`: **EN:** Disallow `/confirm` inside `robots.txt` so Google Analytics stops recording query strings on that route. | **ID:** Blokir `/confirm` di dalam `robots.txt` agar Google Analytics berhenti merekam query string di rute tersebut.
  - _Rationale EN_: `robots.txt` affects search crawlers, not client-side Google Analytics browser hits.
  - _Rationale ID_: `robots.txt` hanya mengarahkan perayap pencarian, bukan menghentikan pengiriman hit analitik dari peramban pengunjung.

- **Explanation (EN)**: Embedding emails, phones, or national IDs in URL query strings exposes PII in browser history, server logs, referer headers, and GA4 `page_location`. Switch forms/links to opaque tokens, strip params via GTM/GA4 Data Redaction, and purge contaminated rows via GA4 Data Deletion Requests.
- **Explanation (ID)**: Menyematkan surel, telepon, atau NIK di parameter URL membocorkan PII ke riwayat peramban, log server, dan GA4. Gunakan token acak, aktifkan redaksi parameter sebelum pengiriman, dan hapus baris historis via Data Deletion Request.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0049 — mkt_ga4_privacy | L1 (Understand / conceptual)

- **EN Stem**: Before enabling Google Enhanced Conversions with first-party email addresses, a digital marketer claims two things: (1) trailing spaces or uppercase letters do not affect SHA-256 match rates, and (2) SHA-256 hashing turns emails into anonymous data exempt from consent rules. How do you correct both assumptions?
- **ID Stem**: Sebelum mengaktifkan Google Enhanced Conversions memakai alamat surel pihak pertama, seorang pemasar menyatakan dua hal: (1) spasi ujung atau huruf kapital tidak memengaruhi kecocokan SHA-256, dan (2) hashing SHA-256 mengubah surel menjadi data anonim yang bebas aturan persetujuan. Bagaimana Anda meluruskan kedua asumsi ini?
- **Correct Key(s)**: `opt_0`
- **Primary Reference**: `REF-GA4-ADS-DOCS` — Google Analytics Help Center (GA4) & Google Ads Help — Measurement Documentation (Section: Enhanced Conversions — SHA-256 Normalization & User Consent Signals | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [KEY] `opt_0`: **EN:** Trim and lowercase emails before SHA-256 hashing, and maintain valid user consent for hashed audience matching. | **ID:** Pangkas spasi dan kecilkan huruf sebelum hashing SHA-256, serta tetap jaga persetujuan sah untuk pencocokan.
  - _Rationale EN_: Correct: Hashing requires canonical normalization (`trim().toLowerCase()`) for deterministic matching and is pseudonymization rather than full legal anonymization.
  - _Rationale ID_: Benar: Hashing wajib dinormalisasi (`trim` dan huruf kecil) agar cocok deterministik dan secara hukum merupakan pseudonimisasi yang tetap membutuhkan dasar izin sah.
- [   ] `opt_1`: **EN:** SHA-256 automatically strips whitespace and converts uppercase letters inside Google Ads servers after matching. | **ID:** SHA-256 otomatis menghapus spasi dan mengubah huruf kapital di server Google Ads setelah proses pencocokan.
  - _Rationale EN_: One-way SHA-256 hashes cannot be normalized post-hashing; unnormalized `"Alice@Mail.com "` hashes completely differently from `"alice@mail.com"`.
  - _Rationale ID_: Hash satu arah SHA-256 tidak dapat dinormalisasi ulang setelah dihitung; perbedaan satu huruf kapital menghasilkan hash yang sama sekali berbeda.
- [   ] `opt_2`: **EN:** MD5 hashing should replace SHA-256 so unconsented emails qualify as anonymous marketing telemetry. | **ID:** Hashing MD5 harus menggantikan SHA-256 agar surel tanpa izin dihitung sebagai telemetri pemasaran anonim.
  - _Rationale EN_: MD5 is cryptographically weak and likewise fails to exempt personal identifiers from consent obligations.
  - _Rationale ID_: MD5 lemah secara kriptografi dan tetap tidak membebaskan pengenal pribadi dari kewajiban persetujuan.
- [   ] `opt_3`: **EN:** Hashed emails work only inside `sitemap.xml` and cannot be sent via server-side GTM. | **ID:** Surel ter-hash hanya berfungsi di dalam `sitemap.xml` dan tidak dapat dikirim lewat server-side GTM.
  - _Rationale EN_: Enhanced Conversions works directly via GTM / sGTM / Google tag, never via sitemaps.
  - _Rationale ID_: Enhanced Conversions dikirim melalui tag Google/GTM/sGTM, bukan sitemap.

- **Explanation (EN)**: Because cryptographic hashes have the avalanche property, `" User@Site.com"` produces a totally different SHA-256 digest than `"user@site.com"`. Furthermore, deterministic hashed identifiers are pseudonymous personal data—requiring valid `ad_user_data` consent and UU PDP lawful basis.
- **Explanation (ID)**: Karena sifat avalanche pada fungsi hash, perbedaan spasi atau huruf kapital mengubah total hasil SHA-256. Selain itu, hash deterministik tetap termasuk data pribadi terpseudonimisasi yang wajib memiliki dasar persetujuan sah.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

## DIGITAL-MKT-ANALYTICS-0050 — mkt_ga4_privacy | L2 (Apply / quantitative)

- **EN Stem**: An editorial campaign sends 8,000 sessions to a long-form product comparison guide. Among those 8,000 sessions: 2,400 last over 10 seconds (without scrolling to a second page), 1,800 trigger >= 2 pageviews, and 600 single-page sessions last under 10 seconds yet fire a `newsletter_signup` Key Event (no overlap among the three counts; remaining 3,200 sessions leave in 4 seconds with 1 view and 0 key events). What are the GA4 Engagement Rate and GA4 Bounce Rate?
- **ID Stem**: Kampanye editorial mendatangkan 8.000 sesi ke panduan perbandingan produk. Dari 8.000 sesi tersebut: 2.400 berlangsung di atas 10 detik (tanpa membuka halaman kedua), 1.800 memicu >= 2 tayangan halaman, dan 600 sesi satu halaman berdurasi di bawah 10 detik namun memicu Key Event `newsletter_signup` (ketiganya tidak saling tumpang tindih; sisa 3.200 sesi keluar dalam 4 detik dengan 1 tayangan dan 0 key event). Berapa GA4 Engagement Rate dan GA4 Bounce Rate-nya?
- **Correct Key(s)**: `opt_3`
- **Primary Reference**: `REF-GA4-ADS-DOCS` — Google Analytics Help Center (GA4) & Google Ads Help — Measurement Documentation (Section: Engagement Metrics — Engaged Sessions, Engagement Rate & Bounce Rate | Clause: UNVERIFIED)

**Options & Distractor Rationales:**
- [   ] `opt_0`: **EN:** Engagement Rate = 22.5%; Bounce Rate = 77.5%. | **ID:** Engagement Rate = 22,5%; Bounce Rate = 77,5%.
  - _Rationale EN_: 22.5% (1,800 / 8,000) mimics legacy Universal Analytics by counting only multi-page sessions and ignoring >10s reads and key events.
  - _Rationale ID_: 22,5% meniru Universal Analytics lama yang hanya menghitung sesi multi-halaman dan mengabaikan durasi >10 detik serta key event.
- [   ] `opt_1`: **EN:** Engagement Rate = 52.5%; Bounce Rate = 47.5%. | **ID:** Engagement Rate = 52,5%; Bounce Rate = 47,5%.
  - _Rationale EN_: 52.5% (4,200 / 8,000) omits the 600 single-page sessions that triggered a Key Event.
  - _Rationale ID_: 52,5% (4.200 / 8.000) melupakan 600 sesi satu halaman yang berhasil memicu Key Event.
- [   ] `opt_2`: **EN:** Engagement Rate = 60.0%; Bounce Rate = 77.5%. | **ID:** Engagement Rate = 60,0%; Bounce Rate = 77,5%.
  - _Rationale EN_: In GA4, Bounce Rate is strictly the inverse of Engagement Rate (`1 - 0.60 = 0.40`), so they always sum to 100%.
  - _Rationale ID_: Di GA4, Bounce Rate selalu komplemen langsung dari Engagement Rate (`1 - 0,60 = 0,40`), sehingga jumlah keduanya 100%.
- [KEY] `opt_3`: **EN:** Engagement Rate = 60.0%; Bounce Rate = 40.0%. | **ID:** Engagement Rate = 60,0%; Bounce Rate = 40,0%.
  - _Rationale EN_: Correct: Engaged Sessions = 2,400 + 1,800 + 600 = 4,800; Engagement Rate = 4,800 / 8,000 = 60.0%; GA4 Bounce Rate = 100% - 60.0% = 40.0%.
  - _Rationale ID_: Benar: Sesi Terlibat = 2.400 + 1.800 + 600 = 4.800; Engagement Rate = 4.800 / 8.000 = 60,0%; Bounce Rate GA4 = 100% - 60,0% = 40,0%.

- **Explanation (EN)**: GA4 defines an Engaged Session as lasting longer than 10 seconds (configurable up to 60s), recording at least 1 Key Event, or having 2+ screen/pageviews. Here `2,400 + 1,800 + 600 = 4,800` of `8,000` sessions qualify (`60%` Engagement Rate, `40%` Bounce Rate).
- **Explanation (ID)**: GA4 mendefinisikan Sesi Terlibat sebagai sesi berdurasi >10 detik, memiliki minimal 1 Key Event, atau memiliki >= 2 tayangan halaman. Di sini `4.800 / 8.000 = 60%` Engagement Rate dan `40%` Bounce Rate.

- **SME Decision**: `[ ] APPROVE  [ ] REVISE  [ ] REJECT` | **Reviewer ID**: _________ | **Date**: _________
- **SME Rubric Notes**: _None_

---

