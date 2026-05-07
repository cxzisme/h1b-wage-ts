"use client";

import { useState } from "react";
import { Header } from "@/components/Header";
import { SocSelect } from "@/components/SocSelect";
import { SalaryInput } from "@/components/SalaryInput";
import { Legend } from "@/components/Legend";
import { WageMap } from "@/components/WageMap";
import { CountyPanel } from "@/components/CountyPanel";
import { DEFAULT_SOC, type Soc } from "@/lib/socs";

export default function Page() {
  const [soc, setSoc] = useState<Soc>(DEFAULT_SOC);
  const [salary, setSalary] = useState<number>(120000);
  const [selectedFips, setSelectedFips] = useState<string | null>(null);

  return (
    <main className="flex h-screen flex-col bg-bg-base text-text-primary">
      <Header>
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <SocSelect value={soc} onChange={setSoc} />
          <SalaryInput value={salary} onChange={setSalary} />
        </div>
      </Header>

      <div className="relative flex-1">
        <WageMap
          soc={soc}
          salary={salary}
          selectedFips={selectedFips}
          onSelect={setSelectedFips}
        />
        <Legend />
        <CountyPanel
          soc={soc}
          salary={salary}
          fips={selectedFips}
          onClose={() => setSelectedFips(null)}
        />
      </div>
    </main>
  );
}
