import { motion, AnimatePresence } from "framer-motion";

type Props = {
  visible: boolean;
  onDone: () => void;
};

export function LoadingScreen({ visible, onDone }: Props) {
  return (
    <AnimatePresence onExitComplete={onDone}>
      {visible && (
        <motion.div
          key="loader"
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-matte text-cream"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center"
          >
            <p className="font-display text-4xl sm:text-5xl tracking-[0.2em] text-gold/90">
              LASEA
            </p>
            <p className="mt-4 font-serif text-lg text-nude/90">
              Luxury beauty · Mumbai
            </p>
          </motion.div>
          <motion.div
            className="mt-12 h-[1px] w-40 bg-gradient-to-r from-transparent via-gold/60 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.p
            className="mt-8 text-xs uppercase tracking-[0.35em] text-cream/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Preparing your experience
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
