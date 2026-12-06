export default function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
        <p
          className="text-sm text-muted-foreground"
          style={{ fontFamily: "'Instrument Serif', serif" }}
        >
          Raef<sup className="text-xs align-super">®</sup>
        </p>
        <p className="text-xs text-muted-foreground">
          {new Date().getFullYear()} Raef Hany, AI Engineer. Cairo, Egypt. Built with React + Vite.
        </p>
        <a href="#home" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
          Back to top
        </a>
      </div>
    </footer>
  )
}
