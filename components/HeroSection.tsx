import { motion } from "framer-motion";

import AnimatedName from "@/components/ui/AnimatedName";

const AnimatedButtonLabel = ({ text }: { text: string }) => (
  <motion.span
    aria-hidden="true"
    className="inline-flex overflow-hidden"
    variants={{
      rest: {},
      hover: { transition: { staggerChildren: 0.02 } },
    }}
  >
    {text.split("").map((character, index) => (
      <motion.span
        key={`${character}-${index}`}
        className="inline-block"
        variants={{
          rest: { y: 0 },
          hover: {
            y: -3,
            transition: { type: "spring", stiffness: 350, damping: 16 },
          },
        }}
      >
        {character === " " ? "\u00a0" : character}
      </motion.span>
    ))}
  </motion.span>
);

const HeroSection = () => (
  <section
    id="home"
    className="relative isolate overflow-hidden bg-[#080808] text-white"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_48%,rgba(249,115,22,0.14),transparent_38%),linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:auto,72px_72px,72px_72px]"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent"
    />

    <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl content-center items-center gap-10 px-6 pb-14 pt-10 sm:px-10 lg:grid-cols-[minmax(0,1fr)_minmax(300px,0.72fr)] lg:gap-14 lg:px-14 lg:py-12">
      {/* Left side: introduction */}
      <motion.div
        className="relative z-10 flex w-full flex-col items-start gap-6 sm:gap-7"
        initial={{ opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
      >
        <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.2em] text-gray-400 sm:text-xs">
          <span className="h-px w-8 bg-orange-400" />
          <span>BACKEND ENGINEER</span>
          <span className="text-gray-700">/</span>
          <span>PORTFOLIO</span>
        </div>

       <AnimatedName />
  

        <p className="max-w-lg text-base leading-7 text-gray-400 sm:text-lg sm:leading-8">
        I'm a Backend and Full-Stack AI Engineer focused on crafting clean APIs, scalable architectures, and intelligent applications. I combine modern web technologies with practical AI workflows to build fast, reliable software that solves real-world problems.
        </p>

        <motion.div
          className="flex w-full flex-col items-stretch gap-3 pt-1 sm:w-auto sm:flex-row sm:items-center sm:gap-4"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.7 }}
        >
          <motion.a
            href="https://github.com/chhatraraj"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View GitHub"
            className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-md bg-orange-500 px-5 font-mono text-xs font-medium tracking-[0.14em] text-black transition-colors duration-300 hover:bg-orange-400"
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.97 }}
            variants={{
              rest: { y: 0 },
              hover: { y: -2, transition: { duration: 0.2 } },
            }}
          >
            <AnimatedButtonLabel text="VIEW GITHUB" />
            <svg
              aria-hidden="true"
              className="h-3 w-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 17L17 7M7 7h10v10"
              />
            </svg>
          </motion.a>

          <motion.a
            // href="/chhatra_neupane_resume.pdf"
            href="#contact"
            Lets connect
            aria-label="Let's connect"
            initial="rest"
            whileHover="hover"
            whileTap={{ scale: 0.98 }}
            className="group inline-flex min-h-11 items-center justify-center gap-3 rounded-md border border-white/20 bg-white/[0.03] px-5 font-mono text-xs tracking-[0.14em] text-gray-300 backdrop-blur-sm transition-colors duration-300 hover:bg-white/[0.08] hover:text-white"
            variants={{
              rest: { y: 0, borderColor: "rgba(255,255,255,0.2)" },
              hover: { y: -2, borderColor: "rgba(255,255,255,0.8)" },
            }}
          >
            <svg
              aria-hidden="true"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
            <AnimatedButtonLabel text="LET'S CONNECT" />
          </motion.a>
        </motion.div>

        <nav
          aria-label="Main sections"
          className="flex flex-wrap gap-x-6 gap-y-2 pt-2 font-mono text-[10px] tracking-[0.15em] text-gray-500 sm:text-xs"
        >
          {[ "projects", "skills"].map((section) => (
            <a
              key={section}
              className="py-1.5 uppercase transition-colors hover:text-orange-300"
              href={`#${section}`}
            >
              {section}
            </a>
          ))}
        </nav>
      </motion.div>

      {/* Right side: portrait feature */}
      <motion.aside
        aria-label="Profile"
        className="order-last mx-auto w-full max-w-[23rem] justify-self-center py-4 lg:order-none lg:justify-self-end"
        initial={{ opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.4, ease: "easeOut" }}
      >
        <div className="relative mx-auto aspect-square w-full">
          <div
            aria-hidden="true"
            className="absolute inset-[8%] rounded-full bg-orange-500/[0.14] blur-3xl"
          />
          <div
            aria-hidden="true"
            className="absolute inset-1 rounded-full border border-orange-300/25"
          />
          <div
            aria-hidden="true"
            className="absolute inset-3 rounded-full border border-dashed border-white/10"
          />
          <div className="absolute inset-[7%] overflow-hidden rounded-full border border-white/10 bg-[#111] shadow-2xl shadow-black/50">
            <img
              src="/profile2(2).jpg"
              alt="Chhatra Raj Neupane on his motorcycle"
              width={720}
              height={960}
              className="h-full w-full object-cover object-[center_40%] saturate-[0.82] transition duration-700 ease-out hover:scale-[1.04] hover:saturate-100"
              loading="eager"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/10"
            />
            <div className="absolute inset-x-0 bottom-0 px-5 pb-[14%] text-center sm:px-7">
              <p className="m-0 font-mono text-[11px] tracking-[0.2em] text-white sm:text-[10px]">
                Computer Engineer
              </p>
              
            </div>
          </div>
          <span
            aria-hidden="true"
            className="absolute right-[13%] top-[12%] h-2.5 w-2.5 rounded-full border-2 border-[#080808] bg-orange-400 shadow-[0_0_14px_rgba(251,146,60,0.7)]"
          />
          <span
            aria-hidden="true"
            className="absolute bottom-[14%] left-[8%] h-1.5 w-1.5 rounded-full bg-white/70"
          />
          <div className="absolute bottom-[4%] right-0 flex items-center gap-2 rounded-full border border-emerald-400/20 bg-[#080808]/90 px-3 py-2 font-mono text-[9px] tracking-[0.12em] text-emerald-200 shadow-lg shadow-black/30 backdrop-blur-md sm:text-[10px]">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full motion-safe:animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300" />
            </span>
            AVAILABLE FOR WORK
          </div>
        </div>
      </motion.aside>
    </div>
  </section>
);

export default HeroSection;