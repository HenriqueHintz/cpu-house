import type { Metadata } from 'next';
import { PricingTable } from '@/components/ui/PricingTable';
import { ButtonLink, CtaBlock, PageHero, Section } from '@/components/ui/primitives';
import { WHATSAPP } from '@/lib/data/content';
import { SAMBA_AD_ROWS } from '@/lib/data/plans';

export const metadata: Metadata = {
  title: 'Samba4 AD Small Business',
  description:
    'Gerência completa de usuários, senhas e pastas de rede com Samba4 Active Directory, sem custo de licenças por estação.',
  alternates: { canonical: '/produtos/samba_ad' },
};

const COLUMNS = [
  { key: 'starter', label: 'Starter' },
  { key: 'standard', label: 'Standard' },
  { key: 'advanced', label: 'Advanced' },
];

const CATEGORIES = [
  {
    title: 'Recursos por plano',
    rows: SAMBA_AD_ROWS.map(({ feature, values }) => ({ feature, values })),
  },
];

export default function SambaAdPage() {
  return (
    <>
      <PageHero
        title="Samba4 AD Small Business"
        subtitle="Solução completa para a gerência de usuários e serviços de rede, sem custo de licenças por máquina."
      >
        <ButtonLink href={WHATSAPP} external>
          Agendar consultoria
        </ButtonLink>
      </PageHero>

      <Section title="Quando chega a hora de instalar o primeiro servidor da empresa">
        <div className="max-w-[68ch] space-y-5 text-lead text-muted-foreground">
          <p>
            À medida que a equipe cresce, pastas espalhadas em vários computadores e senhas
            anotadas em papel viram risco diário. Instalar o primeiro servidor de diretório coloca
            usuários, computadores, grupos e permissões sob controle centralizado, com total
            compatibilidade com protocolos Active Directory (AD) e LDAP.
          </p>
          <p>
            Na rotina de quem trabalha, fica mais simples: apenas uma senha para acessar pastas,
            sistemas e serviços autorizados na rede — autenticação única via Single Sign-On (SSO).
          </p>
        </div>
      </Section>

      <Section
        tone="alt"
        title="Compare os planos"
        intro="Valores sob consulta de acordo com a estrutura física ou virtual do ambiente."
      >
        <PricingTable
          caption="Comparativo de recursos dos planos Starter, Standard e Advanced do Samba4 AD"
          columns={COLUMNS}
          categories={CATEGORIES}
        />
        <p className="mt-4 font-mono text-xs 2xl:text-[13px] text-muted-foreground">
          *** A administração avançada através das ferramentas RSAT requer licença do Windows na estação administradora.
        </p>
      </Section>

      <CtaBlock
        title="Quer centralizar senhas e arquivos sem pagar licenças CAL?"
        text="Fale com nosso time técnico pelo WhatsApp para avaliarmos sua rede atual e planejarmos a implantação do Samba4 AD."
        href={WHATSAPP}
      />
    </>
  );
}
