import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const scrambleCharacters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%";

const ScrambleText = ({ text }: { text: string }) => {
  const [displayText, setDisplayText] = useState(() =>
    text.replace(/[A-Z]/g, "0"),
  );

  useEffect(() => {
    let resolvedCharacters = 0;
    const interval = window.setInterval(() => {
      resolvedCharacters += 1;
      setDisplayText(
        text
          .split("")
          .map((character, index) => {
            if (character === " " || index < resolvedCharacters) {
              return character;
            }

            return scrambleCharacters[
              Math.floor(Math.random() * scrambleCharacters.length)
            ];
          })
          .join(""),
      );

      if (resolvedCharacters >= text.length) {
        window.clearInterval(interval);
      }
    }, 65);

    return () => window.clearInterval(interval);
  }, [text]);

  return <>{displayText}</>;
};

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

const nameVariants = {
  hidden: {
    opacity: 0,
    y: 38,
    rotateX: -75,
    filter: "blur(12px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    rotateX: 0,
    filter: "blur(0px)",
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 14,
      mass: 0.8,
    },
  },
};

const HeroSection = () => (
  <section
    id="home"
    className="relative isolate overflow-hidden bg-[#080808] text-white"
  >
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_78%_48%,rgba(249,115,22,0.1),transparent_38%),linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:auto,72px_72px,72px_72px]"
    />
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-black/70 to-transparent"
    />

    <div className="relative mx-auto grid min-h-[calc(100svh-4rem)] max-w-7xl content-center items-center gap-10 px-6 pb-14 pt-10 sm:px-10 lg:grid-cols-[1fr_auto] lg:gap-14 lg:px-14 lg:py-12">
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

        <motion.h1
          aria-label="Chhatra Raj Neupane"
          className="m-0 font-black uppercase leading-[0.9] tracking-[-0.055em]"
          style={{
            fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)",
            perspective: 1000,
            transformStyle: "preserve-3d",
          }}
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { delayChildren: 0.35, staggerChildren: 0.12 },
            },
          }}
        >
          <span className="block whitespace-nowrap text-white">
            {["CHHATRA", "RAJ"].map((word) => (
              <motion.span
                key={word}
                aria-hidden="true"
                className="mr-[0.16em] inline-block"
                style={{ transformOrigin: "50% 100%" }}
                variants={nameVariants}
              >
                <ScrambleText text={word} />
              </motion.span>
            ))}
          </span>
          <motion.span
            aria-hidden="true"
            className="block whitespace-nowrap bg-gradient-to-r from-orange-300 via-orange-500 to-amber-400 bg-clip-text text-transparent"
            style={{ transformOrigin: "50% 100%" }}
            variants={nameVariants}
          >
            <ScrambleText text="NEUPANE" />
          </motion.span>
        </motion.h1>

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
            href="/chhatra_neupane_resume.pdf"
            download
            aria-label="Download CV"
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
            <AnimatedButtonLabel text="DOWNLOAD CV" />
          </motion.a>
        </motion.div>

        <nav
          aria-label="Main sections"
          className="flex flex-wrap gap-x-6 gap-y-2 pt-2 font-mono text-[10px] tracking-[0.15em] text-gray-500 sm:text-xs"
        >
          {["about", "projects", "skills", "contact"].map((section) => (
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

      {/* Right side: profile (shown on top on mobile) */}
      <motion.aside
        aria-label="Profile"
        className="order-first flex flex-col items-start gap-5 justify-self-start lg:order-none lg:items-center lg:justify-self-end lg:rounded-xl lg:border lg:border-white/10 lg:bg-white/[0.02] lg:p-8"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
      >
        <div className="flex items-center gap-5 lg:flex-col lg:text-center">
          <img
            src="/profile2(2).jpg"
            alt="Chhatra Raj Neupane on his motorcycle"
            width={112}
            height={112}
            className="h-14 w-14 rounded-full border border-purple-400/15 object-cover object-[center_45%] shadow-lg shadow-black/30 lg:h-28 lg:w-28"
            loading="eager"
          />
          <div className="flex flex-col gap-1">
            {/* <span className="text-sm font-medium tracking-wide text-white lg:text-base">
              Chhatra Raj Neupane
            </span> */}
            <span className="font-medium text-[10px] tracking-[0.15em] text-gray-450 sm:text-xs ">
              COMPUTER ENGINEER
            </span>
          </div>
        </div>

        <div className="flex w-fit items-center gap-3 rounded-full border border-emerald-400/20 bg-emerald-300/[0.06] px-4 py-2.5 font-mono text-[10px] tracking-[0.13em] text-emerald-200 sm:text-xs">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span>OPEN TO BACKEND ROLES</span>
        </div>
      </motion.aside>
    </div>
  </section>
);

export default HeroSection;