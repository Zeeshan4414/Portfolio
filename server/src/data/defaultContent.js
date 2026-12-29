// Exact bundled portfolio content for one-time seeding (Stage 2).
// Projects/services copied verbatim from src/features/portfolio/data/
// (image = bundled WebP filename; frontend merges the build asset).
// Hero/personal/experience mirror the current hardcoded sections.
// Numbers are the existing displayed values, unchanged.
export const defaultContent = {
  hero: {
    name: 'Zeeshan Ahmad',
    work: 'MERN Stack Developer',
    country: 'Punjab, Pakistan',
    profileImage: null,
    resume: null,
    description: 'I craft intuitive digital solutions combining full-stack development capability with clean design methodologies. Currently building high-performance web products at Xcatalyst.',
  },
  personal: {
    aboutImage: null,
    introduction: "Hi, I'm a dedicated MERN Stack Developer and AI enthusiast. I specialize in building modern, responsive, and high-performance web applications that merge user-centric frontend experiences with clean, secure backend architectures.",
    skills: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    projects: 15,
    services: 9,
    clients: 5,
  },
  projects: [
  {
    id: 1,
    type: "Web Application",
    title: "Social Manager Pro",
    description:
      "A full-stack social media automation platform that allows users to create, schedule, and post content across multiple platforms with AI-generated captions and analytics.",
    link: "https://smpfe.netlify.app/",
    tags: ["React", "Node.js", "Express", "MongoDB", "AI Caption"],
    image: "social-manager-pro.webp",
    imageAlt:
      "Social Manager Pro — schedule posts across platforms with AI-generated captions and analytics",
    demoUrl: "https://smpfe.netlify.app/",
    repoUrl: "https://github.com/Zeeshan4414/Smp-fe",
    outcome:
      "Schedule posts across platforms with AI-generated captions, then track them in the analytics dashboard.",
  },
  {
    id: 2,
    type: "Portfolio Website",
    title: "Developer Portfolio",
    description:
      "My personal developer portfolio built with React and Tailwind CSS, showcasing my skills, experience, and selected projects.",
    link: "https://zeeshansportfolio.vercel.app/",
    tags: ["React", "Tailwind CSS", "Framer Motion", "Vite"],
    image: "portfolio.webp",
    imageAlt:
      "Developer Portfolio — this site, showing skills, experience and selected projects",
    demoUrl: "https://zeeshansportfolio.vercel.app/",
    repoUrl: "https://github.com/Zeeshan4414/Portfolio",
    outcome:
      "One page that shows my skills, experience and selected projects — this site itself.",
  },
  {
    id: 3,
    type: "Mobile App",
    title: "Z-Media App",
    description:
      " Z-Media App is a social media type platform that enables users to create accounts, upload posts with images, and engage with content. The app provides a seamless experience with user authentication, media uploads, and post management.",
    link: "https://github.com/Zeeshan4414/Z-Media.git",
    tags: ["React Native", "Firebase", "Expo", "Media Upload"],
    image: "z-media.webp",
    imageAlt:
      "Z-Media App — mobile social app with accounts, photo posts and media uploads",
    demoUrl: null,
    repoUrl: "https://github.com/Zeeshan4414/Z-Media",
    outcome:
      "Create an account, post photos, and manage posts with JWT auth and media uploads.",
  },
  {
    id: 4,
    type: "NEST JS Project",
    title: "Skill Bridge",
    description:
      "SkillBridge is a full-stack project and goal management app built with NestJS, MongoDB, and JWT authentication. It features role-based access control (RBAC), file uploads, notifications, and optional OpenAI integration for smart goal suggestions.",
    link: "https://github.com/Zeeshan4414/SkillBridge.git",
    tags: ["NestJS", "MongoDB", "JWT", "RBAC", "OpenAI"],
    image: "skillbridge.webp",
    imageAlt:
      "SkillBridge — project and goal management app with role-based access",
    demoUrl: null,
    repoUrl: "https://github.com/Zeeshan4414/SkillBridge",
    outcome:
      "Manage projects and goals with role-based access, file uploads, notifications, and optional AI goal suggestions.",
  },
  {
    id: 5,
    type: "AI Integration Project",
    title: "HR Automation",
    description:
      "A comprehensive HR management system built with Next.js, featuring AI-powered tools for recruitment, candidate assessment, and workforce management.",
    link: "https://v0-hr-automation-tools-shgkpwmzybb.vercel.app/",
    tags: ["Next.js", "AI Assessment", "Tailwind CSS", "Vercel"],
    image: "hr-automation.webp",
    imageAlt:
      "HR Automation — AI-powered recruitment and candidate assessment dashboard",
    demoUrl: "https://v0-hr-automation-tools-shgkpwmzybb.vercel.app/",
    repoUrl: null,
    outcome:
      "Recruiters assess candidates and manage the workforce with AI-powered recruitment tools.",
  },
],
  skills: [
    { category: 'Frontend', items: ['React.js', 'Next.js', 'JavaScript', 'HTML & CSS', 'Tailwind CSS', 'Bootstrap'] },
    { category: 'Backend', items: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'REST APIs'] },
    { category: 'Tools & Skills', items: ['Git & GitHub', 'Firebase', 'Unity', 'Jira & Trello', 'Slack', 'Google Colab', 'JWT', 'Postman'] },
  ],
  experience: [
    {
      company: 'Xcatalyst Software Company',
      role: 'MERN Stack Developer',
      duration: 'Jul 2025 - Present',
      description: [
        'Building and maintaining full-stack applications using the MERN stack (MongoDB, Express.js, React, Node.js), NestJS, and TypeScript.',
        'Developed cross-platform mobile applications for Android and iOS using React Native and Kotlin Multiplatform (KMP), with API integration and responsive UI implementation.',
        'Implementing Unity-based low-poly 3D application and game environments, including procedural road generation, traffic systems, level design, and 3D asset integration.',
        'Collaborating with the development team to implement new features, maintain existing systems, troubleshoot issues, and resolve bugs on Live & Internal Projects.',
        'Integrating AI technologies into modern applications and development workflows.',
      ],
    },
    {
      company: 'Punjab Information Technology Board (PITB)',
      role: 'Web Developer Intern',
      duration: 'Jul 2024 - Dec 2024',
      description: [
        'Developed responsive web applications with a focus on usability, performance, and cross-browser compatibility.',
        'Developed a weather forecasting application using React.js with real-time API integration.',
        'Built a full-stack CRUD application using React.js, Node.js, Express.js, and database integration.',
      ],
    },
  ],
  services: [
    { id: 1, number: "01", title: "Full-Stack Web Development", description: "Building scalable and responsive web applications using the MERN stack (MongoDB, Express, React, Node.js) with clean code architecture.", link: "Explore More" },
    { id: 2, number: "02", title: "Frontend Development", description: "Designing intuitive and responsive UIs using React.js, Tailwind CSS, Bootstrap 5, and modern JavaScript frameworks.", link: "See Examples" },
    { id: 3, number: "03", title: "Backend API Development", description: "Creating secure and high-performance RESTful APIs using Node.js, Express, and NestJS with database integration.", link: "View Projects" },
    { id: 4, number: "04", title: "AI-Powered Features", description: "Integrating AI tools like OpenAI for content generation, CV analysis, and smart automation into full-stack applications.", link: "AI Demos" },
    { id: 5, number: "05", title: "Mobile App Development", description: "Developing cross-platform mobile apps using React Native for seamless performance on both iOS and Android devices.", link: "Visit Mobile Projects" },
    { id: 6, number: "06", title: "Admin Dashboards & CMS", description: "Building admin panels with authentication, analytics, and role-based access control to manage platforms efficiently.", link: "See Dashboards" },
  ],
};
