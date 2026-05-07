import type { WageLevel } from "./colors";

export type CountyWage = {
  c: string;
  s: string;
  l1: number;
  l2: number;
  l3: number;
  l4: number;
};

export type WageMap = Record<string, CountyWage>;

export function classify(salary: number, w: CountyWage | undefined): WageLevel {
  if (!w || !Number.isFinite(salary) || salary <= 0) return "NONE";
  if (salary >= w.l4) return "L4";
  if (salary >= w.l3) return "L3";
  if (salary >= w.l2) return "L2";
  if (salary >= w.l1) return "L1";
  return "NONE";
}

export function formatUsd(n: number | undefined): string {
  if (n == null || !Number.isFinite(n)) return "—";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function padFips(fips: string | number): string {
  const s = String(fips);
  return s.length >= 5 ? s : s.padStart(5, "0");
}
