import type { Metadata } from 'next';
import { FaqAccordion } from '@/components/faq/FaqAccordion';
import { CtaBlock, PageHero, Section } from '@/components/ui/primitives';
import { WHATSAPP } from '@/lib/data/content';

export const metadata: Metadata = {
  title: 'Perguntas frequentes',
  description:
    'Respostas diretas sobre preventivas corporativas, backup em nuvem LGPD, tecnologias open source, Área do Cliente e atendimento da CPU House.',
  alternates: { canonical: '/faq' },
};

const FAQ = [
  {
    q: 'Como funciona a Preventiva Corporativa na prática?',
    a: 'Em vez de esperar um servidor ou computador parar no meio do dia, agendamos ciclos regulares de revisão. Nossa equipe levanta o estado físico das máquinas, licenças, atualizações e rotinas de backup em um inventário online, corrigindo sinais de desgaste antes que virem perda de dados.',
  },
  {
    q: 'Onde abro chamados e consulto o inventário da minha empresa?',
    a: 'Diretamente na Área do Cliente externa, em suporte.cpuhouse.com.br. Por lá você acompanha chamados abertos, confere relatórios das preventivas agendadas e avalia cada atendimento realizado.',
  },
  {
    q: 'O backup em nuvem atende às exigências da LGPD?',
    a: 'Sim. Os arquivos são criptografados antes da transmissão e mantidos com políticas claras de retenção, controle de acesso e rastreabilidade alinhadas à Lei Geral de Proteção de Dados (LGPD).',
  },
  {
    q: 'Por que vocês priorizam tecnologias open source?',
    a: 'Porque ferramentas consagradas como GNU/Linux, Samba4 AD, Squid, SquidGuard, DansGuardian e o software público e-Cidade entregam estabilidade de nível corporativo sem cobrar taxas por usuário em dólar e sem prender sua empresa a um único fabricante.',
  },
  {
    q: 'Vocês atendem fora de Lauro de Freitas?',
    a: 'Sim. Nossa sede fica em Lauro de Freitas (BA), com atuação presencial em toda a região metropolitana e sustentação remota completa para empresas e órgãos públicos em qualquer estado do Brasil.',
  },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        title="Perguntas frequentes"
        subtitle="Dúvidas comuns de quem está avaliando organizar servidores, segurança de rede ou suporte preventivo conosco."
      />
      <Section title="Respostas diretas sobre nossa operação">
        <FaqAccordion items={FAQ} />
      </Section>
      <CtaBlock
        title="Ficou alguma dúvida específica do seu ambiente?"
        text="Mande uma mensagem no WhatsApp e conversamos diretamente sobre o seu caso."
        href={WHATSAPP}
      />
    </>
  );
}
