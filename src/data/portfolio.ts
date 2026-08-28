export const portfolio = {
  name: 'Sourabh Manjhi',
  shortName: 'SM',
  title: 'Software Engineering Intern',
  headline: 'Building Scalable Software & Solving Real-World Problems.',
  intro:
    'Aspiring Software Engineering Intern with strong knowledge of Data Structures, Algorithms, and Full-Stack Development. Proficient in Python, Java, JavaScript, and MySQL. Experienced in building scalable applications, REST APIs, and optimizing performance. Familiar with Git, Docker, and problem-solving in real-world scenarios.',
  availability: 'Available for Software Engineering Internship Opportunities',
  location: 'India',
  phone: '+91-8102272475',
  email: 'sourabhmanjhi105@gmail.com',
  resumePath: '/Resume.pdf',
  social: {
    github: 'https://github.com/sourabh8406',
    linkedin: 'https://www.linkedin.com/in/sourabh-manjhi-43491033b',
    email: 'mailto:sourabhmanjhi105@gmail.com',
  },
  seo: {
    title: 'Sourabh Manjhi | Software Engineering Intern',
    description:
      'Portfolio of Sourabh Manjhi, an aspiring Software Engineering Intern proficient in Java, Python, JavaScript, MySQL, Data Structures, and REST APIs.',
    url: 'https://sourabhmanjhi.dev',
    ogImage: '/og.svg',
  },
  heroFocus: [
    'Software Engineering',
    'Java & Python Development',
    'REST APIs & Backend Systems',
    'Full-Stack Web Development',
    'Data Structures & Algorithms',
  ],
  about: {
    paragraphs: [
      'I am an aspiring Software Engineering Intern with strong foundational knowledge in Data Structures, Algorithms, and Full-Stack Development.',
      'Proficient in Python, Java, JavaScript, and MySQL. Experienced in building scalable applications, RESTful APIs, and optimizing system performance.',
      'Comfortable with developer tooling and workflows including Git, GitHub, Docker, and JDBC. Passionate about writing clean code, building responsive interfaces, and solving real-world engineering problems.',
    ],
  },
  skillGroups: [
    {
      id: 'languages',
      title: 'Languages',
      items: ['Python', 'Java', 'JavaScript', 'PHP'],
    },
    {
      id: 'frontend',
      title: 'Web',
      items: ['HTML', 'CSS'],
    },
    {
      id: 'databases',
      title: 'Database',
      items: ['MySQL'],
    },
    {
      id: 'devops',
      title: 'Tools',
      items: ['Git', 'GitHub', 'Docker', 'REST APIs'],
    },
    {
      id: 'cs',
      title: 'Core',
      items: ['Data Structures', 'Algorithms', 'OOP', 'Problem Solving'],
    },
  ],
  projects: [
    {
      id: 'todo-list',
      name: 'To-Do List Application',
      tagline: 'Console-based task manager in Java',
      description:
        'A console-based task manager built in Java that handles 50+ tasks efficiently using Java Collections for dynamic data handling and fast retrieval.',
      problem:
        'Managing daily tasks manually is error-prone and unscalable. This application provides a clean console interface with CRUD operations for seamless task tracking.',
      image: '/projects/agent.svg',
      imageAlt: 'Visual of To-Do List Application',
      features: [
        'Built a console-based task manager handling 50+ tasks efficiently.',
        'Used Java Collections for dynamic data handling and faster retrieval.',
        'Implemented CRUD operations for seamless task management.',
      ],
      stack: ['Java', 'OOP', 'Collections'],
      github: 'https://github.com/sourabh8406/todo-list-application',
      live: '',
      caseStudy: '',
      date: 'Mar 2025 – Apr 2025',
    },
    {
      id: 'library-management',
      name: 'Library Management System',
      tagline: 'MySQL-backed library records system',
      description:
        'A robust Java application managing 1000+ library records with fast query response, automated MySQL tracking, and exception handling.',
      problem:
        'Manual library record-keeping is error-prone and time-consuming. This system automates book tracking and storage with database integration.',
      image: '/projects/commerce.svg',
      imageAlt: 'Visual of Library Management System',
      features: [
        'Developed system managing 1000+ records with fast query response.',
        'Integrated MySQL database for automated tracking and storage.',
        'Implemented exception handling for reliable system performance.',
      ],
      stack: ['Java', 'MySQL', 'JDBC'],
      github: 'https://github.com/sourabh8406/library-management-system',
      live: '',
      caseStudy: '',
      date: 'Feb 2025 – Mar 2025',
    },
  ],
  education: [
    {
      id: 'btech-cse',
      degree: 'B.Tech, Computer Science and Engineering',
      school: 'National Institute of Science and Technology',
      location: 'Odisha, India',
      start: '2025',
      end: '2028',
      detail: 'CGPA: 7.0 / 10.0',
    },
    {
      id: 'diploma-cs',
      degree: 'Diploma, Computer Science',
      school: 'Government Polytechnic',
      location: 'Ranchi, India',
      start: '2021',
      end: '2024',
      detail: '',
    },
    {
      id: 'matriculation-cbse',
      degree: 'Matriculation (CBSE)',
      school: 'South Point Public School',
      location: 'India',
      start: '2020',
      end: '2021',
      detail: '',
    },
  ],
  experience: [
    {
      id: 'intern-briztech',
      company: 'Briztech Associates',
      position: 'Software Engineering Intern',
      duration: 'Mar 2025 – Present',
      location: 'Remote',
      responsibilities: [
        'Optimized 5+ algorithms in Java, improving execution time by 15%.',
        'Developed 3 responsive web applications, enhancing UI performance by 20%.',
        'Designed and executed MySQL queries for efficient data management.',
        'Completed training in Core Java and OOP with full assessment success.',
      ],
      technologies: ['Java', 'OOP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      achievements: [
        'Optimized 5+ algorithms in Java, improving execution time by 15%.',
        'Developed 3 responsive web applications, enhancing UI performance by 20%.',
      ],
    },
  ],
  certifications: [
    {
      id: 'cyber-security',
      name: 'Cyber Security Certification',
      organization: 'NPCI (National Payments Corporation of India)',
      highlights: [
        'Learned ethical hacking, network security, and threat analysis.',
        'Worked on IP tracing, malware basics, and blockchain security concepts.',
      ],
    },
    {
      id: 'swe-intern-cert',
      name: 'Software Engineering Intern Certification',
      organization: 'Briztech Associates',
      highlights: [
        'Trained in Java, OOP, DSA, and MySQL.',
        'Built applications using HTML, CSS, and JavaScript.',
      ],
    },
  ],
  contact: {
    heading: 'Let’s build something solid.',
    text: 'Open to software engineering internship opportunities, backend roles, and full-stack development. Feel free to reach out!',
  },
  footerTagline: 'Building Scalable Software. Solving Real-World Problems.',
} as const

export type Portfolio = typeof portfolio
export type Project = (typeof portfolio.projects)[number]
export type ExperienceItem = (typeof portfolio.experience)[number]
export type EducationItem = (typeof portfolio.education)[number]
export type Certification = (typeof portfolio.certifications)[number]
