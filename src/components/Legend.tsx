import { LEVEL_COLORS, LEVEL_LABEL, LEVEL_ORDER } from "@/lib/colors";

export function Legend() {
  return (
    <div className="pointer-events-none absolute bottom-4 left-4 z-10 max-w-xs rounded-xl border border-border bg-bg-surface/90 p-3 text-xs shadow-lg backdrop-blur">
      <div className="mb-2 font-semibold text-text-primary">
        Wage level your salary qualifies for
      </div>
      <ul className="space-y-1.5">
        {LEVEL_ORDER.map((lvl) => (
          <li key={lvl} className="flex items-center gap-2 text-text-muted">
            <span
              className="inline-block h-3 w-3 rounded-sm ring-1 ring-black/40"
              style={{ background: LEVEL_COLORS[lvl] }}
            />
            <span className="text-text-primary">{lvl}</span>
            <span>· {LEVEL_LABEL[lvl]}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
