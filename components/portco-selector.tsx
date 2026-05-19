"use client";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { portcos } from "@/lib/data/seed";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";

export const ALL_PORTCOS = "all";

export function usePortfolioFilter() {
  const sp = useSearchParams();
  return sp.get("portco") ?? ALL_PORTCOS;
}

export function PortcoSelector() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const current = sp.get("portco") ?? ALL_PORTCOS;

  const onChange = (v: string) => {
    const params = new URLSearchParams(Array.from(sp.entries()));
    if (v === ALL_PORTCOS) {
      params.delete("portco");
    } else {
      params.set("portco", v);
    }
    const qs = params.toString();
    router.push(`${pathname}${qs ? `?${qs}` : ""}`);
  };

  return (
    <Select value={current} onValueChange={onChange}>
      <SelectTrigger className="w-full sm:min-w-[230px] sm:w-auto">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value={ALL_PORTCOS}>All Portfolio Companies</SelectItem>
        {portcos.map((p) => (
          <SelectItem key={p.id} value={p.id}>
            {p.name}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
