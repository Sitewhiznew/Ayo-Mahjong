import { ExternalLink } from "lucide-react";

export const AnnouncementBar = ({ onLinkClick }) => {
  return (
    <div className="min-h-[34.4px] bg-red text-ivory font-mono-nav flex items-center justify-between px-4 py-1.5 border-b border-ink/20">
      <div className="flex items-center space-x-2">
        <span>18 AGUSTUS 2030</span>
        <span className="text-ivory/50">—</span>
        <span>BOGOR, INDONESIA</span>
      </div>
      <div 
        className="hidden md:flex items-center space-x-2 text-ivory/90 hover:text-white transition-colors cursor-pointer" 
        onClick={() => onLinkClick("Informasi pendaftaran dibuka umum.")}
      >
        <span>ENTRI TERBUKA UNTUK SEMUA LEVEL</span>
        <ExternalLink size={12} className="inline" />
      </div>
    </div>
  );
};
