import type { Metadata } from 'next';
import { ButtonLink, Card, CtaBlock, PageHero, Section } from '@/components/ui/primitives';
import { PROXY_ADVANTAGES, WHATSAPP } from '@/lib/data/content';

export const metadata: Metadata = {
  title: 'Servidor Proxy',
  description:
    'Solução completa para controle de acesso à web com Squid, SquidGuard e DansGuardian: aceleração por cache, monitoramento e bloqueio de malwares.',
  alternates: { canonical: '/produtos/proxy' },
};

const ARCH = [
  {
    n: '01',
    title: 'Objetos de rede',
    text: 'Estações, servidores, departamentos e usuários identificados que acessam a Internet.',
  },
  {
    n: '02',
    title: 'Perfis de acesso',
    text: 'Agrupam permissões e horários conforme a rotina real de cada setor da empresa.',
  },
  {
    n: '03',
    title: 'Regras de filtro de conteúdo',
    text: 'Definem de forma transparente o que é liberado, priorizado ou bloqueado na navegação.',
  },
];

function ProxyFlowDiagram() {
  return (
    <div
      aria-hidden="true"
      className="mb-8 hidden overflow-hidden rounded-2xl border border-border bg-surface p-6 2xl:p-8 lg:block"
    >
      <svg viewBox="0 0 960 120" className="h-auto w-full" focusable="false">
        <defs>
          <linearGradient id="proxy-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0B4F6C" />
            <stop offset="50%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#0B4F6C" />
          </linearGradient>
        </defs>

        <line x1="160" y1="60" x2="800" y2="60" stroke="#CBD5E1" strokeWidth="2" />
        <line
          x1="160"
          y1="60"
          x2="800"
          y2="60"
          stroke="url(#proxy-line)"
          strokeWidth="3"
          className="iso-packet"
        />

        {[
          { cx: 160, label: 'LAN · ESTAÇÕES' },
          { cx: 480, label: 'SQUID · PERFIS ACL' },
          { cx: 800, label: 'FILTRO · WEB SEGURA' },
        ].map((node, idx) => (
          <g key={node.label}>
            <circle cx={node.cx} cy={60} r={26} fill="#FFFFFF" stroke="#0B4F6C" strokeWidth="2" />
            <circle
              cx={node.cx}
              cy={60}
              r={8}
              fill={idx === 1 ? '#0EA5E9' : '#0B4F6C'}
              className="iso-led"
              style={{ ['--d' as string]: `${idx * 0.5}s` }}
            />
            <text
              x={node.cx}
              y={106}
              textAnchor="middle"
              fill="#475569"
              fontSize="11"
              fontFamily="monospace"
              fontWeight="600"
            >
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

export default function ProxyPage() {
  return (
    <>
      <PageHero
        title="Servidor Proxy"
        subtitle="Solução completa para controle de acesso à WEB, economia de link e proteção da sua rede corporativa."
      >
        <ButtonLink href={WHATSAPP} external>
          Solicitar avaliação técnica
        </ButtonLink>
      </PageHero>

      <Section title="Como fazer a internet render para o negócio, sem desperdício?">
        <div className="max-w-[68ch] space-y-5 text-lead text-muted-foreground">
          <p>
            Toda empresa depende da internet o dia inteiro, mas deixar o link aberto sem critério
            costuma cobrar caro: vídeos, downloads paralelos e páginas suspeitas consomem largura de
            banda, memória e uso de disco, enquanto os sistemas que realmente importam ficam lentos.
          </p>
          <p>
            Com tecnologias consolidadas como Squid, SquidGuard e DansGuardian, colocamos ordem no
            tráfego para garantir rapidez no trabalho e bloquear riscos antes que cheguem às
            estações.
          </p>
        </div>
      </Section>

      <Section
        tone="alt"
        title="O que o nosso proxy entrega na prática"
        intro="Combinamos serviços de cache, autenticação e filtragem para aproveitar melhor o link contratado sem engessar quem precisa trabalhar."
      >
        <div className="grid gap-6 md:grid-cols-3 2xl:gap-8">
          {[
            [
              'Aceleração',
              'Ganho direto na velocidade de acesso às páginas e atualizações mais consultadas pela equipe.',
            ],
            [
              'Controle e monitoramento',
              'Visão clara e controle sobre o uso da rede, com regras ajustadas à realidade de cada setor.',
            ],
            [
              'Filtragem ativa',
              'Bloqueio preventivo de malwares, sites fraudulentos, vírus e conteúdos impróprios ao ambiente de trabalho.',
            ],
          ].map(([t, d]) => (
            <Card key={t}>
              <h3 className="text-lg 2xl:text-xl font-bold text-foreground">{t}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{d}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section title="Vantagens diretas para a gestão">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-8">
          {PROXY_ADVANTAGES.map((a) => (
            <Card key={a.title}>
              <h3 className="text-lg 2xl:text-xl font-bold text-foreground">{a.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{a.text}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        tone="alt"
        title="Arquitetura da solução em três estruturas relacionadas"
        intro="Organizamos as regras de filtro de conteúdo por necessidade real de trabalho, agrupamos em perfis de acesso claros e vinculamos cada perfil aos objetos de rede."
      >
        <ProxyFlowDiagram />
        <ol className="grid gap-5 lg:grid-cols-3 2xl:gap-8">
          {ARCH.map((step) => (
            <li
              key={step.n}
              className="rounded-2xl border border-border bg-surface p-6 2xl:p-8 shadow-2xs"
            >
              <span className="inline-flex rounded-md bg-surface-tint px-2.5 py-1 font-mono text-xs font-semibold text-brand-ink tabular-nums">
                {step.n}
              </span>
              <h3 className="mt-3 text-lg 2xl:text-xl font-bold text-foreground">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">{step.text}</p>
            </li>
          ))}
        </ol>
      </Section>

      <CtaBlock
        title="Quer avaliar o tráfego da sua rede?"
        text="Conversamos sobre a quantidade de usuários e links atuais da sua empresa e desenhamos a implantação ideal do Servidor Proxy."
        label="Solicitar avaliação técnica"
        href={WHATSAPP}
      />
    </>
  );
}
