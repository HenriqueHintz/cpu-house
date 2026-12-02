import { HeroSceneStage } from '@/components/iso/HeroSceneStage';
import { ButtonLink } from '@/components/ui/primitives';
import { WHATSAPP } from '@/lib/data/content';

export function Hero() {
  return (
    <section className="relative flex min-h-[calc(100svh-var(--nav-h))] items-center overflow-hidden border-b border-border bg-white">
      <HeroSceneStage />

      <div className="site-container relative z-10 py-14 lg:py-20 2xl:py-24">
        <div className="max-w-[38rem] 2xl:max-w-[46rem]">
          <p className="font-mono text-xs 2xl:text-[13px] font-medium uppercase tracking-[0.07em] text-brand-ink">
            CONSULTORIA E SOLUÇÕES EM TI · DESDE 2007
          </p>

          <h1 className="heading-hero mt-4 font-bold text-foreground">
            Auditamos, implantamos e mantemos toda a TI da sua empresa.
          </h1>

          <p className="text-lead mt-4 max-w-[46ch] text-foreground/80">
            Servidores Linux, segurança, backup adequado à LGPD e manutenção preventiva desde 2007.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href={WHATSAPP} external>
              Agendar consultoria
            </ButtonLink>
            <ButtonLink href="#solucoes" variant="link" arrow>
              Conhecer soluções
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
