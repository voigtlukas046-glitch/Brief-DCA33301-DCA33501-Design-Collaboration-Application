import { Crown, Medal, TrendingUp } from "lucide-react";
import { requireUser } from "@/lib/auth";
import { getLeaderboard } from "@/lib/db";

export default async function LeaderboardPage() {
  await requireUser();
  const users = getLeaderboard(10);

  return (
    <div className="space-y-4">
      <section className="rounded-[30px] bg-[#193C52] p-5 text-white shadow-soft">
        <div className="mb-3 flex items-center gap-3">
          <Crown className="h-6 w-6 text-[#FD9A4A]" />
          <h2 className="font-heading text-3xl font-black">Leaderboard</h2>
        </div>
        <p className="text-sm text-white/75">A light competitive layer for your friends, class, and accountability group.</p>
      </section>

      {users.map((peer, index) => (
        <div key={peer.id} className="card-glass flex items-center justify-between rounded-[28px] p-4">
          <div className="flex items-center gap-3">
            <div className={`flex h-12 w-12 items-center justify-center rounded-[18px] font-heading text-lg font-black ${
              index === 0 ? "bg-[#FD9A4A] text-slate-950" : "bg-slate-100 text-slate-700"
            }`}>
              {index + 1}
            </div>
            <div>
              <p className="font-heading text-lg font-black text-slate-900">{peer.name}</p>
              <p className="text-sm text-slate-500">{peer.streakCount} day streak</p>
            </div>
          </div>
          <div className="text-right">
            <p className="font-heading text-xl font-black text-slate-900">{peer.totalPoints}</p>
            <p className="text-xs uppercase tracking-[0.2em] text-slate-400">points</p>
          </div>
        </div>
      ))}

      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-[28px] bg-white p-4 shadow-soft">
          <Medal className="mb-3 h-5 w-5 text-[#FD9A4A]" />
          <h3 className="font-heading text-lg font-black text-slate-900">Best streak</h3>
          <p className="text-sm text-slate-500">{users[0]?.name} is holding the longest run.</p>
        </div>
        <div className="rounded-[28px] bg-white p-4 shadow-soft">
          <TrendingUp className="mb-3 h-5 w-5 text-[#9DC1C5]" />
          <h3 className="font-heading text-lg font-black text-slate-900">Momentum</h3>
          <p className="text-sm text-slate-500">Verified submissions push ranks faster than manual completion.</p>
        </div>
      </section>
    </div>
  );
}
