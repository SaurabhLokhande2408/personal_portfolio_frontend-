import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Element-level scroll choreography primitives.
 * Moves *individual pieces inside a section* (columns, illustrations, panels,
 * stat cards) smoothly with scroll — ALWAYS kept at opacity: 1 so headings,
 * paragraphs, and cards can never get trapped invisible in lazy sections.
 */
export function DepthLayer({
  children,
  className = '',
  mode = 'rise', // 'rise' | 'splitLeft' | 'splitRight' | 'column' | 'pop' | 'orbit'
  offset = 30,
}) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const yColumn = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [offset, -offset]);
  const xLeft = useTransform(
    scrollYProgress,
    [0, 0.28, 0.78, 1],
    reduced ? [0, 0, 0, 0] : [-offset, 0, 0, -offset * 0.55]
  );
  const xRight = useTransform(
    scrollYProgress,
    [0, 0.28, 0.78, 1],
    reduced ? [0, 0, 0, 0] : [offset, 0, 0, offset * 0.55]
  );
  const rotOrbit = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [-2.2, 2.2]);
  const scalePop = useTransform(
    scrollYProgress,
    [0, 0.22, 0.82, 1],
    reduced ? [1, 1, 1, 1] : [0.94, 1, 1, 0.96]
  );

  let style = { y: yColumn };
  if (mode === 'splitLeft') style = { x: xLeft };
  else if (mode === 'splitRight') style = { x: xRight };
  else if (mode === 'orbit') style = { y: yColumn, rotate: rotOrbit };
  else if (mode === 'pop') style = { scale: scalePop };

  return (
    <div ref={ref} className={className}>
      <motion.div style={style} className="h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}
