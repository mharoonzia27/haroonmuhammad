import { SiteConfig } from '../types/portfolio';

/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO CONFIGURATION
 * ============================================================================
 * Update your photograph, CV, contact details, social URLs, certificates,
 * employment dates, and projects right here — no need to hunt through components.
 *
 * See CUSTOMIZATION_GUIDE.md in the project root for step-by-step instructions.
 */
export const siteConfig: SiteConfig = {
  brand: {
    name: 'Muhammad Haroon',
    firstName: 'Haroon',
    initials: 'MH',
    title: 'Data Analyst | Educator | AI & Data Science Enthusiast',
    positioning:
      'An educator and technology enthusiast combining academic leadership, data analytics, and artificial intelligence.',
    tagline: 'Bridging Education, Data Science & Artificial Intelligence.',
    greeting: "Hello, I'm",
    heroIntro:
      'An educator and technology enthusiast combining academic leadership, data analytics, and artificial intelligence to turn complex information into practical, meaningful impact.',
    // Portrait image stored at public/images/profile.jpg
    profileImage: '/images/profile.jpg',
    profileImageAlt: 'Portrait of Muhammad Haroon',
  },

  cv: {
    label: 'Download CV',
    filePath: '/cv/muhammad-haroon-cv.pdf',
    downloadName: 'Muhammad-Haroon-CV.pdf',
    // Set to true once your PDF resume is placed at public/cv/muhammad-haroon-cv.pdf
    isAvailable: false,
  },

  navItems: [
    { id: 'about', label: 'About', href: '#about' },
    { id: 'education', label: 'Education', href: '#education' },
    { id: 'experience', label: 'Experience', href: '#experience' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'interests', label: 'Interests', href: '#interests' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ],

  // Leave url empty ('') until you enter your real profile links.
  // Empty links stay safe and show an editable setup note instead of broken redirects.
  socialLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: '',
      placeholder: 'https://linkedin.com/in/your-profile',
    },
    {
      id: 'github',
      label: 'GitHub',
      url: '',
      placeholder: 'https://github.com/your-username',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: '',
      placeholder: 'https://facebook.com/your-profile',
    },
    {
      id: 'email',
      label: 'Email',
      url: 'maroonzia27@mail.com',
      placeholder: 'your-email@example.com',
    },
  ],

  about: {
    paragraphs: [
      'I am Muhammad Haroon, a Computer Science graduate, educator, and data enthusiast with a strong interest in Artificial Intelligence, Data Science, educational leadership, and technology-driven innovation.',
      'With over six years of teaching experience and professional exposure to academic administration, coordination, and data analysis, I bring together educational expertise and technical knowledge.',
      "My academic background includes a Bachelor's degree in Computer Science, along with professional certifications in IBM Data Science, Google Data Analytics, Natural Language Processing (NLP), and Basic School Management.",
      'I am passionate about exploring emerging technologies, transforming data into meaningful insights, and using Artificial Intelligence to develop innovative solutions.',
    ],
    highlights: [
      {
        label: 'Academic Degree',
        value: 'BS Computer Science',
        detail: 'Strong foundation in computing, logic, and systems thinking.',
        icon: 'graduation',
      },
      {
        label: 'Teaching Experience',
        value: '6+ Years',
        detail: 'Classroom instruction, academic mentoring, and student engagement.',
        icon: 'clock',
      },
      {
        label: 'Core Focus',
        value: 'Data, AI & Education',
        detail: 'Combining analytical problem-solving with educational leadership.',
        icon: 'brain',
      },
      {
        label: 'Certifications',
        value: '4 Listed Credentials',
        detail: 'IBM Data Science, Google Data Analytics, NLP & BSM.',
        icon: 'award',
      },
    ],
    journey: [
      {
        title: 'Computer Science Foundation',
        subtitle: 'BS Computer Science',
        period: 'Academic Foundation · Dates Editable',
        description:
          'Built core analytical, programming, and problem-solving capabilities that continue to guide both teaching and technology work.',
      },
      {
        title: 'Teaching & Academic Leadership',
        subtitle: 'Educator, Coordinator & Former Principal',
        period: '6+ Years Teaching · Dates Editable',
        description:
          'Progressed across classroom teaching, academic coordination, and school administration, fostering structured learning environments.',
      },
      {
        title: 'Data Analytics & AI Specialization',
        subtitle: 'AFverse AI & Professional Certifications',
        period: 'Ongoing Focus · Dates Editable',
        description:
          'Expanding applied capabilities in data analysis, Data Science, NLP, Generative AI, and emerging intelligent technologies.',
      },
    ],
  },

  credentials: [
    {
      id: 'bs-cs',
      title: 'BS Computer Science',
      category: 'Degree',
      institution: 'Institution — Add in siteConfig.ts',
      date: 'Year — Editable',
      credentialId: 'Editable record reference',
      description:
        "Bachelor's degree in Computer Science providing the academic foundation in computing, algorithms, software systems, and analytical reasoning.",
      imagePath: '',
      suggestedFile: 'public/images/certificates/bs-computer-science.jpg',
      verifyUrl: '',
    },
    {
      id: 'ibm-ds',
      title: 'IBM Data Science',
      category: 'Certification',
      institution: 'Issuing Platform — Add in siteConfig.ts',
      date: 'Date — Editable',
      credentialId: 'Credential ID — Editable',
      description:
        'Professional certification focused on data science methodology, Python workflows, data analysis, and extracting insights from data.',
      imagePath: '',
      suggestedFile: 'public/images/certificates/ibm-data-science.jpg',
      verifyUrl: '',
    },
    {
      id: 'google-da',
      title: 'Google Data Analytics',
      category: 'Certification',
      institution: 'Issuing Platform — Add in siteConfig.ts',
      date: 'Date — Editable',
      credentialId: 'Credential ID — Editable',
      description:
        'Professional certification covering structured data analysis, data preparation, exploration, visualization, and insight communication.',
      imagePath: '',
      suggestedFile: 'public/images/certificates/google-data-analytics.jpg',
      verifyUrl: '',
    },
    {
      id: 'certified-nlp',
      title: 'Certified NLP',
      category: 'Certification',
      institution: 'Issuing Organization — Add in siteConfig.ts',
      date: 'Date — Editable',
      credentialId: 'Credential ID — Editable',
      description:
        'Certification centered on Natural Language Processing (NLP) concepts and language-focused applications in modern Artificial Intelligence.',
      imagePath: '',
      suggestedFile: 'public/images/certificates/certified-nlp.jpg',
      verifyUrl: '',
    },
    {
      id: 'bsm',
      title: 'Basic School Management (BSM)',
      category: 'Certification',
      institution: 'Issuing Organization — Add in siteConfig.ts',
      date: 'Date — Editable',
      credentialId: 'Credential ID — Editable',
      description:
        'Certification supporting structured school administration, academic planning, operational coordination, and institutional leadership.',
      imagePath: '',
      suggestedFile: 'public/images/certificates/basic-school-management.jpg',
      verifyUrl: '',
    },
  ],

  experience: [
    {
      id: 'afverse-ai',
      role: 'Data Analyst / Data & AI Professional',
      organization: 'AFverse AI',
      dates: 'Dates — Editable',
      category: 'Data & AI',
      isCurrentNote: 'Update dates & role status in siteConfig.ts',
      summary:
        'Applying data analysis, Data Science, and Artificial Intelligence concepts in a technology-focused environment to support informed decision-making and innovation.',
      highlights: [
        'Professional exposure to data analysis workflows and AI-focused initiatives.',
        'Bridging analytical thinking with emerging technologies including Generative AI and NLP.',
        'Update this list with specific verified responsibilities when ready.',
      ],
    },
    {
      id: 'dar-e-arqam',
      role: 'Senior Male Coordinator',
      organization: 'Dar-e-Arqam School',
      dates: 'Dates — Editable',
      category: 'Academic Leadership',
      summary:
        'Supporting academic coordination, operational alignment, and collaborative educational standards across school activities and teaching teams.',
      highlights: [
        'Coordinating day-to-day academic workflows and communication among educators.',
        'Contributing to structured academic planning and student-focused learning environments.',
        'Update this list with specific verified duties and tenure dates.',
      ],
    },
    {
      id: 'noor-ul-huda',
      role: 'Former Principal / Coordinator',
      organization: 'Noor-ul-Huda Educational Complex',
      dates: 'Dates — Editable',
      category: 'Academic Leadership',
      summary:
        'Provided academic administration and coordination leadership, bringing organization, planning, and educational oversight to school operations.',
      highlights: [
        'Experience in institutional coordination, school management, and academic oversight.',
        'Supported teachers, scheduling, and educational quality processes.',
        'Update this list with verified tenure dates and scope details.',
      ],
    },
    {
      id: 'teaching-experience',
      role: 'Educator / Teaching Experience',
      organization: 'Academic Institutions',
      dates: 'More than 6 years · Exact Dates Editable',
      category: 'Education',
      summary:
        'Over six years of classroom teaching experience focused on clear explanation, foundational understanding, student mentorship, and structured learning.',
      highlights: [
        'More than six years of hands-on teaching experience.',
        'Combining subject knowledge with thoughtful pedagogy and communication.',
        'Update this list with subjects taught, grade levels, and institutions as desired.',
      ],
    },
  ],

  // Skill proficiency percentages are intentionally omitted to remain strictly factual.
  skillCategories: [
    {
      id: 'data-analytics',
      title: 'Data Analytics',
      subtitle: 'Analytical foundations & insight generation',
      icon: 'bar-chart',
      skills: ['Data Analysis', 'Python', 'Google Data Analytics', 'Data Science'],
    },
    {
      id: 'artificial-intelligence',
      title: 'Artificial Intelligence',
      subtitle: 'Applied & emerging AI disciplines',
      icon: 'brain',
      skills: [
        'Generative AI',
        'Large Language Models',
        'Machine Learning',
        'Deep Learning',
        'Computer Vision',
        'NLP',
        'Prompt Engineering',
        'Stable Diffusion',
      ],
    },
    {
      id: 'education-leadership',
      title: 'Education & Leadership',
      subtitle: 'Academic governance & instruction',
      icon: 'book',
      skills: [
        'Academic Coordination',
        'Educational Management',
        'Teaching',
        'Academic Planning',
      ],
    },
  ],

  // Editable sample placeholders only — replace with your actual projects before publishing.
  projects: [
    {
      id: 'sample-project-1',
      title: 'Sample Project Slot 01 — Data Analytics',
      category: 'Data Analytics',
      statusLabel: 'Editable Placeholder',
      description:
        'Replace this placeholder with a real data analytics project — such as an exploratory analysis, reporting dashboard, or Python notebook — including problem statement, dataset overview, and outcome.',
      techStack: ['Python', 'Data Analysis', 'Google Data Analytics'],
      imagePath: '',
      suggestedFile: 'public/images/projects/project-1.jpg',
      githubUrl: '',
      liveUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'sample-project-2',
      title: 'Sample Project Slot 02 — AI / NLP',
      category: 'Artificial Intelligence',
      statusLabel: 'Editable Placeholder',
      description:
        'Replace this placeholder with a real AI, Machine Learning, LLM, or NLP project. Add your repository link, screenshots, and a clear summary of your technical approach.',
      techStack: ['NLP', 'Generative AI', 'Prompt Engineering'],
      imagePath: '',
      suggestedFile: 'public/images/projects/project-2.jpg',
      githubUrl: '',
      liveUrl: '',
      isPlaceholder: true,
    },
    {
      id: 'sample-project-3',
      title: 'Sample Project Slot 03 — Educational Tech',
      category: 'Education & EdTech',
      statusLabel: 'Editable Placeholder',
      description:
        'Replace this placeholder with a real project connecting education and technology — such as a digital learning resource, academic planning tool, or classroom analytics study.',
      techStack: ['EdTech', 'Academic Planning', 'Data Science'],
      imagePath: '',
      suggestedFile: 'public/images/projects/project-3.jpg',
      githubUrl: '',
      liveUrl: '',
      isPlaceholder: true,
    },
  ],

  interests: [
    {
      id: 'ai',
      title: 'Artificial Intelligence',
      description:
        'Exploring how intelligent systems, language models, and generative tools can solve real-world challenges responsibly.',
      icon: 'brain',
    },
    {
      id: 'data-science',
      title: 'Data Science',
      description:
        'Turning raw information into structured, evidence-based insights that clarify complex questions and guide decisions.',
      icon: 'database',
    },
    {
      id: 'edtech',
      title: 'Educational Technology',
      description:
        'Integrating purposeful digital tools to support teachers, streamline administration, and enrich student outcomes.',
      icon: 'laptop',
    },
    {
      id: 'research',
      title: 'Research & Innovation',
      description:
        'Studying emerging methods, keeping pace with rapid technical progress, and translating ideas into practical workflows.',
      icon: 'microscope',
    },
    {
      id: 'digital-learning',
      title: 'Digital Learning',
      description:
        'Advancing accessible, structured, and engaging learning experiences shaped for modern classrooms and self-directed growth.',
      icon: 'presentation',
    },
    {
      id: 'tech-education',
      title: 'Technology-driven Education',
      description:
        'Uniting strong pedagogical foundations with data literacy and AI fluency to prepare learners for evolving opportunities.',
      icon: 'compass',
    },
  ],

  contact: {
    heading: "Let's Connect",
    subheading:
      'Open to thoughtful conversations on Data Analytics, Artificial Intelligence, Educational Technology, and Academic Collaboration.',
    email: 'maroonzia27@mail.com',
    emailPlaceholder: 'Add your email in src/data/siteConfig.ts',
    phone: '03013804490',
    officeAddress: '1 Main Road, Zia u din Colony, Depalpur',
    residenceAddress: 'Qial Tara Singh',
    locationLabel: 'Depalpur',
    // Add a Formspree endpoint (e.g. 'https://formspree.io/f/xxxxxx') to enable live submissions.
    formEndpoint: '',
  },

  footer: {
    note: 'Bridging Education, Data Science & Artificial Intelligence.',
  },
};
