import { experience } from '../data/portfolioData';

export function Experience() {
  return (
    <section id="experience" className="px-6 py-28 relative">
      <div className="absolute right-1/4 top-1/3 w-72 h-72 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-6xl relative">
        <p className="mb-4 text-xs font-mono uppercase tracking-[0.3em] text-blue-400">
          03 / Experience
        </p>

        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-16 leading-tight">
          Where I've
          <br />
          <span className="text-gray-500">worked</span>
        </h2>

        <div className="space-y-6">
          {experience.map((exp, i) => (
            <div key={i} className="group">
              <div className="rounded-3xl border border-white/8 bg-white/[0.02] p-8 hover:bg-white/[0.04] hover:border-white/12 transition-all duration-300">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-8">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.company}</h3>
                    <p className="text-blue-400 font-mono text-sm mt-1">{exp.role}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-emerald-300 text-xs font-mono">{exp.period}</span>
                    </div>
                    <div className="text-gray-500 text-xs font-mono mt-2 text-right">{exp.location}</div>
                  </div>
                </div>

                <ul className="space-y-3">
                  {exp.points.map((point, j) => (
                    <li key={j} className="flex items-start gap-3 text-gray-400 text-sm leading-6">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-400/60 flex-shrink-0" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Timeline decoration */}
        <div className="mt-12 flex items-center gap-6">
          <div className="h-px flex-1 bg-gradient-to-r from-white/10 to-transparent" />
          <span className="text-gray-600 text-xs font-mono">More to come</span>
          <div className="h-px flex-1 bg-gradient-to-l from-white/10 to-transparent" />
        </div>
      </div>
    </section>
  );
}
