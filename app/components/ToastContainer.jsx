import { X } from "lucide-react";

export const ToastContainer = ({ toasts, onDismiss }) => {
  return (
    <div className="fixed top-6 right-6 z-[90] flex flex-col gap-3 max-w-[340px] w-full pointer-events-none">
      {toasts.map((t) => (
        <div 
          key={t.id}
          className={`pointer-events-auto bg-tile border border-ink p-4 rounded-[4px] text-ink font-mono-cta text-xs flex justify-between items-center gap-3 animate-slide-in ${
            t.type === "success" 
              ? "border-green shadow-[4px_4px_0px_var(--color-green-soft)]" 
              : t.type === "error" 
                ? "border-red shadow-[4px_4px_0px_var(--color-red)]" 
                : "shadow-[4px_4px_0px_var(--color-ink)]"
          }`}
        >
          <div className="flex-1 flex gap-2 items-center">
            {t.type === "success" && <span className="w-2 h-2 rounded-full bg-green shrink-0"></span>}
            {t.type === "error" && <span className="w-2 h-2 rounded-full bg-red shrink-0"></span>}
            {t.type === "info" && <span className="w-2 h-2 rounded-full bg-ink shrink-0"></span>}
            <span>{t.message}</span>
          </div>
          <button 
            onClick={() => onDismiss(t.id)} 
            className="text-ink/40 hover:text-red p-0.5 shrink-0 transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};
