import { motion } from "framer-motion";
import { useTheme } from "../context/ThemeContext";

type Props = {
  onBook: () => void;
};

export function Navbar({ onBook }: Props) {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-0 z-50 px-4 sm:px-8"
    >
      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-between rounded-2xl border border-matte/10 bg-cream/70 px-4 py-3 shadow-glass backdrop-blur-xl dark:border-white/10 dark:bg-matte/60">
        <a href="#top" className="font-display text-xl tracking-[0.25em] text-matte dark:text-cream">
          LASEA
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-matte/70 dark:text-cream/70 md:flex">
          <a className="transition hover:text-gold" href="#about">
            About
          </a>
          <a className="transition hover:text-gold" href="#services">
            Services
          </a>
          <a className="transition hover:text-gold" href="#booking">
            Book
          </a>
          <a className="transition hover:text-gold" href="#contact">
            Contact
          </a>
        </nav>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-full border border-matte/10 px-3 py-1.5 text-xs uppercase tracking-widest text-matte/70 transition hover:border-gold/40 hover:text-gold dark:border-white/15 dark:text-cream/70"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "Light" : "Dark"}
          </button>
          <button
            type="button"
            onClick={onBook}
            className="hidden rounded-full bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-widest text-matte shadow-glow-sm transition hover:brightness-110 sm:inline-block"
          >
            Book
          </button>
        </div>
      </div>
    </motion.header>
  );
}
