import { motion } from "framer-motion";

const icons = {
  arrow: "M7 17L17 7M7 7h10v10",
  download:
    "M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
};

const styles = {
  primary: "bg-orange-500 font-medium text-black hover:bg-orange-400",
  secondary:
    "border bg-white/[0.03] text-gray-300 backdrop-blur-sm hover:bg-white/[0.08] hover:text-white",
};

type ActionButtonProps = {
  href: string;
  label: string;
  ariaLabel?: string;
  variant?: keyof typeof styles;
  icon?: keyof typeof icons;
  download?: boolean;
};

const ActionButton = ({
  href,
  label,
  ariaLabel,
  variant = "primary",
  icon = "arrow",
  download,
}: ActionButtonProps) => {
  const isExternal = href.startsWith("http");
  const isArrow = icon === "arrow";
  const isSecondary = variant === "secondary";

  const iconElement = (
    <svg
      aria-hidden="true"
      className={`h-4 w-4 ${
        isArrow
          ? "transition-transform duration-300 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:translate-x-1"
          : ""
      }`}
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={isArrow ? 2 : 1.5}
        d={icons[icon]}
      />
    </svg>
  );

  return (
    <motion.a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      download={download}
      aria-label={ariaLabel ?? label}
      className={`group inline-flex min-h-11 items-center justify-center gap-3 rounded-md px-5 font-mono text-xs uppercase tracking-[0.14em] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400 ${styles[variant]}`}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      variants={{
        rest: {
          y: 0,
          ...(isSecondary && { borderColor: "rgba(255,255,255,0.2)" }),
        },
        hover: {
          y: -2,
          ...(isSecondary && { borderColor: "rgba(255,255,255,0.8)" }),
        },
      }}
    >
      {!isArrow && iconElement}

      <motion.span
        aria-hidden="true"
        className="inline-flex"
        variants={{
          rest: {},
          hover: { transition: { staggerChildren: 0.02 } },
        }}
      >
        {label.split("").map((character, index) => (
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

      {isArrow && iconElement}
    </motion.a>
  );
};

export default ActionButton;