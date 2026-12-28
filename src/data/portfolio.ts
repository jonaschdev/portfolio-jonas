export type ThemeMode = 'dark' | 'light';

export type TechId =
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'python'
  | 'java'
  | 'sql'
  | 'git'
  | 'github';

export type TechCategory = 'frontend' | 'backend' | 'tools';

export interface TechItem {
  id: TechId;
  name: string;
  category: TechCategory;
  usedIn?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle?: string;
  previewLabel?: string;
  summary: string;
  highlights?: string[];
  stack?: string[];
  type: 'screenshot' | 'upcoming';
  screenshots?: {
    dark: string;
    light: string;
  };
  repoUrl: string;
}

export interface FocusItem {
  id: 'frontend' | 'backend' | 'availability';
  label: string;
  value: string;
}

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

export const THEME_COLORS: Record<ThemeMode, {bg: string; dotBase: string; dotActive: string; accent: string; fg: string; cardBg: string}> = {
  dark: {
    bg: '#0c0c0e',
    dotBase: '#2a2a30',
    dotActive: '#53783d',
    accent: '#639644',
    fg: '#f4f4f5',
    cardBg: '#141416',
  },
  light: {
    bg: '#f0f0f0',
    dotBase: '#cfd5cb',
    dotActive: '#6d9454',
    accent: '#47782c',
    fg: '#141814',
    cardBg: '#ffffff',
  },
};

export const PROFILE = {
  name: 'Jonas Chaves',
  brand: 'jonas.dev',
  email: 'jonascontatotrabalho@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/jonaschaves-dev',
  githubUrl: 'https://github.com/jonaschdev',
  discord: {
    username: 'jones.dev_',
    /** ID numérico do Discord (necessário para status e atividade ao vivo via api.lanyard.rest). */
    userId: '1203410675674914896',
    /** Banner local opcional (se existir em public/conteudos/discord-banner.png). */
    bannerUrl: withBase('conteudos/discord-banner.png'),
  },
  avatarUrl: withBase('conteudos/perfil.jpg'),
  avatarAlt: 'Foto de perfil de Jonas Chaves',
  avatarFrontLabel: 'Ulquiorra Cifer',
  avatarBackUrl: withBase('conteudos/perfil_2.png'),
  avatarBackAlt: 'Segunda foto de perfil de Jonas Chaves',
  avatarBackLabel: 'Jonas Chaves',
  avatarAriaLabel:
    'Foto de perfil de Jonas Chaves — clique ou arraste para ver a segunda foto',
  resumeUrl: withBase('conteudos/curriculo-jonas-chaves.pdf'),
  resumeFilename: 'Curriculo_Jonas_Chaves.pdf',
  headlineTop: 'Desenvolvedor',
  headlineAccent: 'Full Stack Jr.',
  heroName: 'JONAS CHAVES',
  aboutEyebrow: 'Sobre mim',
  aboutHeading:
    'Estudante de Ciência da Computação focado em desenvolvimento Full Stack',
  aboutParagraphs: [
    'Olá, me chamo Jonas. Construo interfaces e aplicações com JavaScript e TypeScript, buscando sempre deixá-las mais completas e otimizadas. Atualmente também venho aprofundando meus estudos em Java, SQL e controle de versão.',
    'Além do código, trago vivência prática com atendimento e suporte ao usuário, manutenção de hardware e software, além de operação de sistemas corporativos. Também aprimoro todos os dias meus conhecimentos na base da programação, como estruturas de dados e lógica.',
  ],
} as const;

export const FOCUS_ITEMS: FocusItem[] = [
  {
    id: 'frontend',
    label: 'Front-end',
    value:
      'Interfaces web e desktop com React, React Native, TypeScript e JavaScript.',
  },
  {
    id: 'backend',
    label: 'Back-end & dados',
    value:
      'Lógica de programação, estrutura de dados e estudo contínuo em Java, SQL e TS.',
  },
  {
    id: 'availability',
    label: 'Disponibilidade',
    value:
      'Aberto a estágios, oportunidades júnior e novos projetos.',
  },
];

export const NAV_LINKS = [
  {id: 'inicio', label: 'Início'},
  {id: 'projetos', label: 'Projetos'},
  {id: 'conhecimentos', label: 'Conhecimentos'},
  {id: 'contato', label: 'Contato'},
] as const;

export const TECH_FILTERS: {id: 'all' | TechCategory; label: string}[] = [
  {id: 'all', label: 'Todas'},
  {id: 'frontend', label: 'Front-end'},
  {id: 'backend', label: 'Back-end & Dados'},
  {id: 'tools', label: 'Ferramentas'},
];

export const TECH_CATEGORY_LABELS: Record<TechCategory, string> = {
  frontend: 'Front-end',
  backend: 'Back-end & Dados',
  tools: 'Ferramentas',
};

export const TECHNOLOGIES: TechItem[] = [
  {
    id: 'javascript',
    name: 'JavaScript',
    category: 'frontend',
    usedIn: ['Pomo-chan', 'Este portfólio', 'Sistema de caixa (PDV)'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'frontend',
    usedIn: ['Este portfólio', 'Sistema de caixa (PDV)'],
  },
  {
    id: 'react',
    name: 'React',
    category: 'frontend',
    usedIn: ['Pomo-chan', 'Sistema de caixa (PDV)'],
  },
  {
    id: 'python',
    name: 'Python',
    category: 'backend',
  },
  {
    id: 'java',
    name: 'Java',
    category: 'backend',
    usedIn: ['Sistema de Caixa em Java'],
  },
  {
    id: 'sql',
    name: 'SQL',
    category: 'backend',
    usedIn: ['Sistema de Caixa em Java'],
  },
  {
    id: 'git',
    name: 'Git',
    category: 'tools',
    usedIn: ['Pomo-chan', 'Este portfólio', 'Sistema de caixa (PDV)'],
  },
  {
    id: 'github',
    name: 'GitHub',
    category: 'tools',
    usedIn: ['Pomo-chan', 'Este portfólio', 'Sistema de caixa (PDV)'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'pomo-chan',
    title: 'Pomo-chan',
    subtitle: 'Aplicativo Pomodoro para estudantes',
    summary:
      'Aplicativo desktop criado para apoiar sessões de estudo e descanso com foco e simplicidade. Reúne controle de sprints, acompanhamento de progresso e alternância entre modo claro e escuro.',
    highlights: [
      'Timer com ajuste de tempo e configuração de sprints',
      'Alternância entre modo claro e escuro',
      'Cozy games integrados para os momentos de pausa',
      'Leitor de PDF embutido',
      'Calendário de estudos no estilo mapa de contribuições do GitHub',
    ],
    stack: ['Electron', 'React', 'JavaScript'],
    type: 'screenshot',
    screenshots: {
      dark: withBase('conteudos/pomo-chan-escuro.png'),
      light: withBase('conteudos/pomo-chan-claro.png'),
    },
    repoUrl: 'https://github.com/jonaschdev/pomo-chan',
  },
  {
    id: 'sistema-de-caixa-java',
    title: 'Sistema de Caixa em Java',
    subtitle: 'Em breve',
    previewLabel: 'CashRegister.java',
    summary:
      'Projeto em desenvolvimento de um sistema de caixa (PDV) em Java com persistência em SQL para registro de vendas, controle de estoque e fechamento diário.',
    stack: ['Java', 'SQL'],
    type: 'upcoming',
    repoUrl: 'https://github.com/jonaschdev/sistema-de-caixa-PDV',
  },
];

export const SITE_CONTENT = {
  navbar: {
    mainNavAria: 'Navegação principal',
    mobileNavAria: 'Navegação mobile',
    activateLight: 'Ativar modo claro',
    activateDark: 'Ativar modo escuro',
    lightTitle: 'Modo claro',
    darkTitle: 'Modo escuro',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
  },
  hero: {
    contactCta: 'Fale comigo',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    resumeCta: 'Baixar currículo (PDF)',
  },
  projects: {
    eyebrow: 'Projetos',
    heading: 'Meus projetos',
    expandCta: 'Expandir projeto',
    collapseCta: 'Ocultar',
    repoCta: 'Ver GitHub',
    upcomingRepoCta: 'Ver no GitHub',
    upcomingStatus: 'Em desenvolvimento',
    highlightsTitle: 'Recursos principais',
    prevAria: 'Projeto anterior',
    nextAria: 'Próximo projeto',
    tablistAria: 'Selecionar projeto',
  },
  tech: {
    eyebrow: 'Conhecimentos',
    heading: 'Tecnologias & ferramentas',
    filterAria: 'Filtrar tecnologias por categoria',
    usedInLabel: 'Usado em',
    studyingLabel: 'Em estudo',
    studyingCopy: 'Estudando para futuros projetos.',
  },
  contact: {
    eyebrow: 'Contato',
    heading: 'Vamos conversar?',
    email: {
      eyebrow: 'E-mail',
      sendCta: 'Enviar e-mail',
      copyCta: 'Copiar',
      copiedCta: 'Copiado!',
      resumeCta: 'Baixar currículo (PDF)',
      composeTitle: 'Escreva sua mensagem',
      backCta: 'Voltar',
      nameLabel: 'Seu nome',
      namePlaceholder: 'Como posso te chamar?',
      subjectLabel: 'Assunto',
      subjectPlaceholder: 'Ex.: Projeto ou vaga',
      messageLabel: 'Mensagem',
      messagePlaceholder:
        'Conte rapidamente sobre sua ideia, projeto ou oportunidade...',
      helperNote: 'Abre direto no seu e-mail',
      continueCta: 'Continuar',
      nameRequiredError: 'Informe seu nome para continuar.',
      messageRequiredError: 'Escreva uma mensagem antes de enviar.',
      readyTitle: 'Rascunho pronto',
      readyDescription:
        'Tentamos abrir seu e-mail automaticamente. Se preferir enviar pelo navegador, escolha uma opção abaixo:',
      openGmailCta: 'Abrir no Gmail',
      defaultAppCta: 'App padrão',
      copyDraftAria: 'Copiar texto da mensagem',
      copyDraftTitle: 'Copiar texto',
      editMessageCta: 'Editar mensagem',
      doneCta: 'Concluir',
    },
    discord: {
      fallbackCopy:
        'Disponível para conversar sobre ideias de novos projetos e oportunidades.',
      cta: 'Chamar no Discord',
      copiedAria: 'Usuário do Discord copiado',
    },
  },
  footer: {
    year: '2026',
    githubLabel: 'GitHub',
    linkedinLabel: 'LinkedIn',
    resumeLabel: 'Currículo',
    backToTop: 'Voltar ao topo ↑',
  },
} as const;


