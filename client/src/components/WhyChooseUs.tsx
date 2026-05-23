import { motion } from "framer-motion";

const items = [
  {
    title: "Experienced professionals",
    body: "Senior artists with editorial and luxury house training.",
    icon: "✶",
  },
  {
    title: "Premium products",
    body: "Curated lines chosen for performance—not packaging noise.",
    icon: "◇",
  },
  {
    title: "Hygiene standards",
    body: "Medical-grade sanitation between every guest, every time.",
    icon: "◆",
  },
  {
    title: "Personalized care",
    body: "Consultations that listen to your calendar, skin, and stress.",
    icon: "○",
  },
  {
    title: "Trusted since 1999",
    body: "A Mumbai institution for women who value discretion.",
    icon: "✦",
  },
];

export function WhyChooseUs() {
  return (
    <section className="snap-section bg-cream py-24 dark:bg-matte">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Why Lasea</p>
          <h2 className="mt-4 font-display text-4xl text-matte dark:text-cream md:text-5xl">
            Quiet proof, not promises
          </h2>
        </motion.div>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.75, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className="glass-light rounded-2xl p-8 text-left shadow-glass"
            >
              <span className="text-gold">{it.icon}</span>
              <h3 className="mt-4 font-display text-2xl text-matte dark:text-cream">
                {it.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-matte/65 dark:text-cream/65">
                {it.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
