export const skills = [
  { name: 'React', level: 75, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 80, category: 'Frontend' },
  { name: 'JavaScript', level: 70, category: 'Frontend' },
  { name: 'ASP.NET Core Web API', level: 60, category: 'Backend' },
  { name: 'C#', level: 60, category: 'Backend' },
  { name: 'Entity Framework Core', level: 55, category: 'Backend' },
  { name: 'REST APIs', level: 70, category: 'Backend' },
  { name: 'SQL Basics', level: 60, category: 'Database' },
  { name: 'Git & GitHub', level: 75, category: 'Tools' },
  { name: 'Postman', level: 70, category: 'Tools' },
];

export const projects = [
  {
    id: 1,
    title: 'E-Commerce Practice Project',
    description:
      'Responsive e-commerce frontend built using React and Tailwind CSS. Includes product listing, cart logic with hooks, and a clean checkout flow. Focused on component architecture and state management.',
    tech: ['React', 'Tailwind CSS', 'useState', 'useContext'],
    github: 'https://github.com/TheRealLaxman',
    live: null,
    gradient: 'from-blue-900/40 to-cyan-900/20',
    accent: '#63b3ed',
    year: '2025',
  },
  {
    id: 2,
    title: 'ASP.NET Core Web API Practice',
    description:
      'CRUD API practice project using ASP.NET Core Web API. Implements RESTful routing, controller-based architecture, and tested thoroughly with Postman. Explores Entity Framework Core integration.',
    tech: ['ASP.NET Core', 'C#', 'REST API', 'Postman', 'EF Core'],
    github: 'https://github.com/TheRealLaxman',
    live: null,
    gradient: 'from-purple-900/40 to-pink-900/20',
    accent: '#b794f4',
    year: '2025',
  },
];

export const experience = [
  {
    company: 'SolveeTech Solutions',
    role: 'Software Development Intern',
    period: '2025 – Present',
    location: 'Kathmandu, Nepal',
    points: [
      'Working with frontend (React) and backend (ASP.NET Core) technologies in real-world projects',
      'Learning professional development workflows including Git branching and code reviews',
      'Building responsive UIs and integrating with RESTful APIs',
      'Collaborating with senior developers to improve code quality and practices',
    ],
  },
];

export const education = {
  degree: 'Bachelor of Technical Education in Information Technology',
  institution: 'Kathmandu University Extension — Radiant College',
  location: 'Kathmandu, Nepal',
  status: 'Currently Pursuing',
};

export const contact = {
  email: 'laxmanneupane007@gmail.com',
  github: 'https://github.com/TheRealLaxman',
  linkedin: 'https://www.linkedin.com/in/laxman-neupane-08931b27a/',
};
