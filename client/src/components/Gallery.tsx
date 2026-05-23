import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GALLERY_IMAGES } from "../data/content";

export function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="gallery" className="snap-section scroll-mt-28 bg-matte py-24 text-cream">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Gallery</p>
          <h2 className="mt-4 font-display text-4xl md:text-5xl">Moments in soft light</h2>
        </motion.div>
        <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {GALLERY_IMAGES.map((src, i) => (
            <motion.button
              type="button"
              key={src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActive(src)}
              className="mb-4 block w-full overflow-hidden rounded-2xl border border-white/10 focus:outline-none focus:ring-2 focus:ring-gold/50"
            >
              <img
                src={src}
                alt=""
                className="w-full object-cover transition duration-700 hover:scale-[1.03]"
                loading="lazy"
              />
            </motion.button>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-matte/80 p-6 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.img
              src={active}
              alt="Preview"
              className="max-h-[85vh] max-w-4xl rounded-2xl border border-white/10 shadow-glass"
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
