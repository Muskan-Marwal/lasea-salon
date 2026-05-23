import { motion } from "framer-motion";
import { SALON } from "../data/content";

const fade = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
};

export function About() {
  return (
    <section
      id="about"
      className="snap-section scroll-mt-28 bg-cream py-24 dark:bg-matte dark:py-28"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
        <motion.div {...fade}>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Our story</p>
          <h2 className="mt-4 font-display text-4xl text-matte dark:text-cream md:text-5xl">
            Crafted calm in the heart of Mumbai
          </h2>
          <p className="mt-6 font-serif text-lg leading-relaxed text-matte/70 dark:text-cream/70">
            Since {SALON.established}, Lasea has been a private address for women who move
            fast and still choose softness. We believe luxury is felt in the details: hushed
            rooms, immaculate hygiene, and artists who honour your time.
          </p>
          <p className="mt-4 font-serif text-lg leading-relaxed text-matte/70 dark:text-cream/70">
            From corner-office days to celebration nights, we design beauty that reads as
            effortless—because the work should never show.
          </p>
          <div className="mt-10 grid grid-cols-2 gap-6">
            <div className="glass-light rounded-2xl p-6 shadow-glass">
              <p className="font-display text-3xl text-gold">25+</p>
              <p className="mt-2 text-sm text-matte/60 dark:text-cream/60">
                Years of trusted artistry
              </p>
            </div>
            <div className="glass-light rounded-2xl p-6 shadow-glass">
              <p className="font-display text-3xl text-gold">4.9</p>
              <p className="mt-2 text-sm text-matte/60 dark:text-cream/60">
                Average guest satisfaction
              </p>
            </div>
          </div>
        </motion.div>
        <motion.div
          {...fade}
          transition={{ ...fade.transition, delay: 0.1 }}
          className="relative"
        >
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-gold/15 via-transparent to-nude/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-matte/10 shadow-glass dark:border-white/10">
            <img
              src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=1200&q=80"
              alt="Lasea interior atmosphere"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-matte/50 to-transparent" />
            <p className="absolute bottom-6 left-6 font-serif text-cream/90">
              Altamount calm · editorial light
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
