import { Menu, X } from "lucide-react";
import { BrandMark } from "./BrandMark";

export const Header = ({ 
  mobileMenuOpen, 
  setMobileMenuOpen, 
  onOpenModal, 
  onLinkClick 
}) => {
  return (
    <header className="min-h-[88px] bg-green border-b border-ink flex items-center justify-between header-padding py-4 relative z-40">
      {/* Brand Wordmark & Mark */}
      <div 
        className="flex items-center space-x-3 cursor-pointer" 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <BrandMark />
        <div className="flex flex-col leading-none">
          <span className="font-bebas-style text-2xl md:text-3xl text-ivory tracking-wide">MAHJONG</span>
          <span className="font-mono text-xs md:text-sm text-red font-bold tracking-[0.25em] -mt-0.5">TOURNAI</span>
        </div>
      </div>

      {/* Navigation - Desktop */}
      <nav className="hidden lg:flex items-center space-x-8">
        <a href="#tentang" className="font-mono-nav text-ivory hover:text-red transition-colors">Tentang</a>
        <a href="#format" className="font-mono-nav text-ivory hover:text-red transition-colors">Format</a>
        <a href="#jadwal" className="font-mono-nav text-ivory hover:text-red transition-colors">Jadwal</a>
        <a href="#kompetisi" className="font-mono-nav text-ivory hover:text-red transition-colors">Kompetisi</a>
        <a href="#faq" className="font-mono-nav text-ivory hover:text-red transition-colors">FAQ</a>
      </nav>

      {/* Action Buttons - Desktop */}
      <div className="hidden lg:flex items-center space-x-4">
        <button 
          onClick={() => onLinkClick("Login peserta akan tersedia di tahap berikutnya.")}
          className="font-mono-cta text-ivory hover:text-red transition-colors px-3 py-2"
        >
          Masuk
        </button>
        <button 
          onClick={onOpenModal}
          className="bg-red text-tile font-mono-cta px-5 py-2.5 rounded-[4px] border border-ink shadow-[2.5px_2.5px_0px_var(--color-ink)] hover:bg-red-dark hover:shadow-[1px_1px_0px_var(--color-ink)] hover:translate-x-[1.5px] hover:translate-y-[1.5px] transition-all"
        >
          Daftar Sekarang
        </button>
      </div>

      {/* Mobile Menu Button */}
      <button 
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="lg:hidden text-ivory p-2 hover:bg-green-deep rounded-md transition-colors"
        aria-label="Toggle Menu"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-[88px] left-0 w-full bg-green border-b border-ink flex flex-col p-6 space-y-4 lg:hidden shadow-lg z-50">
          <a 
            href="#tentang" 
            onClick={() => setMobileMenuOpen(false)}
            className="font-mono-nav text-ivory hover:text-red transition-colors py-2 border-b border-ink/10"
          >
            Tentang
          </a>
          <a 
            href="#format" 
            onClick={() => setMobileMenuOpen(false)}
            className="font-mono-nav text-ivory hover:text-red transition-colors py-2 border-b border-ink/10"
          >
            Format
          </a>
          <a 
            href="#jadwal" 
            onClick={() => setMobileMenuOpen(false)}
            className="font-mono-nav text-ivory hover:text-red transition-colors py-2 border-b border-ink/10"
          >
            Jadwal
          </a>
          <a 
            href="#kompetisi" 
            onClick={() => setMobileMenuOpen(false)}
            className="font-mono-nav text-ivory hover:text-red transition-colors py-2 border-b border-ink/10"
          >
            Kompetisi
          </a>
          <a 
            href="#faq" 
            onClick={() => setMobileMenuOpen(false)}
            className="font-mono-nav text-ivory hover:text-red transition-colors py-2 border-b border-ink/10"
          >
            FAQ
          </a>
          <div className="flex flex-col space-y-3 pt-4">
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                onLinkClick("Login peserta akan tersedia di tahap berikutnya.");
              }}
              className="font-mono-cta text-ivory text-left py-2 hover:text-red transition-colors"
            >
              Masuk
            </button>
            <button 
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenModal();
              }}
              className="bg-red text-tile font-mono-cta text-center py-3 rounded-[4px] border border-ink shadow-[2.5px_2.5px_0px_var(--color-ink)] active:translate-y-0.5 active:shadow-[1px_1px_0px_var(--color-ink)]"
            >
              Daftar Sekarang
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
