import type { Metadata } from 'next';
import { ExternalLink, Globe2, Headset, MapPin, Phone } from 'lucide-react';
import { ButtonLink, Card, PageHero, Section } from '@/components/ui/primitives';
import { OFFICES } from '@/lib/data/company';
import { WHATSAPP } from '@/lib/data/content';

export const metadata: Metadata = {
  title: 'Contato',
  description:
    'Fale diretamente com a equipe da CPU House em Lauro de Freitas (BA) pelo WhatsApp ou telefone. Atendimento presencial na região e remoto em todo o Brasil.',
  alternates: { canonical: '/contato' },
};

export default function ContatoPage() {
  return (
    <>
      <PageHero
        title="Vamos conversar sobre a estrutura da sua empresa"
        subtitle="Você fala direto com quem coloca a mão na massa. Conte como está sua rede ou servidor hoje e nós apontamos o caminho mais simples, estável e honesto para o seu cenário."
      >
        <ButtonLink href={WHATSAPP} external>
          Agendar consultoria
        </ButtonLink>
      </PageHero>

      <Section>
        <div className="grid gap-6 lg:grid-cols-12 2xl:gap-8">
          <div className="lg:col-span-7">
            {OFFICES.map((o) => (
              <Card key={o.id} className="justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="rounded-lg bg-surface-tint px-3 py-1 text-xs 2xl:text-sm font-semibold text-brand-ink">
                      Sede · Lauro de Freitas, Bahia
                    </span>
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      Desde 2007 · {o.state}/{o.country}
                    </span>
                  </div>

                  <h2 className="mt-4 text-2xl 2xl:text-3xl font-bold text-foreground">{o.name}</h2>

                  <p className="mt-4 flex items-start gap-3 text-muted-foreground">
                    <MapPin
                      className="mt-1 h-4 w-4 shrink-0 text-brand-ink"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span>
                      {o.streetAddress}
                      <br />
                      {o.city}, {o.state} · CEP {o.postalCode}
                    </span>
                  </p>

                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {o.phones.map((p) => (
                      <li key={p.tel}>
                        <a
                          href={p.tel}
                          className="flex items-center gap-3 rounded-xl border border-border bg-background px-4 py-3 text-sm 2xl:text-base font-semibold text-foreground transition-colors hover:border-brand/40 hover:bg-surface-tint"
                        >
                          <Phone
                            className="h-4 w-4 shrink-0 text-brand-ink"
                            strokeWidth={1.6}
                            aria-hidden="true"
                          />
                          <span className="tabular-nums">{p.display}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-border pt-4">
                  <a
                    href={o.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm 2xl:text-[15px] font-semibold text-brand-ink hover:underline"
                  >
                    Abrir rota até o escritório
                    <ExternalLink className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </div>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 lg:col-span-5">
            <Card>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-tint text-brand-ink">
                  <Globe2 className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h2 className="text-lg 2xl:text-xl font-bold text-foreground">
                  Abrangência de atendimento
                </h2>
              </div>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Atendemos presencialmente em Lauro de Freitas, Salvador e Região Metropolitana, e
                operamos remotamente servidores Linux, backup em nuvem, Mailhost, Proxy e e-Cidade
                em todo o território nacional.
              </p>
            </Card>

            <Card>
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-surface-tint text-brand-ink">
                  <Headset className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h2 className="text-lg 2xl:text-xl font-bold text-foreground">
                  Já é cliente CPU House?
                </h2>
              </div>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                A abertura de chamados técnicos, o acompanhamento de preventivas e a consulta ao
                inventário acontecem diretamente no portal externo da Área do Cliente.
              </p>
              <div className="mt-4">
                <a
                  href="https://suporte.cpuhouse.com.br"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm 2xl:text-[15px] font-semibold text-brand-ink hover:underline"
                >
                  Acessar suporte.cpuhouse.com.br
                  <ExternalLink className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </Card>
          </div>
        </div>
      </Section>
    </>
  );
}
