"use client";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const items = [
  { href: "/", label: "Dashboard" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/governance", label: "Governance" },
  { href: "/companies", label: "Companies" },
  { href: "/benchmarking", label: "Benchmarking" },
  { href: "/ai-library", label: "AI Use Cases" },
];

export function Nav() {
  const pathname = usePathname();
  const sp = useSearchParams();
  const qs = sp.toString();
  const suffix = qs ? `?${qs}` : "";

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6 overflow-x-auto thin-scroll">
        <div className="flex h-9 items-center gap-0 sm:gap-1 min-w-max">
          {items.map((item) => (
            <Link
              key={item.href}
              href={`${item.href}${suffix}`}
              className={cn(
                "px-2.5 sm:px-3 h-9 inline-flex items-center text-xs font-medium border-b-2 transition-colors whitespace-nowrap",
                isActive(item.href)
                  ? "border-navy text-navy"
                  : "border-transparent text-slate-500 hover:text-slate-900",
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
