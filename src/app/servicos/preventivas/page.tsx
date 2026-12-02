import type { Metadata } from 'next';
import Image from 'next/image';
import { Check, HardDrive, ShieldCheck } from 'lucide-react';
import { BrowserMockup, Card, CtaBlock, PageHero, Section } from '@/components/ui/primitives';
import { INVENTARIO_BENEFITS, PREVENTIVA_ASSETS, WHATSAPP } from '@/lib/data/content';

export const metadata: Metadata = {
  title: 'Preventivas Corporativas',
  description:
    'Suporte pró-ativo com inventário online e checklists agendados: prevemos e corrigimos falhas antes que gerem perda de dados ou parada.',
  alternates: { canonical: '/servicos/preventivas' },
};

function InventoryOverviewMockup() {
  const rows = [
    { host: 'SRV-AD01', role: 'Samba4 AD · Domínio', state: 'Íntegro' },
    { host: 'SRV-PRX01', role: 'Squid Proxy · Filtro Web', state: 'Ativo' },
    { host: 'SRV-BKP02', role: 'Backup Nuvem · LGPD', state: 'Sincronizado' },
    { host: 'EST-FIN04', role: 'Estação Corporativa', state: 'Checklist OK' },
  ];

  return (
    <div aria-hidden="true" className="space-y-4">
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-border bg-background p-3 2xl:p-4">
          <p className="font-mono text-[10px] 2xl:text-xs uppercase text-muted-foreground">Ativos</p>
          <p className="mt-1 font-mono text-lg 2xl:text-xl font-bold text-foreground tabular-nums">48</p>
        </div>
        <div className="rounded-xl border border-border bg-background p-3 2xl:p-4">
          <p className="font-mono text-[10px] 2xl:text-xs uppercase text-muted-foreground">Preventivas</p>
          <p className="mt-1 font-mono text-lg 2xl:text-xl font-bold text-brand-ink tabular-nums">100%</p>
        </div>
        <div className="rounded-xl border border-border bg-background p-3 2xl:p-4">
          <p className="font-mono text-[10px] 2xl:text-xs uppercase text-muted-foreground">Riscos</p>
          <p className="mt-1 font-mono text-lg 2xl:text-xl font-bold text-foreground tabular-nums">0</p>
        </div>
      </div>

      <div className="divide-y divide-border rounded-xl border border-border bg-background">
        {rows.map((r) => (
          <div key={r.host} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs 2xl:text-sm">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-3.5 w-3.5 text-brand-ink" strokeWidth={1.75} />
              <span className="font-mono font-semibold text-foreground">{r.host}</span>
              <span className="hidden text-muted-foreground sm:inline">{r.role}</span>
            </div>
            <span className="rounded-full bg-surface-tint px-2.5 py-0.5 font-mono text-[11px] font-medium text-brand-ink">
              {r.state}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function InventoryDevicesMockup() {
  const devices = [
    { ip: '10.10.0.10', os: 'GNU/Linux Debian', license: 'Software Livre', status: 'Em uso' },
    { ip: '10.10.0.14', os: 'Mailhost Enterprise', license: 'Modular', status: 'Em uso' },
    { ip: '10.10.1.22', os: 'Estação Setor Fiscal', license: 'Auditada', status: 'Check-in' },
    { ip: '10.10.1.35', os: 'Notebook Diretoria', license: 'Auditada', status: 'Reservado' },
  ];

  return (
    <div aria-hidden="true" className="space-y-4">
      <div className="flex items-center justify-between rounded-xl border border-border bg-surface-tint px-3.5 py-2.5 text-xs 2xl:text-sm">
        <span className="inline-flex items-center gap-2 font-mono font-medium text-brand-ink">
          <HardDrive className="h-3.5 w-3.5" strokeWidth={1.75} />
          ESCOPO IP · 10.10.0.0/23
        </span>
        <span className="font-mono text-[11px] text-muted-foreground">Licenças verificadas</span>
      </div>

      <div className="divide-y divide-border rounded-xl border border-border bg-background">
        {devices.map((d) => (
          <div key={d.ip} className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs 2xl:text-sm">
            <div>
              <p className="font-mono font-semibold text-foreground">{d.ip}</p>
              <p className="text-[11px] 2xl:text-xs text-muted-foreground">{d.os}</p>
            </div>
            <div className="text-right">
              <p className="font-mono text-[11px] 2xl:text-xs font-medium text-brand-ink">{d.status}</p>
              <p className="text-[11px] 2xl:text-xs text-muted-foreground">{d.license}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function PreventivasPage() {
  return (
    <>
      <PageHero
        title="Preventivas Corporativas"
        subtitle="No nosso suporte pró-ativo, as falhas são previstas e corrigidas antes que se manifestem no meio do expediente e causem perda de dados ou prejuízo."
      />

      <Section
        title="O que levantamos e acompanhamos no seu parque"
        intro="Mapeamos cada servidor e estação de trabalho da sua empresa, cruzando o estado real dos equipamentos com fatores conhecidos de risco. Em cada ciclo, nossos técnicos auditam:"
      >
        <div className="mb-10 overflow-hidden rounded-3xl border border-border">
          <Image
            src="/images/preventiva-diagnostico.webp"
            alt="Especialista realizando manutenção preventiva e diagnóstico técnico em hardware de servidor corporativo"
            width={1200}
            height={670}
            priority
            sizes="(max-width: 1200px) 94vw, (max-width: 1800px) 1320px, 1600px"
            className="block max-h-[460px] 2xl:max-h-[540px] w-full object-cover object-center"
          />
        </div>

        <ul className="grid gap-4 sm:grid-cols-2 2xl:gap-5">
          {PREVENTIVA_ASSETS.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-xl border border-border bg-surface p-4 2xl:p-5 shadow-2xs"
            >
              <Check
                className="mt-0.5 h-5 w-5 shrink-0 text-brand-ink"
                strokeWidth={2}
                aria-hidden="true"
              />
              <span className="text-foreground">{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="alt"
        title="Inventário online dos ativos da rede"
        intro="Coletamos os dados com ferramenta dedicada operada pela nossa equipe ou automaticamente via servidor de domínio. Tudo fica organizado em banco de dados protegido e hospedado pela CPU House:"
      >
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4 2xl:gap-6">
          {INVENTARIO_BENEFITS.map((b, i) => (
            <Card key={b}>
              <span className="font-mono text-xs font-semibold text-brand-ink tabular-nums">
                {String(i + 1).padStart(2, '0')}
              </span>
              <p className="mt-3 leading-relaxed text-foreground">{b}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        title="Telas do sistema de Inventário"
        intro="Visão clara de conformidade, endereçamento IP, licenças auditadas e histórico por equipamento."
      >
        <div className="grid gap-6 md:grid-cols-2 2xl:gap-8">
          <BrowserMockup title="inventario · painel de conformidade">
            <InventoryOverviewMockup />
          </BrowserMockup>
          <BrowserMockup title="inventario · dispositivos e escopos IP">
            <InventoryDevicesMockup />
          </BrowserMockup>
        </div>
      </Section>

      <CtaBlock
        title="Quer tirar sua TI do modo apaga-incêndio?"
        text="Fale conosco pelo WhatsApp. Avaliamos quantas estações e servidores você tem hoje e montamos um cronograma realista de preventivas."
        href={WHATSAPP}
      />
    </>
  );
}
