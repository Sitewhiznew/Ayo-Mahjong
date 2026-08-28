import { BrandMark } from "./BrandMark";

export const Footer = ({ onLinkClick }) => {
  return (
    <footer className="bg-green-deep text-tile border-t border-ink py-16 px-6 md:px-16">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-12 lg:gap-8">
        {/* Logo & Description */}
        <div className="space-y-6">
          <div className="flex items-center space-x-3">
            <BrandMark />
            <div className="flex flex-col leading-none">
              <span className="font-bebas-style text-2xl text-ivory tracking-wide">MAHJONG</span>
              <span className="font-mono text-xs text-red font-bold tracking-[0.25em] -mt-0.5">TOURNAI</span>
            </div>
          </div>
          <p className="text-xs text-ivory/60 leading-relaxed max-w-sm">
            Ritual akhir pekan taktis berbahasa Indonesia dengan estetika cetak neo-vernacular meja hijau poster merah. Menghubungkan tradisi ubin Mahjong dengan kehangatan komunitas modern.
          </p>
        </div>

        {/* Col 1 - Explore */}
        <div className="space-y-4">
          <h5 className="font-mono-cta text-xs text-red">EXPLORE</h5>
          <ul className="space-y-2.5 text-xs text-ivory/60">
            <li><a href="#tentang" className="hover:text-tile transition-colors">Tentang Kami</a></li>
            <li><a href="#format" className="hover:text-tile transition-colors">Format Kompetisi</a></li>
            <li><a href="#jadwal" className="hover:text-tile transition-colors">Jadwal Acara</a></li>
            <li><a href="#faq" className="hover:text-tile transition-colors">FAQ</a></li>
          </ul>
        </div>

        {/* Col 2 - Find Us */}
        <div className="space-y-4">
          <h5 className="font-mono-cta text-xs text-red">FIND US</h5>
          <ul className="space-y-2.5 text-xs text-ivory/60">
            <li><button onClick={() => onLinkClick("Instagram resmi @mahjongtournai akan segera dirilis.")} className="hover:text-tile transition-colors text-left">Instagram</button></li>
            <li><button onClick={() => onLinkClick("Discord server komunitas sedang disiapkan.")} className="hover:text-tile transition-colors text-left">Discord Server</button></li>
            <li><button onClick={() => onLinkClick("Lokasi detail venue akan diumumkan via email.")} className="hover:text-tile transition-colors text-left">Lokasi Bogor</button></li>
          </ul>
        </div>

        {/* Col 3 - Next Move */}
        <div className="space-y-4">
          <h5 className="font-mono-cta text-xs text-red">NEXT MOVE</h5>
          <ul className="space-y-2.5 text-xs text-ivory/60 text-left">
            <li>
              <button 
                onClick={() => onLinkClick("Rulebook akan dibagikan setelah pendaftaran.")}
                className="hover:text-tile transition-colors"
              >
                Unduh Rulebook
              </button>
            </li>
            <li>
              <button 
                onClick={() => onLinkClick("Form partnership akan tersedia di tahap berikutnya.")}
                className="hover:text-tile transition-colors"
              >
                Form Partnership
              </button>
            </li>
            <li>
              <button 
                onClick={() => onLinkClick("Panduan akan dikirimkan ke email pendaftar.")}
                className="hover:text-tile transition-colors"
              >
                Unduh Panduan Lengkap
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Metadata */}
      <div className="max-w-7xl mx-auto border-t border-tile/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-ivory/40">
        <div className="flex items-center space-x-2">
          <span>© 2030 MAHJONG TOURNAI. ALL RIGHTS RESERVED.</span>
          <span>|</span>
          <span>KOTA BOGOR, INDONESIA</span>
        </div>
        <div className="flex space-x-4">
          <button onClick={() => onLinkClick("Syarat ketentuan layanan turnamen.")} className="hover:underline">TERMS OF SERVICE</button>
          <span>•</span>
          <button onClick={() => onLinkClick("Kebijakan privasi peserta.")} className="hover:underline">PRIVACY POLICY</button>
        </div>
      </div>
    </footer>
  );
};
