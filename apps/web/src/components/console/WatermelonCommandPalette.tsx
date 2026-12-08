import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m, useReducedMotion } from "motion/react";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";

export type PaletteCmd = {
  name: string;
  group: string;
  keys?: string;
  run: () => void;
};

declare global {
  interface Window {
    __lumenGetCmds?: () => PaletteCmd[];
    __lumenPaletteOpen?: boolean;
  }
}

function cmdInitials(s: string): string {
  const clean = s.replace("主题：", "").trim();
  const words = clean.split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return ((words[0]?.[0] ?? "") + (words[1]?.[0] ?? "")).toUpperCase();
  }
  return [...clean].slice(0, 2).join("").toUpperCase() || "⌘";
}

export function WatermelonCommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [sel, setSel] = useState(0);
  const [cmds, setCmds] = useState<PaletteCmd[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduceMotion = useReducedMotion();

  const syncCmds = useCallback(() => {
    const list = window.__lumenGetCmds?.() ?? [];
    setCmds(list);
  }, []);

  useEffect(() => {
    syncCmds();
    window.addEventListener("lumen:cmds-updated", syncCmds);
    const onOpen = () => {
      syncCmds();
      setQuery("");
      setSel(0);
      setOpen(true);
    };
    window.addEventListener("lumen:open-palette", onOpen);
    return () => {
      window.removeEventListener("lumen:cmds-updated", syncCmds);
      window.removeEventListener("lumen:open-palette", onOpen);
    };
  }, [syncCmds]);

  useEffect(() => {
    window.__lumenPaletteOpen = open;
    if (open) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 20);
      return () => window.clearTimeout(id);
    }
  }, [open]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cmds
      .filter(
        (c) =>
          !q ||
          (c.name + " " + c.group + " " + (c.keys || ""))
            .toLowerCase()
            .includes(q),
      )
      .slice(0, 12);
  }, [cmds, query]);

  useEffect(() => {
    setSel((prev) => Math.min(prev, Math.max(shown.length - 1, 0)));
  }, [shown.length]);

  const runItem = useCallback((idx: number) => {
    const item = shown[idx];
    if (!item) return;
    setOpen(false);
    item.run();
  }, [shown]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (open) {
          setOpen(false);
        } else {
          syncCmds();
          setQuery("");
          setSel(0);
          setOpen(true);
        }
        return;
      }
      if (!open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSel((prev) => (prev + 1) % Math.max(shown.length, 1));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSel((prev) => (prev - 1 + shown.length) % Math.max(shown.length, 1));
      } else if (e.key === "Enter") {
        e.preventDefault();
        runItem(sel);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, shown.length, sel, runItem, syncCmds]);

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <AnimatePresence>
          {open && (
            <m.div
              key="wm-palette-overlay"
              role="dialog"
              aria-modal="true"
              aria-label="命令面板"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={(e) => {
                if (e.target === e.currentTarget) setOpen(false);
              }}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm pt-[12vh] px-4 pb-4"
            >
              <m.div
                initial={reduceMotion ? false : { opacity: 0, y: -10, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -6, scale: 0.98 }}
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
                className="mx-auto max-w-[600px] overflow-hidden rounded-2xl border border-[var(--ld-line)] bg-[var(--ld-card)] shadow-[var(--ld-shadow-pop)]"
              >
                <div className="flex items-center gap-3 px-4 h-[54px] border-b border-[var(--ld-soft-line)]">
                  <Search className="size-[18px] shrink-0 text-[var(--ld-muted)]" aria-hidden="true" />
                  <input
                    ref={inputRef}
                    id="pq"
                    value={query}
                    onChange={(e) => {
                      setQuery(e.target.value);
                      setSel(0);
                    }}
                    placeholder="搜书签或命令，如 github、深色、日报"
                    autoComplete="off"
                    aria-label="命令搜索"
                    className="flex-1 min-w-0 border-0 bg-transparent text-[15.5px] text-[var(--ld-fg)] placeholder:text-[var(--ld-muted)] outline-none"
                  />
                  <kbd className="font-mono text-[11px] px-1.5 py-0.5 rounded border border-[var(--ld-line)] bg-[var(--ld-panel)] text-[var(--ld-muted)]">
                    Esc
                  </kbd>
                </div>

                <ul
                  id="plist"
                  role="listbox"
                  className="max-h-[50vh] overflow-y-auto p-1.5 list-none m-0"
                >
                  {shown.length === 0 ? (
                    <li className="py-6 px-4 text-center text-sm text-[var(--ld-muted)]">
                      没有匹配项
                    </li>
                  ) : (
                    shown.map((item, i) => {
                      const active = i === sel;
                      return (
                        <li
                          key={`${item.group}-${item.name}-${i}`}
                          role="option"
                          aria-selected={active}
                          onMouseEnter={() => setSel(i)}
                          onClick={() => runItem(i)}
                          className={cn(
                            "relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14.5px] cursor-pointer select-none min-w-0 transition-colors",
                            active ? "text-[var(--ld-fg)]" : "text-[var(--ld-fg)]/85",
                          )}
                        >
                          {active && (
                            <m.span
                              layoutId="wm-cmd-active"
                              transition={
                                reduceMotion
                                  ? { duration: 0 }
                                  : { type: "spring", stiffness: 420, damping: 32 }
                              }
                              className="absolute inset-0 rounded-xl bg-[var(--ld-card-hover)] border border-[var(--ld-soft-line)]"
                              aria-hidden="true"
                            />
                          )}
                          <span
                            className={cn(
                              "relative z-10 size-7 shrink-0 grid place-items-center rounded-lg border font-mono text-[11px] font-semibold transition-colors",
                              active
                                ? "border-[var(--ld-brand)] bg-[var(--ld-brand-soft)] text-[var(--ld-brand-text)]"
                                : "border-[var(--ld-soft-line)] bg-[var(--ld-panel)] text-[var(--ld-muted)]",
                            )}
                          >
                            {cmdInitials(item.name)}
                          </span>
                          <span className="relative z-10 min-w-0 flex-1 truncate font-medium">
                            {item.name}
                          </span>
                          <span className="relative z-10 ml-auto shrink-0 rounded-full border border-[var(--ld-soft-line)] bg-[var(--ld-panel)] px-2 py-0.5 font-mono text-[11px] text-[var(--ld-muted)]">
                            {item.group}
                          </span>
                        </li>
                      );
                    })
                  )}
                </ul>
              </m.div>
            </m.div>
          )}
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  );
}

export default WatermelonCommandPalette;
