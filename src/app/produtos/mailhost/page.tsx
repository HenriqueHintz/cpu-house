import type { Metadata } from 'next';
import { PricingTable } from '@/components/ui/PricingTable';
import { ButtonLink, Chip, CtaBlock, PageHero, Section } from '@/components/ui/primitives';
import { WHATSAPP } from '@/lib/data/content';
import { MAILHOST_CATEGORIES, MAILHOST_INTEGRATION_CHIPS } from '@/lib/data/plans';

export const metadata: Metadata = {
  title: 'Servidor de E-Mails',
  description:
    'Solução completa e segura de e-mail institucional com anti-spam, antivírus, criptografia e integração com Active Directory, LDAP e Samba.',
  alternates: { canonical: '/produtos/mailhost' },
};

const COLUMNS = [
  { key: 'starter', label: 'Starter' },
  { key: 'standard', label: 'Standard' },
  { key: 'advanced', label: 'Advanced' },
  { key: 'hosted', label: 'Hosted' },
];

export default function MailhostPage() {
  return (
    <>
      <PageHero
        title="Servidor de E-Mails"
        subtitle="Correio institucional próprio, estável e sob seu controle — sem depender de cobranças por usuário em moeda estrangeira."
      >
        <ButtonLink href={WHATSAPP} external>
          Solicitar proposta
        </ButtonLink>
      </PageHero>

      <Section title="Seus segredos comerciais e conversas protegidos do servidor à ponta">
        <div className="max-w-[68ch] space-y-5 text-lead text-muted-foreground">
          <p>
            O e-mail continua sendo a porta oficial de contratos, notas fiscais e segredos
            comerciais da empresa. Por isso tratamos segurança como base: camadas rigorosas contra
            spam, vírus e tentativas de engenharia social, somadas a criptografia no armazenamento e
            na transmissão.
          </p>
          <p>
            Construído sobre softwares livres consagrados, o nosso Mailhost tem arquitetura modular,
            alta estabilidade e baixo footprint de recursos.
          </p>
        </div>
      </Section>

      <Section
        tone="alt"
        title="Conversa sem atrito com o que você já usa"
        intro="Integramos autenticação e catálogos diretamente ao diretório e aos sistemas internos da sua organização."
      >
        <div className="flex flex-wrap gap-3">
          {MAILHOST_INTEGRATION_CHIPS.map((chip) => (
            <Chip key={chip}>{chip}</Chip>
          ))}
        </div>
      </Section>

      <Section
        title="Compare os planos"
        intro="Valores sob consulta conforme o volume de caixas e o modelo de operação (local ou hospedado). Clique nas categorias para recolher ou expandir."
      >
        <PricingTable
          caption="Comparativo de recursos dos planos Starter, Standard, Advanced e Hosted do servidor de e-mails"
          columns={COLUMNS}
          categories={MAILHOST_CATEGORIES}
          collapsible
        />
        <p className="mt-6 max-w-[72ch] text-sm 2xl:text-base leading-relaxed text-muted-foreground">
          <strong className="font-semibold text-foreground">Escalabilidade modular:</strong> a
          capacidade pode ser expandida de acordo com a necessidade da sua empresa, operando em um
          só hardware ou em uma série de servidores organizados para trabalhar conjuntamente.
        </p>
      </Section>

      <CtaBlock
        title="Precisa migrar ou profissionalizar o e-mail da sua empresa?"
        text="Diga quantas contas utiliza hoje. Dimensionamos o plano certo e cuidamos da transição sem perda de mensagens."
        label="Solicitar proposta"
        href={WHATSAPP}
      />
    </>
  );
}
