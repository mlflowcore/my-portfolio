import { useState, type KeyboardEvent } from "react";
import { MotionConfig, motion } from "framer-motion";
import ActionButton from "@/components/ui/ActionButton";

type Project = {
  title: string;
  type: string;
  description: string;
  stack: string[];
  href?: string;
  buttonLabel?: string;
};

const projects: Project[] = [
  {
    title: "Avant Garde Solutions",
    type: "Client website and CMS · AI Engineer Intern",
    description:
      "Company website, admin dashboard and REST API for a market research company in Nepal. I owned the backend, led the development team and built a section-based CMS with secure authentication and SEO/GEO support.",
    stack: ["Next.js", "Express", "PostgreSQL", "Prisma", "TipTap", "Docker"],
    // Add the live website URL here if the company allows it
    href: "",
    buttonLabel: "Visit website",
  },
  {
    title: "Multistack Hire",
    type: "Recruitment platform · Machine learning",
    description:
      "Full-stack recruitment platform that ranks candidates on GitHub activity, LeetCode performance, and resume data through a trained XGBoost model, replacing subjective CV screening.",
    stack: ["FastAPI", "React.js", "PostgreSQL", "SQLAlchemy", "XGBoost", "MinIO", "pdfplumber", "Tailwind CSS"],
    href: "https://github.com/DSxManash/multistack-hire",
  },
  {
    title: "NutriApp",
    type: "Web application · AI-powered Application",
    description:
      "A web application that generates personalized meal plans using user health data.",
    stack: ["React", "Node.js", "Express.js", "PostgreSQL", "Gemini AI API", "Tailwind CSS"],
    href: "https://github.com/chhatraraj/-nutriai-mvp",
  },
  {
    title: "Restaurant Management System",
    type: "Operations platform · Real-time",
    description:
      "A restaurant management system with real-time analytics, inventory management, and order processing.",
    stack: ["Node.js", "React.js", "PostgreSQL", "Prisma ORM", "Socket.io", "Tailwind CSS"],
    href: "https://github.com/chhatraraj/resturant-system",
  },
];

const eyebrow = "font-mono text-[11px] uppercase tracking-[0.18em]";
const pad = (n: number) => String(n).padStart(2, "0");

const ProjectsSection = () => {
  const [active, setActive] = useState(0);

  // Arrow keys move between projects
  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (index + step + projects.length) % projects.length;
    setActive(next);
    document.getElementById(`project-tab-${next}`)?.focus();
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="projects"
        className="bg-[#080808] px-6 py-24 text-white sm:px-10 lg:px-14 lg:py-32"
      >
        <motion.div
          className="mx-auto max-w-7xl"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <header className="mb-14">
            <p className={`${eyebrow} flex items-center gap-3 text-gray-400`}>
              <span aria-hidden="true" className="h-px w-8 bg-orange-400" />
              Projects
            </p>
            <h2 className="mt-5 text-3xl font-light tracking-tight sm:text-4xl">
              Selected <span className="text-orange-400">work</span>
            </h2>
          </header>

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            {/* Project selector */}
            <div
              role="tablist"
              aria-label="Projects"
              aria-orientation="vertical"
              className="self-start border-t border-white/10"
            >
              {projects.map((project, index) => {
                const isActive = index === active;

                return (
                  <button
                    key={project.title}
                    id={`project-tab-${index}`}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls={`project-panel-${index}`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActive(index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className={`relative flex w-full items-center gap-5 border-b border-white/10 py-5 pl-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-orange-400 ${
                      isActive ? "text-white" : "text-gray-500 hover:text-gray-200"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="project-marker"
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-0.5 bg-orange-400"
                        transition={{ type: "spring", stiffness: 400, damping: 35 }}
                      />
                    )}
                    <span className={`font-mono text-xs ${isActive ? "text-orange-400" : ""}`}>
                      {pad(index + 1)}
                    </span>
                    <span className="text-base font-light sm:text-lg">{project.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Details: panels share one cell so the height never jumps */}
            <div className="grid">
              {projects.map((project, index) => {
                const isActive = index === active;

                return (
                  <motion.div
                    key={project.title}
                    id={`project-panel-${index}`}
                    role="tabpanel"
                    aria-labelledby={`project-tab-${index}`}
                    className={`flex flex-col items-start [grid-area:1/1] ${
                      isActive ? "visible" : "invisible"
                    }`}
                    initial={false}
                    animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 12 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                  >
                    <p className={`${eyebrow} text-orange-400`}>{project.type}</p>
                    <h3 className="mt-4 text-2xl font-light tracking-tight sm:text-4xl">
                      {project.title}
                    </h3>
                    <p className="mt-5 max-w-2xl text-sm font-light leading-7 text-gray-400 sm:text-base sm:leading-8">
                      {project.description}
                    </p>

                    <p className={`${eyebrow} mt-10 text-gray-500`}>Built with</p>
                    <ul className="mt-4 grid w-full grid-cols-2 gap-x-6 sm:grid-cols-3">
                      {project.stack.map((tool) => (
                        <li
                          key={tool}
                          className="border-t border-white/10 py-3 text-sm font-light text-gray-300"
                        >
                          {tool}
                        </li>
                      ))}
                    </ul>

                    {project.href && (
                      <div className="mt-8">
                        <ActionButton
                          href={project.href}
                          label={project.buttonLabel ?? "Source code"}
                          ariaLabel={`${project.buttonLabel ?? "Source code"}: ${project.title}`}
                          variant="secondary"
                        />
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
};

export default ProjectsSection;