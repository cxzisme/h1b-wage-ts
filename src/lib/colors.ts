export type WageLevel = "L1" | "L2" | "L3" | "L4" | "NONE";

export const LEVEL_COLORS: Record<WageLevel, string> = {
  L4: "#10b981",
  L3: "#3b82f6",
  L2: "#f59e0b",
  L1: "#ef4444",
  NONE: "#374151",
};

export const LEVEL_LABEL: Record<WageLevel, string> = {
  L1: "Level 1 (entry)",
  L2: "Level 2 (qualified)",
  L3: "Level 3 (experienced)",
  L4: "Level 4 (fully competent)",
  NONE: "Below L1 / no data",
};

export const LEVEL_ORDER: WageLevel[] = ["L4", "L3", "L2", "L1", "NONE"];
