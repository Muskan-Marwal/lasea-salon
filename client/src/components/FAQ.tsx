import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQS } from "../data/content";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="snap-section scroll-mt-28 bg-cream py-24 dark:bg-matte">
      <div className="mx-auto max-w-3xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-gold">FAQ</p>
          <h2 className="mt-4 font-display text-4xl text-matte dark:text-cream md:text-5xl">
            Thoughtful answers
          </h2>
        </motion.div>
        <div className="mt-12 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <motion.div
                key={item.q}
                layout
                className="overflow-hidden rounded-2xl border border-matte/10 bg-white/50 shadow-glass dark:border-white/10 dark:bg-white/[0.04]"
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left"
                >
                  <span className="font-display text-lg text-matte dark:text-cream">
                    {item.q}
                  </span>
                  <span className="text-gold">{isOpen ? "−" : "+"}</span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <p className="px-5 pb-5 text-sm leading-relaxed text-matte/70 dark:text-cream/65">
                        {item.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
