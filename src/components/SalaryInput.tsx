"use client";

import { DollarSign } from "lucide-react";
import { useEffect, useState } from "react";

export function SalaryInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (n: number) => void;
}) {
  const [text, setText] = useState<string>(value ? value.toLocaleString("en-US") : "");

  useEffect(() => {
    setText(value ? value.toLocaleString("en-US") : "");
  }, [value]);

  return (
    <label className="flex w-full items-center gap-2 rounded-lg border border-border bg-bg-elevated px-3 py-2 text-sm md:w-[220px]">
      <DollarSign size={16} className="text-text-muted" />
      <span className="hidden text-xs uppercase tracking-wide text-text-muted md:inline">
        Salary
      </span>
      <input
        inputMode="numeric"
        value={text}
        onChange={(e) => {
          const raw = e.target.value.replace(/[^\d]/g, "");
          const n = raw ? parseInt(raw, 10) : 0;
          setText(n ? n.toLocaleString("en-US") : "");
          onChange(n);
        }}
        placeholder="120,000"
        className="w-full bg-transparent text-right tabular-nums text-text-primary outline-none placeholder:text-text-muted/60"
      />
    </label>
  );
}
