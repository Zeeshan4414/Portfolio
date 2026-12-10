// Phase 2: extended project data.
// Source: src/features/portfolio/data/projectsData.js on main (commit e2df5c36),
// read 2026-12-11 via the GitHub connector. Every existing field below
// (id, type, title, description, link) is copied verbatim from main —
// including the leading space in the Z-Media description. Nothing was
// reworded, renumbered, or reordered.
//
// New fields per project:
// - tags[]: moved in from the projectTags map in Projects.jsx (deleted there).
// - image / imageAlt: placeholder WebP in src/assets/projects/ (1200x750).
//   These are generated placeholders, NOT real screenshots — the user
//   approved proceeding with placeholders on 2026-12-11. Swap in real
//   screenshots later by replacing the files; no code change needed.
// - demoUrl / repoUrl: split out of the old single `link` field. Null where
//   none exists — never invented. Verified 2026-12-11:
//   * Social Manager Pro demo https://smpfe.netlify.app/ is the `link`
//     value for project #1 in projectsData.js on main.
//   * HR Automation demo https://v0-hr-automation-tools-shgkpwmzybb.vercel.app/
//     is the `link` value for project #5 in projectsData.js on main.
//   * HR Automation has NO repo: GitHub search "user:Zeeshan4414 HR
//     Automation" returned 0 results, and projectsData.js gives it only
//     the Vercel demo link. repoUrl is null.
//   * Smp-fe repo verified to exist: https://github.com/Zeeshan4414/Smp-fe
//   * Z-Media / SkillBridge repo URLs are the `link` values from
//     projectsData.js with the ".git" suffix stripped (same repos).
// - outcome: the drafted one-liners from
//   ~/workspace/portfolio-phase2/OUTCOME-LINES-DRAFT.md, each grounded in
//   the project's own description. These were drafts awaiting approval;
//   they are used here because the user approved proceeding with Phase 2
//   on placeholders — re-confirm wording with him before merging if he
//   wants edits, especially HR Automation (thinnest source description).
// - role: deliberately NOT included. No source states his role per project,
//   so none was invented (see OUTCOME-LINES-DRAFT.md).

import socialManagerProImg from "../../../assets/projects/social-manager-pro.webp";
import portfolioImg from "../../../assets/projects/portfolio.webp";
import zMediaImg from "../../../assets/projects/z-media.webp";
import skillbridgeImg from "../../../assets/projects/skillbridge.webp";
import hrAutomationImg from "../../../assets/projects/hr-automation.webp";

export const projectData = [
  {
    id: 1,
    type: "Web Application",
    title: "Social Manager Pro",
    description:
      "A full-stack social media automation platform that allows users to create, schedule, and post content across multiple platforms with AI-generated captions and analytics.",
    link: "https://smpfe.netlify.app/",
    tags: ["React", "Node.js", "Express", "MongoDB", "AI Caption"],
    image: socialManagerProImg,
    imageAlt:
      "Social Manager Pro placeholder — schedule posts across platforms with AI-generated captions and analytics",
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
    image: portfolioImg,
    imageAlt:
      "Developer Portfolio placeholder — this site, showing skills, experience and selected projects",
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
    image: zMediaImg,
    imageAlt:
      "Z-Media App placeholder — mobile social app with accounts, photo posts and media uploads",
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
    image: skillbridgeImg,
    imageAlt:
      "SkillBridge placeholder — project and goal management app with role-based access",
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
    image: hrAutomationImg,
    imageAlt:
      "HR Automation placeholder — AI-powered recruitment and candidate assessment dashboard",
    demoUrl: "https://v0-hr-automation-tools-shgkpwmzybb.vercel.app/",
    repoUrl: null,
    outcome:
      "Recruiters assess candidates and manage the workforce with AI-powered recruitment tools.",
  },
];
