function BrowserChrome() {
  return (
    <div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3">
      <span className="h-1.5 w-1.5 rounded-full bg-white/25" />
      <span className="h-1.5 w-1.5 rounded-full bg-white/15" />
      <span className="h-1.5 w-1.5 rounded-full bg-white/10" />
      <span className="ml-2 h-4 flex-1 rounded-sm border border-white/5 bg-white/[0.03]" />
    </div>
  );
}

function CommerceArt({ accent }) {
  return (
    <div className="absolute inset-x-[7%] bottom-[-6%] top-[10%] overflow-hidden rounded-t-md border border-white/10 bg-ink-950/85 shadow-2xl shadow-black/50 backdrop-blur-sm transition-transform duration-700 group-hover:-translate-y-1">
      <BrowserChrome />

      <div className="p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <div className="h-1.5 w-16 rounded-full bg-white/30" />
          <div className="flex gap-1">
            <span className="h-1 w-5 rounded-full bg-white/10" />
            <span className="h-1 w-5 rounded-full bg-white/10" />
            <span className="h-1 w-5 rounded-full bg-white/10" />
          </div>
        </div>

        <div
          className="relative mt-3 h-24 overflow-hidden rounded-sm border border-white/10 sm:h-28"
          style={{
            background: `linear-gradient(130deg, ${accent}55, transparent 58%), radial-gradient(circle at 78% 24%, ${accent}40, transparent 52%)`,
          }}
        >
          <div className="absolute bottom-3 left-3 space-y-1.5">
            <div className="h-2 w-20 rounded-full bg-white/70" />
            <div className="h-1 w-12 rounded-full bg-white/25" />
          </div>
          <div
            className="absolute right-4 top-4 h-14 w-14 rounded-full border border-white/25"
            style={{ boxShadow: `0 0 40px ${accent}44` }}
          />
          <span
            className="absolute right-3 bottom-3 rounded-full px-2 py-0.5 font-mono text-[7px] uppercase tracking-widest text-ink-950"
            style={{ background: accent }}
          >
            New drop
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.025]"
            >
              <div
                className="h-10"
                style={{
                  background:
                    item === 1
                      ? `linear-gradient(160deg, ${accent}38, transparent)`
                      : 'linear-gradient(160deg, rgba(255,255,255,0.08), transparent)',
                }}
              />
              <div className="space-y-1 p-1.5">
                <div className="h-1 w-3/4 rounded-full bg-white/20" />
                <div className="h-1 w-1/3 rounded-full bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ApiArt({ accent }) {
  const rows = [
    { method: 'GET', path: '/api/products', status: '200' },
    { method: 'POST', path: '/api/cart', status: '201' },
    { method: 'PUT', path: '/api/orders/42', status: '200' },
  ];

  return (
    <div className="absolute inset-x-[7%] bottom-[-6%] top-[10%] overflow-hidden rounded-t-md border border-white/10 bg-ink-950/90 shadow-2xl shadow-black/50 backdrop-blur-sm transition-transform duration-700 group-hover:-translate-y-1">
      <div className="flex h-8 items-center gap-2 border-b border-white/10 px-3">
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: accent, boxShadow: `0 0 12px ${accent}` }}
        />
        <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-white/35">
          api.playground
        </span>
        <span className="ml-auto rounded-sm border border-white/10 px-1.5 py-0.5 font-mono text-[7px] text-white/30">
          POSTMAN
        </span>
      </div>

      <div className="space-y-2 p-3 sm:p-4">
        {rows.map((row) => (
          <div
            key={row.path}
            className="flex items-center gap-2 rounded-sm border border-white/[0.08] bg-white/[0.02] px-2 py-1.5"
          >
            <span
              className="rounded-sm px-1.5 py-0.5 font-mono text-[7px] font-semibold text-ink-950"
              style={{ background: accent }}
            >
              {row.method}
            </span>
            <span className="truncate font-mono text-[9px] text-white/55">
              {row.path}
            </span>
            <span className="ml-auto font-mono text-[8px] text-emerald-400/80">
              {row.status}
            </span>
          </div>
        ))}

        <div className="mt-3 rounded-sm border border-white/[0.08] bg-white/[0.02] p-2.5">
          <div className="mb-2 flex items-center gap-2">
            <span className="h-1 w-8 rounded-full bg-white/20" />
            <span className="h-1 w-12 rounded-full bg-white/10" />
          </div>
          <div className="space-y-1.5 font-mono text-[8px] leading-relaxed">
            <div className="text-white/25">{'{'}</div>
            <div className="pl-3 text-white/40">
              <span style={{ color: accent }}>"id"</span>: 42,
            </div>
            <div className="pl-3 text-white/40">
              <span style={{ color: accent }}>"status"</span>:{' '}
              <span className="text-emerald-400/80">"active"</span>,
            </div>
            <div className="pl-3 text-white/40">
              <span style={{ color: accent }}>"items"</span>: 3
            </div>
            <div className="text-white/25">{'}'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function DesignArt({ accent, label = 'aadarshkhanal.com.np', tag = 'Portfolio / 2026' }) {
  return (
    <div className="absolute inset-x-[6%] bottom-[-6%] top-[9%] overflow-hidden rounded-t-md border border-white/10 bg-ink-950/90 shadow-2xl shadow-black/50 backdrop-blur-sm transition-transform duration-700 group-hover:-translate-y-1">
      <div className="flex h-8 items-center gap-2 border-b border-white/10 px-3">
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ background: accent, boxShadow: `0 0 12px ${accent}` }}
        />
        <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/35">
          {label}
        </span>
        <span
          className="ml-auto rounded-sm px-1.5 py-0.5 font-mono text-[7px] font-semibold uppercase tracking-[0.14em] text-ink-950"
          style={{ background: accent }}
        >
          Live
        </span>
      </div>

      <div className="p-3 sm:p-4">
        <div className="flex items-center justify-between">
          <span className="font-display text-sm font-semibold tracking-[-0.03em] text-paper">
            AK<span style={{ color: accent }}>.</span>
          </span>
          <div className="flex gap-1.5 font-mono text-[7px] uppercase tracking-[0.16em] text-white/35">
            <span>Work</span>
            <span>About</span>
            <span>Contact</span>
          </div>
        </div>

        <div
          className="relative mt-3 overflow-hidden border border-white/10 px-3 py-3"
          style={{
            background: `radial-gradient(circle at 82% 20%, ${accent}30, transparent 54%), linear-gradient(145deg, rgba(255,255,255,0.03), transparent)`,
          }}
        >
          <span className="block font-display text-[clamp(1.35rem,4.5vw,2.5rem)] font-semibold uppercase leading-[0.8] tracking-[-0.04em] text-paper">
            Design
            <br />
            <span style={{ color: accent }}>that</span>
            <br />
            clicks.
          </span>

          <div
            className="absolute right-3 top-3 h-10 w-10 rounded-full border"
            style={{
              borderColor: `${accent}88`,
              boxShadow: `0 0 30px ${accent}33`,
            }}
          />

          <span className="absolute bottom-2 right-2 font-mono text-[7px] uppercase tracking-[0.18em] text-white/35">
            {tag}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-2">
          {[0, 1, 2].map((item) => (
            <div
              key={item}
              className="overflow-hidden rounded-sm border border-white/[0.08] bg-white/[0.025]"
            >
              <div
                className="h-8"
                style={{
                  background:
                    item === 1
                      ? `linear-gradient(150deg, ${accent}55, transparent)`
                      : 'linear-gradient(150deg, rgba(255,255,255,0.09), transparent)',
                }}
              />
              <div className="space-y-1 p-1.5">
                <div className="h-1 w-3/4 rounded-full bg-white/20" />
                <div className="h-1 w-1/2 rounded-full bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function PortfolioArt({ accent }) {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            'linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
      />

      <div
        className="absolute -right-10 -top-10 h-44 w-44 rounded-full blur-3xl"
        style={{ background: `${accent}33` }}
      />

      <div className="absolute inset-x-[8%] inset-y-[12%] border border-white/10">
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
          <span className="font-mono text-[7px] uppercase tracking-[0.24em] text-white/35">
            Index
          </span>
          <span className="font-mono text-[7px] uppercase tracking-[0.24em] text-white/35">
            2026
          </span>
        </div>

        <div className="relative flex h-[calc(100%-29px)] flex-col justify-center px-4">
          <span
            className="font-display text-[clamp(1.6rem,5vw,3.4rem)] font-semibold leading-[0.82] tracking-[-0.05em] text-transparent"
            style={{ WebkitTextStroke: `1px ${accent}bb` }}
          >
            PORT
            <br />
            FOLIO
          </span>

          <div className="mt-3 flex items-center gap-2">
            <span className="h-px w-8" style={{ background: accent }} />
            <span className="font-mono text-[7px] uppercase tracking-[0.2em] text-white/35">
              Scroll driven
            </span>
          </div>

          <div className="absolute right-2 top-1/2 flex -translate-y-1/2 flex-col gap-1">
            {[0, 1, 2, 3, 4].map((item) => (
              <span
                key={item}
                className="block w-px"
                style={{
                  height: item === 1 ? 18 : 8,
                  background: item === 1 ? accent : 'rgba(255,255,255,0.15)',
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProjectVisual({
  variant = 'commerce',
  accent = '#6ea8ff',
  label,
  tag,
}) {
  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(circle at 22% 12%, ${accent}2e, transparent 55%), linear-gradient(145deg, #0d0d14, #07070a)`,
      }}
    >
      {variant === 'design' ? (
        <DesignArt accent={accent} label={label} tag={tag} />
      ) : variant === 'api' ? (
        <ApiArt accent={accent} />
      ) : variant === 'portfolio' ? (
        <PortfolioArt accent={accent} />
      ) : (
        <CommerceArt accent={accent} />
      )}
    </div>
  );
}
