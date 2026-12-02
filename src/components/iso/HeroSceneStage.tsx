import Image from 'next/image';

export function HeroSceneStage() {
  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {/* Full-bleed documentary background photograph */}
      <Image
        src="/images/hero-rack-engenharia.webp"
        alt="Rack corporativo aberto com servidores GNU/Linux, cabeamento azul estruturado e notebook conectado em ambiente técnico"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_center] lg:object-right"
      />

      {/* Unified decorative overlay: directional daylight veil + subtle 3D vector hairline */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ perspective: '1200px' }}
      >
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.96)_0%,rgba(255,255,255,0.92)_56%,rgba(248,250,252,0.58)_100%)] lg:bg-[linear-gradient(90deg,rgba(255,255,255,0.98)_0%,rgba(255,255,255,0.95)_38%,rgba(248,250,252,0.72)_56%,rgba(248,250,252,0.14)_82%,rgba(15,23,42,0.04)_100%)]" />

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
