import { PortcoSelector } from "@/components/portco-selector";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-[1440px] px-6 py-3 flex items-end justify-between">
        <div className="flex items-baseline gap-3">
          <h1 className="serif text-2xl tracking-tight text-navy">Portfolio Optimization</h1>
          <span className="text-xs text-slate-500 font-medium">Opportunistic Credit Group</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[10px] uppercase tracking-wide text-slate-400 font-medium">View</span>
          <PortcoSelector />
        </div>
      </div>
    </header>
  );
}
