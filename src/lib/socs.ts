export type Soc = {
  code: string;
  base: string;
  title: string;
};

export const SOCS: readonly Soc[] = [
  { code: "15-2051.01", base: "15-2051", title: "Business Intelligence Analysts" },
  { code: "13-2051", base: "13-2051", title: "Financial and Investment Analysts" },
  { code: "15-2031", base: "15-2031", title: "Operations Research Analysts" },
  { code: "13-1111", base: "13-1111", title: "Management Analysts" },
  { code: "13-1161", base: "13-1161", title: "Market Research Analysts and Marketing Specialists" },
  { code: "11-2021", base: "11-2021", title: "Marketing Managers" },
  { code: "11-1021", base: "11-1021", title: "General and Operations Managers" },
] as const;

export const DEFAULT_SOC = SOCS[0];
