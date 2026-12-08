import { useEffect, useState } from "react";
import { LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const ENGINES = ["Bing", "Google", "百度", "GitHub", "MDN"] as const;

export function WatermelonEngineTabs() {
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState<string>("Bing");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const saved = localStorage.getItem("engineName") || "Bing";
    const resolved = ENGINES.includes(saved as (typeof ENGINES)[number]) ? saved : "Bing";
    setActive(resolved);
    setMounted(true);
  }, []);

  const selectEngine = (name: string) => {
    setActive(name);
    localStorage.setItem("engineName", name);
    window.dispatchEvent(new CustomEvent("lumen:engine-change", { detail: { engine: name } }));
    document.getElementById("q")?.focus();
  };

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div
          id="engines"
          className="inline-flex flex-wrap items-center gap-1 rounded-full bg-[var(--ld-panel)] p-1 w-fit border border-[var(--ld-soft-line)]"
          role="group"
          aria-label="搜索引擎"
        >
          {ENGINES.map((name) => {
            const isActive = mounted ? active === name : name === "Bing";
            return (
              <button
                key={name}
                type="button"
                data-n={name}
                aria-pressed={isActive}
                onClick={() => selectEngine(name)}
                className={cn(
                  "relative px-3 py-1 rounded-full font-mono text-[12.5px] font-medium cursor-pointer transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "text-[var(--ld-fg)]"
                    : "text-[var(--ld-muted)] hover:text-[var(--ld-fg)]",
                )}
              >
                {mounted && isActive && (
                  <m.span
                    layoutId="wm-engine-pill"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 28, mass: 0.7 }
                    }
                    className="absolute inset-0 rounded-full bg-[var(--ld-card)] shadow-[var(--ld-shadow-tactile)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{name}</span>
              </button>
            );
          })}
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default WatermelonEngineTabs;
