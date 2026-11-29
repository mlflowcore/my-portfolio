import { useEffect, useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import { FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";

const EMAIL = "chhatraneupane999@gmail.com";
const WHATSAPP_NUMBER = "9779860467878";

const BOOKING_URL = "";

const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi Chhatra, I found your portfolio and would like to connect.",
)}`;

const socials = [
  { label: "WhatsApp", handle: "Quick chat or Schedule a Call. ", href: whatsappUrl, Icon: FaWhatsapp },
  // {
  //   label: "GitHub",
  //   handle: "@chhatraraj",
  //   href: "https://github.com/chhatraraj",
  //   Icon: FaGithub,
  // },
  // {
  //   label: "LinkedIn",
  //   handle: "Chhatra Neupane",
  //   href: "https://www.linkedin.com/in/chhatra-neupane-95476b296",
  //   Icon: FaLinkedinIn,
  // },
  {
    label: "Instagram",
    handle: "click here to connect in person, Thanks!",
    href: "https://www.instagram.com/chhatra_neupane09",
    Icon: FaInstagram,
  },
];

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400";

const button = `inline-flex h-10 items-center justify-center rounded-full px-5 text-xs transition-colors duration-300 ${focusRing}`;

const footerText =
  "font-sans text-xs font-light leading-5 tracking-wide text-gray-500";

export default function ContactWithFooter() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section
        id="contact"
        className="bg-[#080808] px-6 pb-6 pt-24 font-sans text-white sm:px-10 lg:px-14 lg:pt-32"
      >
        <motion.div
          className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.2fr_0.8fr] lg:gap-24"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {/* Message */}
          <div className="flex flex-col items-start">
            <h2 className="text-3xl font-light leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Let&apos;s connect and
              <span className="block text-orange-400">build something solid.</span>
            </h2>

            <p className="mt-6 max-w-md text-sm font-light leading-7 text-gray-400">
              Have a role, an idea or an engineering problem to discuss? I&apos;d
              be glad to hear from you.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={`mailto:${EMAIL}`}
                className={`${button} bg-white text-black hover:bg-orange-100`}
              >
                Send an email
              </a>
              {/* <a
                href={BOOKING_URL || whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${button} border border-white/15 text-white hover:border-white/40`}
              >
                {BOOKING_URL ? "Schedule a call" : "Message on WhatsApp"}
              </a> */}
            </div>

            <button
              type="button"
              onClick={copyEmail}
              className={`mt-5 flex flex-wrap items-center gap-3 py-2 text-left text-xs font-light tracking-wide text-gray-500 transition-colors hover:text-white ${focusRing}`}
            >
              <span className="break-all">{EMAIL}</span>
              <span aria-live="polite" className="text-orange-400">
                {copied ? "Copied ✓" : "Copy"}
              </span>
            </button>
          </div>

          {/* Social links */}
          <ul className="w-full divide-y divide-[#1f1f1f] self-center lg:max-w-sm lg:justify-self-end">
            {socials.map(({ label, handle, href, Icon }) => (
              <li key={label} className="border-[#1f1f1f]">
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center gap-4 py-4 ${focusRing}`}
                >
                  <Icon
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-gray-500 transition-colors group-hover:text-orange-400"
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm text-gray-200 transition-colors group-hover:text-white">
                      {label}
                    </span>
                    <span className="mt-0.5 block truncate text-xs font-light text-gray-500">
                      {handle}
                    </span>
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-sm text-gray-600 transition-all duration-300 group-hover:text-orange-400 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <footer className="mx-auto mt-24 flex max-w-7xl flex-wrap items-center justify-between gap-4 border-t border-[#1f1f1f] pt-6">
          <span className={footerText}>
            © {new Date().getFullYear()} Chhatra Raj Neupane. All rights reserved.
          </span>
          <a
            href="#home"
            className={`${footerText} py-2 transition-colors hover:text-orange-400 ${focusRing}`}
          >
            Back to top <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </section>
    </MotionConfig>
  );
}