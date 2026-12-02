import type { Metadata } from 'next';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import {
  ButtonLink,
  CtaBlock,
  IconBadge,
  PageHero,
  Section,
} from '@/components/ui/primitives';
import { SERVICES, WHATSAPP } from '@/lib/data/content';

export const metadata: Metadata = {
  title: 'Serviços',
  description:
    'Conectividade, segurança de rede, servidores Linux, suporte pró-ativo com inventário, treinamento e estratégia de backup corporativo.',
  alternates: { canonical: '/servicos' },
};

export default function ServicosPage() {
  return (
    <>
      <PageHero
        title="Da passagem do cabo ao servidor rodando sem sustos"
        subtitle="Assumimos tanto a organização inicial da sua infraestrutura quanto o acompanhamento preventivo mês a mês, para você não depender de chamados de urgência."
      />

      <Section tone="alt" className="border-b border-border !py-12 md:!py-16 2xl:!py-20">
        <div className="grid items-stretch overflow-hidden rounded-3xl border border-border bg-surface shadow-xs lg:grid-cols-12">
          <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6 lg:p-12 2xl:p-14">
            <h2 className="heading-sub font-bold text-foreground">
              Ambiente documentado, padronizado e sob acompanhamento real
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Quando entramos em uma empresa, nosso primeiro passo é mapear o que já existe: estado
              físico dos equipamentos, licenças, permissões de rede e pontos únicos de falha. A
              partir daí, padronizamos servidores GNU/Linux e rotinas preventivas claras.
            </p>
            <ul className="mt-6 space-y-3 text-sm 2xl:text-base font-medium text-foreground">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" />
                <span>Documentação completa de servidores, escopos IP e ativos</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-ink" aria-hidden="true" />
                <span>Menos paradas imprevistas e economia direta com licenciamento</span>
              </li>
            </ul>
          </div>
          <div className="min-h-[260px] overflow-hidden border-t border-border bg-slate-100 sm:min-h-[320px] lg:col-span-6 lg:min-h-full lg:border-t-0 lg:border-l">
            <Image
              src="/images/servicos-datacenter.webp"
              alt="Racks de servidores corporativos com cabeamento estruturado azul em ambiente técnico climatizado"
              width={1280}
              height={714}
              priority
              sizes="(max-width: 1024px) 100vw, (max-width: 1800px) 680px, 840px"
              className="h-full w-full object-cover object-center"
            />
          </div>
        </div>
      </Section>

      <Section
        title="Frentes de atuação técnica"
        intro="Cada serviço pode ser contratado como projeto pontual de reestruturação ou integrado ao nosso acompanhamento contínuo."
      >
        <div className="divide-y divide-border rounded-3xl border border-border bg-surface">
          {SERVICES.map((s) => (
            <div
              key={s.id}
              id={s.id}
              className="scroll-mt-28 grid gap-6 p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10 2xl:p-10"
            >
              <div className="flex items-start gap-4 lg:col-span-4">
                <IconBadge>
                  <s.icon className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </IconBadge>
                <div>
                  <h3 className="text-xl 2xl:text-2xl font-bold text-foreground">{s.title}</h3>
                  <p className="mt-1 text-sm font-medium text-brand-ink">{s.deliverable}</p>
                </div>
              </div>

              <p className="leading-relaxed text-muted-foreground lg:col-span-5">
                {s.long}
              </p>

              <div className="lg:col-span-3 lg:text-right">
                {s.href.startsWith('/servicos#') ? (
                  <ButtonLink href={WHATSAPP} external variant="link">
                    Conversar com a equipe
                  </ButtonLink>
                ) : (
                  <ButtonLink href={s.href} variant="link" arrow>
                    Ver como funciona
                  </ButtonLink>
                )}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <CtaBlock
        title="Precisa organizar a rede ou revisar seus servidores?"
        text="Fale direto com nosso time técnico pelo WhatsApp. Entendemos o seu cenário atual e propomos um plano claro de execução."
        href={WHATSAPP}
      />
    </>
  );
}
