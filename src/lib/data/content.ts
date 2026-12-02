import {
  DatabaseBackup,
  GraduationCap,
  LifeBuoy,
  Network,
  Server,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

export const WHATSAPP = 'https://api.whatsapp.com/send?phone=5571981797556&text&app_absent=0';

export interface Service {
  id: string;
  icon: LucideIcon;
  title: string;
  deliverable: string;
  short: string;
  long: string;
  href: string;
}

export const SERVICES: Service[] = [
  {
    id: 'conectividade',
    icon: Network,
    title: 'Conectividade',
    deliverable: 'Fibra, cabeamento, Wi-Fi e VPNs',
    short: 'Cabeamento estruturado, fibra óptica, Wi-Fi corporativo e VPNs entre unidades.',
    long:
      'Planejamos e implementamos redes físicas e interligações seguras entre matriz, filiais e trabalho remoto com Ethernet estruturada, fibra óptica, DSL, Wi-Fi corporativo e VPNs estáveis.',
    href: '/servicos#conectividade',
  },
  {
    id: 'seguranca',
    icon: ShieldCheck,
    title: 'Segurança',
    deliverable: 'Firewall, IDS e filtro de acesso',
    short: 'Firewall, detecção de intrusão (IDS) e regras claras de acesso por setor.',
    long:
      'Estruturamos camadas reais de proteção com firewall corporativo, detecção de intrusão (IDS) e proxy de filtragem para bloquear ameaças externas e organizar o uso da internet.',
    href: '/produtos/proxy',
  },
  {
    id: 'servidores',
    icon: Server,
    title: 'Servidores',
    deliverable: 'Domínio, arquivos, e-mail e sistemas',
    short: 'Servidores Linux para domínio, pastas na rede, e-mail próprio e sistemas.',
    long:
      'Especificamos, homologamos e sustentamos servidores dedicados ou virtualizados para controlador de domínio, compartilhamento de arquivos com permissões, correio eletrônico e sistemas internos.',
    href: '/produtos/samba_ad',
  },
  {
    id: 'suporte-proativo',
    icon: LifeBuoy,
    title: 'Suporte Pró-ativo',
    deliverable: 'Visitas agendadas e inventário online',
    short: 'Manutenções preventivas em estações e servidores antes que virem parada.',
    long:
      'Realizamos manutenções preventivas programadas em todo o parque de computadores e servidores, apoiadas por inventário online para agir antes que um defeito interrompa o trabalho.',
    href: '/servicos/preventivas',
  },
  {
    id: 'treinamento',
    icon: GraduationCap,
    title: 'Treinamento',
    deliverable: 'Operação interna e base GNU/Linux',
    short: 'Capacitação prática na operação e preparo para certificações GNU/Linux.',
    long:
      'Treinamos times técnicos e operacionais no uso diário das soluções implantadas e na preparação sólida para exames e certificações em ambiente GNU/Linux.',
    href: '/servicos#treinamento',
  },
  {
    id: 'backup',
    icon: DatabaseBackup,
    title: 'Estratégia de Backup',
    deliverable: 'Cópias criptografadas e restauração testada',
    short: 'Rotinas automáticas de cópia e restauração dentro e fora da empresa.',
    long:
      'Estruturamos políticas de retenção e recuperação de dados para proteger documentos fiscais, bancos de dados e pastas departamentais, com testes regulares de restauração.',
    href: '/servicos#backup',
  },
];

export interface Solution {
  id: string;
  kind: 'seguranca' | 'backup' | 'ecidade';
  tag: string;
  title: string;
  summary: string;
  text: string;
  highlights: string[];
  tech?: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageFit?: 'cover' | 'contain';
  imageAlt: string;
  href: string;
  ctaLabel: string;
  external?: boolean;
}

export const SOLUTIONS: Solution[] = [
  {
    id: 'seguranca-corporativa',
    kind: 'seguranca',
    tag: 'Segurança Corporativa',
    title: 'Controle de acesso à internet',
    summary: 'Filtro web, cache e banda por setor',
    text:
      'Definimos o que cada setor pode acessar, bloqueamos sites maliciosos e reservamos banda para os sistemas essenciais da empresa.',
    highlights: [
      'Regras por departamento, horário e grupo de usuários',
      'Economia real de link de internet e bloqueio de malwares',
    ],
    tech: ['Squid', 'SquidGuard', 'DansGuardian'],
    image: '/images/sol-firewall-fibra.webp',
    imageWidth: 1080,
    imageHeight: 806,
    imageFit: 'cover',
    imageAlt:
      'Appliance de firewall corporativo 1U e patch panel Gigabit com cabos azuis estruturados e transceptores de fibra óptica',
    href: '/produtos/proxy',
    ctaLabel: 'Ver Servidor Proxy',
  },
  {
    id: 'backup-nuvem',
    kind: 'backup',
    tag: 'Backup em Nuvem',
    title: 'Backup externo adequado à LGPD',
    summary: 'Cópia criptografada fora da empresa',
    text:
      'Cópias automáticas em nuvem com criptografia e retenção alinhada à LGPD para proteger seus dados contra panes, perdas e ransomware.',
    highlights: [
      'Criptografia antes mesmo de o arquivo sair do seu servidor',
      'Retenção organizada em conformidade com a LGPD',
    ],
    tech: ['Criptografia', 'LGPD'],
    image: '/images/sol-backup-vault.webp',
    imageWidth: 1080,
    imageHeight: 806,
    imageFit: 'cover',
    imageAlt:
      'Corredor de armazenamento corporativo com racks protegidos por trava de aço e gavetas de discos de alta disponibilidade para backup LGPD',
    href: '/contato',
    ctaLabel: 'Falar sobre backup',
  },
  {
    id: 'e-cidade',
    kind: 'ecidade',
    tag: 'E-Cidade',
    title: 'Gestão pública municipal integrada',
    summary: 'Software público livre de licenças',
    text:
      'Informatiza Prefeitura, Câmara, autarquias e fundações em uma base única, com economia de recursos e liberdade total por ser software público.',
    highlights: [
      'Integração nativa entre áreas Tributária, Financeira, Saúde, Educação e RH',
      'Liberdade de fornecedor e continuidade garantida por software público',
    ],
    tech: ['Software público', '8 módulos integrados'],
    image: '/images/sol-ecidade-modulos.webp',
    imageWidth: 1144,
    imageHeight: 1100,
    imageFit: 'contain',
    imageAlt:
      'Diagrama oficial do software público e-Cidade conectando os módulos Cidadão, Gestor, Recursos Humanos, Patrimonial, Tributário, Financeiro, Saúde e Educação',
    href: 'https://ecidade.softwarepublico.org/',
    ctaLabel: 'Portal e-Cidade',
    external: true,
  },
];

export const PRODUCTS = [
  {
    title: 'E-mail Institucional (Mailhost)',
    text: 'Correio corporativo próprio com anti-spam, antivírus, webmail e criptografia.',
    href: '/produtos/mailhost',
    tag: 'Mailhost',
  },
  {
    title: 'Servidor Proxy / Controle Web',
    text: 'Cache local, monitoramento de banda e bloqueio de sites impróprios ou maliciosos.',
    href: '/produtos/proxy',
    tag: 'Proxy',
  },
  {
    title: 'Samba4 AD Small Business',
    text: 'Domínio centralizado compatível com Active Directory sem custo de licença CAL.',
    href: '/produtos/samba_ad',
    tag: 'Samba4 AD',
  },
];

export const TEAM = [
  {
    name: 'Cristiano Furtado',
    role: 'Fundador & CEO',
    bio: 'À frente da CPU House desde 2007 em arquitetura Linux e infraestrutura.',
    photo: '/images/team-cristiano-furtado.jpg',
  },
  {
    name: 'Davi Furtado',
    role: 'Analista de Suporte',
    bio: 'Sustentação de servidores, redes estruturadas e revisões preventivas.',
    photo: '/images/team-davi-furtado.jpg',
  },
  {
    name: 'Moisés Dantas',
    role: 'Analista de Infraestrutura de TI',
    bio: 'Administração de servidores Windows e Linux, virtualização VMware, rotinas de backup e sustentação de ERPs (TOTVS e Senior).',
    photo: '/images/team-moises-dantas-2026.jpg',
  },
].map((m) => ({
  ...m,
  linkedin: `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(`${m.name} CPU House`)}`,
}));

export const STATS = [
  { label: 'Desde', to: 2007, suffix: '', note: 'fundada em 1º de março na Bahia' },
  { label: 'Anos de mercado', to: 18, suffix: '+', note: 'redes corporativas e públicas' },
  { label: 'Open source', to: 100, suffix: '%', note: 'tecnologias livres sem amarras' },
];

export const TIMELINE = [
  {
    year: '2007',
    text: 'Fundação em 1º de março em Lauro de Freitas (BA), iniciando no comércio varejista de equipamentos e suprimentos de informática.',
  },
  {
    year: '2014',
    text: 'Virada estratégica: a consultoria em gestão, o suporte técnico próximo e os projetos de infraestrutura passam a ser o coração da empresa.',
  },
  {
    year: '2018',
    text: 'Expansão para serviços gerenciados e plataformas SaaS em nuvem voltadas a empresas de TI e ambientes corporativos.',
  },
  {
    year: 'Hoje',
    text: 'Atendimento presencial na Região Metropolitana de Salvador e suporte remoto contínuo para empresas e municípios em todo o Brasil.',
  },
];

export const OPEN_SOURCE = [
  'ASL (membro ativo)',
  'Open Invention Network (associada)',
  'Fedora Brasil',
  'Fedora Educacional',
  'Ekaaty Linux',
  'Sacix (telecentros)',
  'Suporte Linux',
];

export const SOCIAL_PROJECTS = ['Casa Brasil', 'Texto Livre (FALE/UFMG)', 'Clube da Leitura'];

export const CRIANCAS_HACKERS = [
  { label: 'Site do projeto', href: 'https://raulhc.cc/Projetos/CriancasHacker' },
  {
    label: 'Matéria no G1',
    href: 'http://g1.globo.com/bahia/noticia/2015/10/criancas-hackers-desmontam-e-criam-objetos-tecnologicos-em-projeto-na-ba.html',
  },
  {
    label: 'Programa Aprovado (Rede Bahia)',
    href: 'http://gshow.globo.com/Rede-Bahia/Aprovado/noticia/2016/05/projeto-criancas-hackers-une-tecnologia-e-diversao.html',
  },
  { label: 'Vídeo da DeVry', href: 'https://www.youtube.com/watch?v=A-nK1aGsR90' },
];

export const PREVENTIVA_ASSETS = [
  'Hardwares utilizados e disponíveis',
  'Histórico de manutenção do hardware',
  'Sistemas Operacionais instalados',
  'Atualizações de segurança e otimização aplicadas',
  'Softwares e licenças instalados e em uso',
  'Controle do acesso aos dispositivos',
  'Definições e agendamento de rotinas de backup',
];

export const INVENTARIO_BENEFITS = [
  'Preventivas previamente agendadas com seu acompanhamento',
  'Checklist online automático ou feito por nossos técnicos',
  'Acesso exclusivo único, seguro e intransferível ao seu inventário e relatórios',
  'Possibilidade de check-in, check-out, relocação, desativação ou reserva de dispositivos',
  'Controle online das licenças de software em uso na sua infraestrutura',
  'Controle primário da atribuição e reservas de escopos IP na rede',
  'Abertura e controle de seus chamados a partir da Área do Cliente',
  'A sua avaliação em todos os atendimentos prestados via WEB',
];

export const PROXY_ADVANTAGES = [
  {
    title: 'Economia de banda',
    text: 'Reduz o consumo desnecessário do link contratado, mantendo a internet livre para os sistemas da empresa.',
  },
  {
    title: 'Controle de acesso',
    text: 'Define com clareza o que cada setor pode acessar durante o expediente, sem bloqueios arbitrários.',
  },
  {
    title: 'Anonimato e segurança',
    text: 'Acesso conciliado à Internet, protegendo as estações internas e a privacidade dos usuários na rede.',
  },
  {
    title: 'Tempo de resposta menor',
    text: 'O cache local acelera o carregamento a grandes volumes de arquivos e páginas consultados repetidamente.',
  },
  {
    title: 'Política de uso aceitável',
    text: 'Aplica na prática as regras de governança e conformidade da empresa sobre conteúdos sensíveis.',
  },
  {
    title: 'Menos carga administrativa',
    text: 'Diminui sobrecargas administrativas na equipe de TI com perfis centralizados e relatórios claros.',
  },
];
