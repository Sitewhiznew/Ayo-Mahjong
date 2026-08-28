import { Clock3 } from "lucide-react";

export const ScheduleSection = () => {
  return (
    <section id="jadwal" className="bg-ivory border-b border-ink section-padding">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[0.75fr_1.25fr] gap-12 lg:gap-20">
        {/* Left info */}
        <div className="space-y-6">
          <span className="font-mono-label text-red">TIME & AGENDA</span>
          <h2 className="font-bebas-style text-4xl md:text-6xl text-ink leading-none">
            Jadwal & Agenda Turnamen
          </h2>
          <p className="text-ink-soft leading-relaxed max-w-sm">
            Seluruh rangkaian acara diselenggarakan dalam satu hari penuh. Harap hadir 15 menit sebelum waktu registrasi ulang.
          </p>
          <div className="pt-2">
            <span className="font-mono-label border border-ink/20 px-3 py-1.5 rounded-[4px] bg-tile text-ink inline-block">
              MINGGU, 18 AGUSTUS 2030
            </span>
          </div>
        </div>

        {/* Right agenda list */}
        <div className="border border-ink rounded-[8px] bg-tile overflow-hidden shadow-custom-tile divide-y divide-ink">
          {/* Row 1 */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/50 transition-colors">
            <div className="flex items-center space-x-4">
              <span className="font-mono-label text-red">01</span>
              <div className="flex items-center text-ink-soft font-mono-data text-sm gap-1">
                <Clock3 size={14} />
                08:30
              </div>
              <h4 className="font-bold text-ink text-base">Registrasi & Coffee Table</h4>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="font-mono-label text-[10px] bg-green/10 text-green px-2.5 py-1 rounded-[4px] font-bold">
                CHECK-IN
              </span>
            </div>
          </div>

          {/* Row 2 */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/50 transition-colors">
            <div className="flex items-center space-x-4">
              <span className="font-mono-label text-red">02</span>
              <div className="flex items-center text-ink-soft font-mono-data text-sm gap-1">
                <Clock3 size={14} />
                09:30
              </div>
              <h4 className="font-bold text-ink text-base">Ronde Pembuka</h4>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="font-mono-label text-[10px] bg-red/10 text-red px-2.5 py-1 rounded-[4px] font-bold">
                RONDE 01
              </span>
            </div>
          </div>

          {/* Row 3 */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/50 transition-colors">
            <div className="flex items-center space-x-4">
              <span className="font-mono-label text-red">03</span>
              <div className="flex items-center text-ink-soft font-mono-data text-sm gap-1">
                <Clock3 size={14} />
                12:30
              </div>
              <h4 className="font-bold text-ink text-base">Makan Siang Bersama</h4>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="font-mono-label text-[10px] bg-ink/10 text-ink px-2.5 py-1 rounded-[4px] font-bold">
                REHAT
              </span>
            </div>
          </div>

          {/* Row 4 */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/50 transition-colors">
            <div className="flex items-center space-x-4">
              <span className="font-mono-label text-red">04</span>
              <div className="flex items-center text-ink-soft font-mono-data text-sm gap-1">
                <Clock3 size={14} />
                14:00
              </div>
              <h4 className="font-bold text-ink text-base">Meja Penentuan</h4>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="font-mono-label text-[10px] bg-red/10 text-red px-2.5 py-1 rounded-[4px] font-bold">
                RONDE 02
              </span>
            </div>
          </div>

          {/* Row 5 */}
          <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-ivory/50 transition-colors">
            <div className="flex items-center space-x-4">
              <span className="font-mono-label text-red">05</span>
              <div className="flex items-center text-ink-soft font-mono-data text-sm gap-1">
                <Clock3 size={14} />
                17:30
              </div>
              <h4 className="font-bold text-ink text-base">Final & Penutupan</h4>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-3">
              <span className="font-mono-label text-[10px] bg-green-soft/10 text-green-soft px-2.5 py-1 rounded-[4px] font-bold">
                FINALE
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
