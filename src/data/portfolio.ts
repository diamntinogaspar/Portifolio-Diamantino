import type {
  AchievementItem,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProjectItem,
  TechnicalSkillCategory,
  ValueItem,
} from '../types/portfolio';

export const PROFILE = {
  fullName: 'Diamantino Jorge Mango Gaspar',
  shortName: 'Diamantino Gaspar',
  initials: 'DG',
  headline: 'Engenheiro Informático | Docente | Desenvolvedor Web',
  fullTitle:
    'Engenheiro Informático | Docente | Desenvolvedor Web | Tecnologias Educacionais',
  tagline: 'Transformo conhecimento e tecnologia em soluções que geram impacto.',
  intro:
    'Sou profissional de Engenharia Informática, com experiência em docência, desenvolvimento web e tecnologias educacionais. Acredito na tecnologia como instrumento de transformação, inovação e desenvolvimento humano.',
  location: 'Lubango, Huíla, Angola',
  phone: '+244 944 335 935',
  whatsappNumber: '244944335935',
  whatsappUrl:
    'https://wa.me/244944335935?text=Ol%C3%A1%20Diamantino%2C%20vi%20o%20seu%20portef%C3%B3lio%20e%20gostaria%20de%20conversar%20consigo.',
  email: 'diamantinogjorge@gmail.com',
  linkedin: 'https://www.linkedin.com/in/diamantino-gaspar-394893378/',
  github: 'https://github.com/diamntinogaspar',
  /**
   * Substitua por "/profile.jpg" após colocar a sua fotografia em /public/profile.jpg
   * ou deixe indefinido para apresentar o cartão editorial com monograma.
   */
  photoUrl: '/assets/aistudio/Retrato_Formal_com_Gravata_Paisley_de465bb2.png' as
    | string
    | undefined,
  /**
   * Caminho esperado para o currículo estático em PDF quando colocado em /public/cv-diamantino-gaspar.pdf
   */
  cvPdfPath: '/cv-diamantino-gaspar.pdf',
  workspaceImage: '/assets/aistudio/Retrato_Executivo_no_Escrit_rio_46b71b5a.png',
  workspaceImageAlt:
    'Retrato executivo de Diamantino Jorge Mango Gaspar no escritório',
};

export const ABOUT_PARAGRAPHS: string[] = [
  'Licenciado em Engenharia Informática e pós-graduado em Agregação Pedagógica para o Ensino Universitário, construí um percurso que une o rigor técnico da engenharia à vocação para o ensino e a partilha de conhecimento.',
  'Atualmente frequento o Mestrado em Direção Estratégica em Tecnologias de Informação na Universidade Europea del Atlántico, consolidando a visão estratégica sobre governação, arquitetura e alinhamento tecnológico nas organizações.',
  'Com experiência prática em docência, desenvolvimento web, design gráfico e suporte informático, destaco-me pela capacidade de adaptação, aprendizagem contínua e aplicação de soluções tecnológicas voltadas para a educação.',
];

export const PROFESSIONAL_VALUES: ValueItem[] = [
  {
    title: 'Inovação',
    description:
      'Aplicação criativa da tecnologia para responder a desafios reais na educação e nos sistemas digitais.',
  },
  {
    title: 'Responsabilidade',
    description:
      'Compromisso ético e profissional em cada projeto técnico, aula lecionada e decisão estratégica.',
  },
  {
    title: 'Aprendizagem Contínua',
    description:
      'Atualização constante em engenharia, gestão estratégica de TI e metodologias pedagógicas.',
  },
  {
    title: 'Colaboração',
    description:
      'Trabalho articulado com equipas multidisciplinares, estudantes e instituições de ensino.',
  },
  {
    title: 'Excelência',
    description:
      'Atenção ao detalhe, clareza na comunicação e qualidade técnica em todo o ciclo de entrega.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'mestrado-deti',
    degree: 'Mestrado em Direção Estratégica em Tecnologias de Informação',
    institution: 'Universidade Europea del Atlántico',
    period: 'Em curso',
    status: 'Em curso',
    current: true,
  },
  {
    id: 'pos-grad-agregacao',
    degree: 'Pós-graduação em Agregação Pedagógica para o Ensino Universitário',
    institution: 'Universidade Mandume Ya Ndemufayo',
    period: '2023 – 2024',
  },
  {
    id: 'licenciatura-ei',
    degree: 'Licenciatura em Engenharia Informática',
    institution: 'Instituto Politécnico da Huíla',
    period: '2016 – 2022',
  },
  {
    id: 'tecnico-medio',
    degree: 'Técnico Médio de Informática',
    institution: 'Instituto Médio Politécnico da Humpata (IMPH)',
    period: '2012 – 2015',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'docente-pentagono',
    role: 'Docente de Informática',
    organization: 'Instituto Politécnico Pentágono',
    period: 'Setembro de 2024 – Junho de 2026',
    responsibilities: [
      'Lecionação de disciplinas da área de informática.',
      'Planeamento e preparação de aulas.',
      'Avaliação do desempenho académico dos estudantes.',
      'Desenvolvimento de materiais pedagógicos.',
      'Apoio tecnológico.',
    ],
  },
  {
    id: 'estagio-chalon',
    role: 'Estagiário de Informática',
    organization: 'Chalon',
    period: '2015',
    responsibilities: [
      'Apoio técnico e manutenção de equipamentos.',
      'Instalação e configuração de software.',
      'Suporte às atividades administrativas.',
    ],
  },
];

export const ACHIEVEMENT: AchievementItem = {
  id: 'maratona-programacao-2019',
  title: 'Vencedor da Maratona de Programação',
  institution: 'Instituto Politécnico da Huíla',
  year: '2019',
  description:
    'Distinção académica alcançada na competição de programação do Instituto Politécnico da Huíla, evidenciando capacidade analítica, lógica algorítmica e resolução de problemas sob pressão.',
  image: '/src/assets/images/achievement_programming_marathon_1797234812993.jpg',
  imageAlt:
    'Troféu geométrico em cristal e alumínio azul-marinho simbolizando a vitória na Maratona de Programação de 2019',
};

/**
 * Estrutura preparada para adicionar novos projetos futuramente:
 * basta incluir um novo objeto ProjectItem neste array.
 * Quando `liveUrl` ou `repoUrl` forem definidos, os botões respetivos aparecem automaticamente.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'sistema-especialista-discalculia',
    title: 'Sistema Especialista para Diagnóstico de Discalculia',
    category: 'Inteligência Artificial & Educação',
    status: 'Projeto Principal',
    featured: true,
    description:
      'Desenvolvimento de um sistema inteligente para apoio à identificação de sinais de discalculia em estudantes, aplicando conceitos de sistemas especialistas e inteligência artificial.',
    objective:
      'Apoiar docentes e especialistas na deteção estruturada de indicadores associados à discalculia em estudantes, contribuindo para intervenções pedagógicas mais conscientes e oportunas.',
    technologies: ['Sistemas Especialistas', 'Inteligência Artificial'],
    highlights: [
      'Aplicação de base de conhecimento e inferência lógica orientada ao contexto educativo.',
      'Conceção centrada no apoio à decisão pedagógica e na inclusão escolar.',
      'Integração direta entre Engenharia Informática e Tecnologias Educacionais.',
    ],
    image: '/src/assets/images/project_dyscalculia_system_1797234813433.jpg',
    imageAlt:
      'Visualização científica da arquitetura de nós lógicos do Sistema Especialista para Diagnóstico de Discalculia',
  },
];

export const TECHNICAL_SKILLS: TechnicalSkillCategory[] = [
  {
    id: 'web-dev',
    title: 'Desenvolvimento Web',
    subtitle: 'Construção de interfaces e lógica de servidor para aplicações web',
    items: [
      'HTML',
      'CSS',
      'JavaScript',
      'PHP',
      'AJAX',
      'jQuery',
      'Desenvolvimento Front-end',
      'Desenvolvimento Back-end',
    ],
  },
  {
    id: 'systems-platforms',
    title: 'Sistemas e Plataformas',
    subtitle: 'Gestão de conteúdos web e produtividade institucional',
    items: ['WordPress', 'Microsoft Office'],
  },
  {
    id: 'design-creativity',
    title: 'Design e Criatividade',
    subtitle: 'Comunicação visual e produção de identidade e materiais gráficos',
    items: ['Adobe Photoshop', 'Design Gráfico'],
  },
  {
    id: 'education-tech',
    title: 'Educação e Tecnologia',
    subtitle: 'Inovação didática e metodologia para o ensino superior',
    items: ['Tecnologias Educacionais', 'Pedagogia Universitária'],
  },
];

export const SOFT_SKILLS: string[] = [
  'Adaptação rápida',
  'Comunicação eficaz',
  'Trabalho em equipa',
  'Criatividade',
  'Resolução de problemas',
  'Autonomia e proatividade',
];

export const LANGUAGES: LanguageItem[] = [
  {
    name: 'Português',
    level: 'Fluente',
  },
  {
    name: 'Inglês',
    level: 'Básico',
  },
];
