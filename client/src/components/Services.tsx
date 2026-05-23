import { motion } from "framer-motion";
import { SERVICES } from "../data/content";

const card = {
  initial: { opacity: 0, y: 32 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
};

export function Services({ onBook }: { onBook: () => void }) {
  return (
    <section
      id="services"
      className="snap-section scroll-mt-28 bg-matte py-24 text-cream dark:bg-cream dark:text-matte"
    >
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Services</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">
            Rituals for hair, skin, and presence
          </h2>
          <p className="mt-4 font-serif text-lg text-cream/70 dark:text-matte/70">
            Each treatment is paced for restoration—never rushed, never loud.
          </p>
        </motion.div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <motion.article
              key={s.id}
              {...card}
              transition={{ duration: 0.75, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-glass backdrop-blur-xl dark:border-matte/10 dark:bg-matte/[0.04]"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={s.image}
                  alt={s.title}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte/80 to-transparent dark:from-cream/80" />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-cream/70 dark:text-matte/70">
                  {s.description}
                </p>
                <button
                  type="button"
                  onClick={onBook}
                  className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-gold transition hover:text-nude"
                >
                  Reserve →
                </button>
              </div>
              <div className="pointer-events-none absolute inset-0 opacity-0 transition group-hover:opacity-100">
                <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(200,169,107,0.12)]" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
