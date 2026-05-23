import { motion } from "framer-motion";

export function FloatingBookButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      type="button"
      onClick={onClick}
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.98 }}
      className="fixed bottom-6 right-4 z-[60] rounded-full bg-gold px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-matte shadow-glow sm:bottom-8 sm:right-8"
    >
      Book
    </motion.button>
  );
}
