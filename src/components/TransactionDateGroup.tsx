import type { ReactNode } from "react";

export function TransactionDateGroup({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="px-5 pt-4 pb-2 text-[15px] leading-5 font-normal text-[#6d6d72]">{label}</h2>
      {children}
    </section>
  );
}
