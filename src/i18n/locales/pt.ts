const pt = {
  nav: { work: 'Projetos', stack: 'Stack', process: 'Processo', contact: 'Contato' },
  hero: {
    label: 'Desenvolvedor Full Stack',
    h1: 'Construindo produtos',
    h2: 'digitais que importam.',
    desc: 'Especializado em React, .NET e PostgreSQL. Desenvolvo sistemas rápidos, confiáveis e preparados para escalar.',
    cta1: 'Ver Projetos',
    cta2: 'Entre em Contato',
  },
  projects: {
    label: 'Projetos Selecionados',
    h1: 'Produtos',
    h2: 'que entreguei.',
    items: [
      {
        title: 'Studio AriBeauty',
        desc: 'Plataforma de agendamento para salão de beleza com disponibilidade em tempo real e catálogo de serviços.',
        tech: ['React', 'TypeScript', 'Tailwind CSS'],
        year: '2025',
      },
      {
        title: 'Planning Study',
        desc: 'Aplicativo de planejamento de estudos com timer Pomodoro, gestão de matérias e acompanhamento de progresso.',
        tech: ['React', 'TypeScript', 'Supabase'],
        year: '2025',
      },
      {
        title: 'PersonalizeA4',
        desc: 'API de gestão de pedidos para e-commerce com autenticação, gestão de clientes, analytics e documentação Swagger.',
        tech: ['.NET', 'PostgreSQL', 'REST API'],
        year: '2025',
      },
    ],
  },
  tech: {
    label: 'Base Técnica',
    h1: 'As ferramentas certas,',
    h2: 'aplicadas com precisão.',
    items: [
      { name: 'React',        role: 'UI Layer',       desc: 'Arquitetura orientada a componentes e interfaces de alta performance.' },
      { name: '.NET',         role: 'API Layer',       desc: 'Serviços backend de alta performance e APIs REST limpas.' },
      { name: 'PostgreSQL',   role: 'Data Layer',      desc: 'Modelagem relacional, queries complexas e integridade dos dados.' },
      { name: 'TypeScript',   role: 'Type Safety',     desc: 'Tipagem ponta a ponta em todo o stack.' },
      { name: 'Tailwind CSS', role: 'Estilização',     desc: 'CSS utilitário para UI rápida e consistente.' },
      { name: 'Docker',       role: 'Infraestrutura',  desc: 'Deploys containerizados e ambientes consistentes.' },
    ],
  },
  process: {
    label: 'Como Desenvolvo',
    h1: 'Da ideia',
    h2: 'à produção.',
    steps: [
      { title: 'Ideia',          desc: 'Compreensão profunda do problema, requisitos, restrições e critérios de sucesso.' },
      { title: 'Planejamento',   desc: 'Decisões de arquitetura, seleção de tecnologias, modelagem e sequenciamento.' },
      { title: 'Desenvolvimento', desc: 'Código limpo, testado e pronto para produção com feedback contínuo.' },
      { title: 'Deploy',         desc: 'Pipelines CI/CD, containerização e releases sem downtime.' },
      { title: 'Resultados',     desc: 'Monitoramento, iteração e melhoria contínua baseada em dados reais.' },
    ],
  },
  contact: {
    label: 'Contato',
    h1: 'Vamos construir',
    h2: 'algo juntos.',
    footer: 'Desenvolvedor Full Stack',
  },
}

export default pt
