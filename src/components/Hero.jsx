export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center px-6 overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/6 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-900/5 rounded-full blur-3xl pointer-events-none" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative mx-auto max-w-7xl w-full pt-28 pb-16">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left content */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/5 px-4 py-1.5 mb-8 animate-fade-up anim-delay-1">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
              <span className="text-blue-300 text-xs font-mono tracking-widest uppercase">
                Software Development Intern
              </span>
            </div>

            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-extrabold leading-[0.95] tracking-tight text-white animate-fade-up anim-delay-2">
              Laxman
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-blue-500">
                Neupane
              </span>
            </h1>

            <p className="mt-8 text-base leading-8 text-gray-400 max-w-lg animate-fade-up anim-delay-3">
              B.Tech Ed IT student focused on{' '}
              <span className="text-white font-medium">React</span> and{' '}
              <span className="text-white font-medium">ASP.NET Core</span> —
              building real things while learning every day.
            </p>

            <div className="mt-10 flex flex-wrap gap-4 animate-fade-up anim-delay-4">
              <a
                href="#projects"
                className="rounded-2xl bg-blue-500 hover:bg-blue-400 px-6 py-3 font-semibold text-white text-sm transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="https://github.com/TheRealLaxman"
                target="_blank"
                rel="noreferrer"
                className="rounded-2xl border border-white/10 hover:border-white/30 bg-white/3 hover:bg-white/8 px-6 py-3 font-semibold text-white text-sm transition-all duration-300 hover:-translate-y-0.5"
              >
                GitHub ↗
              </a>
            </div>

            {/* Stats */}
            <div className="mt-14 flex gap-10 animate-fade-up anim-delay-5">
              {[
                { value: '2+', label: 'Projects Built' },
                { value: '10+', label: 'Technologies' },
                { value: '∞', label: 'Learning Mode' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="text-2xl font-bold text-white font-mono">{value}</div>
                  <div className="text-xs text-gray-500 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right card */}
          <div className="animate-float">
            <div className="animated-border rounded-3xl p-8 bg-[#0a0a10]">
              <div className="mb-6 flex items-center justify-between">
                <span className="text-xs font-mono text-gray-500 tracking-widest uppercase">Stack</span>
                <div className="flex gap-1.5">
                  <div className="h-2.5 w-2.5 rounded-full bg-red-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/60" />
                  <div className="h-2.5 w-2.5 rounded-full bg-green-500/60" />
                </div>
              </div>

              <div className="space-y-4 font-mono text-sm">
                {[
                  { label: 'Frontend', value: 'React + Tailwind CSS', color: 'text-blue-400' },
                  { label: 'Backend', value: 'ASP.NET Core Web API', color: 'text-purple-400' },
                  { label: 'Language', value: 'JavaScript + C#', color: 'text-emerald-400' },
                  { label: 'Database', value: 'SQL + EF Core', color: 'text-orange-400' },
                  { label: 'Tools', value: 'Git + Postman', color: 'text-pink-400' },
                ].map(({ label, value, color }) => (
                  <div key={label} className="flex items-center justify-between group">
                    <span className="text-gray-600 group-hover:text-gray-400 transition-colors">{label}:</span>
                    <span className={`${color} font-medium`}>{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-white/5">
                <div className="text-xs font-mono text-gray-600 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Currently interning @ SolveeTech Solutions
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in anim-delay-5">
          <span className="text-gray-600 text-xs font-mono tracking-widest">SCROLL</span>
          <div className="h-10 w-px bg-gradient-to-b from-gray-600 to-transparent" />
        </div>
      </div>
    </section>
  );
}
