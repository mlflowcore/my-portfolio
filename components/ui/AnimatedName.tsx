import { MotionConfig, motion, type Variants } from "framer-motion";

const firstLine = ["CHHATRA", "RAJ"] as const;
const lastName = "NEUPANE";

// One colour per letter keeps the orange gradient while letters move
const gradient = ["#fdba74", "#fda35a", "#fb923c", "#f97316", "#f97316", "#fb8a0c", "#f59e0b"];

const letterVariants: Variants = {
  rest: ({ color }: { color: string }) => ({
    y: "0%",
    color,
    transition: { duration: 0.2 },
  }),
  wave: ({ index, color }: { index: number; color: string }) => ({
    y: ["0%", "-18%", "0%"],
    color: [color, color === "#ffffff" ? "#fb923c" : "#fed7aa", color],
    transition: { duration: 0.5, ease: "easeInOut", delay: index * 0.05 },
  }),
};

const renderWord = (word: string, start: number, colors?: string[]) => (
  <span key={word} className="inline-block">
    {word.split("").map((letter, i) => (
      <motion.span
        key={`${letter}-${i}`}
        className="inline-block"
        custom={{ index: start + i, color: colors?.[i] ?? "#ffffff" }}
        variants={letterVariants}
      >
        {letter}
      </motion.span>
    ))}
  </span>
);

const AnimatedName = () => (
  <MotionConfig reducedMotion="user">
    <motion.h1
      className="m-0 font-black uppercase leading-[0.95] tracking-[-0.055em]"
      style={{ fontSize: "clamp(2.25rem, 5.5vw, 4.5rem)" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
    >
      <span className="sr-only">Chhatra Raj Neupane</span>
      <motion.span
        aria-hidden="true"
        className="inline-block cursor-default"
        initial="rest"
        animate="rest"
        whileHover="wave"
      >
        <span className="flex gap-x-[0.22em] whitespace-nowrap">
          {renderWord(firstLine[0], 0)}
          {renderWord(firstLine[1], firstLine[0].length)}
        </span>
        <span className="block">
          {renderWord(lastName, firstLine.join("").length, gradient)}
        </span>
      </motion.span>
    </motion.h1>
  </MotionConfig>
);

export default AnimatedName;