import { useLayoutEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SALON } from "../data/content";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  onBook: () => void;
  onExplore: () => void;
};

const HERO_BG =
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=2000&q=80";

export function Hero({ onBook, onExplore }: Props) {
  const root = useRef<HTMLElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const glow = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el || !bg.current || !glow.current) return;
    const ctx = gsap.context(() => {
      gsap.to(bg.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(glow.current, {
        opacity: 0.35,
        y: -30,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-[100dvh] snap-section items-center justify-center overflow-hidden bg-matte"
    >
      <div ref={bg} className="absolute inset-0 scale-110">
        <div
          className="h-full w-full bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_BG})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-matte/80 via-matte/70 to-matte" />
      </div>
      <div
        ref={glow}
        className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-gold/20 blur-[120px]"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs uppercase tracking-[0.45em] text-nude/90"
        >
          Mumbai · Since {SALON.established}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 font-display text-4xl leading-tight text-cream sm:text-6xl md:text-7xl"
        >
          <span className="block">Luxury Beauty.</span>
          <span className="block text-nude/95">Timeless Confidence.</span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-xl font-serif text-lg text-cream/75"
        >
          A quiet sanctuary for working women who expect precision, discretion, and
          luminous results—without the noise.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <button
            type="button"
            onClick={onBook}
            className="w-full rounded-full bg-gold px-10 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-matte shadow-glow transition hover:brightness-110 sm:w-auto"
          >
            Book Appointment
          </button>
          <button
            type="button"
            onClick={onExplore}
            className="w-full rounded-full border border-cream/25 px-10 py-3 text-sm font-medium uppercase tracking-[0.2em] text-cream transition hover:border-gold/50 hover:text-gold sm:w-auto"
          >
            Explore Services
          </button>
        </motion.div>
      </div>
      <motion.button
        type="button"
        aria-label="Scroll"
        onClick={onExplore}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-cream/50"
      >
        <span className="text-[10px] uppercase tracking-[0.35em]">Scroll</span>
        <span className="h-10 w-[1px] bg-gradient-to-b from-gold/60 to-transparent" />
      </motion.button>
    </section>
  );
}
