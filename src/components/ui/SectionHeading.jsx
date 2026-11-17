export function SectionHeading({ index, label, meta, className = '' }) {
  return (
    <div
      className={`flex items-center justify-between gap-6 border-t border-white/10 pt-5 ${className}`}
    >
      <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-white/45">
        <span className="text-accent">{index}</span>
        <span aria-hidden="true" className="h-px w-8 bg-white/15" />
        <span>{label}</span>
      </div>

      {meta ? (
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-white/30 sm:block">
          {meta}
        </span>
      ) : null}
    </div>
  );
}
