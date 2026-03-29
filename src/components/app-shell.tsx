import Link from "next/link";
import { Bell, Flame, Sparkles } from "lucide-react";
import { BottomNav } from "@/components/bottom-nav";
import { BrandLogo } from "@/components/brand-logo";
import { initials } from "@/lib/utils";

export function AppShell({
  user,
  children,
}: {
  user: {
    name: string;
    totalPoints: number;
    streakCount: number;
    avatarUrl: string | null;
  };
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md flex-col bg-[radial-gradient(circle_at_top,_rgba(253,154,74,0.18),_transparent_38%),linear-gradient(180deg,#fffdf9_0%,#f6f9fb_100%)] pb-24 shadow-[0_30px_80px_rgba(25,60,82,0.16)]">
      <header className="sticky top-0 z-20 border-b border-white/50 bg-white/72 px-5 pb-4 pt-6 backdrop-blur-xl">
        <div className="mb-4 flex items-center justify-between">
          <div className="space-y-2">
            <BrandLogo compact className="nav-brand rounded-[24px]" />
            <p className="pl-1 text-sm font-semibold text-slate-500">Keep the streak alive</p>
          </div>
          <div className="flex items-center gap-2">
            <Link href="/app/settings" className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[rgba(157,193,197,0.18)] text-slate-700 shadow-soft">
              <Bell className="h-4 w-4" />
            </Link>
            <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl bg-slate-900 text-sm font-bold text-white shadow-lg">
              {user.avatarUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={user.avatarUrl} alt={user.name} className="h-full w-full object-cover" />
              ) : (
                initials(user.name)
              )}
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="rounded-3xl bg-white px-3 py-3 shadow-soft">
            <div className="mb-2 flex items-center gap-2 text-slate-500">
              <Flame className="h-4 w-4 text-[#FD9A4A]" />
              <span className="text-xs font-semibold">Streak</span>
            </div>
            <p className="font-heading text-lg font-black text-slate-900">{user.streakCount} days</p>
          </div>
          <div className="rounded-3xl bg-[#193C52] px-3 py-3 text-white shadow-soft">
            <div className="mb-2 flex items-center gap-2 text-white/70">
              <Sparkles className="h-4 w-4 text-[#FD9A4A]" />
              <span className="text-xs font-semibold">Points</span>
            </div>
            <p className="font-heading text-lg font-black">{user.totalPoints}</p>
          </div>
          <Link href="/app/profile" className="rounded-3xl bg-white px-3 py-3 shadow-soft">
            <div className="mb-2 flex items-center gap-2 text-slate-500">
              <Bell className="h-4 w-4 text-[#9DC1C5]" />
              <span className="text-xs font-semibold">Status</span>
            </div>
            <p className="font-heading text-lg font-black text-slate-900">Live</p>
          </Link>
        </div>
      </header>
      <main className="flex-1 px-5 py-5">{children}</main>
      <BottomNav />
    </div>
  );
}
