import { type ReactNode, useState } from "react";
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from "motion/react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

export interface CopyConfirmBadgeProps {
  label?: string;
  valueToCopy: string;
  icon?: ReactNode;
  copyText?: string;
  copiedText?: string;
  className?: string;
}

/** Watermelon UI Registry: copy-confirm 交互组件（适配浅/深双主题） */
export function CopyConfirmBadge({
  label,
  valueToCopy,
  icon,
  copyText = "复制",
  copiedText = "已复制",
  className,
}: CopyConfirmBadgeProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(valueToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // 忽略剪贴板权限拒绝
    }
  }

  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <div className={cn("inline-flex items-center gap-1.5", className)}>
          {label && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ld-soft-line)] bg-[var(--ld-panel)] px-3 py-1.5 text-xs font-medium text-[var(--ld-fg)]">
              {icon && <span className="text-[var(--ld-muted)]">{icon}</span>}
              <span>{label}</span>
            </span>
          )}
          <m.button
            type="button"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleCopy}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors",
              copied
                ? "border-[var(--ld-ok)] bg-[var(--ld-ok)] text-white"
                : "border-[var(--ld-line)] bg-[var(--ld-card)] text-[var(--ld-fg)] shadow-[var(--ld-shadow-tactile)] hover:bg-[var(--ld-card-hover)]",
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              {copied ? (
                <m.span
                  key="copied"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-1"
                >
                  <Check className="size-3.5" strokeWidth={2.5} aria-hidden="true" />
                  <span>{copiedText}</span>
                </m.span>
              ) : (
                <m.span
                  key="copy"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-1"
                >
                  <Copy className="size-3.5" strokeWidth={2} aria-hidden="true" />
                  <span>{copyText}</span>
                </m.span>
              )}
            </AnimatePresence>
          </m.button>
        </div>
      </MotionConfig>
    </LazyMotion>
  );
}

export default CopyConfirmBadge;
