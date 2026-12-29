/**
 * Centralized Portfolio Configuration
 * -----------------------------------
 * Update ANY personal information, links, skills, experience, projects,
 * certifications, education, or EmailJS keys right here.
 *
 * To add your real profile photo:
 * 1. Place your image at `public/images/profile.jpg` (square or portrait works best).
 * 2. Set `profileImage: '/images/profile.jpg'` below.
 *
 * To replace your resume PDF:
 * 1. Place your PDF at `public/Ganesh_Gangiredla_Resume.pdf` (or update `resumeUrl`).
 */

export const portfolioData = {
  seo: {
    title: 'Ganesh Gangiredla | Full-Stack Java Developer & Software Engineer',
    description:
      'Portfolio of Ganesh Gangiredla — Full-Stack Java Developer specializing in Java, Spring Boot, React, Python, Django, REST APIs, and AI-powered applications.',
  },

  personal: {
    name: 'Ganesh Gangiredla',
    firstName: 'Ganesh',
    initials: 'GG',
    title: 'Full-Stack Java Developer | Software Developer | Web Developer',
    location: 'Visakhapatnam, Andhra Pradesh, India',
    email: 'ganeshgangiredla65@gmail.com',
    phone: '+91 6309174917',
    phoneHref: 'tel:+916309174917',
    // Leave empty string "" to show the styled developer placeholder card.
    // Set to '/images/profile.jpg' after placing your photo in public/images/profile.jpg.
    profileImage: '/images/profile.jpg',
    profileImageAlt: 'Ganesh Gangiredla — Full-Stack Java Developer',
    resumeUrl: '/Ganesh_Gangiredla_Resume.pdf',
    resumeFileName: 'Ganesh_Gangiredla_Resume.pdf',
    availabilityBadge: 'Open to full-time software engineering roles',
    tagline:
      'Building digital solutions through technology, creativity, and innovation.',
    social: {
      github: 'https://github.com/GaneshGangiredla',
      linkedin: 'https://linkedin.com/in/ganesh-gangiredla-563546366',
      email: 'mailto:ganeshgangiredla65@gmail.com',
    },
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Contact', href: '#contact' },
  ],

  hero: {
    greeting: "Hi, I'm Ganesh Gangiredla",
    headline: 'Full-Stack Java Developer Building Scalable Digital Experiences.',
    description:
      "I'm a passionate software developer specializing in Java, Spring Boot, React, Python, and modern web technologies. I enjoy building efficient applications, solving real-world problems, and transforming ideas into meaningful digital solutions.",
    primaryCta: { label: 'Explore My Work', href: '#projects' },
    secondaryCta: { label: "Let's Connect", href: '#contact' },
    resumeCta: { label: 'Download Resume' },
    // Subtle quick-reference highlights shown inside the developer card
    terminalSnippet: [
      { key: 'role', value: '"Full-Stack Java Developer"' },
      { key: 'stack', value: '["Java", "Spring Boot", "React", "Python"]' },
      { key: 'focus', value: '"REST APIs, Clean UI & AI Apps"' },
      { key: 'location', value: '"Visakhapatnam, India"' },
    ],
    floatingTech: [
      { label: 'Java', icon: 'java' },
      { label: 'Spring Boot', icon: 'spring' },
      { label: 'React', icon: 'react' },
      { label: 'Python', icon: 'python' },
    ],
  },

  about: {
    eyebrow: 'About Me',
    heading: 'About Me',
    subtitle: 'Engineering reliable software from database architecture to intuitive interfaces.',
    paragraphs: [
      "I'm a Computer Science graduate and Full-Stack Developer with practical experience in developing responsive web applications, REST APIs, and database-driven solutions.",
      'My technical interests include Java development, backend engineering, frontend development, and AI-powered applications.',
      'I focus on writing clean, maintainable code and building applications that provide meaningful user experiences.',
      "I'm continuously learning new technologies and looking forward to collaborating with innovative engineering teams.",
    ],
    cards: [
      {
        title: 'Full-Stack Development',
        description:
          'End-to-end web application engineering connecting responsive React frontends with structured backend services and databases.',
        icon: 'Layers',
      },
      {
        title: 'Backend Development',
        description:
          'Scalable REST APIs, modular server architecture, authentication, and database optimization using Java, Spring Boot, and Django.',
        icon: 'Server',
      },
      {
        title: 'Frontend Development',
        description:
          'Clean, accessible, and mobile-first user interfaces built with React, JavaScript, HTML, CSS, and modern styling systems.',
        icon: 'Layout',
      },
      {
        title: 'AI & Machine Learning',
        description:
          'Practical deep learning and LLM-powered solutions using CNNs, Python, LangChain, and modern generative AI workflows.',
        icon: 'BrainCircuit',
      },
    ],
  },

  skills: {
    eyebrow: 'Technical Stack',
    heading: 'Skills & Technologies',
    subtitle: 'Languages, frameworks, databases, and engineering practices I work with regularly.',
    categories: [
      {
        title: 'Programming Languages',
        icon: 'Code2',
        items: [
          { name: 'Java', icon: 'java' },
          { name: 'Python', icon: 'python' },
          { name: 'JavaScript', icon: 'javascript' },
          { name: 'SQL', icon: 'sql' },
          { name: 'HTML', icon: 'html' },
          { name: 'CSS', icon: 'css' },
        ],
      },
      {
        title: 'Frameworks and Libraries',
        icon: 'Boxes',
        items: [
          { name: 'Spring Boot', icon: 'spring' },
          { name: 'React', icon: 'react' },
          { name: 'Django', icon: 'django' },
        ],
      },
      {
        title: 'Databases',
        icon: 'Database',
        items: [
          { name: 'MySQL', icon: 'mysql' },
          { name: 'MongoDB', icon: 'mongodb' },
        ],
      },
      {
        title: 'Cloud and Development Tools',
        icon: 'Cloud',
        items: [
          { name: 'AWS', icon: 'aws' },
          { name: 'Git', icon: 'git' },
          { name: 'GitHub', icon: 'github' },
        ],
      },
      {
        title: 'AI and Machine Learning',
        icon: 'Sparkles',
        items: [
          { name: 'CNN', icon: 'cnn' },
          { name: 'Deep Learning', icon: 'deeplearning' },
          { name: 'LangChain', icon: 'langchain' },
        ],
      },
      {
        title: 'Core Concepts',
        icon: 'Cpu',
        items: [
          { name: 'Data Structures and Algorithms', icon: 'dsa' },
          { name: 'Object-Oriented Programming', icon: 'oop' },
          { name: 'REST API Development', icon: 'api' },
          { name: 'Agile/Scrum', icon: 'agile' },
          { name: 'Unit Testing', icon: 'testing' },
        ],
      },
    ],
  },

  experience: {
    eyebrow: 'Career Journey',
    heading: 'Professional Experience',
    subtitle: 'Hands-on industry experience building production features, optimizing APIs, and shipping modular software.',
    items: [
      {
        position: 'Full-Stack Developer',
        company: 'Datavalley Pvt Ltd',
        duration: 'December 2025 – March 2026',
        type: 'Full-Stack Engineering',
        responsibilities: [
          'Engineered full-stack features using React and Django.',
          'Improved page loading performance by 35% through code splitting and query optimization.',
          'Designed and secured REST APIs integrated with MongoDB.',
          'Increased data retrieval efficiency by 40%.',
          'Refactored legacy code into a modular architecture.',
        ],
        highlights: ['React', 'Django', 'MongoDB', 'REST APIs', 'Performance Optimization'],
      },
      {
        position: 'Software Developer Intern',
        company: 'Codingmissions IT Solutions',
        duration: 'May 2025 – September 2025',
        type: 'Internship',
        responsibilities: [
          'Developed responsive UI screens using HTML, CSS, JavaScript, and Thymeleaf.',
          'Developed an AI-based proctoring system.',
          'Improved API response times by 32%.',
          'Worked with database optimization and Git version control.',
        ],
        highlights: ['HTML / CSS / JS', 'Thymeleaf', 'AI Proctoring', 'Database Optimization', 'Git'],
      },
    ],
  },

  projects: {
    eyebrow: 'Selected Work',
    heading: 'Featured Projects',
    subtitle: 'Real-world applications spanning deep learning, generative AI, and modern web engineering.',
    items: [
      {
        id: 'plant-disease-detection',
        title: 'Plant Disease Detection System',
        category: 'Deep Learning / Web App',
        description:
          'Developed an end-to-end CNN-based deep learning application for plant disease detection, achieving 87% accuracy through optimized preprocessing and hyperparameter tuning.',
        technologies: ['Python', 'CNN', 'Deep Learning', 'Flask/Django'],
        image: '/images/project-plant-disease.svg',
        imageAlt: 'Botanical leaf scanned by a convolutional neural network overlay',
        githubUrl: 'https://github.com/GaneshGangiredla/PlantLeafDiseasePrediction',
        // Only add a liveUrl when an actual deployment exists.
        liveUrl: null,
        highlightMetric: '87% Classification Accuracy',
        details: [
          'End-to-end image preprocessing and classification pipeline powered by Convolutional Neural Networks (CNN).',
          'Improved model generalization and achieved 87% accuracy through systematic preprocessing and hyperparameter tuning.',
          'Integrated into a web interface built with Flask/Django for accessible predictions.',
        ],
      },
      {
        id: 'sustainable-smart-city-assistant',
        title: 'Sustainable Smart City Assistant',
        category: 'Generative AI / LLM',
        description:
          'Developed an AI-powered web application supporting urban sustainability goals, including waste management and energy optimization, with an interactive citizen-focused interface.',
        technologies: ['IBM Watsonx Granite LLM', 'LangChain', 'Streamlit'],
        image: '/images/project-smart-city.svg',
        imageAlt: 'Isometric sustainable smart city illuminated with glowing blue and violet data connections',
        githubUrl: 'https://github.com/GaneshGangiredla/smart-city-assistant',
        liveUrl: null,
        highlightMetric: 'Citizen Sustainability AI',
        details: [
          'Powered by IBM Watsonx Granite LLM orchestrated through LangChain.',
          'Covers practical urban sustainability domains including waste management and energy optimization.',
          'Delivered with an interactive, citizen-focused Streamlit interface.',
        ],
      },
      {
        id: 'luxury-villas-web-app',
        title: 'Luxury Villas Web Application',
        category: 'Frontend Engineering',
        description:
          'Developed a modern luxury villa web application featuring HD image galleries and 3D walkthroughs with a modular and scalable structure.',
        technologies: ['HTML', 'CSS', 'JavaScript'],
        image: '/images/project-luxury-villas.svg',
        imageAlt: 'Modern minimalist luxury villa at dusk reflecting in an infinity pool',
        githubUrl: null, // No repository URL was provided; button stays hidden cleanly.
        liveUrl: null,
        highlightMetric: 'HD Galleries & 3D Walkthroughs',
        details: [
          'Crafted a clean, modern showcase experience for luxury properties.',
          'Integrated HD image galleries and interactive 3D walkthrough experiences.',
          'Structured with modular, maintainable HTML, CSS, and JavaScript architecture.',
        ],
      },
    ],
  },

  certifications: {
    eyebrow: 'Credentials',
    heading: 'Certifications',
    subtitle: 'Continuous learning across full-stack Java engineering, cloud generative AI, and problem solving.',
    items: [
      {
        title: 'Full-Stack Development (Java)',
        issuer: 'Datavalley + APSCHE + AICTE',
        date: 'December 2025 – March 2026',
        badge: 'Full-Stack Java',
        icon: 'Award',
      },
      {
        title: 'Google Cloud Generative AI',
        issuer: 'FutureSkills + Nasscom',
        date: 'August 2025 – October 2025',
        badge: 'Cloud & GenAI',
        icon: 'Sparkles',
      },
      {
        title: 'Java Programming',
        issuer: 'NPTEL',
        date: 'July 2024 – October 2024',
        badge: 'Verified Course',
        icon: 'BadgeCheck',
      },
      {
        title: 'Java & Python',
        issuer: 'HackerRank',
        date: '5-Star Rated',
        badge: '5-Star Rated',
        icon: 'Star',
      },
    ],
  },

  education: {
    eyebrow: 'Academic Background',
    heading: 'Education',
    subtitle: 'Strong academic foundation in Computer Science and analytical problem solving.',
    items: [
      {
        degree: 'B.Tech in Computer Science',
        institution: 'Sai Ganapathi Engineering College',
        scoreLabel: 'CGPA',
        scoreValue: '8.14',
      },
      {
        degree: 'Intermediate (MPC)',
        institution: 'Sri Gayathri Junior College',
        scoreLabel: 'Percentage',
        scoreValue: '75%',
      },
      {
        degree: 'Secondary Education',
        institution: 'Sri Vignan Brilliants School',
        scoreLabel: 'CGPA',
        scoreValue: '10.0',
      },
    ],
  },

  contact: {
    eyebrow: 'Get In Touch',
    heading: "Let's Connect & Build Something Meaningful.",
    subtitle:
      'Open to software engineering roles, technical collaborations, and new opportunities. Reach out via the form or connect directly.',
    emailjs: {
      // Configure these values in `.env` (see `.env.example`).
      serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || '',
      templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '',
      publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '',
    },
  },
};
