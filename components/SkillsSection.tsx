import { motion } from "framer-motion";

const skillsData = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "SQL"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Flask", "FastAPI", "PostgreSQL"],
  },
  {
    category: "Frontend",
    items: ["React", "Next.js", "shadcn/ui", "Tailwind CSS"],
  },
  {
    category: "Infrastructure",
    items: ["Docker", "Nginx", "Vercel", "Render"],
  },
];

const SkillsSection = () => (
  <section
    id="skills"
    className="relative w-full overflow-hidden bg-[#080808] py-20 text-white sm:py-24"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px]"
    />

    <div className="container relative z-10 mx-auto max-w-7xl px-6 sm:px-10 lg:px-14">
      <motion.header
        className="mb-12 max-w-2xl sm:mb-14"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, ease: "easeOut" }}
      >
        <div className="mb-4 flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-gray-500 sm:text-xs">
          <span className="h-px w-8 bg-orange-400" />
          <span>04</span>
          <span className="text-gray-700">/</span>
          <span>TECHNICAL TOOLKIT</span>
        </div>
        <h2 className="mb-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
          What I work with
        </h2>
        <p className="max-w-xl text-sm leading-7 text-gray-400 sm:text-base">
          A practical toolkit for building reliable backend systems and
          polished web experiences.
        </p>
      </motion.header>

      <div className="grid grid-cols-1 gap-x-10 border-y border-white/10 py-3 sm:grid-cols-2 sm:gap-x-12 lg:grid-cols-4 lg:gap-x-10">
        {skillsData.map((group, groupIndex) => (
          <motion.div
            key={group.category}
            className="group min-w-0 py-6"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.45,
              ease: "easeOut",
              delay: groupIndex * 0.08,
            }}
          >
            <div className="mb-4 flex items-center gap-3">
              <span className="font-mono text-[10px] tracking-wider text-orange-400/80">
                0{groupIndex + 1}
              </span>
              <h3 className="text-sm font-medium tracking-wide text-white">
                {group.category}
              </h3>
            </div>
            <div className="mb-4 h-px w-8 bg-white/15 transition-all duration-300 group-hover:w-12 group-hover:bg-orange-400/70" />
            <ul className="flex flex-col gap-2">
              {group.items.map((skill) => (
                <li
                  key={skill}
                  className="text-sm leading-6 text-gray-400 transition-colors duration-200 hover:text-white"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <motion.div
        className="mt-14 max-w-3xl sm:mt-16"
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="mb-4 font-mono text-[10px] tracking-[0.2em] text-orange-500 sm:text-xs">
          ENGINEERING APPROACH
        </div>
        <p className="text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
        
          I engineer systems from the foundation focusing on scalable backend architecture, strict data integrity, clear APIs, reliable data flows, and maintainable
          architecture
          and fault-tolerant design backed by clean code and thorough testing.
        </p>  <br />
        <p className="text-sm leading-7 text-gray-400 sm:text-base sm:leading-8">
          I ship production grade systems, reliable workflows, and the core infrastructure that powers them moving from fragile prototypes to software built to scale.
        </p>
      </motion.div>
    </div>
  </section>
);

export default SkillsSection;
