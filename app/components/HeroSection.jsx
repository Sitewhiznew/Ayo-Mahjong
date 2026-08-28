import { MapPin, Trophy } from "lucide-react";

export const HeroSection = ({ onOpenModal, onLinkClick }) => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-[1fr_1.15fr] border-b border-ink min-h-[calc(100vh-122.4px)]">
      {/* Left Column - Headline & Content */}
      <div className="bg-green text-tile p-8 lg:p-16 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-ink relative overflow-hidden">
        {/* Subtle green pattern background */}
        <div className="absolute inset-0 bg-radial-gradient from-green-soft/10 to-transparent pointer-events-none"></div>
        
        <div className="relative z-10 space-y-8">
          <span className="font-mono-label bg-green-deep border border-ink/30 px-3 py-1.5 rounded-[4px] text-red-dark bg-tile inline-block">
            MT / 01 — TURNAMEN TERBUKA
          </span>

          <h1 className="font-bebas-style hero-headline text-tile leading-[0.85] tracking-tight">
            Satu meja.<br />Empat arah.<br />Giliranmu.
          </h1>

          <p className="text-[16.8px] leading-[1.65] text-ivory/80 max-w-xl">
            Mahjong Tournai mempertemukan taktik, tradisi, dan kehangatan komunitas di meja hijau yang sama. Dirancang untuk pemain dari semua level untuk beradu kecerdasan dalam suasana akhir pekan yang membumi.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-2">
            <button 
              onClick={onOpenModal}
              className="bg-red text-tile font-mono-cta px-8 py-4 rounded-[4px] border border-ink shadow-custom-tile text-center hover:bg-red-dark hover:shadow-[2px_2px_0px_var(--color-ink)] hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
            >
              Amankan Kursimu
            </button>
            <button 
              onClick={() => onLinkClick("Rulebook akan dibagikan setelah pendaftaran.")}
              className="bg-tile text-ink font-mono-cta px-8 py-4 rounded-[4px] border border-ink shadow-custom-tile text-center hover:bg-ivory hover:shadow-[2px_2px_0px_var(--color-ink)] hover:translate-x-[4px] hover:translate-y-[4px] transition-all"
            >
              Lihat Cara Main
            </button>
          </div>
        </div>

        {/* Meta Details */}
        <div className="relative z-10 border-t border-tile/20 pt-8 mt-12 grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <span className="font-mono-label text-red">LOKASI</span>
            <p className="font-medium text-ivory flex items-center gap-1.5">
              <MapPin size={16} className="text-red shrink-0" />
              Bogor, Indonesia
            </p>
          </div>
          <div className="space-y-1">
            <span className="font-mono-label text-red">BIAYA MASUK</span>
            <p className="font-medium text-ivory flex items-center gap-1.5">
              <Trophy size={16} className="text-red shrink-0" />
              Gratis (Undangan)
            </p>
          </div>
        </div>
      </div>

      {/* Right Column - Hero Art Grid Fallback */}
      <div className="bg-green-deep p-6 lg:p-12 flex items-center justify-center min-h-[500px] lg:min-h-[712px] relative overflow-hidden">
        {/* Subtle alignment lines for tactile editor feeling */}
        <div className="absolute inset-0 grid grid-cols-6 grid-rows-6 pointer-events-none">
          {Array.from({ length: 36 }).map((_, i) => (
            <div key={i} className="border-[0.5px] border-tile/5"></div>
          ))}
        </div>

        {/* Hero Art Frame */}
        <div className="w-full max-w-[550px] aspect-[4/5] lg:h-[608px] lg:w-auto bg-green border border-ink rounded-[8px] shadow-custom-hero p-6 flex flex-col justify-between relative overflow-hidden">
          {/* Outer border rules */}
          <div className="absolute inset-2 border border-tile/20 rounded-[6px] pointer-events-none"></div>

          {/* Top Info Banner */}
          <div className="flex justify-between items-start z-10">
            <span className="font-mono-label text-tile/70">WEEKEND RITUAL</span>
            <span className="font-mono-label text-red bg-tile px-2 py-0.5 rounded-[2px]">01 // BGR</span>
          </div>

          {/* Central Graphic Composition */}
          <div className="flex-1 flex flex-col justify-center items-center relative py-6">
            {/* Radial Glow */}
            <div className="absolute w-[280px] h-[280px] rounded-full bg-green-soft/40 filter blur-xl"></div>

            {/* Big Red "18" Date Graphic */}
            <div className="font-bebas-style text-[150px] lg:text-[180px] text-red/90 leading-none select-none relative z-10 -mt-8 drop-shadow-md">
              18
            </div>

            {/* 3D Floating Tiles Mock */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
              {/* Tile 1 - East Wind (東) */}
              <div className="absolute top-[25%] left-[20%] w-[70px] h-[95px] bg-tile border-[1.5px] border-ink rounded-[6px] shadow-[4px_6px_0px_rgba(23,25,20,1)] -rotate-12 flex flex-col justify-between p-2 select-none">
                <div className="flex justify-between font-mono-label text-[8px] text-ink/40">
                  <span>E</span>
                  <span>東</span>
                </div>
                <div className="text-center font-bebas-style text-4xl text-ink">東</div>
                <div className="h-1 bg-green-soft rounded-[2px]"></div>
              </div>

              {/* Tile 2 - Green Dragon (發) */}
              <div className="absolute bottom-[20%] right-[15%] w-[70px] h-[95px] bg-tile border-[1.5px] border-ink rounded-[6px] shadow-[5px_7px_0px_rgba(23,25,20,1)] rotate-6 flex flex-col justify-between p-2 select-none">
                <div className="flex justify-between font-mono-label text-[8px] text-green-soft">
                  <span>G</span>
                  <span>發</span>
                </div>
                <div className="text-center font-bebas-style text-4xl text-green-soft">發</div>
                <div className="h-1 bg-red rounded-[2px]"></div>
              </div>
            </div>
          </div>

          {/* Bottom Graphic Banner */}
          <div className="flex justify-between items-end z-10">
            <div className="flex flex-col">
              <span className="font-mono-label text-tile">MAHJONG TOURNAI</span>
              <span className="font-mono-label text-tile/50 text-[8px] mt-0.5">EST. 2030 / ALL LEVELS</span>
            </div>
            <span className="font-mono-cta text-[10px] text-red border border-red/40 px-2 py-0.5 rounded-[2px] tracking-widest bg-green-deep/80">
              FOUR PLAYERS / ONE TABLE
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
