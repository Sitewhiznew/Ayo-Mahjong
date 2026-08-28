import { Check } from "lucide-react";

export const FormatSection = ({ activeTab, setActiveTab, onLinkClick }) => {
  return (
    <section id="format" className="bg-green text-tile border-b border-ink section-padding">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-12 lg:gap-20 items-center">
        {/* Content Column */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono-label text-red">PILIHAN KONTRIBUSI</span>
            <h2 className="font-bebas-style format-title leading-[0.9] text-tile">
              Pilih peranmu di meja.
            </h2>
            <p className="text-ivory/80 max-w-lg">
              Ada dua cara untuk menjadi bagian dari Mahjong Tournai akhir pekan ini. Pilih peran yang paling cocok dengan energimu.
            </p>
          </div>

          {/* Tab switchers */}
          <div className="flex border border-tile/20 p-1 rounded-[6px] bg-green-deep/60">
            <button
              onClick={() => setActiveTab("peserta")}
              className={`flex-1 text-center py-3 font-mono-nav rounded-[4px] transition-colors ${
                activeTab === "peserta" 
                  ? "bg-red text-tile border border-ink shadow-sm" 
                  : "text-ivory/60 hover:text-tile"
              }`}
            >
              01 Peserta Turnamen
            </button>
            <button
              onClick={() => setActiveTab("komunitas")}
              className={`flex-1 text-center py-3 font-mono-nav rounded-[4px] transition-colors ${
                activeTab === "komunitas" 
                  ? "bg-tile text-ink border border-ink shadow-sm" 
                  : "text-ivory/60 hover:text-tile"
              }`}
            >
              02 Komunitas / Venue
            </button>
          </div>

          {/* Active Panel Details */}
          {activeTab === "peserta" ? (
            <div className="bg-red border border-ink p-6 rounded-[8px] shadow-custom-tile space-y-4">
              <span className="font-mono-label text-tile/70 bg-green-deep/50 px-2 py-0.5 rounded">ROLE: PLAYER</span>
              <h3 className="font-bebas-style text-3xl text-tile">Bertanding Secara Bersahabat</h3>
              <p className="text-tile/90 text-sm leading-relaxed">
                Masuk ke turnamen open-bracket. Kamu akan dipasangkan ke meja yang berisi 4 orang. Mainkan 2 ronde penyisihan berdurasi 45 menit. Poin dihitung berdasarkan kalkulasi sederhana yang ramah pemula.
              </p>
              <ul className="grid grid-cols-2 gap-3 text-xs text-tile/80 pt-2 border-t border-tile/20">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-green shrink-0 bg-tile rounded-full p-[1px]" />
                  Mendapatkan starter pack
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-green shrink-0 bg-tile rounded-full p-[1px]" />
                  Sertifikat partisipasi
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-green shrink-0 bg-tile rounded-full p-[1px]" />
                  Makan siang & kopi gratis
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-green shrink-0 bg-tile rounded-full p-[1px]" />
                  Akses lounge komunitas
                </li>
              </ul>
            </div>
          ) : (
            <div className="bg-tile border border-ink p-6 rounded-[8px] shadow-custom-tile space-y-4 text-ink">
              <span className="font-mono-label text-ink/50 bg-green-soft/10 px-2 py-0.5 rounded">ROLE: PARTNER</span>
              <h3 className="font-bebas-style text-3xl text-ink">Hubungkan Meja & Komunitas</h3>
              <p className="text-ink-soft text-sm leading-relaxed">
                Apakah kamu pemilik cafe, pengelola ruang komunitas, atau kolektor meja mahjong? Daftarkan space kamu sebagai satellite venue turnamen berikutnya atau ajukan kemitraan logistik ubin kami.
              </p>
              <ul className="grid grid-cols-2 gap-3 text-xs text-ink/75 pt-2 border-t border-ink/10">
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-red shrink-0 bg-ink text-tile rounded-full p-[1px]" />
                  Eksposur media brand
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-red shrink-0 bg-ink text-tile rounded-full p-[1px]" />
                  Lisensi host turnamen
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-red shrink-0 bg-ink text-tile rounded-full p-[1px]" />
                  Bagi hasil pendaftaran
                </li>
                <li className="flex items-center gap-2">
                  <Check size={14} className="text-red shrink-0 bg-ink text-tile rounded-full p-[1px]" />
                  Merchandise eksklusif
                </li>
              </ul>
              <button 
                onClick={() => onLinkClick("Form partnership akan tersedia di tahap berikutnya.")}
                className="mt-2 w-full text-center py-2.5 border border-ink rounded-[4px] font-mono-cta text-xs hover:bg-ink hover:text-tile transition-colors"
              >
                Ajukan Partnership Kemitraan
              </button>
            </div>
          )}
        </div>

        {/* Visual Column / Fallback Community Artwork */}
        <div className="flex justify-center">
          <div className="w-full max-w-[460px] aspect-square bg-green-deep border border-ink rounded-[8px] shadow-custom-hero p-8 relative flex flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-green-soft/20 via-transparent to-transparent pointer-events-none"></div>
            
            {/* Outline design circle */}
            <div className="absolute top-[-30px] right-[-30px] w-48 h-48 rounded-full border border-tile/5 pointer-events-none"></div>
            <div className="absolute bottom-[-50px] left-[-50px] w-64 h-64 rounded-full border border-tile/5 pointer-events-none"></div>

            {/* Graphic Title */}
            <div className="flex justify-between items-start z-10 border-b border-tile/10 pb-4">
              <span className="font-mono-label text-tile">COMMUNITY ALIGNMENT</span>
              <span className="font-mono-label text-red">MT // GR-02</span>
            </div>

            {/* Interactive SVG mock for community board layout */}
            <div className="flex-1 flex items-center justify-center py-8 relative">
              {/* 4 players dots and connections */}
              <div className="relative w-48 h-48 border border-tile/15 rounded-full flex items-center justify-center">
                <div className="absolute top-2 w-3 h-3 bg-red rounded-full"></div>
                <div className="absolute bottom-2 w-3 h-3 bg-tile rounded-full"></div>
                <div className="absolute left-2 w-3 h-3 bg-tile rounded-full"></div>
                <div className="absolute right-2 w-3 h-3 bg-tile rounded-full"></div>
                
                {/* Lines representing play directions */}
                <svg className="absolute inset-0 w-full h-full text-tile/15 pointer-events-none" viewBox="0 0 100 100">
                  <line x1="50" y1="10" x2="50" y2="90" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3" />
                  <line x1="10" y1="50" x2="90" y2="50" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3" />
                  <circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" strokeWidth="0.5" />
                </svg>
                
                {/* Central Active Wind */}
                <span className="font-bebas-style text-4xl text-tile select-none">東</span>
              </div>
            </div>

            {/* Label Foot */}
            <div className="flex justify-between items-end z-10 border-t border-tile/10 pt-4">
              <span className="font-mono-label text-tile/50">MATCHMAKING STATIONS</span>
              <span className="font-mono-cta text-[10px] text-tile bg-red/20 px-2 py-0.5 rounded">4 PLAYERS GRID</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
