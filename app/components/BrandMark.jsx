export const BrandMark = ({ className = "" }) => (
  <div className={`grid grid-cols-2 gap-[3px] w-9 h-9 border-2 border-ink p-[3px] bg-ink rounded-[4px] -rotate-4 shadow-sm shrink-0 ${className}`}>
    <div className="bg-ivory rounded-[2px]"></div>
    <div className="bg-red rounded-[2px]"></div>
    <div className="bg-green-soft rounded-[2px]"></div>
    <div className="bg-ivory rounded-[2px]"></div>
  </div>
);
