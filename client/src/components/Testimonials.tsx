import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { TESTIMONIALS } from "../data/content";

export function Testimonials() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % TESTIMONIALS.length), 5200);
    return () => clearInterval(t);
  }, []);

  const cur = TESTIMONIALS[i]!;

  return (
    <section className="snap-section bg-matte py-24 text-cream">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <p className="text-xs uppercase tracking-[0.35em] text-gold">Voices</p>
        <h2 className="mt-4 font-display text-4xl md:text-5xl">Loved by Mumbai women</h2>
        <div className="relative mt-14 min-h-[220px]">
          <div className="pointer-events-none absolute -left-10 top-0 hidden h-32 w-32 rounded-full bg-gold/10 blur-3xl md:block" />
          <div className="pointer-events-none absolute -right-10 bottom-0 hidden h-32 w-32 rounded-full bg-nude/10 blur-3xl md:block" />
          <AnimatePresence mode="wait">
            <motion.figure
              key={cur.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-3xl rounded-3xl border border-white/10 bg-white/[0.04] p-10 shadow-glass backdrop-blur-xl"
            >
              <blockquote className="font-serif text-xl leading-relaxed text-cream/90 md:text-2xl">
                “{cur.quote}”
              </blockquote>
              <figcaption className="mt-8 text-sm uppercase tracking-[0.2em] text-gold">
                {cur.name}
                <span className="mt-2 block font-sans text-[11px] font-normal normal-case tracking-normal text-cream/50">
                  {cur.role}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex justify-center gap-2">
          {TESTIMONIALS.map((_, idx) => (
            <button
              key={idx}
              type="button"
              aria-label={`Show testimonial ${idx + 1}`}
              onClick={() => setI(idx)}
              className={`h-1.5 rounded-full transition-all ${
                idx === i ? "w-8 bg-gold" : "w-2 bg-cream/25 hover:bg-cream/40"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
