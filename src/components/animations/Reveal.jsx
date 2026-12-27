import { motion } from 'framer-motion';

/**
 * Subtle vertical settle reveal — never traps content at opacity: 0.
 */
export function Reveal({ children, delay = 0, className = '', y = 16 }) {
  return (
    <motion.div
      initial={{ y }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
