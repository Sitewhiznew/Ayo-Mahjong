import { CalendarDays, MapPin, Users, ArrowRight } from "lucide-react";

export const DiscoveryRail = ({ onOpenModal }) => {
  return (
    <section className="relative z-30 flex justify-center px-4">
      <div className="w-full max-w-[1050px] bg-red border border-ink rounded-[8px] shadow-custom-rail -mt-[54.4px] grid grid-cols-1 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-ink overflow-hidden">
        <div className="p-6 flex flex-col justify-between bg-red hover:bg-red-dark/80 transition-colors">
          <span className="font-mono-label text-tile/70">WHEN</span>
          <div className="mt-2 text-tile font-medium text-lg flex items-center gap-2">
            <CalendarDays size={18} className="shrink-0" />
            18 Agustus 2030
          </div>
        </div>
        <div className="p-6 flex flex-col justify-between bg-red hover:bg-red-dark/80 transition-colors">
          <span className="font-mono-label text-tile/70">WHERE</span>
          <div className="mt-2 text-tile font-medium text-lg flex items-center gap-2">
            <MapPin size={18} className="shrink-0" />
            Kota Bogor, Jabar
          </div>
        </div>
        <div className="p-6 flex flex-col justify-between bg-red hover:bg-red-dark/80 transition-colors">
          <span className="font-mono-label text-tile/70">WHO</span>
          <div className="mt-2 text-tile font-medium text-lg flex items-center gap-2">
            <Users size={18} className="shrink-0" />
            Pemula s/d Veteran
          </div>
        </div>
        <button 
          onClick={onOpenModal}
          className="p-6 bg-ink text-tile font-mono-cta flex items-center justify-between group transition-colors hover:bg-green-deep text-left"
        >
          <span className="text-lg">TEMUKAN MEJAMU</span>
          <ArrowRight size={20} className="group-hover:translate-x-1.5 transition-transform text-red" />
        </button>
      </div>
    </section>
  );
};
