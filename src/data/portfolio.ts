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

const withBase = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, '')}`;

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
  avatarBackUrl: withBase('conteudos/perfil_2.png'),
  avatarBackAlt: 'Segunda foto de perfil de Jonas Chaves',
  resumeUrl: withBase('conteudos/curriculo-jonas-chaves.pdf'),
  resumeFilename: 'Curriculo_Jonas_Chaves.pdf',
  headlineTop: 'Desenvolvedor',
  headlineAccent: 'Full Stack Jr.',
  aboutHeading:
    'Estudante de Ciência da Computação focado em desenvolvimento Full Stack',
  aboutParagraphs: [
    'Olá, me chamo Jonas. Construo interfaces e aplicações com JavaScript e TypeScript, buscando sempre deixá-las mais completas e otimizadas. Atualmente também venho aprofundando meus estudos em Java, SQL e controle de versão.',
    'Além do código, trago vivência prática com atendimento e suporte ao usuário, manutenção de hardware e software, além de operação de sistemas corporativos. Também aprimoro todos os dias meus conhecimentos na base da programação, como estruturas de dados e lógica.',
  ],
} as const;

export const NAV_LINKS = [
  {id: 'inicio', label: 'Início'},
  {id: 'projetos', label: 'Projetos'},
  {id: 'conhecimentos', label: 'Conhecimentos'},
  {id: 'contato', label: 'Contato'},
] as const;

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
    summary:
      'Projeto em desenvolvimento de um sistema de caixa (PDV) em Java com persistência em SQL para registro de vendas, controle de estoque e fechamento diário.',
    stack: ['Java', 'SQL'],
    type: 'upcoming',
    repoUrl: 'https://github.com/jonaschdev/sistema-de-caixa-PDV',
  },
];

