import { ChevronDown } from "lucide-react";

export const FaqSection = ({ faqOpen, toggleFaq }) => {
  return (
    <section id="faq" className="bg-tile border-b border-ink section-padding relative overflow-hidden">
      {/* Large Decorative Chinese East Character (東) in background */}
      <div className="absolute right-[-100px] bottom-[-50px] font-bebas-style text-[400px] text-ink/[0.015] pointer-events-none select-none hidden lg:block">
        東
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20 relative z-10">
        {/* FAQ Intro */}
        <div className="space-y-4">
          <span className="font-mono-label text-red">QUICK READS — 05</span>
          <h2 className="font-bebas-style text-4xl md:text-6xl text-ink leading-none">
            Yang Perlu Kamu Tahu
          </h2>
          <p className="text-ink-soft leading-relaxed max-w-sm">
            Pertanyaan umum seputar format turnamen Mahjong Tournai dan prosedur hari-H.
          </p>
        </div>

        {/* Accordion Questions */}
        <div className="space-y-4">
          {/* FAQ 1 */}
          <div className="border border-ink rounded-[6px] bg-tile overflow-hidden shadow-custom-tile">
            <button 
              onClick={() => toggleFaq(0)}
              className="w-full p-6 text-left flex justify-between items-center font-mono-cta text-ink text-sm sm:text-base"
            >
              <span>Apakah turnamen ini untuk pemain profesional saja?</span>
              <ChevronDown size={18} className={`text-red transition-transform shrink-0 ${faqOpen[0] ? "rotate-180" : ""}`} />
            </button>
            {faqOpen[0] && (
              <div className="px-6 pb-6 text-xs sm:text-sm text-ink-soft border-t border-ink/10 pt-4 leading-relaxed max-w-xl">
                Tidak. Turnamen ini dirancang terbuka untuk semua tingkat pengalaman. Aturan main yang disederhanakan akan diajarkan secara singkat saat sesi registrasi ulang bagi mereka yang membutuhkan.
              </div>
            )}
          </div>

          {/* FAQ 2 */}
          <div className="border border-ink rounded-[6px] bg-tile overflow-hidden shadow-custom-tile">
            <button 
              onClick={() => toggleFaq(1)}
              className="w-full p-6 text-left flex justify-between items-center font-mono-cta text-ink text-sm sm:text-base"
            >
              <span>Bagaimana sistem penilaian yang digunakan?</span>
              <ChevronDown size={18} className={`text-red transition-transform shrink-0 ${faqOpen[1] ? "rotate-180" : ""}`} />
            </button>
            {faqOpen[1] && (
              <div className="px-6 pb-6 text-xs sm:text-sm text-ink-soft border-t border-ink/10 pt-4 leading-relaxed max-w-xl">
                Kami menggunakan standar permainan 4 pemain yang disederhanakan dengan perolehan poin instan. Lembar skor detail akan dibagikan bersamaan dengan rulebook resmi begitu pendaftaran dikonfirmasi.
              </div>
            )}
          </div>

          {/* FAQ 3 */}
          <div className="border border-ink rounded-[6px] bg-tile overflow-hidden shadow-custom-tile">
            <button 
              onClick={() => toggleFaq(2)}
              className="w-full p-6 text-left flex justify-between items-center font-mono-cta text-ink text-sm sm:text-base"
            >
              <span>Apakah ada biaya tersembunyi atau deposit?</span>
              <ChevronDown size={18} className={`text-red transition-transform shrink-0 ${faqOpen[2] ? "rotate-180" : ""}`} />
            </button>
            {faqOpen[2] && (
              <div className="px-6 pb-6 text-xs sm:text-sm text-ink-soft border-t border-ink/10 pt-4 leading-relaxed max-w-xl">
                Tidak ada biaya sama sekali. Acara ini sepenuhnya gratis berdasarkan undangan terbatas yang didapatkan melalui proses seleksi formulir registrasi.
              </div>
            )}
          </div>

          {/* FAQ 4 */}
          <div className="border border-ink rounded-[6px] bg-tile overflow-hidden shadow-custom-tile">
            <button 
              onClick={() => toggleFaq(3)}
              className="w-full p-6 text-left flex justify-between items-center font-mono-cta text-ink text-sm sm:text-base"
            >
              <span>Dapatkah saya mendaftar sebagai komunitas atau venue?</span>
              <ChevronDown size={18} className={`text-red transition-transform shrink-0 ${faqOpen[3] ? "rotate-180" : ""}`} />
            </button>
            {faqOpen[3] && (
              <div className="px-6 pb-6 text-xs sm:text-sm text-ink-soft border-t border-ink/10 pt-4 leading-relaxed max-w-xl">
                Ya. Silakan pilih tab &quot;Komunitas / Venue&quot; pada bagian format di atas, atau klik tombol partnership kemitraan di area footer untuk mengajukan kolaborasi logistik atau penyediaan tempat.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
