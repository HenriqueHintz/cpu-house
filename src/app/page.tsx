import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Hero } from '@/components/home/Hero';
import { SolutionsShowcase } from '@/components/home/SolutionsShowcase';
import { CountUp } from '@/components/ui/CountUp';
import {
  ButtonLink,
  CtaBlock,
  Section,
  TeamCard,
} from '@/components/ui/primitives';
import { COMPANY } from '@/lib/data/company';
import { SERVICES, STATS, TEAM, WHATSAPP } from '@/lib/data/content';

export const metadata: Metadata = {
  title: 'CPU House — Consultoria e Soluções em TI',
  description: COMPANY.shortDescription,
  alternates: { canonical: '/' },
};

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Cena 2: Serviços Compactos + Faixa Preventiva */}
      <section id="servicos" className="bg-background-alt py-12 md:py-16 2xl:py-20">
        <div className="site-container">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between md:mb-9">
            <div>
              <h2 className="heading-section font-bold text-foreground">
                O que cuidamos na sua TI
              </h2>
              <p className="mt-1.5 text-base 2xl:text-lg text-muted-foreground">
                Da rede física aos servidores, segurança e backups diários.
              </p>
            </div>
            <ButtonLink href="/servicos" variant="link" arrow>
              Todos os serviços
            </ButtonLink>
          </div>

          <div className="card-surface overflow-hidden rounded-2xl border border-border bg-surface sm:grid sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, idx) => {
              const borderClasses = [
                'border-b border-border',
                idx === SERVICES.length - 1 ? 'border-b-0' : '',
                idx >= 4 ? 'sm:border-b-0' : '',
                idx >= 3 ? 'lg:border-b-0' : 'lg:border-b',
                idx % 2 === 0 ? 'sm:border-r lg:border-r-0' : '',
                idx % 3 !== 2 ? 'lg:border-r lg:border-border' : '',
              ]
                .filter(Boolean)
                .join(' ');

              return (
                <Link
                  key={s.id}
                  href={s.href}
                  className={`group flex flex-col justify-between p-5 transition-colors duration-150 hover:bg-surface-tint/55 2xl:p-6 ${borderClasses}`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-9 w-9 2xl:h-10 2xl:w-10 shrink-0 items-center justify-center rounded-lg border border-brand/15 bg-surface-tint text-brand-ink transition-colors duration-150 group-hover:bg-brand group-hover:text-brand-foreground">
                        <s.icon className="h-4 w-4 2xl:h-5 2xl:w-5" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <h3 className="text-base 2xl:text-lg font-bold text-foreground">
                        {s.title}
                      </h3>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-150 group-hover:translate-x-1 group-hover:text-brand-ink"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2.5 text-sm 2xl:text-[15px] leading-snug text-muted-foreground">
                    {s.short}
                  </p>
                </Link>
              );
            })}
          </div>

          {/* Faixa compacta: Preventiva Corporativa */}
          <div className="card-surface mt-6 2xl:mt-8 grid items-stretch overflow-hidden rounded-2xl border border-border bg-surface lg:grid-cols-12">
            <div className="flex flex-col justify-center p-5 sm:p-7 lg:col-span-7 2xl:p-9">
              <h3 className="text-xl sm:text-2xl 2xl:text-[26px] font-bold tracking-tight text-foreground">
                Preventiva Corporativa com inventário online
              </h3>
              <p className="mt-2 max-w-[58ch] text-sm sm:text-base 2xl:text-[17px] leading-relaxed text-muted-foreground">
                Acompanhamos máquinas, licenças e discos em visitas agendadas para corrigir falhas
                antes que virem parada no expediente.
              </p>
              <div className="mt-5">
                <ButtonLink href="/servicos/preventivas" variant="primary" arrow>
                  Conhecer a preventiva
                </ButtonLink>
              </div>
            </div>

            <div className="relative min-h-[200px] overflow-hidden border-t border-border bg-slate-100 sm:min-h-[230px] lg:col-span-5 lg:min-h-[240px] lg:border-t-0 lg:border-l">
              <Image
                src="/images/preventiva-diagnostico.webp"
                alt="Especialista realizando manutenção preventiva e diagnóstico técnico em hardware de servidor corporativo"
                fill
                loading="eager"
                sizes="(max-width: 1024px) 100vw, (max-width: 1800px) 540px, 680px"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Cena 3 (O PICO): Nossas Soluções compacta com rolagem + abas */}
      <SolutionsShowcase />

      {/* Cena 4: Seção de Respiro — Nossa Trajetória construída */}
      <section id="numeros" className="border-b border-border bg-white py-14 md:py-18 2xl:py-22">
        <div className="site-container">
          <h2 className="heading-section font-bold text-foreground">
            Nossa Trajetória construída
          </h2>

          <div className="mt-8 2xl:mt-10 grid gap-8 sm:grid-cols-3 sm:divide-x sm:divide-border sm:gap-0">
            {STATS.map((s, idx) => {
              const srSummary =
                s.to === 2007
                  ? 'Desde 2007'
                  : s.to === 18
                    ? '18+ anos de mercado'
                    : '100% open source';

              return (
                <div
                  key={s.label}
                  className={idx > 0 ? 'sm:pl-10 2xl:pl-14' : 'sm:pr-8'}
                >
                  <p className="font-display text-5xl sm:text-6xl 2xl:text-7xl font-bold tracking-[-0.035em] text-brand-ink tabular-nums">
                    <CountUp to={s.to} suffix={s.suffix} delayMs={idx * 120} />
                  </p>
                  <p className="mt-2.5 text-base 2xl:text-lg font-semibold text-foreground">
                    {srSummary}
                  </p>
                  <p className="mt-0.5 text-sm 2xl:text-[15px] text-muted-foreground">{s.note}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Cena 5: Equipe compacta */}
      <Section
        id="equipe"
        tone="alt"
        title="Quem cuida da sua rede"
        intro="Atendimento direto com os profissionais que projetam, instalam e acompanham seu ambiente."
      >
        <div className="grid gap-4 md:grid-cols-3 2xl:gap-6">
          {TEAM.map((m) => (
            <TeamCard key={m.name} {...m} />
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-border pt-5">
          <ButtonLink href="/empresa" variant="link" arrow>
            Nossa história
          </ButtonLink>
          <ButtonLink href="https://raulhc.cc/Projetos/CriancasHacker" variant="link" external>
            Projeto social: Crianças Hackers
          </ButtonLink>
        </div>
      </Section>

      {/* Cena 6: Fechamento */}
      <CtaBlock
        title="Fale com nossos consultores."
        text="Conte como está sua rede hoje e receba uma avaliação direta pelo WhatsApp."
        href={WHATSAPP}
      />
    </>
  );
}
