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
      <div className="mx-auto max-w-[1440px] px-6">
        <div className="flex h-9 items-center gap-1">
          {items.map((item) => (
            <Link
              key={item.href}
              href={`${item.href}${suffix}`}
              className={cn(
                "px-3 h-9 inline-flex items-center text-xs font-medium border-b-2 transition-colors",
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
