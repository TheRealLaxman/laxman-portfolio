export function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-10">
      <div className="mx-auto max-w-7xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-xs font-bold font-mono">
            LN
          </div>
          <span className="text-gray-500 text-sm font-mono">Laxman Neupane</span>
        </div>
        <p className="text-gray-600 text-xs font-mono">
          © 2026 · Built with React & Tailwind CSS · Kathmandu, Nepal 🇳🇵
        </p>
        <div className="flex gap-4">
          {[
            { label: 'GH', href: 'https://github.com/TheRealLaxman' },
            { label: 'LI', href: 'https://www.linkedin.com/in/laxman-neupane-08931b27a/' },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              className="text-gray-600 hover:text-white font-mono text-xs transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
