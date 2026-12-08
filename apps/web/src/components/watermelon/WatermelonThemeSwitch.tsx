import { useEffect, useState } from "react";
import { LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from "motion/react";
import { Contrast, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type ThemeMode = "auto" | "light" | "dark";

const OPTIONS: ReadonlyArray<{
  id: ThemeMode;
  label: string;
  title: string;
  Icon: typeof Contrast;
}> = [
  { id: "auto", label: "自动", title: "自动：白天浅色，夜间深色", Icon: Contrast },
  { id: "light", label: "浅色", title: "浅色模式", Icon: Sun },
  { id: "dark", label: "深色", title: "深色模式", Icon: Moon },
];

declare global {
  interface Window {
    getThemeMode?: () => string;
    setThemeMode?: (mode: string) => void;
    normalizeThemeMode?: (mode: string | null) => ThemeMode;
  }
}

export function WatermelonThemeSwitch() {
  const [mounted, setMounted] = useState(false);
  const [mode, setMode] = useState<ThemeMode>("auto");
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const readCurrent = () => {
      const raw =
        window.getThemeMode?.() ??
        new URLSearchParams(location.search).get("theme") ??
        localStorage.getItem("themeMode") ??
        "auto";
      return window.normalizeThemeMode?.(raw) ?? (raw === "light" || raw === "dark" ? raw : "auto");
    };

    setMode(readCurrent());
    setMounted(true);

    const onThemeChange = (e: Event) => {
      const detail = (e as CustomEvent<{ mode?: string }>).detail;
      if (detail?.mode) {
        const next = window.normalizeThemeMode?.(detail.mode) ?? "auto";
        setMode(next);
      }
    };

    window.addEventListener("lumen:theme-change", onThemeChange);
    return () => window.removeEventListener("lumen:theme-change", onThemeChange);
  }, []);

  const handleSelect = (next: ThemeMode) => {
    setMode(next);
    window.setThemeMode?.(next);
  };

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div
          className="inline-flex items-center rounded-full bg-[var(--ld-panel)] p-[3px] gap-0.5 shadow-[var(--ld-shadow-tactile)]"
          role="group"
          aria-label="主题模式"
        >
          {OPTIONS.map(({ id, label, title, Icon }) => {
            const active = mounted ? mode === id : id === "auto";
            return (
              <button
                key={id}
                type="button"
                data-wm-mode={id}
                title={title}
                aria-pressed={mounted ? active : undefined}
                onClick={() => handleSelect(id)}
                className={cn(
                  "relative inline-flex items-center justify-center gap-1.5 h-7 px-2 md:px-2.5 rounded-full text-[12.5px] font-medium cursor-pointer transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "text-[var(--ld-fg)]"
                    : "text-[var(--ld-muted)] hover:text-[var(--ld-fg)]",
                )}
              >
                {mounted && active && (
                  <m.span
                    layoutId="wm-theme-pill"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 360, damping: 28, mass: 0.7 }
                    }
                    className="absolute inset-0 rounded-full bg-[var(--ld-card)] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_1px_2px_rgba(0,0,0,0.12)] ring-1 ring-[var(--ld-soft-line)]"
                    aria-hidden="true"
                  />
                )}
                <Icon className="relative z-10 size-3.5 shrink-0" strokeWidth={2} aria-hidden="true" />
                <span className="hidden md:inline relative z-10 whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default WatermelonThemeSwitch;
