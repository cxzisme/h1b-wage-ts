"use client";

import { Briefcase } from "lucide-react";
import { SOCS, type Soc } from "@/lib/socs";

export function SocSelect({
  value,
  onChange,
}: {
  value: Soc;
  onChange: (s: Soc) => void;
}) {
  return (
    <label className="group flex w-full items-center gap-2 rounded-lg border border-border bg-bg-elevated px-3 py-2 text-sm md:w-[360px]">
      <Briefcase size={16} className="text-text-muted" />
      <span className="hidden text-xs uppercase tracking-wide text-text-muted md:inline">
        Role
      </span>
      <select
        value={value.code}
        onChange={(e) => {
          const next = SOCS.find((s) => s.code === e.target.value);
          if (next) onChange(next);
        }}
        className="flex-1 cursor-pointer bg-transparent text-text-primary outline-none"
      >
        {SOCS.map((s) => (
          <option key={s.code} value={s.code} className="bg-bg-surface text-text-primary">
            {s.code} — {s.title}
          </option>
        ))}
      </select>
    </label>
  );
}
