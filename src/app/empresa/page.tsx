import type { Metadata } from 'next';
import Image from 'next/image';
import { ArrowUpRight, Check, Quote } from 'lucide-react';
import { TimelineTrack } from '@/components/empresa/TimelineTrack';
import { Card, Chip, CtaBlock, PageHero, Section } from '@/components/ui/primitives';
import {
  CRIANCAS_HACKERS,
  OPEN_SOURCE,
  SOCIAL_PROJECTS,
  TIMELINE,
  WHATSAPP,
} from '@/lib/data/content';

export const metadata: Metadata = {
  title: 'Empresa',
  description:
    'Fundada em 1º de março de 2007 em Lauro de Freitas (BA), a CPU House une consultoria próxima em TI, raízes no software livre e projetos sociais.',
  alternates: { canonical: '/empresa' },
};

export default function EmpresaPage() {
  return (
    <>
      <PageHero
        title="Nossa história"
        subtitle="Nascemos em 2007 na Bahia e crescemos ao lado dos nossos clientes, unindo engenharia em software livre, formação de pessoas e responsabilidade social."
      />

      <Section>
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <figure className="card-surface flex flex-col justify-center rounded-3xl border border-border bg-surface p-8 sm:p-10 lg:col-span-6 2xl:p-12">
            <Quote
              className="h-8 w-8 text-brand/30"
              strokeWidth={1.5}
              aria-hidden="true"
            />
            <blockquote className="mt-5 font-display text-2xl font-semibold leading-snug tracking-tight text-foreground sm:text-3xl 2xl:text-[34px]">
              “Um líder deve incentivar, motivar e sempre acreditar em seus liderados. Dessa forma
              não teremos um grande líder e sim uma grande equipe formada por líderes.”
            </blockquote>
            <figcaption className="mt-6 text-sm 2xl:text-base font-medium text-muted-foreground">
              Princípio que guia a formação técnica e o atendimento na CPU House desde o início.
            </figcaption>
          </figure>

          <div className="overflow-hidden rounded-3xl border border-border lg:col-span-6">
            <Image
              src="/images/servicos-datacenter.webp"
              alt="Infraestrutura corporativa de servidores gerenciada com padrões open source pela CPU House"
              width={1280}
              height={714}
              priority
              sizes="(max-width: 1024px) 92vw, (max-width: 1800px) 660px, 820px"
              className="block h-full min-h-[260px] w-full object-cover object-center"
            />
          </div>
        </div>
      </Section>

      <Section
        tone="alt"
        title="De loja de informática em 2007 a operação corporativa e em nuvem"
        intro="Nossa trajetória acompanhou a evolução real das empresas que atendemos: saímos do balcão de equipamentos para assumir a gestão completa de redes, servidores e serviços em nuvem."
      >
        <TimelineTrack items={TIMELINE} />
      </Section>

      <Section
        title="Raízes reais na comunidade Open Source"
        intro="Não usamos software livre apenas como discurso comercial. Participamos ativamente de associações, eventos e projetos comunitários representados pelo nosso fundador Cristiano Furtado."
      >
        <div className="flex flex-wrap gap-3">
          {OPEN_SOURCE.map((item) =>
            item === 'Suporte Linux' ? (
              <a
                key={item}
                href="https://www.facebook.com/suportelinux/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-brand/30 bg-surface-tint px-3.5 py-1.5 font-mono text-xs 2xl:text-[13px] font-medium text-brand-ink transition-colors hover:bg-brand hover:text-brand-foreground"
              >
                {item}
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
              </a>
            ) : (
              <Chip key={item}>{item}</Chip>
            )
          )}
        </div>
      </Section>

      <Section
        tone="alt"
        eyebrow="Projetos Sociais"
        title="Tecnologia aberta também serve para abrir portas"
        intro="Sempre fizemos questão de devolver conhecimento para a comunidade por meio de oficinas educativas, inclusão digital e projetos de extensão universitária."
      >
        <div className="grid gap-6 lg:grid-cols-3 2xl:gap-8">
          <div className="lg:col-span-2">
            <Card className="h-full">
              <span className="text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-brand-ink">
                Iniciativa em destaque
              </span>
              <h3 className="mt-2 text-2xl 2xl:text-3xl font-bold text-foreground">
                Crianças Hackers
              </h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Oficina em que crianças desmontam equipamentos reais, entendem como as coisas
                funcionam por dentro e criam novos objetos tecnológicos — despertando curiosidade
                científica desde cedo na Bahia.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {CRIANCAS_HACKERS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl border border-border bg-background px-4 py-3 text-sm 2xl:text-[15px] font-semibold text-brand-ink transition-colors hover:border-brand/40 hover:bg-surface-tint"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
          <div>
            <Card className="h-full">
              <h3 className="text-lg 2xl:text-xl font-bold text-foreground">Outras ações apoiadas</h3>
              <p className="mt-2 text-sm text-muted-foreground">
                Programas culturais, educacionais e de acesso público ao conhecimento:
              </p>
              <ul className="mt-5 space-y-3">
                {['Projeto Casa Brasil', ...SOCIAL_PROJECTS].map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-foreground">
                    <Check
                      className="mt-1 h-4 w-4 shrink-0 text-brand-ink"
                      strokeWidth={2}
                      aria-hidden="true"
                    />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </Section>

      <CtaBlock
        title="Quer conhecer de perto como trabalhamos?"
        text="Chame nossa equipe no WhatsApp ou venha tomar um café conosco em Lauro de Freitas para conversarmos sobre a TI da sua empresa."
        href={WHATSAPP}
      />
    </>
  );
}
