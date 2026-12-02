import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/ui/primitives';

export const metadata: Metadata = {
  title: 'Termos de uso',
  description:
    'Condições institucionais de uso do site da CPU House, escopo informativo das soluções apresentadas e canais oficiais de contratação.',
  alternates: { canonical: '/termos' },
};

export default function TermosPage() {
  return (
    <>
      <PageHero
        title="Termos de uso"
        subtitle="Regras básicas sobre o conteúdo informativo deste site e a contratação dos nossos serviços de tecnologia."
      />
      <Section>
        <div className="max-w-[70ch] space-y-8 leading-relaxed text-muted-foreground">
          <div className="space-y-3">
            <h2 className="heading-sub font-bold text-foreground">
              1. Finalidade institucional
            </h2>
            <p>
              As informações publicadas neste site apresentam os serviços, produtos e histórico da
              CPU House — Consultoria e Soluções em TI. A contratação de projetos, servidores ou
              planos de suporte ocorre sempre mediante diagnóstico técnico e proposta formal
              acordada entre as partes.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="heading-sub font-bold text-foreground">
              2. Marcas e softwares livres citados
            </h2>
            <p>
              Tecnologias abertas mencionadas em nossas páginas — como GNU/Linux, Samba, Squid,
              OpenLDAP e o software público e-Cidade — pertencem às suas respectivas comunidades e
              licenças públicas, sendo implantadas, integradas e sustentadas tecnicamente pela
              equipe da CPU House.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="heading-sub font-bold text-foreground">
              3. Suporte e canais oficiais
            </h2>
            <p>
              O suporte operacional a clientes ativos é prestado exclusivamente pela Área do Cliente
              em <span className="font-mono text-sm text-foreground">suporte.cpuhouse.com.br</span>{' '}
              e pelos telefones oficiais da nossa sede em Lauro de Freitas (BA).
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
