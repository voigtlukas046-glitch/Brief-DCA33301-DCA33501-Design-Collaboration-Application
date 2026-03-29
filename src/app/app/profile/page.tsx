import Link from "next/link";
import { CheckCircle2, LogOut, Settings2, Target } from "lucide-react";
import { logoutAction } from "@/actions/app";
import { requireUser } from "@/lib/auth";
import { countRedemptions, countVerifiedSubmissions } from "@/lib/db";

export default async function ProfilePage() {
  const user = await requireUser();
  const verifiedCount = countVerifiedSubmissions(user.id);
  const redemptions = countRedemptions(user.id);

  return (
    <div className="space-y-4">
      <section className="rounded-[30px] bg-[#193C52] p-5 text-white shadow-soft">
        <div className="flex items-center gap-4">
          {user.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.avatarUrl} alt={user.name} className="h-20 w-20 rounded-[24px] object-cover" />
          ) : (
            <div className="flex h-20 w-20 items-center justify-center rounded-[24px] bg-white/10 font-heading text-2xl font-black">
              {user.name.slice(0, 1)}
            </div>
          )}
          <div>
            <p className="text-sm text-white/65">Profile</p>
            <h2 className="font-heading text-3xl font-black">{user.name}</h2>
            <p className="mt-2 text-sm text-white/75">{user.bio ?? "Building consistency, one verified upload at a time."}</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3">
        <div className="rounded-[28px] bg-white p-4 shadow-soft">
          <CheckCircle2 className="mb-3 h-5 w-5 text-[#FD9A4A]" />
          <h3 className="font-heading text-xl font-black text-slate-900">{verifiedCount}</h3>
          <p className="text-sm text-slate-500">Completed assignments</p>
        </div>
        <div className="rounded-[28px] bg-white p-4 shadow-soft">
          <Target className="mb-3 h-5 w-5 text-[#9DC1C5]" />
          <h3 className="font-heading text-xl font-black text-slate-900">{user.streakCount}</h3>
          <p className="text-sm text-slate-500">Current streak</p>
        </div>
      </section>

      <section className="card-glass rounded-[30px] p-5">
        <h3 className="font-heading text-xl font-black text-slate-900">Goals snapshot</h3>
        <div className="mt-4 space-y-3 text-sm text-slate-600">
          <div className="rounded-[22px] bg-white px-4 py-4 shadow-soft">
            Target streak: <span className="font-bold text-slate-900">{user.goal?.targetStreak ?? 7} days</span>
          </div>
          <div className="rounded-[22px] bg-white px-4 py-4 shadow-soft">
            Weekly assignments: <span className="font-bold text-slate-900">{user.goal?.weeklyAssignmentsGoal ?? 5}</span>
          </div>
          <div className="rounded-[22px] bg-white px-4 py-4 shadow-soft">
            Study hours: <span className="font-bold text-slate-900">{user.goal?.weeklyStudyHoursGoal ?? 12}</span>
          </div>
          <div className="rounded-[22px] bg-white px-4 py-4 shadow-soft">
            Reward redemptions: <span className="font-bold text-slate-900">{redemptions}</span>
          </div>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3">
        <Link href="/app/settings" className="card-glass flex items-center gap-3 rounded-[28px] p-4">
          <Settings2 className="h-5 w-5 text-[#FD9A4A]" />
          <div>
            <h3 className="font-heading text-lg font-black text-slate-900">Settings</h3>
            <p className="text-sm text-slate-500">Edit goals and habits</p>
          </div>
        </Link>
        <form action={logoutAction}>
          <button type="submit" className="flex w-full items-center gap-3 rounded-[28px] bg-white p-4 shadow-soft">
            <LogOut className="h-5 w-5 text-rose-500" />
            <div className="text-left">
              <h3 className="font-heading text-lg font-black text-slate-900">Logout</h3>
              <p className="text-sm text-slate-500">End session</p>
            </div>
          </button>
        </form>
      </div>
    </div>
  );
}
