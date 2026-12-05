import { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface CinemaRevealProps {
  children: ReactNode;
  id?: string;
  className?: string;
  delay?: number;
  yOffset?: number;
}

/**
 * Scroll-reactive reveal component using compositor-only transform & opacity.
 * Keeps content accessible without trapping layout geometry.
 */
export function CinemaReveal({
  children,
  id,
  className = '',
  delay = 0,
  yOffset = 32,
}: CinemaRevealProps) {
  return (
    <motion.div
      id={id}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ParallaxFrameProps {
  children: ReactNode;
  className?: string;
  distance?: number;
}

/**
 * Continuous scroll-driven parallax container: translates elements vertically
 * as the user scrolls down the page.
 */
export function ParallaxFrame({
  children,
  className = '',
  distance = 40,
}: ParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface ChapterHeaderProps {
  studentLabel: string;
  chapterTitle: string;
  question: string;
}

/**
 * Scroll-animated editorial chapter header following Zero-Pill & Anti-Slop discipline.
 */
export function ChapterHeader({
  studentLabel,
  chapterTitle,
  question,
}: ChapterHeaderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0.15, 1]);
  const titleX = useTransform(scrollYProgress, [0, 1], [24, 0]);

  return (
    <div ref={ref} className="mb-10 lg:mb-14">
      <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-cyan-400 tracking-wide mb-3">
        <span>{studentLabel}</span>
        <span aria-hidden="true" className="text-slate-600">
          /
        </span>
        <span className="text-slate-400">محور بحثي تفاعلي</span>
      </div>

      <motion.h2
        style={{ x: titleX }}
        className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-50 leading-tight max-w-3xl text-balance"
      >
        {chapterTitle}
      </motion.h2>

      <p className="mt-4 text-base sm:text-lg text-slate-300 max-w-3xl leading-relaxed">
        {question}
      </p>

      <div className="mt-6 h-px w-full bg-slate-800/90 overflow-hidden">
        <motion.div
          style={{ scaleX: lineScale, transformOrigin: 'right center' }}
          className="h-full w-full bg-gradient-to-l from-cyan-400 via-sky-500 to-transparent"
        />
      </div>
    </div>
  );
}
