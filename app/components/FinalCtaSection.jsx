import { BrandMark } from "./BrandMark";

export const FinalCtaSection = ({ onOpenModal }) => {
  return (
    <section className="bg-red text-tile py-20 px-6 md:px-16 border-b border-ink relative overflow-hidden flex flex-col justify-center items-center text-center min-h-[528px]">
      {/* Overlapping glassmorphic circles */}
      <div className="absolute top-[-100px] left-[-100px] w-96 h-96 rounded-full border border-tile/10 pointer-events-none"></div>
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] rounded-full border border-tile/10 pointer-events-none"></div>

      <div className="relative z-10 max-w-2xl space-y-8 flex flex-col items-center">
        <span className="font-mono-label text-tile/70 bg-green-deep/30 px-3 py-1.5 rounded-[4px]">
          AMANKAN KURSIMU SEBELUM HABIS
        </span>

        <h2 className="font-bebas-style final-cta-title leading-[0.85] tracking-tight">
          Satu tanggal. Satu meja.<br />Banyak cerita.
        </h2>

        <p className="text-ivory/80 text-sm sm:text-base max-w-lg">
          Slot terbatas untuk 128 pemain saja. Jadilah bagian dari akhir pekan neo-vernacular paling seru tahun ini.
        </p>

        <div className="pt-2">
          <button 
            onClick={onOpenModal}
            className="bg-tile text-ink font-mono-cta px-10 py-5 rounded-[4px] border border-ink shadow-custom-hero hover:bg-ivory hover:shadow-[2px_2px_0px_var(--color-ink)] hover:translate-x-[4px] hover:translate-y-[4px] transition-all text-base"
          >
            Amankan Kursimu Sekarang
          </button>
        </div>

        {/* Small Brand Mark representation footer */}
        <div className="pt-6 flex justify-center items-center gap-3">
          <span className="font-mono-label text-tile/50">OFFICIAL MARK</span>
          <div className="w-12 h-[1px] bg-tile/20"></div>
          <BrandMark className="opacity-90" />
        </div>
      </div>
    </section>
  );
};
