const en = {
  nav: { work: 'Work', stack: 'Stack', process: 'Process', contact: 'Contact' },
  hero: {
    label: 'Full Stack Developer',
    h1: 'Building digital',
    h2: 'products that matter.',
    desc: 'Specialized in React, .NET and PostgreSQL — I craft scalable backends, performant interfaces, and products that hold up in production.',
    cta1: 'View Work',
    cta2: 'Get in Touch',
  },
  projects: {
    label: 'Selected Work',
    h1: 'Products',
    h2: "I've shipped.",
    items: [
      {
        title: 'Studio AriBeauty',
        desc: 'Full booking platform for a beauty salon — real-time availability, service catalog, and a seamless client experience from end to end.',
        tech: ['React', 'TypeScript', 'Tailwind CSS'],
        year: '2025',
      },
      {
        title: 'Planning Study',
        desc: 'Study planner with Pomodoro focus timer, subject management, and visual progress tracking to keep students on track.',
        tech: ['React', 'TypeScript', 'Supabase'],
        year: '2025',
      },
      {
        title: 'PersonalizeA4',
        desc: 'E-commerce order management API with JWT auth, client management, analytics dashboard, and full Swagger documentation.',
        tech: ['.NET', 'PostgreSQL', 'REST API'],
        year: '2025',
      },
    ],
  },
  tech: {
    label: 'Technical Foundation',
    h1: 'The right tools,',
    h2: 'applied with precision.',
    items: [
      { name: 'React',        role: 'UI Layer',       desc: 'Component-driven architecture and high-performance interfaces.' },
      { name: '.NET',         role: 'API Layer',       desc: 'High-performance backend services and clean REST APIs.' },
      { name: 'PostgreSQL',   role: 'Data Layer',      desc: 'Relational modeling, complex queries, and data integrity.' },
      { name: 'TypeScript',   role: 'Type Safety',     desc: 'End-to-end type safety across the full stack.' },
      { name: 'Tailwind CSS', role: 'Styling',         desc: 'Utility-first CSS for rapid, consistent UI.' },
      { name: 'Docker',       role: 'Infrastructure',  desc: 'Containerized deployments and consistent environments.' },
    ],
  },
  process: {
    label: 'How I Build',
    h1: 'From idea',
    h2: 'to production.',
    steps: [
      { title: 'Idea',        desc: 'Deep understanding of the problem, requirements, constraints, and success criteria.' },
      { title: 'Planning',    desc: 'Architecture decisions, tech selection, data modeling, and build sequencing.' },
      { title: 'Development', desc: 'Clean, tested, production-ready code with continuous feedback loops.' },
      { title: 'Deployment',  desc: 'CI/CD pipelines, containerization, and zero-downtime releases.' },
      { title: 'Results',     desc: 'Monitoring, iteration, and improvement driven by real data.' },
    ],
  },
  contact: {
    label: 'Contact',
    h1: "Let's build",
    h2: 'something real.',
    footer: 'Full Stack Developer',
  },
}

export default en
