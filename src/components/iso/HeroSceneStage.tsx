import Image from 'next/image';

const SLIDES = [
  // Photos: Unsplash License (unsplash.com/photos/A-b2nPSSK6E, eVWWr6nmDf8, VHmBX7FnXw0)
  {
    src: '/images/hero-tecnico-diagnostico.webp',
    alt: 'Técnico inspecionando racks de servidores com uma ferramenta de diagnóstico portátil',
  },
  {
    src: '/images/hero-fibra-switch.webp',
    alt: 'Cabos de fibra óptica identificados e conectados a switches em rack',
  },
  {
    src: '/images/hero-storage-backup.webp',
    alt: 'Servidor de armazenamento com discos e LEDs de atividade para backup',
  },
];
const SLIDE_SECONDS = 6;

export function HeroSceneStage() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Crossfading documentary photographs (CSS-only, see .hero-slide in globals.css) */}
      <div className="absolute inset-0">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.src}
            className="hero-slide absolute inset-0"
            // negative offset so slide 1 is already fully visible on first paint
            style={{ animationDelay: `${i * SLIDE_SECONDS - 1.2}s` }}
          >
            <Image
              src={slide.src}
              alt={i === 0 ? slide.alt : ''}
              fill
              priority={i === 0}
              sizes="100vw"
              className="object-cover object-[72%_center] lg:object-right"
            />
          </div>
        ))}
      </div>

      {/* Unified decorative overlay: eased daylight veil + subtle 3D vector hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ perspective: '1200px' }}
      >
        {/* Mobile: text over image needs a near-solid veil, easing out toward the bottom */}
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.97)_0%,rgba(255,255,255,0.93)_45%,rgba(255,255,255,0.80)_70%,rgba(255,255,255,0.55)_100%)] lg:hidden" />
        {/* Desktop: eased multi-stop fade (avoids the hard band); copy zone stays clean, photo stays vivid on the right */}
        <div className="absolute inset-0 hidden lg:block bg-[linear-gradient(90deg,#ffffff_0%,#ffffff_30%,rgba(255,255,255,0.97)_36%,rgba(255,255,255,0.90)_42%,rgba(255,255,255,0.76)_48%,rgba(255,255,255,0.56)_54%,rgba(255,255,255,0.36)_60%,rgba(255,255,255,0.18)_67%,rgba(255,255,255,0.06)_75%,rgba(255,255,255,0)_84%)]" />
        {/* Soft brand tint so the photos share one color temperature */}
        <div className="absolute inset-0 hidden lg:block bg-[radial-gradient(120%_90%_at_100%_50%,rgba(11,79,108,0)_40%,rgba(11,79,108,0.12)_100%)]" />

        <div
          className="relative h-full w-full"
          style={{ transformStyle: 'preserve-3d', transform: 'rotateX(2deg) rotateY(-2deg)' }}
        >
          <svg
            viewBox="0 0 1440 800"
            preserveAspectRatio="none"
            className="h-full w-full opacity-45"
            focusable="false"
          >
            <defs>
              <linearGradient id="hero-bg-trace" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0B4F6C" stopOpacity="0" />
                <stop offset="60%" stopColor="#0EA5E9" stopOpacity="0.35" />
                <stop offset="100%" stopColor="#0B4F6C" stopOpacity="0.18" />
              </linearGradient>
            </defs>
            <path
              d="M 520 740 L 1380 740"
              fill="none"
              stroke="url(#hero-bg-trace)"
              strokeWidth="1.5"
              className="iso-packet"
            />
            <circle cx="1360" cy="740" r="3" fill="#0EA5E9" className="iso-led" />
          </svg>
        </div>
      </div>
    </div>
  );
}
