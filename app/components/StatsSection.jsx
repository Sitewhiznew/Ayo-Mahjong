export const StatsSection = () => {
  return (
    <section className="bg-ivory border-b border-ink py-16 md:py-24 px-6 md:px-16">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Top Divider Rules */}
        <div className="h-[1.5px] bg-ink/20 w-full"></div>
        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          <div className="space-y-2">
            <h3 className="font-bebas-style text-5xl md:text-7xl text-ink">128</h3>
            <p className="font-mono-label text-red">kursi pemain</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bebas-style text-5xl md:text-7xl text-ink">32</h3>
            <p className="font-mono-label text-red">meja pertandingan</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bebas-style text-5xl md:text-7xl text-ink">08</h3>
            <p className="font-mono-label text-red">ronde cepat</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bebas-style text-5xl md:text-7xl text-ink">01</h3>
            <p className="font-mono-label text-red">akhir pekan</p>
          </div>
        </div>

        {/* Bottom Divider Rules */}
        <div className="h-[1.5px] bg-ink/20 w-full"></div>
      </div>
    </section>
  );
};
