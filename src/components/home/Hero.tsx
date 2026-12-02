import { ArrowRight } from 'lucide-react';
import { HeroScene } from '@/components/iso/HeroScene';
import { ButtonLink } from '@/components/ui/primitives';
import { WHATSAPP } from '@/lib/data/content';

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-var(--nav-h))] items-center overflow-hidden bg-[linear-gradient(118deg,#061A2E_0%,#0A2D57_42%,#1350B8_100%)] text-white">
      {/* Decorative blueprint grid + glow behind the isometric scene */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_70%_at_70%_50%,#000_30%,transparent_100%)]"
      />
      <div
        className="pointer-events-none absolute right-[-10%] top-1/2 h-[70%] w-[60%] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(56,189,248,0.32),transparent)] blur-2xl"
      />

      <div className="site-container relative z-10 grid items-center gap-10 py-14 lg:grid-cols-[1.05fr_1fr] lg:py-20 2xl:py-24">
        <div className="max-w-[38rem] 2xl:max-w-[46rem]">
          <p className="font-mono text-xs 2xl:text-[13px] font-medium uppercase tracking-[0.07em] text-sky-200">
            CONSULTORIA E SOLUÇÕES EM TI · DESDE 2007
          </p>

          <h1 className="heading-hero mt-4 font-bold text-white">
            Auditamos, implantamos e mantemos toda a TI da sua empresa.
          </h1>

          <p className="text-lead mt-4 max-w-[46ch] text-white/80">
            Servidores Linux, segurança, backup adequado à LGPD e manutenção preventiva desde 2007.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href={WHATSAPP} external variant="onDark">
              Agendar consultoria
            </ButtonLink>
            <a
              href="#solucoes"
              className="group inline-flex items-center gap-2 rounded-md text-base 2xl:text-[17px] font-semibold text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Conhecer soluções
              <ArrowRight
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <HeroScene />
      </div>
    </section>
  );
}
