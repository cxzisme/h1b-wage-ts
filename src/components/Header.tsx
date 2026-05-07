import { MapPinned } from "lucide-react";
import type { ReactNode } from "react";

export function Header({ children }: { children?: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 flex flex-col gap-3 border-b border-border bg-bg-surface/90 px-4 py-3 backdrop-blur md:flex-row md:items-center md:justify-between md:px-6">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/15 text-accent">
          <MapPinned size={18} />
        </div>
        <div>
          <h1 className="text-base font-semibold leading-tight text-text-primary md:text-lg">
            H-1B Wage Atlas
          </h1>
          <p className="text-xs text-text-muted md:text-sm">
            Prevailing wages by county · DOL FLC FY 2027
          </p>
        </div>
      </div>
      <div>{children}</div>
    </header>
  );
}
