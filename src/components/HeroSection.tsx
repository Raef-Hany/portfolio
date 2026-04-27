import { profile } from '@content/profile'

export default function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col">
      {/* Strong centered scrim — keeps the headline readable on any frame */}
      <div className="hero-scrim" />

      {/* Hero content */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-[90px] flex-1 mt-16">
        <p className="text-xs text-white/85 uppercase tracking-[0.25em] mb-10 animate-fade-rise">
          {profile.location}
        </p>

        <h1
          className="text-5xl sm:text-7xl md:text-8xl font-normal max-w-7xl text-white animate-fade-rise"
          style={{
            fontFamily: "'Instrument Serif', serif",
            lineHeight: '0.95',
            letterSpacing: '-2.46px',
          }}
        >
          Building the systems that{' '}
          <em className="not-italic text-white/65">turn data</em>
          {' '}into{' '}
          <em className="not-italic text-white/65">products that ship.</em>
        </h1>

        <p className="text-white/85 text-base sm:text-lg max-w-2xl mt-8 leading-relaxed animate-fade-rise-delay">
          {profile.subheadline}
        </p>

        <a
          href="#work"
          className="liquid-glass rounded-full px-14 py-5 text-base text-white mt-12 hover:scale-[1.03] transition-transform duration-200 cursor-pointer animate-fade-rise-delay-2"
        >
          Explore Work
        </a>
      </div>

      {/* Scroll cue */}
      <div className="relative z-10 flex justify-center pb-10 animate-fade-rise-delay-3">
        <div className="flex flex-col items-center gap-2">
          <span className="text-xs text-white/70 uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-white/50 to-transparent" />
        </div>
      </div>
    </section>
  )
}
