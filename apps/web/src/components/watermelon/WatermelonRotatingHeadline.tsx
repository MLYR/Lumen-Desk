import { useEffect, useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from "motion/react";

const WORDS = ["新东西", "微交互", "好工具", "小实验"] as const;

export function WatermelonRotatingHeadline() {
  const [mounted, setMounted] = useState(false);
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setMounted(true);
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % WORDS.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [reduceMotion]);

  if (!mounted || reduceMotion) {
    return (
      <em className="not-italic text-[var(--ld-brand-text)] whitespace-nowrap">
        {WORDS[0]}
      </em>
    );
  }

  const current = WORDS[index] ?? WORDS[0];

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <span className="relative inline-flex items-baseline align-baseline overflow-hidden px-0.5 -mx-0.5">
          <AnimatePresence mode="wait" initial={false}>
            <m.em
              key={current}
              initial={{ opacity: 0, y: 12, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -12, filter: "blur(4px)" }}
              transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
              className="not-italic text-[var(--ld-brand-text)] whitespace-nowrap underline decoration-[var(--ld-brand)]/45 decoration-2 underline-offset-8"
            >
              {current}
            </m.em>
          </AnimatePresence>
        </span>
      </MotionConfig>
    </LazyMotion>
  );
}

export default WatermelonRotatingHeadline;
