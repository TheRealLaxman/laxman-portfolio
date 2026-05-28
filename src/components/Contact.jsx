import { contact } from '../data/portfolioData';

export function Contact() {
  return (
    <section id="contact" className="px-6 py-28 relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl relative">
        <p className="mb-4 text-xs font-mono uppercase tracking-[0.3em] text-blue-400 text-center">
          05 / Contact
        </p>

        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-bold text-white leading-tight mb-6">
            Let's build
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-400">
              something together
            </span>
          </h2>
          <p className="text-gray-400 text-base leading-8 max-w-xl mx-auto">
            Open to collaboration, internship opportunities, and connecting with
            other developers. Don't hesitate to reach out.
          </p>
        </div>

        {/* Contact card */}
        <div className="animated-border rounded-3xl p-8 sm:p-12 bg-[#0a0a10] text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/5 px-4 py-2 mb-8">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-300 text-sm font-mono">Available for opportunities</span>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={`mailto:${contact.email}`}
              className="w-full sm:w-auto rounded-2xl bg-blue-500 hover:bg-blue-400 px-8 py-3.5 font-semibold text-white text-sm transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/25 hover:-translate-y-0.5"
            >
              Email Me
            </a>
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto rounded-2xl border border-white/10 hover:border-white/25 bg-white/3 hover:bg-white/8 px-8 py-3.5 font-semibold text-white text-sm transition-all duration-300 hover:-translate-y-0.5"
            >
              GitHub ↗
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto rounded-2xl border border-white/10 hover:border-blue-400/30 bg-white/3 hover:bg-blue-400/5 px-8 py-3.5 font-semibold text-white text-sm transition-all duration-300 hover:-translate-y-0.5"
            >
              LinkedIn ↗
            </a>
          </div>

          <div className="mt-10 pt-8 border-t border-white/5">
            <p className="text-gray-600 text-xs font-mono">{contact.email}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
