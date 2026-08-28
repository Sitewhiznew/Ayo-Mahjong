export const CompetitionSection = () => {
  return (
    <section id="kompetisi" className="bg-green text-tile border-b border-ink section-padding">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1.03fr_0.97fr] gap-12 lg:gap-20 items-center">
        {/* Visual Column */}
        <div className="flex justify-center">
          <div className="w-full max-w-[460px] aspect-[4/5] bg-green-deep border border-ink rounded-[8px] shadow-custom-hero p-6 flex flex-col justify-between relative overflow-hidden">
            <div className="absolute inset-0 bg-radial-gradient from-green-soft/20 to-transparent pointer-events-none"></div>

            {/* Graphic Headers */}
            <div className="flex justify-between items-start z-10">
              <span className="font-mono-label text-red bg-tile px-2 py-0.5 rounded-[2px]">ROUND 02</span>
              <span className="font-mono-label text-tile/60">MATCHMAKING STATS</span>
            </div>

            {/* Grid of Scores Mockup */}
            <div className="flex-1 flex flex-col justify-center space-y-4 my-6 z-10">
              {/* Score Card Table */}
              <div className="bg-tile border border-ink rounded-[4px] p-4 text-ink shadow-[4px_4px_0px_var(--color-ink)] space-y-3">
                <div className="flex justify-between items-center border-b border-ink/15 pb-2">
                  <span className="font-bebas-style text-lg text-ink">Score Card</span>
                  <span className="font-mono-label text-[8px] text-red border border-red/30 px-1.5 py-0.5 rounded">TABLE #04</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono-data">
                    <span>1. Anandaxing (東)</span>
                    <span className="font-bold text-green-soft">+24,000</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono-data">
                    <span>2. Rian (南)</span>
                    <span className="font-bold text-ink-soft">-4,000</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono-data">
                    <span>3. Sari (西)</span>
                    <span className="font-bold text-ink-soft">-12,000</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono-data">
                    <span>4. Budi (北)</span>
                    <span className="font-bold text-red">-8,000</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer text */}
            <div className="flex justify-between items-end z-10">
              <span className="font-mono-label text-tile/50">LEADERBOARD SEEDING</span>
              <span className="font-mono-cta text-[10px] text-tile tracking-wider border-b border-tile/30 pb-0.5">
                A WEEKEND FOR / THE TABLE PEOPLE
              </span>
            </div>
          </div>
        </div>

        {/* Content Column */}
        <div className="space-y-8">
          <div className="space-y-2">
            <span className="font-mono-label text-red">KOMITMEN BERSAMA</span>
            <h2 className="font-bebas-style text-4xl md:text-6xl text-tile leading-none">
              Kompetisi boleh serius.<br />Suasananya tetap manusiawi.
            </h2>
            <p className="text-ivory/80 leading-relaxed">
              Kami percaya ketajaman taktik paling baik dirayakan dengan tawa. Inilah prinsip dasar turnamen akhir pekan kami:
            </p>
          </div>

          <div className="space-y-6">
            {/* Principle 1 */}
            <div className="flex gap-4 items-start">
              <span className="font-bebas-style text-4xl text-red shrink-0 bg-tile border border-ink px-3 py-1 rounded-[4px] shadow-[2px_2px_0px_var(--color-ink)] leading-none">
                01
              </span>
              <div className="space-y-1">
                <h4 className="font-mono-cta text-tile text-sm">ATURAN JELAS</h4>
                <p className="text-xs text-ivory/70 leading-relaxed">
                  Setiap meja memiliki pemandu wasit yang memastikan alur main tetap tertib dan mengajarkan aturan sebelum giliran pertama dimulai.
                </p>
              </div>
            </div>

            {/* Principle 2 */}
            <div className="flex gap-4 items-start">
              <span className="font-bebas-style text-4xl text-red shrink-0 bg-tile border border-ink px-3 py-1 rounded-[4px] shadow-[2px_2px_0px_var(--color-ink)] leading-none">
                02
              </span>
              <div className="space-y-1">
                <h4 className="font-mono-cta text-tile text-sm">RUANG TERBUKA</h4>
                <p className="text-xs text-ivory/70 leading-relaxed">
                  Peserta dipersilakan membawa camilan ringan, bertukar obrolan taktis di rehat ronde, dan berjejaring dalam atmosfer yang cair.
                </p>
              </div>
            </div>

            {/* Principle 3 */}
            <div className="flex gap-4 items-start">
              <span className="font-bebas-style text-4xl text-red shrink-0 bg-tile border border-ink px-3 py-1 rounded-[4px] shadow-[2px_2px_0px_var(--color-ink)] leading-none">
                03
              </span>
              <div className="space-y-1">
                <h4 className="font-mono-cta text-tile text-sm">RITME BERSAMA</h4>
                <p className="text-xs text-ivory/70 leading-relaxed">
                  Waktu ronda terukur dengan timer visual raksasa, menjaga ritme pertandingan agar selesai tepat waktu tanpa tergesa-gesa.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
