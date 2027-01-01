// Phase 3.5 v20 stylish editorial pass (PREPARATION ONLY, About):
// numbered section head (Head number="01", API updated in
// parallel) and a true asymmetric bento on the existing content
// only — md 6-col grid: tall photo tile (col-span-2, row-span-2)
// beside the story (col-span-4), the three stats as individual
// tiles (col-span-2 each), then Technical Capabilities as the
// wide tile (col-span-6). Mobile stacks in reading order:
// photo, story, stats, skills. Tiles use the existing
// .premium-card / .premium-card-hover system (index.css) with a
// translucent glass surface, inset ring and a one-accent gradient
// hairline along the top edge; no backdrop-blur and no blanket
// transition, so the v6 flicker combo cannot return (the hover
// lift comes from .premium-card-hover, which the reduced-motion
// baseline in index.css already neutralises). Photo zoom stays
// motion-safe only. All text, numbers ("15+", "9+", "5+"),
// skills lists, title wording ("MERN Stack Developer")
// and the SkillsPicker usage below are unchanged.
// Prior history: v15 premium card system; v13 "Ink & Interface"
// per-card Reveal stagger (col-span on the Reveal wrapper, visual
// card a plain h-full inner div, so entrance and hover never
// fight); Phase 3.5 Lift 3 SkillsPicker fed the flattened
// existing skillsData lists.

import Profile360 from "../../../assets/about-360.webp";
import Profile480 from "../../../assets/about-480.webp";
import Head from "../../../components/ui/Head";
import PropTypes from "prop-types";
import { FaCode, FaUserCheck, FaLaptopCode, FaTools, FaDatabase, FaLayerGroup } from "react-icons/fa";
import Reveal from "../../../components/ui/Reveal";
import SkillsPicker from "./SkillsPicker";

// Shared bento tile: premium-card surface + glass translucency +
// inset ring. Utilities deliberately override the :where()
// premium-card defaults (radius, background) where they differ.
const tileClass =
  "premium-card premium-card-hover relative h-full overflow-hidden rounded-[28px] bg-white/85 dark:bg-white/[0.04] ring-1 ring-inset ring-black/[0.04] dark:ring-white/[0.06] shadow-[0_1px_2px_rgba(15,23,42,0.04),0_16px_40px_-16px_rgba(15,23,42,0.14)] dark:shadow-[0_1px_2px_rgba(0,0,0,0.4),0_20px_44px_-20px_rgba(0,0,0,0.65)] hover:border-[var(--accent-mid)] hover:shadow-[0_2px_4px_rgba(15,23,42,0.05),0_24px_48px_-16px_rgba(15,23,42,0.18)]";

// One-accent gradient hairline along a tile's top edge — the
// gradient-border read without a border-image repaint cost.
const hairlineClass =
  "pointer-events-none absolute inset-x-10 top-0 h-px opacity-70";
const hairlineStyle = {
  backgroundImage:
    "linear-gradient(to right, transparent, var(--accent-mid), transparent)",
};

// Accent rule beside tile headings (decorative only).
const headingRuleClass = "h-8 w-1 shrink-0 rounded-full";
const headingRuleStyle = {
  backgroundImage:
    "linear-gradient(to bottom, var(--accent-mid), var(--accent-strong))",
};

const About = ({ content, skills }) => {
  const categoryIcons = [
    <FaLayerGroup key="i0" className="text-[var(--accent-text-color)]" />,
    <FaDatabase key="i1" className="text-[var(--accent-text-color)]" />,
    <FaTools key="i2" className="text-[var(--accent-text-color)]" />,
  ];
  const bundledSkills = [
    { category: "Frontend", icon: <FaLayerGroup className="text-[var(--accent-text-color)]" />, list: ["React.js", "Next.js", "JavaScript", "HTML & CSS", "Tailwind CSS", "Bootstrap"] },
    { category: "Backend", icon: <FaDatabase className="text-[var(--accent-text-color)]" />, list: ["Node.js", "Express.js", "MongoDB", "MySQL", "REST APIs"] },
    { category: "Tools & Skills", icon: <FaTools className="text-[var(--accent-text-color)]" />, list: ["Git & GitHub", "Firebase", "Unity", "Jira & Trello", "Slack", "Google Colab", "JWT", "Postman"] },
  ];
  const skillsData = Array.isArray(skills) && skills.length > 0
    ? skills
        .filter((c) => c && typeof c.category === 'string' && Array.isArray(c.items) && c.items.length > 0)
        .map((c, i) => ({ category: c.category, icon: categoryIcons[i % categoryIcons.length], list: c.items }))
    : bundledSkills;

  const achievements = [
    { icon: <FaLaptopCode size={19} className="text-[var(--accent-text-color)]" />, number: content?.projects ? `${content.projects}+` : "15+", label: "Projects Completed" },
    { icon: <FaCode size={19} className="text-[var(--accent-text-color)]" />, number: content?.services ? `${content.services}+` : "9+", label: "Areas of Expertise" },
    { icon: <FaUserCheck size={19} className="text-[var(--accent-text-color)]" />, number: content?.clients ? `${content.clients}+` : "5+", label: "Collaborations" },
  ];

  return (
    <div
      className="about md:py-4 px-5 sm:px-6 md:px-20 flex flex-col items-center gap-10 md:gap-14"
      id="about"
    >
      {/* Section Heading */}
      <Head name="About Me" number="01" width="md:w-[320px]" />

      {/* Asymmetric bento: photo (2x2) + story (4) / stats (2+2+2)
          / skills (6). Single column stack below md. */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-5 sm:gap-6 w-full max-w-6xl">
        {/* Tile 1: Profile picture — tall editorial tile */}
        <Reveal delay={0} className="md:col-span-2 md:row-span-2">
          <div className={`${tileClass} min-h-[320px] sm:min-h-[380px] md:min-h-full`}>
            <img
              src={content?.aboutImage || Profile480}
              srcSet={content?.aboutImage ? undefined : `${Profile360} 360w, ${Profile480} 480w`}
              sizes="(min-width: 768px) 370px, 100vw"
              alt="My Profile"
              width={480}
              height={473}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover bg-gray-100 dark:bg-white/5 motion-safe:hover:scale-[1.03] transition-transform duration-700 ease-out cursor-pointer"
            />
            {/* Depth wash so the photo sits in the tile system;
                decorative, carries no text. */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent"
            />
            <span aria-hidden="true" className={hairlineClass} style={hairlineStyle} />
          </div>
        </Reveal>

        {/* Tile 2: Biography */}
        <Reveal delay={0.07} className="md:col-span-4">
          <div className={`${tileClass} p-7 sm:p-9 flex flex-col justify-center`}>
            <span aria-hidden="true" className={hairlineClass} style={hairlineStyle} />
            <div className="mb-5 flex items-center gap-3.5">
              <span aria-hidden="true" className={headingRuleClass} style={headingRuleStyle} />
              <h3 className="text-[22px] sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white">My Story</h3>
            </div>
            <div className="flex flex-col gap-4 text-[15px] sm:text-base text-gray-600 dark:text-gray-300 leading-[1.75]">
              <p className="text-base sm:text-[17px] leading-[1.7] text-gray-700 dark:text-gray-200">
                {content?.introduction?.trim() ? content.introduction : <>Hi, I&rsquo;m a dedicated MERN Stack Developer and AI enthusiast. I specialize in building modern, responsive, and high-performance web applications that merge user-centric frontend experiences with clean, secure backend architectures.</>}
              </p>
              <p>
                Whether crafting custom admin panels, developing AI-driven automation components, or optimizing database endpoints, I focus on delivering clean code structures and high-speed responsiveness.
              </p>
              <p>
                I&rsquo;m currently serving as a <strong className="font-semibold text-gray-900 dark:text-white">MERN Stack Developer</strong> at Xcatalyst, where I collaborate with a fantastic team to create robust production applications.
              </p>
            </div>
          </div>
        </Reveal>

        {/* Tiles 3-5: stats, one tile each (numbers/labels exact) */}
        {achievements.map((ach, index) => (
          <Reveal key={ach.label} delay={0.14 + index * 0.07} className="md:col-span-2">
            <div className={`${tileClass} p-6 sm:p-7 flex items-center gap-5 md:flex-col md:items-start md:justify-between md:gap-8`}>
              <span aria-hidden="true" className={hairlineClass} style={hairlineStyle} />
              <div className="grid h-11 w-11 shrink-0 place-items-center bg-[var(--accent-soft-bg)] border border-[var(--accent-soft)] rounded-2xl">
                {ach.icon}
              </div>
              <div>
                <h4 className="text-4xl sm:text-[40px] font-extrabold tracking-tight tabular-nums text-gray-900 dark:text-white leading-none">
                  {ach.number}
                </h4>
                <p className="text-[11px] text-gray-600 dark:text-gray-400 font-semibold tracking-[0.14em] mt-2 uppercase">
                  {ach.label}
                </p>
              </div>
            </div>
          </Reveal>
        ))}

        {/* Tile 6: Skills categories — wide tile */}
        <Reveal delay={0.35} className="md:col-span-6">
          <div className={`${tileClass} p-7 sm:p-8`}>
            <span aria-hidden="true" className={hairlineClass} style={hairlineStyle} />
            <div className="mb-7 flex items-center gap-3.5">
              <span aria-hidden="true" className={headingRuleClass} style={headingRuleStyle} />
              <h3 className="text-[22px] sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white">Technical Capabilities</h3><p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>AI-Assisted Development — Claude & Antigravity for planning, scaffolding and debugging; I review, test and own every line that ships.</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 sm:gap-6">
              {skillsData.map((category, idx) => (
                <div key={idx} className="flex flex-col gap-3.5">
                  <div className="flex items-center gap-2 font-semibold text-gray-500 dark:text-gray-400">
                    {category.icon}
                    <span className="text-[11px] uppercase tracking-[0.16em]">{category.category}</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {category.list.map((skill, sIdx) => (
                      <span
                        key={sIdx}
                        className="text-[13px] font-medium bg-black/[0.03] dark:bg-white/[0.05] border border-black/[0.06] dark:border-white/10 text-gray-700 dark:text-gray-200 px-2.5 py-1 rounded-full transition-colors duration-200 hover:border-[var(--accent-mid)] hover:text-[var(--accent-text-color)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>

      {/* Lift 3: interactive skills picker (existing skills only) */}
      <Reveal className="w-full max-w-6xl flex justify-center">
        <SkillsPicker skills={skillsData.flatMap((category) => category.list)} />
      </Reveal>
    </div>
  );
};

About.propTypes = { content: PropTypes.object, skills: PropTypes.array };

export default About;
