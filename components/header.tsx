import { PortcoSelector } from "@/components/portco-selector";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 py-3 flex flex-col sm:flex-row gap-3 sm:gap-0 sm:items-end sm:justify-between">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-3">
          <h1 className="serif text-xl sm:text-2xl tracking-tight text-navy leading-tight">Portfolio Optimization</h1>
          <span className="text-[11px] sm:text-xs text-slate-500 font-medium">Opportunistic Credit Group</span>
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <span className="text-[10px] uppercase tracking-wide text-slate-400 font-medium hidden sm:inline">View</span>
          <PortcoSelector />
        </div>
      </div>
    </header>
  );
}
