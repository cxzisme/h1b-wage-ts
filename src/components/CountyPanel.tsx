"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MapPin, X } from "lucide-react";
import type { Soc } from "@/lib/socs";
import { LEVEL_COLORS, LEVEL_LABEL, type WageLevel } from "@/lib/colors";
import { classify, formatUsd, type WageMap as WageMapData } from "@/lib/wageLevel";

type CountyEntry = WageMapData[string];

export function CountyPanel({
  soc,
  salary,
  fips,
  onClose,
}: {
  soc: Soc;
  salary: number;
  fips: string | null;
  onClose: () => void;
}) {
  const [data, setData] = useState<WageMapData | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch(`/jobs/${soc.base}.json`)
      .then((r) => r.json())
      .then((d: WageMapData) => {
        if (!cancelled) setData(d);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [soc.base]);

  const entry: CountyEntry | undefined = fips && data ? data[fips] : undefined;
  const level: WageLevel = classify(salary, entry);

  return (
    <AnimatePresence>
      {fips && (
        <motion.aside
          key={fips}
          initial={{ x: 400, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 400, opacity: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 32 }}
          className="absolute right-4 top-4 bottom-4 z-10 flex w-[min(360px,calc(100vw-2rem))] flex-col rounded-xl border border-border bg-bg-surface/95 p-4 text-sm shadow-2xl backdrop-blur"
        >
          <div className="mb-3 flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <MapPin size={16} className="text-accent" />
              <div>
                <div className="font-semibold text-text-primary">
                  {entry ? entry.c : "County"}
                </div>
                <div className="text-xs text-text-muted">
                  {entry ? `${entry.s} · FIPS ${fips}` : `FIPS ${fips}`}
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded p-1 text-text-muted hover:bg-bg-elevated hover:text-text-primary"
              aria-label="Close"
            >
              <X size={16} />
            </button>
          </div>

          <div className="mb-4 rounded-lg border border-border bg-bg-elevated/60 p-3">
            <div className="text-xs text-text-muted">Selected role</div>
            <div className="text-text-primary">{soc.title}</div>
            <div className="text-xs text-text-muted">SOC {soc.code}</div>
          </div>

          {entry ? (
            <>
              <div className="mb-3 flex items-center gap-2 rounded-lg border border-border bg-bg-elevated/60 p-3">
                <span
                  className="inline-block h-3 w-3 rounded-sm ring-1 ring-black/40"
                  style={{ background: LEVEL_COLORS[level] }}
                />
                <div className="flex-1">
                  <div className="text-xs text-text-muted">
                    Salary {formatUsd(salary)} qualifies as
                  </div>
                  <div className="font-semibold text-text-primary">
                    {level === "NONE" ? "Below Level 1" : LEVEL_LABEL[level]}
                  </div>
                </div>
                {level !== "NONE" && (
                  <CheckCircle2 size={16} className="text-accent" />
                )}
              </div>

              <ul className="space-y-1.5 thin-scroll overflow-y-auto pr-1">
                {(["l4", "l3", "l2", "l1"] as const).map((k, i) => {
                  const lvl: WageLevel = (["L4", "L3", "L2", "L1"] as const)[i];
                  const v = entry[k];
                  const isMatch = lvl === level;
                  return (
                    <li
                      key={k}
                      className={`flex items-center justify-between rounded-md border px-3 py-2 ${
                        isMatch
                          ? "border-accent/60 bg-accent/10"
                          : "border-border bg-bg-elevated/40"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className="inline-block h-2.5 w-2.5 rounded-sm ring-1 ring-black/40"
                          style={{ background: LEVEL_COLORS[lvl] }}
                        />
                        <span className="text-text-primary">{lvl}</span>
                        <span className="text-xs text-text-muted">
                          {LEVEL_LABEL[lvl]}
                        </span>
                      </div>
                      <span className="font-medium tabular-nums text-text-primary">
                        {formatUsd(v)}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </>
          ) : (
            <div className="rounded-lg border border-border bg-bg-elevated/40 p-4 text-text-muted">
              No prevailing-wage data published for this county for the selected role.
            </div>
          )}

          <div className="mt-4 border-t border-border pt-3 text-[11px] leading-snug text-text-muted">
            Source: U.S. Department of Labor FLC Data Center (FY 2027 prevailing wages,
            July 2025 – June 2026). For informational purposes only — not legal advice.
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
