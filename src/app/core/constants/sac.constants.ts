export interface NavLink {
  label: string;
  href: string;
}

export interface IconItem {
  icon: string;
  title: string;
  description?: string;
}

export interface Pillar {
  id: 'travel' | 'business' | 'technology';
  title: string;
  icon: string;
  featured: boolean;
  summary: string;
  items: string[];
}

export const SAC = {
  name: 'SAC – Business, Travel & Technology',
  shortName: 'SAC',
  tagline: 'Viajar • Conectar • Evoluir',
  valueProposition:
    'Conectamos pessoas, oportunidades e tecnologia para um futuro sem fronteiras.',
  mission:
    'Nossa missão é ser a ponte entre você e o mundo, oferecendo soluções completas com profissionalismo, inovação e confiança.',
  location: 'Luanda – Angola',
  hours: {
    weekdays: 'Segunda-feira a sábado',
    sunday: 'Domingo: Encerrado',
  },
  email: 'johnmanuelsapalo17@gmail.com',
  whatsapp: {
    display: '+244 958 927 500',
    e164: '244958927500',
  },
  supportLines: [{ display: '+244 937 361 627', tel: '+244937361627' }],
  social: 'SAC Business, Travel & Technology',
  facebook: {
    label: 'Facebook',
    url: 'https://web.facebook.com/profile.php?id=61577305036212',
  },
} as const;

/** Número angolano de 9 dígitos, começado por 9 (usar em Validators.pattern). */
export const PHONE_PATTERN = '^9[1-9][0-9]{7}$';

export const NAV_LINKS: NavLink[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Passaportes', href: '#passaportes' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contactos', href: '#contactos' },
];

export const HERO_PILLARS: IconItem[] = [
  { icon: 'award', title: 'Excelência no Atendimento' },
  { icon: 'shield-check', title: 'Segurança e Confiança' },
  { icon: 'layers', title: 'Soluções Personalizadas' },
  { icon: 'globe', title: 'Atuação Global, Foco Local' },
];

export const PASSPORT_SERVICES: IconItem[] = [
  {
    icon: 'calendar-check',
    title: 'Agendamento de passaporte',
    description: 'Marcação do atendimento e confirmação do pedido.',
  },
  {
    icon: 'compass',
    title: 'Orientação completa sobre o processo',
    description: 'Explicamos cada fase do processo de forma clara.',
  },
  {
    icon: 'file-text',
    title: 'Preparação dos documentos necessários',
    description: 'Conferência dos documentos antes de avançar.',
  },
  {
    icon: 'clipboard-check',
    title: 'Acompanhamento',
    description: 'Seguimento do pedido, com informação em cada etapa.',
  },
  {
    icon: 'headset',
    title: 'Esclarecimento de dúvidas',
    description: 'Resposta directa por WhatsApp, em horário de atendimento.',
  },
  {
    icon: 'badge-check',
    title: 'Atendimento personalizado',
    description: 'Cada caso é tratado com atenção individual.',
  },
];

export const PASSPORT_FORM_OPTIONS: string[] = [
  'Agendamento de passaporte',
  'Pedido de visto',
  'Orientação sobre documentos',
  'Outro assunto',
];

export const PILLARS: Pillar[] = [
  {
    id: 'travel',
    title: 'Travel',
    icon: 'plane',
    featured: true,
    summary: 'Da emissão do visto à reserva do hotel, a viagem tratada de ponta a ponta.',
    items: [
      'Passagens aéreas nacionais e internacionais',
      'Emissão de vistos e assessoria completa (turismo, estudo e trabalho)',
      'Pacotes turísticos e lua de mel',
      'Reservas de hotéis e seguros de viagem',
      'Turismo de lazer, corporativo, tours e excursões',
    ],
  },
  {
    id: 'business',
    title: 'Business',
    icon: 'briefcase',
    featured: false,
    summary: 'Apoio estratégico para abrir, legalizar e fazer crescer o seu negócio.',
    items: [
      'Consultoria empresarial e estratégica',
      'Abertura e legalização de empresas',
      'Representação de empresas estrangeiras',
      'Planeamento e desenvolvimento de negócios',
      'Apoio em processos de importação e exportação',
    ],
  },
  {
    id: 'technology',
    title: 'Technology',
    icon: 'cpu',
    featured: false,
    summary: 'Infraestrutura, sistemas e segurança digital para operar com confiança.',
    items: [
      'Consultoria em TI e transformação digital',
      'Instalação e manutenção de redes',
      'Cibersegurança e proteção de dados',
      'Soluções em sistemas e software',
      'Suporte técnico e outsourcing de TI',
    ],
  },
];

export const DIFFERENTIALS: IconItem[] = [
  { icon: 'users', title: 'Equipe qualificada e experiente' },
  { icon: 'handshake', title: 'Atendimento personalizado antes, durante e após a viagem' },
  { icon: 'network', title: 'Soluções integradas' },
  { icon: 'badge-check', title: 'Compromisso com resultados' },
];

export const AUDIENCES: IconItem[] = [
  { icon: 'luggage', title: 'Viajantes e Turistas' },
  { icon: 'building-2', title: 'Empresas e Empreendedores' },
  { icon: 'landmark', title: 'Organizações Nacionais e Internacionais' },
  { icon: 'cpu', title: 'Profissionais e Empresas de TI' },
];