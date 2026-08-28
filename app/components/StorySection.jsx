import { Sparkles } from "lucide-react";

export const StorySection = ({ onOpenModal }) => {
  return (
    <section id="tentang" className="bg-tile border-b border-ink section-padding">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-20 items-center">
        {/* Visual Still-Life Frame with rotasi */}
        <div className="flex justify-center lg:justify-start">
          <div className="relative w-full max-w-[460px] aspect-[4/3] bg-green-deep border border-ink rounded-[6px] shadow-custom-hero p-6 rotate-[-2.5deg] overflow-hidden group hover:rotate-0 transition-transform duration-300">
            {/* Green felt table inner shadow */}
            <div className="absolute inset-0 bg-radial-gradient from-green-soft/30 to-green-deep pointer-events-none"></div>

            {/* Graphical representation of standard still-life layout */}
            <div className="absolute inset-4 border border-tile/10 rounded-[4px] flex flex-col justify-between p-4">
              <div className="flex justify-between font-mono-label text-tile/40 text-[8px]">
                <span>BGR / STILL LIFE</span>
                <span>MT // PROTOTYPE</span>
              </div>

              {/* Minimal SVG Graphic representing Mahjong Still Life */}
              <div className="flex-1 flex items-center justify-center gap-6">
                {/* Stacked Tiles */}
                <div className="w-[80px] h-[110px] bg-tile border border-ink rounded-[4px] shadow-[3px_4px_0px_var(--color-ink)] flex flex-col justify-between p-2 rotate-6">
                  <span className="font-mono-label text-[6px] text-ink/30">01</span>
                  <span className="text-center font-bebas-style text-4xl text-red">中</span>
                  <div className="h-1 bg-red rounded-sm"></div>
                </div>

                <div className="w-[80px] h-[110px] bg-tile border border-ink rounded-[4px] shadow-[3px_4px_0px_var(--color-ink)] flex flex-col justify-between p-2 -rotate-12 mt-8">
                  <span className="font-mono-label text-[6px] text-green-soft">02</span>
                  <span className="text-center font-bebas-style text-4xl text-green-soft">發</span>
                  <div className="h-1 bg-green-soft rounded-sm"></div>
                </div>
              </div>

              <div className="flex justify-between items-end">
                <span className="font-mono-label text-tile/70">TABLE NO. 12</span>
                <span className="font-mono-label text-red">STILL-LIFE STILLS</span>
              </div>
            </div>

            {/* Offset Red Label Tag */}
            <div className="absolute bottom-4 right-4 bg-red border border-ink px-3 py-1 rounded-[2px] font-mono-label text-tile text-xs rotate-12 shadow-sm">
              TACTILE MEETS TACTICAL
            </div>
          </div>
        </div>

        {/* Copy content */}
        <div className="space-y-6">
          <span className="font-mono-label text-red flex items-center gap-1.5">
            <Sparkles size={14} className="animate-pulse" />
            FILOSOFI TURNAMEN
          </span>
          
          <h2 className="font-bebas-style text-4xl md:text-6xl text-ink leading-tight">
            Datang untuk bermain.<br />Pulang membawa cerita baru.
          </h2>

          <p className="text-ink-soft leading-relaxed">
            Mahjong lebih dari sekadar mengumpulkan set ubin. Ini adalah tari taktis tentang membaca momentum, mengukur risiko, dan menghormati giliran. Turnamen ini dirancang untuk menghadirkan kembali ritual kumpul meja yang klasik, di mana obrolan hangat bersanding dengan kalkulasi dingin.
          </p>

          <p className="text-ink-soft leading-relaxed">
            Di Mahjong Tournai, kami menyederhanakan hambatan masuk. Tidak ada tekanan kompetisi kelas profesional yang mengintimidasi. Setiap ronde adalah kesempatan baru untuk bertemu penantang ramah, mengasah logika, dan merayakan kemenangan kecil bersama.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <button 
              onClick={onOpenModal}
              className="font-mono-cta text-ink border-b-2 border-red hover:text-red hover:border-ink transition-colors pb-0.5 text-sm"
            >
              Lihat kursi yang tersisa &rarr;
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
