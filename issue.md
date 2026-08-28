# Mahjong Tournai — Design System

**Status:** Prototype landing page specification  
**Language:** Bahasa Indonesia  
**Stack target:** React 19, Vite, JavaScript/JSX, Tailwind CSS 4, lucide-react, sonner  
**Scope:** Client-only landing page. Tidak ada backend, API, database, autentikasi nyata, atau pembayaran nyata.

## 1. Product direction

Mahjong Tournai adalah landing page turnamen Mahjong berbahasa Indonesia dengan nuansa **“Meja Hijau, Poster Merah”**. Visualnya mengikuti poster turnamen neo-vernacular: komposisi editorial asimetris, bahan yang terasa tactile, garis rule seperti cetakan, shadow pendek ber-offset, dan energi komunitas yang hangat namun taktis.

Struktur utama: announcement bar, header, hero dua kolom, discovery rail overlap, statistik, cerita “Tentang”, format dua peran, jadwal, kompetisi/komunitas, FAQ, CTA akhir, dan footer.

Headline utama: **“Satu meja. Empat arah. Giliranmu.”**  
CTA utama: **“Amankan kursimu”**.  
CTA pendukung: **“Lihat cara main”**, **“Temukan mejamu”**, **“Lihat kursi yang tersisa”**.

Dilarang membuat tampilan SaaS, neon, cyberpunk, kasino, centered-template, testimonial fiktif, rating, jumlah pengguna palsu, atau klaim pasar.

## 2. Brand identity

Wordmark dua baris: `MAHJONG` memakai display uppercase besar, lalu `TOURNAI` lebih kecil dengan tracking lebar dan warna merah bata. Mark berbentuk empat tile yang menyusun persegi terbuka: kiri-atas ivory, kanan-atas brick red, kiri-bawah green soft, kanan-bawah ivory; celah dan outline ink, rotasi sekitar -4°.

Brand essence: turnamen akhir pekan terbuka untuk pemain dan komunitas yang ingin bertemu di meja yang sama; kompetitif secara taktis, manusiawi dalam suasana. Personality: **hangat, taktis, membumi**.

## 3. Tokens

| Token | Value | Use |
|---|---|---|
| `--green` | `#1E5134` | Hero, format, kompetisi, headline gelap, meja |
| `--green-deep` | `#173D29` | Header, footer, sisi hero, layer gelap |
| `--green-soft` | `#356847` | Tile hijau, CSS art, radial gradient |
| `--ivory` | `#F1EAD9` | Page background, statistik, jadwal |
| `--tile` | `#F8F1E1` | Content terang, tile, tombol krem |
| `--red` | `#BE3327` | CTA, announcement, tag, active states |
| `--red-dark` | `#962A22` | Hover state merah |
| `--ink` | `#171914` | Body ink, outline, tombol gelap, mark gap |
| `--ink-soft` | `#41453A` | Paragraph di latar terang |
| `--line` | `rgba(23,25,20,.24)` | Editorial rules |
| `--border` | `rgba(23,25,20,.18)` | Semantic borders |
| `--input` | `rgba(23,25,20,.20)` | Form fields |

Semantic mapping: background `#F1EAD9`, foreground `#171914`, card `#F8F1E1`, primary `#1E5134`, secondary `#D4C7AF`, muted `#E6DCC8`, muted foreground `#5B5B4E`, accent/destructive/ring `#BE3327`.

Tekstur halaman menggunakan pseudo-element fixed di atas seluruh halaman, opacity `.065`, SVG fractal noise, `pointer-events:none`, dan `mix-blend-mode:multiply`.

## 4. Typography

Google Fonts: Bebas Neue, DM Sans 400/500/600/700, Space Mono 400/700.

| Family | Role | Rules |
|---|---|---|
| Bebas Neue | Headline, statistic, section title, date stamp, panel title | Uppercase, weight 400, letter-spacing `.015em`, line-height `.89` |
| DM Sans | Body copy | 16px, line-height 1.7; intro hero 16.8px / 1.65 |
| Space Mono | Nav, label, metadata, CTA, number, schedule, footer | Uppercase; nav 10.24px; label 9.76px; CTA 10.08px; tracking `.06em` |

Hero desktop `clamp(67.2px, 8vw, 128px)`; mobile `clamp(72px,20vw,115.2px)` dan `73.6px` pada <=430px. Section title `clamp(48px,5vw,83.2px)`, format `clamp(59.2px,7vw,115.2px)`, final CTA `clamp(64px,8vw,128px)`, panel `clamp(43.2px,4.2vw,69.6px)`.

## 5. Layout and spacing

Body minimum width 320px, antialiasing aktif, smooth scroll. Section horizontal padding `clamp(16px,7vw,112px)`, header `clamp(16px,4vw,60px)`, vertical section padding `clamp(84.8px,9vw,144px)`; mobile `86.4px 16px`.

Desktop grids sengaja tidak simetris: hero `.93fr/1.07fr`, story `1.05fr/.95fr`, schedule `.75fr/1.25fr`, competition `1.03fr/.97fr`, FAQ `.7fr/1.3fr`, format `.95fr/1.05fr`. Gap dua kolom `clamp(48px,8vw,144px)`. Mobile <=700px menumpuk menjadi satu kolom.

Radius default 4px; maksimum komponen 11.2px. Gunakan offset shadow, bukan blur besar: hero art `12.8px 12.8px`, rail `8px 9.6px`, tile `6.4px 8px`, modal `11.2px 11.2px #BE3327`.

## 6. Section specification

### Header
Announcement bar min-height 34.4px, red, Space Mono uppercase, berisi `18 AGUSTUS 2030 — BOGOR, INDONESIA`, spacer, `ENTRI TERBUKA UNTUK SEMUA LEVEL`, external-link icon. Mobile menyembunyikan pesan terakhir. Header min-height 88px, green, brand kiri, nav, `Masuk`, `Daftar`; mobile memakai menu dropdown absolut di bawah header.

### Hero
Kolom kiri green utama berisi eyebrow `MT / 01 — TURNAMEN TERBUKA`, headline, intro, CTA, dan meta lokasi/biaya. Kolom kanan green-deep min-height 712px dengan grid halus dan art frame min-height 608px. Hero art memakai `/manus-storage/mahjong-tournai-hero_0c112e08.png`, fallback CSS art tetap tersedia. Date stamp merah “18”, dua floating tiles, vertical label, dan note `FOUR PLAYERS / ONE TABLE`.

### Discovery rail
Rail red lebar `min(88%,1050px)`, overlap top sekitar `-54.4px`, shadow offset, empat kolom: WHEN, WHERE, WHO, CTA `Temukan mejamu`. Mobile menjadi satu kolom.

### Statistics
Ivory background, kicker, empat kolom dengan top/bottom rule: `128 kursi pemain`, `32 meja pertandingan`, `08 ronde cepat`, `01 akhir pekan`. Mobile 2x2.

### Story
Tile background, media still-life `/manus-storage/mahjong-tournai-story_d3eacbe1.png` dalam frame berotasi dengan panel red offset dan caption green. Copy: `Datang untuk bermain. Pulang membawa meja baru.` plus dua paragraf, underline CTA, dan note Sparkles.

### Format dua peran
Green background, kicker merah muda, heading `Pilih peranmu di meja.`, tab `01 Peserta` dan `02 Komunitas / venue`. Panel aktif peserta red; panel komunitas tile. Visual community art menggunakan `/manus-storage/mahjong-tournai-community_50da2594.png` dengan CSS fallback.

### Jadwal
Ivory background. Lima baris dengan index, waktu, title, type, chevron: 08:30 Registrasi & coffee table / CHECK-IN; 09:30 Ronde pembuka / RONDE 01; 12:30 Makan siang bersama / REHAT; 14:00 Meja penentuan / RONDE 02; 17:30 Final & penutupan / FINALE.

### Kompetisi
Green background. Visual kiri artwork perspektif, score card `ROUND 02`, tag `A WEEKEND FOR / THE TABLE PEOPLE`; copy kanan `Kompetisi boleh serius. Suasananya tetap manusia.` dengan prinsip `ATURAN JELAS`, `RUANG TERBUKA`, `RITME BERSAMA`.

### FAQ
Tile background. Kicker `QUICK READS — 05`, title `Yang perlu kamu tahu.`, paragraph, tile FAQ dengan karakter `東` (hidden mobile). Accordion empat pertanyaan, item pertama terbuka saat load. Jawaban dibatasi lebar dan chevron berputar saat terbuka.

### Final CTA and footer
CTA red min-height 528px, dekorasi dua circle outline, heading `Satu tanggal. Satu meja. Banyak cerita.`, description, button ivory, large brand mark `/manus-storage/mahjong-tournai-mark_ea951342.png`. Footer green-deep dengan brand, description, tiga kolom Explore / Find Us / Next Move, dan bottom metadata.

## 7. Interaction and prototype behavior

CTA pendaftaran membuka modal lokal dengan field Nama lengkap, Email, Pengalaman bermain (default `Baru pertama kali`). Submit tidak mengirim data; tampilkan toast dan state sukses dengan icon check. `Masuk` menampilkan toast `Login peserta akan tersedia di tahap berikutnya.`. Link partnership menampilkan toast `Form partnership akan tersedia di tahap berikutnya.`. Link rulebook menampilkan toast `Rulebook akan dibagikan setelah pendaftaran.`. Semua CTA lain memiliki toast atau scroll lokal.

Gunakan `useState` untuk menu mobile, audience tab, FAQ, modal, dan success state. Gunakan lucide-react untuk Menu, X, ArrowUpRight, ArrowRight, ChevronDown, Check, Clock3, Sparkles, MapPin, Users, Trophy, CalendarDays. Gunakan `toast()` dari sonner.

## 8. Responsive and accessibility

Desktop utama 1280x720; mobile 390x844; full-page desktop wajib diperiksa. Tablet 701–900px mempertahankan hero dua kolom dengan padding lebih kecil. Mobile <=700px menumpuk hero/story/schedule/competition/FAQ, rail satu kolom, statistik 2x2, menu dropdown, CTA min-height 512px. <=430px memakai hero 73.6px, wordmark lebih kecil, footer satu kolom.

Semua tombol keyboard-reachable dengan visible focus ring merah. Warna teks harus kontras terhadap latar aktual. Modal memakai `role=dialog`, `aria-modal=true`, label field, tombol close, dan backdrop click. Hormati `prefers-reduced-motion`: matikan animation non-esensial dan kembalikan scroll behavior ke auto.

## 9. Implementation constraints

Semua source frontend harus `.jsx` atau `.js`: `client/src/App.jsx`, `client/src/main.jsx`, `client/src/pages/Home.jsx`. Tidak boleh ada anotasi TypeScript atau file source `.tsx` yang dipakai. Jangan menyentuh server, backend, database, API, auth, atau payment.
