import type { ReactNode } from "react";

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium tracking-wide text-brand-hover">
      <span className="h-px w-6 bg-brand-hover/60" aria-hidden />
      {children}
    </span>
  );
}
