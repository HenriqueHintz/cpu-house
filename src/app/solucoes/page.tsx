import type { Metadata } from 'next';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';
import {
  ButtonLink,
  Card,
  CardLinkLabel,
  Chip,
  CtaBlock,
  PageHero,
  Section,
} from '@/components/ui/primitives';
import { PRODUCTS, SOLUTIONS, WHATSAPP } from '@/lib/data/content';

export const metadata: Metadata = {
  title: 'Soluções',
  description:
    'Controle de acesso à internet, backup em nuvem adequado à LGPD, gestão municipal com e-Cidade e produtos prontos em software livre.',
  alternates: { canonical: '/solucoes' },
};

export default function SolucoesPage() {
  return (
    <>
      <PageHero
        title="Soluções abertas que se adaptam à realidade da sua operação"
        subtitle="Trabalhamos com ferramentas consolidadas de código aberto para resolver gargalos de segurança, guarda de dados e gestão pública — sem prender sua instituição a contratos engessados de licença."
      />

      <Section>
        <div className="space-y-20 md:space-y-28">
          {SOLUTIONS.map((sol, i) => {
            const isContain = sol.imageFit === 'contain';
            return (
              <article
                key={sol.id}
                id={sol.id}
                className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14 2xl:gap-20"
              >
                <div className={`lg:col-span-6 ${i % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <p className="text-sm 2xl:text-[15px] font-semibold text-brand-ink">{sol.tag}</p>
                  <h2 className="heading-section mt-2 font-bold text-foreground">
                    {sol.title}
                  </h2>
                  <p className="text-lead mt-4 text-muted-foreground">{sol.text}</p>

                  <ul className="mt-6 space-y-2.5">
                    {sol.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm 2xl:text-base text-foreground">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-ink"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {sol.tech && (
                    <div className="mt-6 flex flex-wrap gap-2">
                      {sol.tech.map((t) => (
                        <Chip key={t}>{t}</Chip>
                      ))}
                    </div>
                  )}

                  <div className="mt-8">
                    <ButtonLink
                      href={sol.href}
                      variant="primary"
                      arrow={!sol.external}
                      external={sol.external}
                    >
                      {sol.ctaLabel}
                    </ButtonLink>
                  </div>
                </div>

                <div className={`w-full lg:col-span-6 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div
                    className={`overflow-hidden rounded-2xl border border-border ${
                      isContain ? 'bg-white p-4 sm:p-6 2xl:p-8' : 'bg-slate-100'
                    }`}
                  >
                    <Image
                      src={sol.image}
                      alt={sol.imageAlt}
                      width={sol.imageWidth}
                      height={sol.imageHeight}
                      priority={i === 0}
                      loading={i === 0 ? undefined : 'eager'}
                      sizes="(max-width: 1024px) 94vw, (max-width: 1800px) 640px, 780px"
                      className={
                        isContain
                          ? 'block aspect-[4/3] w-full object-contain object-center'
                          : 'block aspect-[4/3] w-full object-cover object-center'
                      }
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </Section>

      <Section
        tone="alt"
        title="Produtos prontos para implantar no seu servidor"
        intro="Pacotes homologados pela nossa equipe para estruturar e-mail corporativo, filtragem web e controle de domínio."
      >
        <div className="grid gap-6 md:grid-cols-3 2xl:gap-8">
          {PRODUCTS.map((prod) => (
            <Card key={prod.href} href={prod.href}>
              <span className="font-mono text-xs font-semibold uppercase tracking-wider text-brand-ink">
                {prod.tag}
              </span>
              <h3 className="mt-3 text-xl 2xl:text-2xl font-bold text-foreground">{prod.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{prod.text}</p>
              <CardLinkLabel>Ver detalhes e planos</CardLinkLabel>
            </Card>
          ))}
        </div>
      </Section>

      <CtaBlock
        title="Não sabe por qual frente começar?"
        text="Conte para nós o tamanho da sua equipe e o que mais incomoda hoje na rede. Indicamos com franqueza o que resolve sem empurrar estrutura desnecessária."
        href={WHATSAPP}
      />
    </>
  );
}
