import type { Metadata } from 'next';
import { PageHero, Section } from '@/components/ui/primitives';

export const metadata: Metadata = {
  title: 'Política de Privacidade (LGPD)',
  description:
    'Como a CPU House trata dados, canais externos de atendimento e diretrizes de privacidade em conformidade com a LGPD.',
  alternates: { canonical: '/privacidade' },
};

export default function PrivacidadePage() {
  return (
    <>
      <PageHero
        title="Política de Privacidade (LGPD)"
        subtitle="Transparência sobre como este site institucional funciona e como protegemos as informações confiadas à CPU House."
      />
      <Section>
        <div className="max-w-[70ch] space-y-8 leading-relaxed text-muted-foreground">
          <div className="space-y-3">
            <h2 className="heading-sub font-bold text-foreground">
              1. Navegação sem coleta oculta ou formulários de senha
            </h2>
            <p>
              Este site institucional da CPU House tem caráter exclusivamente informativo. Não
              exibimos formulários de login, não solicitamos senhas em páginas públicas e não
              comercializamos dados de visitantes.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="heading-sub font-bold text-foreground">
              2. Atendimento comercial e Área do Cliente
            </h2>
            <p>
              Quando você opta por iniciar conversa conosco pelo WhatsApp ou telefone, utilizamos
              apenas as informações necessárias para responder à sua solicitação técnica ou elaborar
              proposta comercial. Clientes sob contrato acessam chamados e relatórios em ambiente
              isolado e autenticado em <span className="font-mono text-sm text-foreground">suporte.cpuhouse.com.br</span>.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="heading-sub font-bold text-foreground">
              3. Compromisso com a Lei Geral de Proteção de Dados (LGPD)
            </h2>
            <p>
              Em nossos serviços de administração de servidores, correio eletrônico e backup em
              nuvem, adotamos criptografia, controle estrito de privilégios e rotinas alinhadas à
              Lei nº 13.709/2018 (LGPD). Solicitações relacionadas à privacidade podem ser
              encaminhadas diretamente à nossa sede em Lauro de Freitas (BA) pelos canais informados
              na página de Contato.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}
