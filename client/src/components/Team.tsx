import { motion } from "framer-motion";
import { STYLISTS } from "../data/content";

export function Team() {
  return (
    <section id="team" className="snap-section scroll-mt-28 bg-cream py-24 dark:bg-matte">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Artists</p>
          <h2 className="mt-4 font-display text-4xl text-matte dark:text-cream md:text-5xl">
            The hands behind the glow
          </h2>
        </motion.div>
        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STYLISTS.map((m, i) => (
            <motion.article
              key={m.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -6 }}
              className="group overflow-hidden rounded-2xl border border-matte/10 bg-white/40 shadow-glass backdrop-blur-md dark:border-white/10 dark:bg-white/[0.04]"
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={m.image}
                  alt={m.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-matte/70 via-transparent to-transparent opacity-80 transition group-hover:opacity-95 dark:from-matte/90" />
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-display text-2xl text-cream">{m.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">{m.role}</p>
                </div>
              </div>
              <p className="p-4 text-sm leading-relaxed text-matte/70 dark:text-cream/70">
                {m.bio}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
