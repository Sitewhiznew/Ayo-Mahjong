import { X, ChevronDown, Check } from "lucide-react";

export const RegistrationModal = ({
  isOpen,
  onClose,
  formData,
  setFormData,
  formSubmitted,
  onSubmit,
  onReset,
}) => {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-ink/80 z-[80] flex items-center justify-center p-4 backdrop-blur-xs transition-opacity duration-300"
      role="dialog"
      aria-modal="true"
      onClick={onReset}
    >
      <div 
        className="bg-tile border-[1.5px] border-ink w-full max-w-[480px] rounded-[8px] p-6 sm:p-8 shadow-custom-modal-ink relative flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onReset}
          className="absolute top-4 right-4 text-ink hover:text-red p-1 transition-colors"
          aria-label="Tutup Dialog"
        >
          <X size={20} />
        </button>

        {!formSubmitted ? (
          <>
            {/* Form state */}
            <div className="mb-6 space-y-1">
              <span className="font-mono-label text-red">FORM REGISTRASI</span>
              <h3 className="font-bebas-style text-3xl sm:text-4xl text-ink leading-none">
                Daftar Sebagai Peserta
              </h3>
              <p className="text-xs text-ink-soft">
                Silakan isi data diri untuk mengajukan slot undangan meja Mahjong Tournai.
              </p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              {/* Name field */}
              <div className="space-y-1.5">
                <label htmlFor="fullName" className="font-mono-label text-[10px] text-ink font-bold block">
                  NAMA LENGKAP
                </label>
                <input 
                  type="text" 
                  id="fullName" 
                  name="fullName"
                  placeholder="Contoh: John Doe" 
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-ivory border border-ink/30 px-3.5 py-3 rounded-[4px] text-sm focus:outline-none focus:border-red transition-colors text-ink placeholder-ink/40 font-medium"
                />
              </div>

              {/* Email field */}
              <div className="space-y-1.5">
                <label htmlFor="email" className="font-mono-label text-[10px] text-ink font-bold block">
                  ALAMAT EMAIL
                </label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  placeholder="email@contoh.com" 
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-ivory border border-ink/30 px-3.5 py-3 rounded-[4px] text-sm focus:outline-none focus:border-red transition-colors text-ink placeholder-ink/40 font-medium"
                />
              </div>

              {/* Experience dropdown */}
              <div className="space-y-1.5">
                <label htmlFor="experience" className="font-mono-label text-[10px] text-ink font-bold block">
                  PENGALAMAN BERMAIN
                </label>
                <div className="relative">
                  <select 
                    id="experience" 
                    name="experience"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full bg-ivory border border-ink/30 px-3.5 py-3 rounded-[4px] text-sm focus:outline-none focus:border-red transition-colors text-ink appearance-none cursor-pointer font-medium"
                  >
                    <option value="newbie">Baru pertama kali (Ingin belajar)</option>
                    <option value="beginner">Paham dasar (Bisa menyusun set ubin)</option>
                    <option value="intermediate">Sering bermain di tongkrongan</option>
                    <option value="advanced">Kompetitif (Siap bertaruh taktik)</option>
                    <option value="pro">Professional (Raja Mahjong)</option>
                  </select>
                  <ChevronDown size={16} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ink/60 pointer-events-none" />
                </div>
              </div>

              {/* CTA Submit */}
              <div className="pt-2">
                <button 
                  type="submit"
                  className="w-full bg-red text-tile font-mono-cta text-center py-4 rounded-[4px] border border-ink shadow-[3px_4px_0px_var(--color-ink)] hover:bg-red-dark hover:shadow-[1px_1.5px_0px_var(--color-ink)] hover:translate-x-[2px] hover:translate-y-[2.5px] transition-all"
                >
                  KIRIM PERMOHONAN
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Success state */
          <div className="py-6 flex flex-col items-center text-center space-y-5">
            <div className="w-16 h-16 bg-green-soft border-[1.5px] border-ink rounded-full flex items-center justify-center text-tile shadow-[3px_3px_0px_rgba(23,25,20,1)]">
              <Check size={32} />
            </div>
            
            <div className="space-y-2">
              <h3 className="font-bebas-style text-3xl text-ink leading-none">
                Pendaftaran Diterima!
              </h3>
              <p className="text-xs text-ink-soft max-w-sm leading-relaxed">
                Terima kasih, <strong className="text-ink">{formData.name}</strong>. Tim Mahjong Tournai akan menyaring permohonan Anda dan menghubungi melalui <strong className="text-ink">{formData.email}</strong> dalam waktu dekat jika terpilih.
              </p>
            </div>

            <div className="w-full pt-2">
              <button 
                onClick={onReset}
                className="w-full bg-ink text-tile font-mono-cta text-center py-3.5 rounded-[4px] border border-ink hover:bg-green-deep transition-colors"
              >
                KEMBALI KE BERANDA
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
