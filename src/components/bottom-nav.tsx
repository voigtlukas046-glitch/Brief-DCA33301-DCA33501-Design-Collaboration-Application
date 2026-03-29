"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Gift, House, Layers3, SquareCheckBig, User2 } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/app", label: "Home", icon: House },
  { href: "/app/tasks", label: "Tasks", icon: SquareCheckBig },
  { href: "/app/groups", label: "Groups", icon: Layers3 },
  { href: "/app/rewards", label: "Rewards", icon: Gift },
  { href: "/app/profile", label: "Profile", icon: User2 },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 px-2">
      <div className="grid grid-cols-5 rounded-[28px] border border-white/80 bg-[rgba(255,255,255,0.9)] p-2 shadow-[0_18px_60px_rgba(25,60,82,0.18)] backdrop-blur-2xl">
        {items.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center gap-1 rounded-[22px] px-2 py-2 text-[11px] font-semibold transition-all",
                active
                  ? "bg-[#FD9A4A] text-[#193C52] shadow-[0_14px_30px_rgba(253,154,74,0.34)]"
                  : "text-slate-500"
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
