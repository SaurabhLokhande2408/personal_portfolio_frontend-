import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Scroll-linked GPU parallax wrapper.
 * Moves & gently rotates focal illustrations as the user scrolls past.
 */
export function ScrollParallax({
  children,
  className = '',
  offset = 36,
  rotate = 0,
  scaleFrom = 1,
  scaleTo = 1,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [offset, -offset]);
  const r = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-rotate, rotate]);
  const s = useTransform(scrollYProgress, [0, 1], reduced ? [1, 1] : [scaleFrom, scaleTo]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y, rotate: r, scale: s }} className="will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
